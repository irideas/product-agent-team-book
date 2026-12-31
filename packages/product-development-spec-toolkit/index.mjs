import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const idPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const versionPattern = /^[0-9]+\.[0-9]+\.[0-9]+$/
const includePattern = /^rules\/[a-z][a-z0-9-]{0,63}\.json$/
const CONFIG_LIMIT = 256 * 1024
const compiledProfiles = new WeakMap()
export const INPUT_LIMIT = 16 * 1024 * 1024
const unique = xs => new Set(xs).size === xs.length
const own = (x, k) => Object.hasOwn(x, k)

export class ToolkitError extends Error {
  constructor(reason, phase = 'configuration') {
    super(reason)
    this.reason = reason
    this.phase = phase
  }
}
const fail = (reason, phase) => { throw new ToolkitError(reason, phase) }
function object(x, required, optional = [], reason = 'invalid-object-shape') {
  if (!x || typeof x !== 'object' || Array.isArray(x) ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(x)) ||
      Object.keys(x).some(k => !required.includes(k) && !optional.includes(k)) ||
      required.some(k => !own(x, k))) fail(reason)
  return x
}
function id(x) {
  if (typeof x !== 'string' || x.length > 96 || !idPattern.test(x)) fail('invalid-config-identity')
  return x
}
function version(x) {
  if (typeof x !== 'string' || x.length > 32 || !versionPattern.test(x)) fail('invalid-config-version')
  return x
}
function description(x) {
  if (typeof x !== 'string' || !x.trim() || x.length > 600 || /[\u0000-\u001f]/.test(x)) fail('invalid-config-description')
  return x
}
function list(x, min = 0, max = 128) {
  if (!Array.isArray(x) || x.length < min || x.length > max) fail('invalid-config-list')
  return x
}

// The JSON structure is checked before modeling; JSON.parse alone loses
// duplicate names. Decode keys before testing equality, including escaped aliases.
export function parseStrictJson(input, limit = INPUT_LIMIT) {
  let s
  if (typeof input === 'string') {
    if (!input.isWellFormed() || Buffer.byteLength(input, 'utf8') > limit) fail('invalid-json-input', 'input')
    s = input
  } else if (input instanceof Uint8Array) {
    if (input.byteLength > limit) fail('json-input-too-large', 'input')
    try { s = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(input) }
    catch { fail('invalid-utf8', 'input') }
  } else fail('invalid-json-input', 'input')
  let i = 0
  const bad = () => fail('invalid-json-syntax', 'input')
  const ws = () => { while (i < s.length && /[ \r\n\t]/.test(s[i])) i++ }
  function str() {
    if (s[i++] !== '"') bad()
    const start = i - 1
    while (i < s.length) {
      const c = s[i++]
      if (c === '\\') { if (i >= s.length) bad(); i++; continue }
      if (c === '"') {
        let value
        try { value = JSON.parse(s.slice(start, i)) } catch { bad() }
        if (!value.isWellFormed()) bad()
        return value
      }
      if (c.charCodeAt(0) < 32) bad()
    }
    bad()
  }
  function value(depth = 0) {
    if (depth > 80) fail('json-nesting-too-deep', 'input')
    ws()
    if (s[i] === '"') return str()
    if (s[i] === '{') {
      i++; ws()
      const out = Object.create(null)
      if (s[i] === '}') { i++; return out }
      while (true) {
        ws()
        const key = str()
        if (own(out, key)) fail('duplicate-json-key', 'input')
        ws(); if (s[i++] !== ':') bad()
        out[key] = value(depth + 1)
        ws(); const c = s[i++]
        if (c === '}') return out
        if (c !== ',') bad()
      }
    }
    if (s[i] === '[') {
      i++; ws()
      const out = []
      if (s[i] === ']') { i++; return out }
      while (true) {
        out.push(value(depth + 1))
        ws(); const c = s[i++]
        if (c === ']') return out
        if (c !== ',') bad()
      }
    }
    for (const [token, v] of [['true', true], ['false', false], ['null', null]]) {
      if (s.startsWith(token, i)) { i += token.length; return v }
    }
    const n = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(s.slice(i))
    if (!n) bad()
    i += n[0].length
    const v = Number(n[0])
    if (!Number.isFinite(v) || (Number.isInteger(v) && !Number.isSafeInteger(v))) bad()
    return v
  }
  const out = value()
  ws()
  if (i !== s.length) bad()
  return out
}

// Only explicit local ordinary paths are accepted. Do not resolve away a
// forbidden lexical segment before checking it. No URL, UNC, ADS or device name.
function ordinary(raw, absolute = false) {
  if (typeof raw !== 'string' || !raw.trim() || /[\u0000-\u001f]/.test(raw) ||
      /^[\\/]{2}/.test(raw) || (absolute && !path.isAbsolute(raw))) fail('invalid-local-path', 'path')
  const normalized = process.platform === 'win32' ? raw.replaceAll('\\', '/') : raw
  const rest = process.platform === 'win32' ? normalized.replace(/^[A-Za-z]:\//, '/') : normalized
  if (/[\\:*?"<>|]/.test(rest) || rest.split('/').some(x => x === '..' || x === '.' ||
      /[. ]$/.test(x) || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(x))) fail('invalid-local-path', 'path')
  return path.resolve(raw)
}
const canonicalPath = x => {
  const p = path.normalize(x)
  return process.platform === 'win32' ? p.replace(/^[a-z]:/, d => d.toUpperCase()) : p
}
function ownPath(root, target) {
  const rel = path.relative(root, target)
  return rel !== '' && rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel) &&
    canonicalPath(path.join(root, rel)) === canonicalPath(target)
}
function chainOf(target) {
  const result = [target]
  while (path.dirname(result[0]) !== result[0]) result.unshift(path.dirname(result[0]))
  return result
}
function windowsPhysical(paths) {
  if (process.platform !== 'win32') return
  const script = "$ErrorActionPreference='Stop';[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);$ps=ConvertFrom-Json $env:SPEC_EXACT_PATHS;" +
    "$rows=@(foreach($p in $ps){$i=Get-Item -LiteralPath $p -Force;[pscustomobject]@{full=$i.FullName;reparse=[bool]($i.Attributes -band [IO.FileAttributes]::ReparsePoint);directory=[bool]$i.PSIsContainer}});" +
    "ConvertTo-Json -InputObject $rows -Compress"
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    env: { ...process.env, SPEC_EXACT_PATHS: JSON.stringify(paths) }, encoding: 'utf8', windowsHide: true
  })
  if (r.status !== 0 || r.error) fail('physical-path-unconfirmed', 'path')
  let rows
  try { rows = JSON.parse(r.stdout) } catch { fail('physical-path-unconfirmed', 'path') }
  if (!Array.isArray(rows) || rows.length !== paths.length ||
      rows.some((x, i) => x.reparse !== false || x.directory !== (i < paths.length - 1) ||
        canonicalPath(x.full) !== canonicalPath(paths[i]))) fail('physical-path-unconfirmed', 'path')
}
function observeFile(root, target) {
  if (!ownPath(root, target)) fail('path-outside-declared-root', 'path')
  const paths = chainOf(target)
  // Validate each ancestor before later path/content access. Windows reparse
  // flags supplement lstat, not a promise of race-free OS isolation.
  let rows
  try {
    rows = paths.map((p, i) => {
      const s = fs.lstatSync(p, { bigint: true }), leaf = i === paths.length - 1
      if (s.isSymbolicLink() || (leaf ? !s.isFile() || s.nlink !== 1n : !s.isDirectory()) ||
          canonicalPath(fs.realpathSync.native(p)) !== canonicalPath(p)) fail('physical-path-unconfirmed', 'path')
      return { dev: String(s.dev), ino: String(s.ino), ...(leaf ? { size: String(s.size), mtime: String(s.mtimeNs), ctime: String(s.ctimeNs) } : {}) }
    })
    windowsPhysical(paths)
  } catch (e) { if (e instanceof ToolkitError) throw e; fail('physical-path-unconfirmed', 'path') }
  return rows
}
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b)
function readVerified(root, target, before, limit) {
  if (BigInt(before.at(-1).size) > BigInt(limit)) fail('json-input-too-large', 'input')
  let fd, bytes
  try {
    fd = fs.openSync(target, 'r')
    const snap = () => {
      const x = fs.fstatSync(fd, { bigint: true })
      if (!x.isFile() || x.nlink !== 1n) fail('physical-path-unconfirmed', 'path')
      return { dev: String(x.dev), ino: String(x.ino), size: String(x.size), mtime: String(x.mtimeNs), ctime: String(x.ctimeNs) }
    }
    if (!equal(snap(), before.at(-1))) fail('physical-path-changed', 'path')
    const size = Number(before.at(-1).size), buffer = Buffer.alloc(size + 1)
    let offset = 0
    while (offset < buffer.length) {
      const count = fs.readSync(fd, buffer, offset, buffer.length - offset, null)
      if (!count) break
      offset += count
    }
    if (offset !== size || !equal(snap(), before.at(-1))) fail('physical-path-changed', 'path')
    bytes = buffer.subarray(0, size)
  } catch (e) { if (e instanceof ToolkitError) throw e; fail('input-read-unconfirmed', 'input') }
  finally { if (fd !== undefined) fs.closeSync(fd) }
  if (!equal(observeFile(root, target), before)) fail('physical-path-changed', 'path')
  return parseStrictJson(bytes, limit)
}

function profileShape(data) {
  const p = object(data, ['schemaVersion', 'profileId', 'version', 'projectKey', 'purpose', 'include', 'triggers'])
  if (p.schemaVersion !== 1) fail('unknown-profile-schema')
  const includes = list(p.include, 1).map(x => {
    object(x, ['path', 'domainId', 'version'])
    if (typeof x.path !== 'string' || !includePattern.test(x.path)) fail('invalid-include-path')
    return { path: x.path, domainId: id(x.domainId), version: version(x.version) }
  })
  if (!unique(includes.map(x => x.path)) || !unique(includes.map(x => x.domainId))) fail('duplicate-include')
  const triggers = list(p.triggers, 1).map(t => {
    object(t, ['id', 'requiredRuleIds'])
    const requiredRuleIds = list(t.requiredRuleIds).map(id)
    if (!unique(requiredRuleIds)) fail('duplicate-required-rule')
    return { id: id(t.id), requiredRuleIds }
  })
  if (!unique(triggers.map(t => t.id))) fail('duplicate-trigger')
  if (!triggers.some(t => t.requiredRuleIds.length)) fail('missing-required-rules')
  return { profileId: id(p.profileId), version: version(p.version), projectKey: id(p.projectKey), purpose: description(p.purpose), includes, triggers }
}
function staticRegistry(entries) {
  if (!Array.isArray(entries)) fail('invalid-checker-registry')
  const out = new Map()
  for (const e of entries) {
    object(e, ['id', 'version', 'reasonCodes', 'locationFields', 'run'])
    const key = id(e.id) + '@' + version(e.version)
    if (out.has(key) || typeof e.run !== 'function') fail('invalid-checker-registry')
    const reasons = list(e.reasonCodes, 1, 256)
    if (reasons.some(r => typeof r !== 'string' || !/^[a-z][A-Za-z0-9_-]{0,95}$/.test(r)) || !unique(reasons)) fail('invalid-checker-registry')
    if (!e.locationFields || typeof e.locationFields !== 'object' || Array.isArray(e.locationFields)) fail('invalid-checker-registry')
    for (const [k, t] of Object.entries(e.locationFields)) {
      if (!/^[a-z][A-Za-z0-9]{0,63}$/.test(k) ||
          (t !== 'index' && (!Array.isArray(t) || !t.length || t.some(v => typeof v !== 'string' || !/^[a-z][A-Za-z0-9_-]{0,95}$/.test(v))))) fail('invalid-checker-registry')
    }
    out.set(key, { ...e, reasonCodes: new Set(reasons) })
  }
  return out
}
function domainShape(data, entry, registry) {
  const d = object(data, ['schemaVersion', 'domainId', 'version', 'rules'])
  if (d.schemaVersion !== 1) fail('unknown-domain-schema')
  if (id(d.domainId) !== entry.domainId || version(d.version) !== entry.version) fail('include-domain-version-mismatch')
  return list(d.rules, 1).map(r => {
    object(r, ['id', 'version', 'scopeId', 'triggers', 'effect', 'description', 'checker'])
    object(r.checker, ['id', 'version'])
    const checker = { id: id(r.checker.id), version: version(r.checker.version) }
    const key = checker.id + '@' + checker.version
    if (!registry.has(key)) fail('unknown-checker-or-version')
    const triggers = list(r.triggers, 1).map(id)
    if (!unique(triggers)) fail('duplicate-rule-trigger')
    if (r.effect !== 'diagnostic-only') fail('unsupported-rule-effect')
    return { id: id(r.id), version: version(r.version), scopeId: id(r.scopeId), description: description(r.description),
      domainId: d.domainId, triggers, checker, handler: registry.get(key) }
  })
}

// Shared pure compiler: one validated profile, explicit input for each include.
// No configuration callback or executable expression is read from the profile.
export function compileProfile(data, domainData, entries) {
  const p = profileShape(data), registry = staticRegistry(entries)
  if (!(domainData instanceof Map) || domainData.size !== p.includes.length ||
      p.includes.some(e => !domainData.has(e.path))) fail('incomplete-profile-includes')
  const rules = p.includes.flatMap(e => domainShape(domainData.get(e.path), e, registry))
  if (!unique(rules.map(r => r.id))) fail('duplicate-rule-id')
  for (const t of p.triggers) {
    const applied = rules.filter(r => r.triggers.includes(t.id)).map(r => r.id).sort()
    if (!equal(applied, [...t.requiredRuleIds].sort())) fail('required-rule-coverage-mismatch')
  }
  if (rules.some(r => r.triggers.some(t => !p.triggers.some(x => x.id === t)))) fail('unregistered-rule-trigger')
  const compiled = Object.freeze({ profileId: p.profileId, version: p.version, projectKey: p.projectKey, purpose: p.purpose })
  compiledProfiles.set(compiled, { ...p, rules })
  return compiled
}

export function loadProfile({ profilePath, profileRoot, registry }) {
  const root = ordinary(profileRoot, true), target = ordinary(profilePath)
  // There is exactly one entry name in the given product's declared config
  // root. No directory scans or fallback search.
  if (canonicalPath(target) !== canonicalPath(path.join(root, 'profile.json'))) fail('profile-entry-outside-root', 'path')
  const profile = readVerified(root, target, observeFile(root, target), CONFIG_LIMIT)
  const plan = profileShape(profile)
  const paths = plan.includes.map(e => ({ entry: e, target: path.join(root, ...e.path.split('/')) }))
  // Validate every include's lexical and actual boundary before reading any
  // include bytes. A malformed/escaping include cannot become a probe.
  const observed = paths.map(x => ({ ...x, before: observeFile(root, x.target) }))
  const domainData = new Map(observed.map(x => [x.entry.path, readVerified(root, x.target, x.before, CONFIG_LIMIT)]))
  return compileProfile(profile, domainData, registry)
}

export function readInputPair({ expectedPath, actualPath, inputRoot }) {
  const root = ordinary(inputRoot, true), expected = ordinary(expectedPath, true), actual = ordinary(actualPath, true)
  if (!ownPath(root, expected) || !ownPath(root, actual)) fail('input-outside-declared-root', 'path')
  const e = observeFile(root, expected), a = observeFile(root, actual)
  if (e.at(-1).dev === a.at(-1).dev && e.at(-1).ino === a.at(-1).ino) fail('same-physical-input', 'input')
  return { expected: readVerified(root, expected, e, INPUT_LIMIT), actual: readVerified(root, actual, a, INPUT_LIMIT) }
}
export function readInputEnvelope(raw) {
  return object(parseStrictJson(raw), ['expected', 'actual'], [], 'invalid-input-envelope')
}
const baseReceipt = () => ({ schemaVersion: 1, businessPermission: false, professionalSemantics: 'not-evaluated',
  coverage: 'declared-independent-inputs-only', checks: [] })
const category = code => ({ 0: 'matched', 2: 'different', 3: 'unconfirmed' })[code]
export function unknownReceipt(error) {
  const e = error instanceof ToolkitError ? error : new ToolkitError('unexpected-tool-failure', 'tool')
  return { ...baseReceipt(), code: 3, mechanical: 'unconfirmed', failure: { reason: e.reason, phase: e.phase } }
}
export function selectedRules(compiled, trigger) {
  const model = compiledProfiles.get(compiled)
  if (!model) fail('uncompiled-profile')
  const t = model.triggers.find(t => t.id === trigger)
  if (!t) fail('unknown-trigger', 'trigger')
  return model.rules.filter(r => t.requiredRuleIds.includes(r.id)).map(({ handler, ...r }) => ({
    ...r, triggers: [...r.triggers], checker: { ...r.checker }
  }))
}
function safeCheckerResult(raw, handler) {
  object(raw, ['code', 'findings'], [], 'invalid-checker-result')
  if (![0, 2, 3].includes(raw.code) || !Array.isArray(raw.findings)) fail('invalid-checker-result')
  const findings = raw.findings.map(f => {
    object(f, ['reason', 'code', 'location'], [], 'invalid-checker-result')
    if (!handler.reasonCodes.has(f.reason) || ![0, 2, 3].includes(f.code) ||
        !f.location || typeof f.location !== 'object' || Array.isArray(f.location)) fail('invalid-checker-result')
    const location = {}
    for (const [k, value] of Object.entries(f.location)) {
      const spec = handler.locationFields[k]
      if (!own(handler.locationFields, k) ||
          (spec === 'index' ? !Number.isSafeInteger(value) || value < 0 : !spec.includes(value))) fail('invalid-checker-result')
      location[k] = value
    }
    return { reason: f.reason, code: f.code, location }
  })
  if ((raw.code === 0 && findings.some(f => f.code !== 0)) ||
      (raw.code !== 0 && !findings.some(f => f.code === raw.code))) fail('invalid-checker-result')
  return { code: raw.code, findings }
}
export function executeProfile(compiled, trigger, pair) {
  try {
    const rules = selectedRules(compiled, trigger)
    const receipt = { ...baseReceipt(), profileId: compiled.profileId, profileVersion: compiled.version, projectKey: compiled.projectKey, trigger }
    if (!rules.length) return { ...receipt, code: 0, mechanical: 'not-applicable' }
    object(pair, ['expected', 'actual'], [], 'invalid-input-envelope')
    const handlers = compiledProfiles.get(compiled).rules
    const checks = rules.map(rule => {
      const scope = { ruleId: rule.id, ruleVersion: rule.version, domainId: rule.domainId, scopeId: rule.scopeId, checker: rule.checker }
      try {
        const handler = handlers.find(r => r.id === rule.id).handler
        const output = safeCheckerResult(handler.run(pair.expected, pair.actual, Object.freeze({ trigger, scopeId: rule.scopeId })), handler)
        return { ...scope, ...output, mechanical: category(output.code) }
      } catch { return { ...scope, code: 3, mechanical: 'unconfirmed', findings: [{ reason: 'checker-unconfirmed', code: 3, location: {} }] } }
    })
    const code = checks.some(c => c.code === 3) ? 3 : checks.some(c => c.code === 2) ? 2 : 0
    return { ...receipt, checks, code, mechanical: category(code) }
  } catch (e) { return unknownReceipt(e) }
}
