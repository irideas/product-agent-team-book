import { createHash } from 'node:crypto'
import { types } from 'node:util'
import { parseStrictJson } from './index.mjs'

const FORMAT = 'markdown-frontmatter-sources-v1'
const INPUT_LIMIT = 16 * 1024 * 1024, REGION_LIMIT = 2 * 1024 * 1024
const ROW_LIMIT = 16 * 1024, ROW_COUNT_LIMIT = 4096, LITERAL_LIMIT = 4096, TARGET_LIMIT = 256
const DIGEST = value => typeof value === 'string' && value.length === 64 && /^[a-f0-9]{64}$/.test(value)
const KEY = /^[A-Za-z][A-Za-z0-9_-]*:(?:[ ]+[^\t\r\n]*|)$/
const URI = /^[A-Za-z][A-Za-z0-9+.-]*:\S+$/u
const CONTROL = /[\u0000-\u001f\u007f-\u009f]/u
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const own = (obj, key) => Object.hasOwn(obj, key)
const typed = Object.getPrototypeOf(Uint8Array.prototype)
const bufferOf = Object.getOwnPropertyDescriptor(typed, 'buffer').get
const offsetOf = Object.getOwnPropertyDescriptor(typed, 'byteOffset').get
const lengthOf = Object.getOwnPropertyDescriptor(typed, 'byteLength').get
const shape = (object, required, optional = []) => {
  if (!object || typeof object !== 'object' || types.isProxy(object) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(object))) return null
  const keys = Reflect.ownKeys(object)
  if (keys.some(k => typeof k !== 'string' || !required.includes(k) && !optional.includes(k)) ||
      !required.every(k => keys.includes(k))) return null
  const result = Object.create(null)
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(object, key)
    if (!descriptor || !own(descriptor, 'value') || !descriptor.enumerable) return null
    result[key] = descriptor.value
  }
  return result
}
const literal = (value, limit = LITERAL_LIMIT) => typeof value === 'string' && value.isWellFormed() &&
  value.trim().length > 0 && !CONTROL.test(value) && Buffer.byteLength(value, 'utf8') <= limit
const uri = value => literal(value) && URI.test(value) && !/\s/u.test(value)
const identity = value => literal(value, 1024)
const rowIssue = (code, rowIndex = null, span = null) => ({ code, rowIndex, span })
const boundary = () => ({ scope: 'NOT_EVALUATED', permission: 'NOT_EVALUATED', authority: 'NOT_EVALUATED',
  profileUse: 'NOT_ESTABLISHED', checkerInvocations: 0 })
function receipt(status, reason, { artifact = null, format = null, selection = null, sourceRegion = null,
  rowCount = null, inventoryComplete = false, selectionComplete = false, rows = [], targets = [], issues = [] } = {}) {
  return { schemaVersion: 1, status, reason, artifact,
    coverage: { format, sourceRegion, selection, rowCount, inventoryComplete, selectionComplete },
    rows, targets, issues, boundary: boundary() }
}
const reject = reason => receipt('REJECTED', reason, { issues: [rowIssue(reason)] })
function targetInput(array) {
  if (!Array.isArray(array) || types.isProxy(array) || Object.getPrototypeOf(array) !== Array.prototype) return null
  const n = Object.getOwnPropertyDescriptor(array, 'length')?.value
  if (n > TARGET_LIMIT) return 'limit'
  if (!Number.isSafeInteger(n) || n < 1) return null
  const keys = Reflect.ownKeys(array)
  if (keys.length !== n + 1 || !keys.includes('length')) return null
  const out = []
  for (let i = 0; i < n; i++) {
    const d = Object.getOwnPropertyDescriptor(array, String(i))
    if (!d || !own(d, 'value') || !d.enumerable) return null
    const t = shape(d.value, ['resource'], ['fixed'])
    if (!t || !uri(t.resource) || own(t, 'fixed') && t.fixed !== null && !uri(t.fixed)) return null
    out.push({ resource: t.resource, fixedSpecified: own(t, 'fixed'), fixed: t.fixed ?? null })
  }
  return out
}
function inputOf(input) {
  const v = shape(input, ['schemaVersion','artifact','expected','bytes','format'], ['targets'])
  if (!v) return { error: 'invalid-input' }
  if (v.schemaVersion !== 1 || v.format !== FORMAT) return { error: 'unsupported-schema-or-format' }
  const a = shape(v.artifact, ['identity','version'])
  const e = shape(v.expected, ['identity','version','byteSize','sha256'])
  if (!a || !e || !identity(a.identity) || !identity(a.version) || !identity(e.identity) || !identity(e.version) ||
      !Number.isSafeInteger(e.byteSize) || e.byteSize < 0 || !DIGEST(e.sha256))
    return { error: 'invalid-input' }
  const targets = own(v, 'targets') ? targetInput(v.targets) : []
  if (targets === 'limit') return { error: 'input-limit' }
  if (!targets) return { error: 'invalid-input' }
  const bytes = v.bytes
  // Read only genuine typed-array internal slots, never caller-defined getters.
  // In particular, an object, proxy or shared memory cannot supply the bytes.
  if (!bytes || types.isProxy(bytes) || !types.isUint8Array(bytes) ||
      ![Uint8Array.prototype, Buffer.prototype].includes(Object.getPrototypeOf(bytes)) ||
      ['buffer','byteOffset','byteLength','length'].some(key => own(bytes, key))) return { error: 'invalid-input' }
  let copy
  try {
    const storage = Reflect.apply(bufferOf, bytes, [])
    const size = Reflect.apply(lengthOf, bytes, [])
    const offset = Reflect.apply(offsetOf, bytes, [])
    if (!types.isArrayBuffer(storage) || types.isSharedArrayBuffer(storage)) return { error: 'invalid-input' }
    if (size > INPUT_LIMIT) return { error: 'input-limit' }
    if (a.identity !== e.identity || a.version !== e.version) return { error: 'identity-mismatch' }
    copy = Buffer.from(new Uint8Array(storage, offset, size))
  } catch { return { error: 'invalid-input' } }
  const actualDigest = sha(copy)
  if (copy.length !== e.byteSize || actualDigest !== e.sha256) return { error: 'size-or-sha256-mismatch' }
  try {
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(copy)
    if (text.startsWith('\ufeff') || text.includes('\0') || !text.isWellFormed()) return { error: 'invalid-utf8' }
  } catch { return { error: 'invalid-utf8' } }
  let eol = null
  for (let i = 0; i < copy.length; i++) {
    if (copy[i] === 13) {
      if (copy[i+1] !== 10 || eol === 'LF') return { error: 'invalid-line-endings' }
      eol = 'CRLF'; i++
    } else if (copy[i] === 10) {
      if (eol === 'CRLF') return { error: 'invalid-line-endings' }
      eol = 'LF'
    }
  }
  return { bytes: copy, targets, selection: own(v, 'targets') ? 'TARGETS' : 'ALL',
    artifact: { identity: a.identity, version: a.version, byteSize: copy.length, sha256: actualDigest } }
}
function *lines(bytes) {
  // No array of all document/body lines. Every offset is original UTF-8 bytes.
  let start = 0, number = 1
  while (start < bytes.length) {
    const lf = bytes.indexOf(10, start)
    const stop = lf < 0 ? bytes.length : lf
    const end = lf >= 0 && bytes[lf - 1] === 13 ? lf - 1 : stop
    yield { number, start, end, text: bytes.toString('utf8', start, end) }
    if (lf < 0) return
    start = lf + 1; number++
  }
}
function locate(bytes) {
  const it = lines(bytes)
  const first = it.next().value
  if (!first || first.text !== '---') return { error: 'frontmatter-unconfirmed' }
  let header = null, sourceKeyCount = 0, inside = false, last = null, closed = false
  const groups = []
  for (const line of it) {
    const text = line.text
    if (text === '---') { closed = true; break }
    if (text.startsWith('sources:')) {
      sourceKeyCount++
      if (sourceKeyCount !== 1 || text !== 'sources:') return { error: 'source-region-unconfirmed' }
      header = line; inside = true; continue
    }
    if (!inside) continue
    if (KEY.test(text)) { inside = false; continue }
    if (!text.startsWith('  - ') && !text.startsWith('    ')) return { error: 'source-region-unconfirmed' }
    if (line.end - header.start > REGION_LIMIT) return { error: 'source-limit' }
    if (text.startsWith('  - ')) {
      if (groups.length >= ROW_COUNT_LIMIT) return { error: 'source-limit' }
      groups.push([line])
    } else {
      if (!groups.length) return { error: 'source-region-unconfirmed' }
      groups.at(-1).push(line)
    }
    if (line.end - groups.at(-1)[0].start > ROW_LIMIT) return { error: 'source-limit' }
    last = line
  }
  if (!closed) return { error: 'frontmatter-unconfirmed' }
  if (!header || !last || !groups.length || sourceKeyCount !== 1) return { error: 'source-region-unconfirmed' }
  return { groups, sourceRegion: { firstLine: header.number, lastLine: last.number, byteStart: header.start, byteEndExclusive: last.end } }
}
const FLOW = /^  - \{resource: ("(?:[^"\\]|\\.)*"), sha256: ("(?:[^"\\]|\\.)*")\}$/u
const INDENT_RESOURCE = /^  - resource: ("(?:[^"\\]|\\.)*")$/u
const INDENT_DIGEST = /^    sha256: ("(?:[^"\\]|\\.)*")$/u
function rawUriPath(fixed) {
  if (!fixed || /[?#]/u.test(fixed)) return null
  const colon = fixed.indexOf(':')
  if (colon < 1) return null
  const raw = fixed.slice(colon + 1)
  // RFC-style literal hierarchy: // introduces authority (possibly empty).
  // A slash inside the authority separator is never part of the URI path.
  // Do not URL-normalize, decode, dereference or validate real Git objects.
  if (!raw.startsWith('//')) return raw
  const slash = raw.indexOf('/', 2)
  return slash === -1 ? '' : raw.slice(slash)
}
function gitLiterals(fixed, role) {
  const uriPath = rawUriPath(fixed)
  const commitLiteral = uriPath && /\/tree\/([a-f0-9]{40})$/u.exec(uriPath)?.[1] || null
  if (!commitLiteral || !role) return { commitLiteral, treeLiteral: null, interpretation: 'UNKNOWN' }
  const markers = [...role.matchAll(/(?:^|[\s(（])tree /gu)]
  const treeLiteral = markers.length === 1 &&
    /^([a-f0-9]{40})(?=$|[\s)）])/u.exec(role.slice(markers[0].index + markers[0][0].length))?.[1] || null
  return { commitLiteral, treeLiteral, interpretation: treeLiteral ? 'LITERAL_ONLY' : 'UNKNOWN' }
}
function rowSpan(bytes, group) {
  const first = group[0], last = group.at(-1), raw = bytes.subarray(first.start, last.end)
  return { firstLine: first.number, lastLine: last.number, byteStart: first.start, byteEndExclusive: last.end,
    byteSize: raw.length, sha256: sha(raw) }
}
function parseRow(bytes, group, rowIndex, span) {
  const first = group[0].text, size = group.length
  let value, format
  try {
    const limited = size === 1 && FLOW.exec(first)
    const indented = size === 2 && INDENT_RESOURCE.exec(first), digest = indented && INDENT_DIGEST.exec(group[1].text)
    if (limited) {
      value = { resource: parseStrictJson(limited[1]), sha256: parseStrictJson(limited[2]) }
      format = 'limited-flow-two-fields'
    } else if (indented && digest) {
      value = { resource: parseStrictJson(indented[1]), sha256: parseStrictJson(digest[1]) }
      format = 'limited-two-indent-lines'
    } else if (first.startsWith('  - {') && (size === 1 ||
      group.slice(1).every(line => /^ {4}\S/u.test(line.text)) && /^ {4}\}[ \t]*$/u.test(group.at(-1).text))) {
      // Preserve actual intermediate EOL and indentation. The parser itself
      // rejects duplicate keys, malformed JSON and values outside the contract.
      value = parseStrictJson(bytes.subarray(group[0].start + 4, group.at(-1).end))
      format = 'strict-json-flow'
    } else return null
  } catch { return null }
  const v = shape(value, ['resource'], ['fixed','sha256','role'])
  if (!v || !uri(v.resource) || own(v,'fixed') && !uri(v.fixed) ||
      own(v,'sha256') && !DIGEST(v.sha256) ||
      own(v,'role') && !literal(v.role)) return null
  if (format !== 'strict-json-flow' && !own(v,'sha256')) return null
  const fixed = v.fixed ?? null, role = v.role ?? null, declaredSha256 = v.sha256 ?? null
  return { rowIndex, format, span, resource: v.resource, fixed, role, declaredSha256,
    digestStatus: declaredSha256 === null ? 'ABSENT' : 'DECLARED', git: gitLiterals(fixed, role), status: 'OBSERVED' }
}
function conflicts(targets) {
  const result = targets.map(() => new Set())
  for (let i = 0; i < targets.length; i++) for (let j = i+1; j < targets.length; j++) {
    const a = targets[i], b = targets[j]
    if (a.resource !== b.resource) continue
    const duplicate = a.fixedSpecified === b.fixedSpecified && a.fixed === b.fixed
    if (duplicate || !a.fixedSpecified || !b.fixedSpecified) {
      const flag = duplicate ? 'duplicate-target' : 'overlapping-target'
      result[i].add(flag); result[j].add(flag)
    }
  }
  return result
}
function select(input, region) {
  const base = { artifact: input.artifact, format: FORMAT, selection: input.selection }
  if (region.error) return receipt('UNKNOWN', region.error, { ...base,
    targets: input.targets.map((_,i) => ({targetIndex: i+1, status:'UNKNOWN', rowIndices:[]})), issues:[rowIssue(region.error)] })
  const known = [], unknown = [], byEdge = new Map()
  for (let i = 0; i < region.groups.length; i++) {
    const group = region.groups[i], span = rowSpan(input.bytes, group), row = parseRow(input.bytes, group, i+1, span)
    if (!row) { unknown.push(rowIssue('row-unconfirmed', i+1, span)); continue }
    known.push(row)
    const key = JSON.stringify([row.resource, row.fixed])
    if (!byEdge.has(key)) byEdge.set(key, [])
    byEdge.get(key).push(row)
  }
  for (const values of byEdge.values()) if (values.length > 1) for (const row of values) row.status = 'AMBIGUOUS'
  const duplicateIssue = row => rowIssue('duplicate-or-conflicting-edge', row.rowIndex, row.span)
  const actual = { ...base, sourceRegion: region.sourceRegion, rowCount: region.groups.length }
  if (input.selection === 'ALL') {
    const duplicates = known.filter(row => row.status === 'AMBIGUOUS').map(duplicateIssue)
    const issues = [...unknown, ...duplicates], complete = issues.length === 0
    return receipt(complete ? 'OBSERVED':'UNKNOWN', unknown.length ? 'row-unconfirmed' :
      duplicates.length ? 'duplicate-or-conflicting-edge' : 'source-metadata-observed',
      { ...actual, inventoryComplete: complete, selectionComplete: complete, rows:known, issues })
  }
  // A known conflict outside the actual requested targets is not a target fault.
  // Unsupported rows cannot establish non-overlap, so remain possible matches.
  const overlapped = conflicts(input.targets), selected = new Set(), selectionIssues = new Set()
  const targetResults = input.targets.map((target,i) => {
    const matches = known.filter(row => row.resource === target.resource && (!target.fixedSpecified || row.fixed === target.fixed))
    for (const row of matches) selected.add(row.rowIndex)
    for (const reason of overlapped[i]) selectionIssues.add(reason)
    let status
    if (matches.length > 1) { status = 'AMBIGUOUS'; selectionIssues.add('ambiguous-target') }
    else if (unknown.length || overlapped[i].size) status = 'UNKNOWN'
    else status = matches.length === 1 ? 'OBSERVED' : 'NOT_FOUND'
    return {targetIndex:i+1,status,rowIndices:matches.map(row => row.rowIndex)}
  })
  const rows = known.filter(row => selected.has(row.rowIndex))
  const duplicates = rows.filter(row => row.status === 'AMBIGUOUS').map(duplicateIssue)
  const issues = [...unknown, ...duplicates, ...[...selectionIssues].map(code => rowIssue(code))]
  const complete = targetResults.every(row => row.status === 'OBSERVED' || row.status === 'NOT_FOUND')
  return receipt(complete ? 'OBSERVED':'UNKNOWN', complete ? 'exact-targets-observed' : unknown.length ? 'row-unconfirmed' :
    duplicates.length ? 'duplicate-or-conflicting-edge' : 'target-selection-unconfirmed',
    { ...actual, rows, targets:targetResults, issues, selectionComplete:complete })
}

// All actual authority and byte acquisition precede this API in the trusted host.
// Mechanical identity verification and the pure observation are not permissions.
export function observeDeclaredSourceMetadata(input) {
  let fixed
  try { fixed = inputOf(input) } catch { return reject('invalid-input') }
  if (fixed.error) return reject(fixed.error)
  return select(fixed, locate(fixed.bytes))
}
