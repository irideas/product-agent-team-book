import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const W = path.win32
const manifestName = 'run.json'
const hostMetrics = { calls: 0, milliseconds: 0 }
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex')
const equalPath = (a, b) => a.toLowerCase() === b.toLowerCase()
const own = (a, b) => {
  const r = W.relative(a, b)
  return r !== '' && r !== '..' && !r.startsWith('..\\') && !W.isAbsolute(r)
}

export class RunBoundaryError extends Error {
  constructor(outcome, message, effects = []) {
    super(message)
    this.name = 'RunBoundaryError'
    this.outcome = outcome
    this.effects = effects
  }
}
const refuse = message => { throw new RunBoundaryError('refused', message) }
const unknown = (message, effects = []) => { throw new RunBoundaryError('unknown', message, effects) }
const requireText = (value, name) => {
  if (typeof value !== 'string' || !value.trim() || /[\u0000-\u001f]/.test(value)) refuse('missing or invalid ' + name)
  return value
}
const requireHash = (value, name) => {
  if (typeof value !== 'string' || !/^[0-9a-f]{64}$/.test(value)) refuse('invalid ' + name)
  return value
}
const deviceName = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i
function component(s) {
  if (!s || s === '.' || s === '..' || /[<>:"|?*\u0000-\u001f/\\]/.test(s) || /[. ]$/.test(s) || deviceName.test(s)) {
    refuse('ambiguous, special, or traversing path component')
  }
}
export function ordinaryAbsolute(value) {
  if (typeof value !== 'string' || !/^[A-Za-z]:\\/.test(value)) refuse('ordinary absolute drive path required')
  if (value.length > 3) for (const item of value.slice(3).split('\\')) component(item)
  return value
}
function ident(s, what, allowHardlink = false) {
  if (s.isSymbolicLink() || (!s.isDirectory() && !s.isFile())) refuse('non-ordinary object: ' + what)
  if (s.dev === 0n || s.ino === 0n) unknown('physical file identity not available: ' + what)
  if (s.isFile() && s.nlink !== 1n && !allowHardlink) refuse('multiple or unknown file links: ' + what)
  return { device: String(s.dev), fileId: String(s.ino), kind: s.isDirectory() ? 'directory' : 'file',
    links: String(s.nlink), bytes: String(s.size), modifiedNs: String(s.mtimeNs) }
}
const sameIdentity = (a, b) => a.device === b.device && a.fileId === b.fileId && a.kind === b.kind && a.links === b.links
const sameFile = (a, b) => sameIdentity(a, b) && a.bytes === b.bytes && a.modifiedNs === b.modifiedNs

// Node's lstat alone is not exhaustive for all Windows reparse-point tags.
// Ask the installed Windows host for the actual flag, without shell interpolation.
function hostAttributes(paths) {
  if (process.platform !== 'win32' || !process.env.SystemRoot) unknown('Windows host attribute inspection unavailable')
  const executable = W.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
  const input = Buffer.from(JSON.stringify(paths), 'utf8').toString('base64')
  const script = '[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);$ErrorActionPreference="Stop";' +
    '$p=([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String("' + input + '"))|ConvertFrom-Json);' +
    '$r=@(foreach($x in $p){$i=Get-Item -LiteralPath $x -Force;' +
    '[pscustomobject]@{path=$i.FullName;reparse=[bool]($i.Attributes-band[IO.FileAttributes]::ReparsePoint);directory=[bool]$i.PSIsContainer}});' +
    'ConvertTo-Json -InputObject $r -Compress'
  const started = performance.now()
  const r = spawnSync(executable, ['-NoLogo', '-NoProfile', '-NonInteractive', '-EncodedCommand',
    Buffer.from(script, 'utf16le').toString('base64')], { encoding: 'utf8', windowsHide: true, timeout: 20000 })
  hostMetrics.calls++
  hostMetrics.milliseconds += performance.now() - started
  if (r.error || r.status !== 0) unknown('actual Windows reparse attributes unavailable')
  let records
  try { records = JSON.parse(r.stdout) } catch { unknown('invalid Windows attribute observation') }
  if (!Array.isArray(records) || records.length !== paths.length) unknown('incomplete Windows attribute observation')
  for (let i = 0; i < paths.length; i++) {
    const x = records[i]
    if (typeof x?.reparse !== 'boolean' || typeof x?.directory !== 'boolean') unknown('missing Windows attribute')
    if (x.reparse) refuse('Windows reparse point: ' + paths[i])
    if (!equalPath(x.path, paths[i])) unknown('host path identity differs: ' + paths[i])
  }
  return records
}
function fullChain(target) {
  ordinaryAbsolute(target)
  const root = W.parse(target).root
  const paths = [root]
  if (target.length > root.length) for (const c of target.slice(root.length).split('\\')) paths.push(W.join(paths.at(-1), c))
  return paths
}
// Take one actual host observation for the union of paths needed at this step.
function snapshots(targets) {
  const chains = targets.map(x => fullChain(x.target))
  const paths = [...new Set(chains.flat())]
  let records
  try {
    records = paths.map(p => {
      const s = fs.lstatSync(p, { bigint: true })
      const meta = ident(s, p)
      const real = fs.realpathSync.native(p)
      if (!equalPath(real, p)) refuse('noncanonical path or unresolved alias: ' + p)
      return { path: p, ...meta }
    })
  } catch (e) {
    if (e instanceof RunBoundaryError) throw e
    unknown('cannot observe path chain: ' + (e.code || e.message))
  }
  const flags = hostAttributes(paths)
  for (let i = 0; i < records.length; i++) {
    if (flags[i].directory !== (records[i].kind === 'directory')) unknown('host and Node object kind differ')
    let after
    try { after = ident(fs.lstatSync(paths[i], { bigint: true }), paths[i]) } catch (e) {
      if (e instanceof RunBoundaryError) throw e
      unknown('object changed while inspecting path')
    }
    if (!sameIdentity(records[i], after)) unknown('physical identity changed while inspecting path')
  }
  const lookup = new Map(records.map(x => [x.path, x]))
  return chains.map((chain, i) => {
    const result = chain.map(p => lookup.get(p))
    if (result.slice(0, -1).some(x => x.kind !== 'directory')) refuse('ancestor is not a directory')
    if (targets[i].kind && result.at(-1).kind !== targets[i].kind) refuse('unexpected target kind')
    return result
  })
}
function snapshot(target, kind) { return snapshots([{ target, kind }])[0] }
function consistent(before, after, includeFile = false) {
  if (before.length !== after.length || before.some((x, i) => !equalPath(x.path, after[i].path) ||
    !(includeFile && i === before.length - 1 ? sameFile(x, after[i]) : sameIdentity(x, after[i])))) {
    unknown('physical identity changed after observation')
  }
}
function requireBinding(expected, observed) {
  if (!Array.isArray(expected) || !expected.length || observed.length < expected.length ||
    expected.some(x => typeof x?.path !== 'string' || typeof x?.device !== 'string' ||
      typeof x?.fileId !== 'string' || typeof x?.kind !== 'string' || typeof x?.links !== 'string')) {
    unknown('missing or incomplete physical binding; retain and reconcile')
  }
  consistent(expected, observed.slice(0, expected.length))
}
function bindingOf(chain) {
  return chain.map(({ path, device, fileId, kind, links }) => ({ path, device, fileId, kind, links }))
}
function absent(p) {
  try { fs.lstatSync(p); return false } catch (e) {
    if (e.code === 'ENOENT') return true
    unknown('cannot determine target absence: ' + (e.code || e.message))
  }
}
// Observe actual Git discovery. A generic exit 128 is never proof of a non-repository.
const discoveryOverride = /^(?:GIT_(?:DIR|WORK_TREE|COMMON_DIR|CEILING_DIRECTORIES|DISCOVERY_ACROSS_FILESYSTEM|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES|INDEX_FILE|PREFIX|NAMESPACE|SHALLOW_FILE|QUARANTINE_PATH|CONFIG(?:_.*)?|TRACE.*|REDIRECT.*))$/i
function gitProbe(cwd, args) {
  if (Object.keys(process.env).some(k => discoveryOverride.test(k))) {
    unknown('external Git discovery/configuration override: reconcile actual worktree first')
  }
  const r = spawnSync('git', ['-C', cwd, ...args], { encoding: 'utf8', windowsHide: true,
    timeout: 15000, env: { ...process.env, GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0',
      LC_ALL: 'C', LANG: 'C', LANGUAGE: 'C' } })
  if (r.error || r.signal || typeof r.status !== 'number') unknown('Git execution outcome unavailable: ' + args[0])
  return r
}
function git(cwd, args, raw = false) {
  const r = gitProbe(cwd, args)
  if (r.status !== 0 || r.stderr !== '') unknown('cannot verify Git boundary: ' + args[0])
  return raw ? r.stdout : r.stdout.trim()
}
// Pure diagnostic predicate, not repository authority on its own. Matching marker
// absence and physical identity are separately required by nonRepositoryProbe.
export function exactGitNonRepositoryDiagnostic(r) {
  return !r?.error && !r?.signal && r?.status === 128 && r.stdout === '' &&
    /^fatal: not a git repository \(or any of the parent directories\): \.git\r?\n$/.test(r.stderr ?? '')
}
function noGitMarkers(chain) {
  for (const { path: dir } of chain) {
    // A damaged gitfile or an inaccessible marker is not evidence of absence.
    if (!absent(W.join(dir, '.git'))) unknown('Git marker exists in claimed non-repository ancestry')
    const present = name => !absent(W.join(dir, name))
    const head = present('HEAD'), objects = present('objects'), refs = present('refs')
    if (present('commondir') || present('gitdir') ||
      (head && (objects || refs || present('config'))) || (objects && refs)) {
      unknown('possible bare or damaged Git administrative markers in non-repository ancestry')
    }
  }
}
function nonRepositoryProbe(cwd, chain) {
  noGitMarkers(chain)
  const r = gitProbe(cwd, ['rev-parse', '--is-inside-work-tree'])
  if (r.status === 0) refuse('claimed non-Git directory is actually recognized by Git')
  if (!exactGitNonRepositoryDiagnostic(r)) unknown('Git non-repository diagnosis not established')
  noGitMarkers(chain)
}
export function verifyNonRepository(cwd) {
  const before = snapshot(cwd, 'directory')
  nonRepositoryProbe(cwd, before)
  const after = snapshot(cwd, 'directory')
  consistent(before, after)
  noGitMarkers(after)
  return { outcome: 'observed', nonRepository: true, authorizationVerifiedByTool: false }
}
function gitPath(s) { return ordinaryAbsolute(s.replaceAll('/', '\\')) }
function gitPointer(bytes, base, prefix = '') {
  let line
  try { line = new TextDecoder('utf-8', { fatal: true }).decode(bytes).replace(/\r?\n$/, '') }
  catch { unknown('Git administrative pointer not valid UTF-8') }
  if (!line.startsWith(prefix) || /[\u0000-\u001f]/.test(line)) unknown('unknown Git administrative pointer format')
  const raw = line.slice(prefix.length).replaceAll('/', '\\')
  // Git itself legitimately uses relative commondir "../.."; resolve this
  // observed pointer, then verify the resulting complete physical target.
  if (!raw || /[<>:"|?*]/.test(raw.replace(/^[A-Za-z]:\\/, ''))) unknown('ambiguous Git administrative pointer')
  return ordinaryAbsolute(W.isAbsolute(raw) ? raw : W.resolve(base, raw))
}
function readGitPointer(chain) {
  try {
    const bytes = fs.readFileSync(chain.at(-1).path)
    if (BigInt(bytes.length) !== BigInt(chain.at(-1).bytes)) unknown('Git administrative pointer changed')
    return bytes
  } catch (e) {
    if (e instanceof RunBoundaryError) throw e
    unknown('cannot read actual Git administrative pointer')
  }
}
function contextFields(ctx) {
  if (!ctx || typeof ctx !== 'object') refuse('explicit context required')
  const c = { projectRoot: ordinaryAbsolute(ctx.projectRoot), worktree: ordinaryAbsolute(ctx.worktree),
    workHead: requireText(ctx.workHead, 'workHead'), workId: requireText(ctx.workId, 'workId'),
    runId: requireText(ctx.runId, 'runId'), responsible: requireText(ctx.responsible, 'responsible'),
    purpose: requireText(ctx.purpose, 'purpose'), authorityReceipt: requireText(ctx.authorityReceipt, 'authorityReceipt'),
    exitCondition: requireText(ctx.exitCondition, 'exitCondition') }
  if (!/^[0-9a-f]{40}$/.test(c.workHead)) refuse('fixed Git head required')
  for (const k of ['workId', 'runId']) {
    component(c[k]); if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,95}$/.test(c[k])) refuse('explicit stable run/work identity required')
  }
  if (!Array.isArray(ctx.inputs) || ctx.inputs.length === 0) refuse('actual input identity required')
  c.inputs = ctx.inputs.map(x => ({ reference: requireText(x?.reference, 'input reference'),
    version: requireText(x?.version, 'input version'), sha256: requireHash(x?.sha256, 'input hash') }))
  return c
}
function bind(ctx) {
  const c = contextFields(ctx)
  const runs = W.join(c.projectRoot, 'runs')
  const worktrees = W.join(c.projectRoot, 'worktrees')
  if (!own(worktrees, c.worktree) || !equalPath(W.dirname(c.worktree), worktrees)) refuse('not the explicitly supplied project Git worktree')
  const [runsChain, worktreeChain] = snapshots([{ target: runs, kind: 'directory' }, { target: c.worktree, kind: 'directory' }])
  const projectBinding = bindingOf(runsChain.slice(0, -1))
  requireBinding(projectBinding, worktreeChain)
  const runnerPath = fs.realpathSync.native(fileURLToPath(import.meta.url))
  const expectedRunner = W.join(c.worktree, 'scripts', 'run-boundary.mjs')
  if (!equalPath(runnerPath, expectedRunner)) refuse('runner is not from the supplied actual worktree')
  if (runnerPath !== expectedRunner) {
    const actualRunner = snapshot(runnerPath, 'file'), declaredRunner = snapshot(expectedRunner, 'file')
    requireBinding(bindingOf(worktreeChain), actualRunner)
    consistent(actualRunner, declaredRunner, true)
  }
  nonRepositoryProbe(c.projectRoot, projectBinding)
  nonRepositoryProbe(runs, runsChain)
  const mode = git(c.worktree, ['rev-parse', '--is-inside-work-tree', '--is-bare-repository', '--is-inside-git-dir']).split(/\r?\n/)
  if (JSON.stringify(mode) !== JSON.stringify(['true', 'false', 'false'])) refuse('actual Git worktree mode differs')
  const found = git(c.worktree, ['rev-parse', '--path-format=absolute', '--show-toplevel', '--git-common-dir', '--git-dir']).split(/\r?\n/)
  if (found.length !== 3) unknown('incomplete Git worktree and administrative paths')
  const [top, common, admin] = found.map(gitPath)
  const repos = W.join(c.projectRoot, 'repos')
  if (!equalPath(top, c.worktree) || !own(repos, common) || !own(common, admin) ||
    !equalPath(W.dirname(admin), W.join(common, 'worktrees'))) refuse('Git identity outside explicitly allowed linked worktree')
  if (git(c.worktree, ['rev-parse', 'HEAD']) !== c.workHead) refuse('actual Git head differs from explicit current input')
  const registered = git(c.worktree, ['worktree', 'list', '--porcelain', '-z'], true)
    .split('\0').filter(x => x.startsWith('worktree ')).map(x => gitPath(x.slice(9)))
    .filter(x => equalPath(x, c.worktree))
  if (registered.length !== 1) unknown('actual Git worktree registration not uniquely observed')
  const marker = W.join(c.worktree, '.git'), commonPointer = W.join(admin, 'commondir'), backPointer = W.join(admin, 'gitdir')
  const [topChain, reposChain, commonChain, adminChain, registrationChain, markerChain, commonPointerChain, backPointerChain] =
    snapshots([{ target: top, kind: 'directory' }, { target: repos, kind: 'directory' },
      { target: common, kind: 'directory' }, { target: admin, kind: 'directory' },
      { target: registered[0], kind: 'directory' }, ...[marker, commonPointer, backPointer].map(target => ({ target, kind: 'file' }))])
  consistent(worktreeChain, topChain)
  consistent(worktreeChain, registrationChain)
  requireBinding(projectBinding, reposChain)
  requireBinding(reposChain, commonChain)
  requireBinding(commonChain, adminChain)
  requireBinding(worktreeChain, markerChain)
  requireBinding(adminChain, commonPointerChain)
  requireBinding(adminChain, backPointerChain)
  const declaredAdmin = gitPointer(readGitPointer(markerChain), c.worktree, 'gitdir: ')
  const declaredCommon = gitPointer(readGitPointer(commonPointerChain), admin)
  const declaredMarker = gitPointer(readGitPointer(backPointerChain), admin)
  const [linkedAdmin, linkedCommon, linkedMarker, markerAgain, commonPointerAgain, backPointerAgain, currentRuns, currentWorktree] =
    snapshots([{ target: declaredAdmin, kind: 'directory' }, { target: declaredCommon, kind: 'directory' },
      { target: declaredMarker, kind: 'file' }, ...[marker, commonPointer, backPointer].map(target => ({ target, kind: 'file' })),
      { target: runs, kind: 'directory' }, { target: c.worktree, kind: 'directory' }])
  consistent(adminChain, linkedAdmin)
  consistent(commonChain, linkedCommon)
  consistent(markerChain, linkedMarker, true)
  consistent(markerChain, markerAgain, true)
  consistent(commonPointerChain, commonPointerAgain, true)
  consistent(backPointerChain, backPointerAgain, true)
  consistent(runsChain, currentRuns)
  consistent(worktreeChain, currentWorktree)
  noGitMarkers(currentRuns)
  const group = W.join(runs, c.workId), run = W.join(group, c.runId)
  if (!own(runs, run)) refuse('run escapes project runs')
  return { c, runs, group, run, runsBinding: bindingOf(runsChain) }
}
function confined(run, target) {
  ordinaryAbsolute(target)
  if (!own(run, target)) refuse('target outside the actual run')
  return target
}
function readRegular(target, binding) {
  const before = snapshot(target, 'file')
  if (binding) requireBinding(binding, before)
  let bytes
  try { bytes = fs.readFileSync(target) } catch (e) { unknown('actual bytes unavailable: ' + (e.code || e.message)) }
  const after = snapshot(target, 'file')
  if (binding) requireBinding(binding, after)
  consistent(before, after, true)
  if (BigInt(bytes.length) !== BigInt(after.at(-1).bytes)) unknown('file size changed during read')
  return { bytes, bytesCount: bytes.length, sha256: sha256(bytes), chain: after }
}
function newFile(run, target, bytes, binding) {
  confined(run, target)
  const parent = W.dirname(target)
  const before = snapshot(parent, 'directory')
  requireBinding(binding, before)
  if (!absent(target)) refuse('existing target: no automatic overwrite')
  let fd
  let attempted = false
  const effects = []
  try {
    const immediatelyBefore = snapshot(parent, 'directory')
    requireBinding(binding, immediatelyBefore)
    consistent(before, immediatelyBefore)
    fd = fs.openSync(target, 'wx')
    attempted = true
    effects.push({ path: target, action: 'exclusive open occurred; effect may be incomplete' })
    const opened = ident(fs.fstatSync(fd, { bigint: true }), target)
    const now = snapshot(target, 'file')
    requireBinding(binding, now)
    consistent(before, now.slice(0, -1))
    if (!sameIdentity(opened, now.at(-1))) unknown('opened handle and target path differ', effects)
    fs.writeFileSync(fd, bytes)
    const written = ident(fs.fstatSync(fd, { bigint: true }), target)
    fs.closeSync(fd); fd = undefined
    const final = readRegular(target, binding)
    consistent(before, final.chain.slice(0, -1))
    if (!sameIdentity(written, final.chain.at(-1)) || !final.bytes.equals(bytes)) unknown('write effect differs from expected bytes or path', effects)
    return { outcome: 'observed', target, bytes: final.bytesCount, sha256: final.sha256, authorizationVerifiedByTool: false }
  } catch (e) {
    if (fd !== undefined) { try { fs.closeSync(fd) } catch { /* retain possible effect */ } }
    if (!attempted && e.code === 'EEXIST') refuse('exclusive creation lost to existing target')
    if (!attempted && e instanceof RunBoundaryError) throw e
    unknown('write stopped; inspect actual result before attempting anything: ' + (e.code || e.message), effects)
  }
}
function newDirectory(target, binding) {
  const parent = W.dirname(target), before = snapshot(parent, 'directory')
  requireBinding(binding, before)
  if (!absent(target)) refuse('directory already exists; do not take over')
  let made = false
  try {
    const immediatelyBefore = snapshot(parent, 'directory')
    requireBinding(binding, immediatelyBefore)
    consistent(before, immediatelyBefore)
    fs.mkdirSync(target, { recursive: false }); made = true
    const after = snapshot(target, 'directory')
    requireBinding(binding, after)
    consistent(before, after.slice(0, -1))
    return after
  } catch (e) {
    if (!made && e.code === 'EEXIST') refuse('exclusive directory creation lost to an existing object')
    if (!made && e instanceof RunBoundaryError) throw e
    unknown('directory creation stopped; retain any actual object: ' + (e.code || e.message),
      made ? [{ path: target, action: 'mkdir occurred' }] : [])
  }
}
export function claim(ctx) {
  const b = bind(ctx)
  if (absent(b.group)) {
    try { newDirectory(b.group, b.runsBinding) } catch (e) {
      if (!(e instanceof RunBoundaryError && e.outcome === 'refused' && !absent(b.group))) throw e
    }
  }
  const groupChain = snapshot(b.group, 'directory')
  requireBinding(b.runsBinding, groupChain)
  const runBinding = bindingOf(newDirectory(b.run, bindingOf(groupChain)))
  const m = { schema: 1, kind: 'run-evidence-not-authorization', ...b.c,
    runBinding, startedAt: new Date().toISOString() }
  const bytes = Buffer.from(JSON.stringify(m, null, 2) + '\n', 'utf8')
  try {
    const receipt = newFile(b.run, W.join(b.run, manifestName), bytes, runBinding)
    return { outcome: 'observed', run: b.run, manifest: receipt, authorizationVerifiedByTool: false }
  } catch (e) {
    unknown('run directory claimed but manifest outcome requires recovery: ' + e.message,
      [{ path: b.run, action: 'exclusive run directory created' }, ...(e.effects || [])])
  }
}
function openRun(ctx, handoff) {
  const b = bind(ctx)
  const file = readRegular(W.join(b.run, manifestName), b.runsBinding)
  const runBinding = bindingOf(file.chain.slice(0, -1))
  let manifest
  try { manifest = JSON.parse(file.bytes.toString('utf8')) } catch { unknown('invalid run manifest: retain actual directory') }
  if (manifest?.schema !== 1 || manifest.kind !== 'run-evidence-not-authorization' ||
    !equalPath(String(manifest.projectRoot), b.c.projectRoot) || !equalPath(String(manifest.worktree), b.c.worktree) ||
    manifest.workId !== b.c.workId || manifest.runId !== b.c.runId || manifest.workHead !== b.c.workHead ||
    manifest.purpose !== b.c.purpose || manifest.exitCondition !== b.c.exitCondition ||
    JSON.stringify(manifest.inputs) !== JSON.stringify(b.c.inputs)) refuse('manifest and explicit run identity/input differ')
  if (!Array.isArray(manifest.runBinding) || manifest.runBinding.length !== runBinding.length) unknown('missing original physical run binding; retain and reconcile')
  requireBinding(manifest.runBinding, runBinding)
  if (manifest.responsible !== b.c.responsible || manifest.authorityReceipt !== b.c.authorityReceipt) {
    if (!handoff || handoff.manifestSha256 !== file.sha256 ||
      handoff.previousResponsible !== manifest.responsible || handoff.previousAuthorityReceipt !== manifest.authorityReceipt ||
      handoff.currentAuthorityReceipt !== b.c.authorityReceipt) refuse('existing run not automatically claimed by a new writer')
    requireText(handoff.handoffReceipt, 'actual assignment/handoff receipt')
    requireText(handoff.releaseEvidence, 'actual former writer release evidence')
    requireText(handoff.dependencyEvidence, 'actual dependency observation evidence')
  }
  return { ...b, runBinding, manifest, manifestSha256: file.sha256 }
}
export function inspectRun(ctx, handoff) {
  const b = openRun(ctx, handoff)
  const before = snapshot(b.run, 'directory')
  requireBinding(b.runBinding, before)
  const children = fs.readdirSync(b.run, { withFileTypes: true }).map(x => ({
    name: x.name, kind: x.isFile() ? 'file' : x.isDirectory() ? 'directory' : 'other'
  }))
  const after = snapshot(b.run, 'directory')
  requireBinding(b.runBinding, after)
  consistent(before, after)
  return { outcome: 'observed', run: b.run, manifest: b.manifest, manifestSha256: b.manifestSha256, children,
    authorizationVerifiedByTool: false }
}
function rejectOutsideDeclaredRun(ctx, target) {
  const c = contextFields(ctx)
  confined(W.join(c.projectRoot, 'runs', c.workId, c.runId), target)
}
export function makeRunDirectory(ctx, target, handoff) {
  rejectOutsideDeclaredRun(ctx, target)
  const b = openRun(ctx, handoff)
  confined(b.run, target)
  newDirectory(target, b.runBinding)
  return { outcome: 'observed', target, authorizationVerifiedByTool: false }
}
export function writeRunFile(ctx, target, bytes, handoff) {
  rejectOutsideDeclaredRun(ctx, target)
  const b = openRun(ctx, handoff)
  if (!Buffer.isBuffer(bytes)) refuse('explicit bytes required')
  if (equalPath(target, W.join(b.run, manifestName))) refuse('manifest is not a general output target')
  return newFile(b.run, target, bytes, b.runBinding)
}
export function childEnvironment(ctx, handoff) {
  const b = openRun(ctx, handoff)
  requireBinding(b.runBinding, snapshot(b.run, 'directory'))
  return { outcome: 'observed', TEMP: b.run, TMP: b.run, processOnly: true, controlsAllChildWrites: false, authorizationVerifiedByTool: false }
}
export function exitRun(ctx, request, handoff) {
  const b = openRun(ctx, handoff)
  if (!request || request.manifestSha256 !== b.manifestSha256 || !Array.isArray(request.files) || !request.files.length) refuse('explicit observed manifest and exit files required')
  if (request.removeRun !== undefined && typeof request.removeRun !== 'boolean') refuse('removeRun must be a boolean, not a truthy value')
  const removeRun = request.removeRun === true
  requireText(request.permissionReceipt, 'actual exit permission receipt')
  requireText(request.noDependencyEvidence, 'actual release/dependency evidence')
  const files = request.files.map(x => ({
    target: confined(b.run, x.target), bytes: x.bytes, sha256: requireHash(x.sha256, 'exit hash'),
    durableReceipt: requireText(x.durableReceipt, 'actual preserved source or authorized no-retention receipt')
  }))
  const dirs = (request.emptyDirectories ?? []).map(x => confined(b.run, x))
  const paths = [...files.map(x => x.target), ...dirs].map(x => x.toLowerCase())
  if (new Set(paths).size !== paths.length) refuse('duplicate exit target')
  if (files.some(x => equalPath(x.target, W.join(b.run, manifestName))) && !removeRun) refuse('manifest protected until explicit full run exit')
  const observed = files.map(x => {
    const v = readRegular(x.target, b.runBinding)
    if (v.bytesCount !== x.bytes || v.sha256 !== x.sha256) refuse('exit target differs from exact evidence')
    return v
  })
  const dirSnapshots = dirs.map(x => { const chain = snapshot(x, 'directory'); requireBinding(b.runBinding, chain); return chain })
  if (removeRun) {
    const listed = new Map([...files.map((x, i) => [x.target.toLowerCase(), observed[i].chain]),
      ...dirs.map((x, i) => [x.toLowerCase(), dirSnapshots[i]])])
    const pending = [b.run]
    while (pending.length) {
      const current = pending.pop()
      requireBinding(b.runBinding, snapshot(current, 'directory'))
      for (const e of fs.readdirSync(current, { withFileTypes: true })) {
        const target = W.join(current, e.name), planned = listed.get(target.toLowerCase())
        if (!planned) refuse('unlisted run object must be preserved: ' + e.name)
        const chain = snapshot(target, planned.at(-1).kind)
        requireBinding(b.runBinding, chain)
        consistent(planned, chain, planned.at(-1).kind === 'file')
        if (chain.at(-1).kind === 'directory') pending.push(target)
      }
    }
    if (!files.some(x => equalPath(x.target, W.join(b.run, manifestName)))) refuse('manifest retention disposition missing')
  }
  const effects = []
  const manifestIndex = files.findIndex(x => equalPath(x.target, W.join(b.run, manifestName)))
  function removeFile(i) {
    const x = files[i], now = readRegular(x.target, b.runBinding)
    consistent(observed[i].chain, now.chain, true)
    if (now.sha256 !== x.sha256 || now.bytesCount !== x.bytes) unknown('exit target changed')
    fs.unlinkSync(x.target)
    effects.push({ target: x.target, action: 'unlink returned' })
    if (!absent(x.target)) unknown('exit target still present')
    const parentAfter = snapshot(W.dirname(x.target), 'directory')
    requireBinding(b.runBinding, parentAfter)
    consistent(now.chain.slice(0, -1), parentAfter)
  }
  try {
    // Keep the original run identity until every other authorized exit has succeeded.
    for (let i = 0; i < files.length; i++) if (i !== manifestIndex) removeFile(i)
    const indices = dirs.map((_, i) => i).sort((a, b) => dirs[b].length - dirs[a].length)
    for (const i of indices) {
      const d = dirs[i], current = snapshot(d, 'directory')
      requireBinding(b.runBinding, current)
      consistent(dirSnapshots[i], current)
      if (fs.readdirSync(d).length) unknown('nonempty directory preserved')
      fs.rmdirSync(d); effects.push({ target: d, action: 'empty directory removal returned' })
      if (!absent(d)) unknown('directory still present')
      const parentAfter = snapshot(W.dirname(d), 'directory')
      requireBinding(b.runBinding, parentAfter)
      consistent(current.slice(0, -1), parentAfter)
    }
    if (removeRun) {
      requireBinding(b.runBinding, snapshot(b.run, 'directory'))
      const remaining = fs.readdirSync(b.run)
      if (remaining.length !== 1 || remaining[0] !== manifestName) unknown('unexpected remaining run object preserved')
      removeFile(manifestIndex)
      if (fs.readdirSync(b.run).length) unknown('unexpected object appeared after manifest exit')
      requireBinding(b.runBinding, snapshot(b.run, 'directory'))
      fs.rmdirSync(b.run); effects.push({ target: b.run, action: 'empty run removal returned' })
      if (!absent(b.run)) unknown('run still present')
      consistent(b.runBinding.slice(0, -1), snapshot(W.dirname(b.run), 'directory'))
    }
    return { outcome: 'observed', effects, runAbsent: absent(b.run), authorizationVerifiedByTool: false }
  } catch (e) {
    unknown('exit stopped; reconcile actual effects and retain remaining objects: ' + e.message, [...effects, { target: b.run, action: 'inspect actual remaining run; never auto-recreate manifest' }])
  }
}
function base64(s) {
  if (typeof s !== 'string') refuse('canonical Base64 required')
  const b = Buffer.from(s, 'base64')
  if (b.toString('base64') !== s) refuse('canonical Base64 required')
  return b
}
function cli(op, input) {
  const { context: c, handoff: h } = input
  if (op === 'claim') return claim(c)
  if (op === 'inspect') return inspectRun(c, h)
  if (op === 'mkdir') return makeRunDirectory(c, input.target, h)
  if (op === 'write') return writeRunFile(c, input.target, base64(input.contentBase64), h)
  if (op === 'child-env') return childEnvironment(c, h)
  if (op === 'exit') return exitRun(c, input.request, h)
  refuse('unknown operation')
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const started = performance.now()
    const result = cli(process.argv[2], JSON.parse(fs.readFileSync(0, 'utf8')))
    console.log(JSON.stringify({ ...result, metrics: { elapsedMs: Math.round(performance.now() - started), hostAttributeCalls: hostMetrics.calls, hostAttributeMs: Math.round(hostMetrics.milliseconds) } }))
  } catch (e) {
    const outcome = e instanceof RunBoundaryError ? e.outcome : 'unknown'
    console.log(JSON.stringify({ outcome, message: e.message, effects: e.effects ?? [] }))
    process.exitCode = outcome === 'refused' ? 2 : 3
  }
}
