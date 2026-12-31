import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import os from 'node:os'
import { spawn, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import {
  RunBoundaryError, ordinaryAbsolute, claim, inspectRun, makeRunDirectory, writeRunFile, childEnvironment, exitRun,
  exactGitNonRepositoryDiagnostic, verifyNonRepository
} from '../scripts/run-boundary.mjs'

const W = path.win32
const runner = fileURLToPath(new URL('../scripts/run-boundary.mjs', import.meta.url))
const hash = value => crypto.createHash('sha256').update(value).digest('hex')
const evidence = 'controlled fixture; real invocation and result must be recorded in the authorized work record'
const disposition = 'authorized fixture bytes, not a product artifact; verified receipt records the test result'

function context() {
  if (!process.env.RUN_BOUNDARY_TEST_CONTEXT) throw new Error('explicit authorized real Windows test context required; no default temp directory')
  const c = JSON.parse(process.env.RUN_BOUNDARY_TEST_CONTEXT)
  assert.equal(process.platform, 'win32')
  assert.ok(c.projectRoot && c.worktree && c.workHead && c.workId && c.runId && c.responsible && c.authorityReceipt)
  return { ...c, purpose: 'run boundary actual controlled fixture', exitCondition: 'test fixture identities and receipts verified, no unknown or active dependency',
    inputs: [{ reference: 'constructed test fixture bytes', version: 'fixture-1', sha256: hash('known fixture input') }] }
}
const denied = fn => assert.throws(fn, e => e instanceof RunBoundaryError && e.outcome === 'refused')
function invoke(op, input) {
  const r = spawnSync(process.execPath, [runner, op], { input: JSON.stringify(input), encoding: 'utf8', windowsHide: true, timeout: 120000 })
  assert.ifError(r.error)
  return { code: r.status, result: JSON.parse(r.stdout) }
}
function asyncInvoke(op, input) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [runner, op], { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true })
    let stdout = '', stderr = ''
    child.stdout.setEncoding('utf8'); child.stderr.setEncoding('utf8')
    child.stdout.on('data', x => { stdout += x }); child.stderr.on('data', x => { stderr += x }); child.on('error', reject)
    child.on('close', code => {
      try { resolve({ code, result: JSON.parse(stdout), stderr }) } catch (e) { reject(e) }
    })
    child.stdin.end(JSON.stringify(input))
  })
}
function entry(target) {
  const data = fs.readFileSync(target)
  return { target, bytes: data.length, sha256: hash(data), durableReceipt: disposition }
}
function exitRequest(manifestSha256, files, emptyDirectories = []) {
  return { manifestSha256, files, emptyDirectories, removeRun: true,
    permissionReceipt: evidence, noDependencyEvidence: 'fixture subprocesses ended, precise owned paths, checked in this test' }
}
function inspectBytes(p) { const b = fs.readFileSync(p); return { size: b.length, hash: hash(b) } }

test('real authorized Windows runs: actual I/O, refusal, competition, interruption, handoff and exact exit', { timeout: 600000 }, async t => {
  const c = context(), group = W.join(c.projectRoot, 'runs', c.workId)
  const groupExisted = fs.existsSync(group)
  const run = W.join(group, c.runId), other = W.join(group, c.runId + '-neighbor')
  const nctx = { ...c, runId: c.runId + '-neighbor' }
  let nextContext, fixtureHandoff
  assert.equal(fs.existsSync(run), false); assert.equal(fs.existsSync(other), false)
  await t.test('normal exclusive create and CLI write/read; worktree remains the explicit Git source', () => {
    const created = claim(c)
    assert.equal(created.outcome, 'observed'); assert.equal(created.run, run)
    assert.equal(created.authorizationVerifiedByTool, false)
    const observed = inspectRun(c)
    assert.ok(Array.isArray(observed.manifest.runBinding) && observed.manifest.runBinding.length > 1)
    assert.ok(observed.manifest.runBinding.every(x => x.device && x.fileId))
    const data = Buffer.from('actual fixture written through CLI\n')
    const target = W.join(run, 'proof.txt')
    const output = invoke('write', { context: c, target, contentBase64: data.toString('base64') })
    assert.equal(output.code, 0); assert.equal(output.result.sha256, hash(data))
    assert.ok(output.result.metrics.hostAttributeCalls > 0 && output.result.metrics.hostAttributeMs > 0
      && output.result.metrics.hostAttributeMs <= output.result.metrics.elapsedMs + 1)
    t.diagnostic('actual single CLI write metrics: ' + JSON.stringify(output.result.metrics))
    assert.deepEqual(fs.readFileSync(target), data)
    const prior = inspectBytes(target)
    denied(() => writeRunFile(c, target, Buffer.from('must not overwrite')))
    assert.deepEqual(inspectBytes(target), prior)
  })
  assert.ok(fs.existsSync(W.join(run, 'run.json')) && fs.existsSync(W.join(run, 'proof.txt')), 'normal run precondition failed; stop dependent tests')
  await t.test('Git non-repository identity: exact normal diagnosis and distinct real broken gitfile 128', () => {
    const runs = W.join(c.projectRoot, 'runs'), bad = W.join(run, 'broken-gitfile'), marker = W.join(bad, '.git')
    const probe = cwd => spawnSync('git', ['-C', cwd, 'rev-parse', '--is-inside-work-tree'],
      { encoding: 'utf8', windowsHide: true, env: { ...process.env, LC_ALL: 'C', LANG: 'C', LANGUAGE: 'C', GIT_OPTIONAL_LOCKS: '0' } })
    for (const normal of [c.projectRoot, runs]) {
      const observed = probe(normal)
      assert.equal(observed.status, 128)
      assert.equal(exactGitNonRepositoryDiagnostic(observed), true)
      assert.equal(verifyNonRepository(normal).nonRepository, true)
    }
    const actual = probe(c.worktree)
    assert.equal(actual.status, 0); assert.equal(actual.stdout.trim(), 'true')
    assert.throws(() => verifyNonRepository(c.worktree), e => e instanceof RunBoundaryError && e.outcome === 'unknown') // Actual marker is not a non-repository.
    makeRunDirectory(c, bad)
    writeRunFile(c, marker, Buffer.from('gitdir: missing-owned-fixture-only-directory\n'))
    const before = inspectBytes(marker), broken = probe(bad)
    assert.equal(broken.status, 128, String(broken.stderr))
    assert.equal(exactGitNonRepositoryDiagnostic(broken), false)
    assert.throws(() => verifyNonRepository(bad), e => e instanceof RunBoundaryError && e.outcome === 'unknown')
    for (const stderr of ['fatal: detected dubious ownership in repository\n', 'fatal: cannot access Git directory: Permission denied\n',
      'fatal: invalid gitfile format\n', 'fatal: unrelated failure\n',
      'fatal: not a git repository (or any of the parent directories): .git\nwarning: additional error\n']) {
      assert.equal(exactGitNonRepositoryDiagnostic({ status: 128, stdout: '', stderr }), false)
    }
    assert.deepEqual(inspectBytes(marker), before)
    assert.deepEqual(fs.readdirSync(bad), ['.git'])
    assert.equal(fs.existsSync(W.join(bad, 'missing-owned-fixture-only-directory')), false)
    const manifest = inspectRun(c)
    const cleared = exitRun(c, { ...exitRequest(manifest.manifestSha256, [entry(marker)], [bad]), removeRun: false })
    assert.equal(cleared.outcome, 'observed'); assert.equal(cleared.runAbsent, false)
    assert.equal(fs.existsSync(bad), false)
    t.diagnostic('actual Git normal and broken gitfile both 128; distinct diagnostic and marker, no actual worktree altered')
  })
  await t.test('real concurrent independent processes: exactly one claims neighbor, the second cannot take it over', async () => {
    const results = await Promise.all([asyncInvoke('claim', { context: nctx }), asyncInvoke('claim', { context: nctx })])
    assert.deepEqual(results.map(x => x.code).sort(), [0, 2], JSON.stringify(results))
    assert.equal(results.filter(x => x.result.outcome === 'observed').length, 1)
    writeRunFile(nctx, W.join(other, 'sentinel.txt'), Buffer.from('neighbor intended original'))
  })
  assert.ok(fs.existsSync(W.join(other, 'run.json')) && fs.existsSync(W.join(other, 'sentinel.txt')), 'neighbor precondition failed; stop dependent tests')
  await t.test('raw absolute validation and actual write refusal: no outside/other-run effects', () => {
    const external = W.join(os.tmpdir(), c.runId + '-must-not-create.txt')
    const near = W.join(group, c.runId + '-not-the-same', 'never.txt')
    const adjacent = W.join(other, 'sentinel.txt')
    assert.equal(fs.existsSync(external), false); assert.equal(fs.existsSync(near), false)
    const prior = inspectBytes(adjacent)
    const rejected = [external, near, adjacent, run + '\\..\\escape.txt', run + '\\proof.txt:alternate',
      'D:\\not-our-run\\x.txt', '\\\\not-a-real-host\\share\\x', run + '\\NUL.txt', run + '\\name. ', 'relative.txt']
    for (const target of rejected) denied(() => writeRunFile(c, target, Buffer.from('negative fixture never written')))
    assert.deepEqual(inspectBytes(adjacent), prior)
    assert.equal(fs.existsSync(external), false); assert.equal(fs.existsSync(near), false)
    assert.equal(fs.existsSync(W.join(group, 'escape.txt')), false)
    assert.equal(ordinaryAbsolute(run), run)
    assert.equal(ordinaryAbsolute(run.toUpperCase()), run.toUpperCase())
    const caseTarget = W.join(run.toUpperCase(), 'case.txt')
    writeRunFile(c, caseTarget, Buffer.from('same physical directory, legitimate case variant'))
    assert.equal(fs.readFileSync(W.join(run, 'case.txt'), 'utf8'), 'same physical directory, legitimate case variant')
  })
  await t.test('real controlled internal Windows junction ancestor and reparse target; no write through it', () => {
    const target = W.join(run, 'junction-target'), link = W.join(run, 'junction-probe')
    makeRunDirectory(c, target)
    fs.symlinkSync(target, link, 'junction') // Created only in this authorized fixture; no external target.
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true)
    assert.equal(fs.realpathSync.native(link), target)
    denied(() => writeRunFile(c, W.join(link, 'never.txt'), Buffer.from('blocked')))
    const m = inspectRun(c)
    denied(() => exitRun(c, { ...exitRequest(m.manifestSha256, [
      { target: link, bytes: 0, sha256: hash(''), durableReceipt: disposition }]), removeRun: false }))
    assert.deepEqual(fs.readdirSync(target), [])
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true)
    fs.unlinkSync(link) // Explicit test-owned link alone, never recursive.
    assert.equal(fs.existsSync(link), false); assert.equal(fs.existsSync(target), true)
    fs.rmdirSync(target)
    const original = W.join(run, 'proof.txt'), hardlink = W.join(run, 'hardlink-probe.txt')
    const before = inspectBytes(original)
    fs.linkSync(original, hardlink) // Only this real test-owned link, no external target.
    assert.equal(fs.lstatSync(original).nlink, 2)
    denied(() => exitRun(c, { ...exitRequest(m.manifestSha256, [entry(hardlink)]), removeRun: false }))
    assert.deepEqual(inspectBytes(original), before)
    assert.equal(fs.lstatSync(hardlink, { bigint: true }).ino, fs.lstatSync(original, { bigint: true }).ino)
    fs.unlinkSync(hardlink)
    assert.equal(fs.lstatSync(original).nlink, 1)
    assert.deepEqual(inspectBytes(original), before)
  })
  await t.test('child-only TMP/TEMP and ordinary read leave parent and current code unchanged', () => {
    const original = os.tmpdir(), env = childEnvironment(c)
    assert.equal(env.TEMP, run); assert.equal(env.TMP, run); assert.equal(env.controlsAllChildWrites, false)
    const child = spawnSync(process.execPath, ['-p', 'require("node:os").tmpdir()'],
      { env: { ...process.env, TEMP: env.TEMP, TMP: env.TMP }, encoding: 'utf8', windowsHide: true })
    assert.equal(child.status, 0); assert.equal(W.relative(child.stdout.trim(), run), '')
    assert.equal(os.tmpdir(), original)
    assert.ok(fs.readFileSync(W.join(c.worktree, 'README.md'), 'utf8').length)
  })
  await t.test('ordinary directory replacement with a byte-identical manifest is not the original physical run', () => {
    const swapCtx = { ...c, runId: c.runId + '-swap' }
    const swap = W.join(group, swapCtx.runId), held = swap + '-held'
    assert.equal(fs.existsSync(swap), false); assert.equal(fs.existsSync(held), false)
    claim(swapCtx)
    const proof = W.join(swap, 'original.txt')
    writeRunFile(swapCtx, proof, Buffer.from('original directory physical evidence'))
    const oldManifest = inspectRun(swapCtx), oldId = fs.lstatSync(swap, { bigint: true }).ino
    const originalBytes = fs.readFileSync(W.join(swap, 'run.json'))
    // Both paths are this test's explicit, authorized private run fixtures.
    fs.renameSync(swap, held)
    assert.equal(fs.lstatSync(held, { bigint: true }).ino, oldId)
    fs.mkdirSync(swap, { recursive: false })
    const replacementId = fs.lstatSync(swap, { bigint: true }).ino
    assert.notEqual(replacementId, oldId)
    fs.writeFileSync(W.join(swap, 'run.json'), originalBytes, { flag: 'wx' })
    assert.equal(hash(fs.readFileSync(W.join(swap, 'run.json'))), oldManifest.manifestSha256)
    const rejectedTarget = W.join(swap, 'never-write.txt')
    assert.throws(() => writeRunFile(swapCtx, rejectedTarget, Buffer.from('must be refused')), e =>
      e instanceof RunBoundaryError && (e.outcome === 'unknown' || e.outcome === 'refused'))
    assert.equal(fs.existsSync(rejectedTarget), false)
    assert.deepEqual(fs.readdirSync(swap), ['run.json'])
    assert.equal(fs.readFileSync(W.join(held, 'original.txt'), 'utf8'), 'original directory physical evidence')
    assert.equal(fs.lstatSync(swap, { bigint: true }).ino, replacementId)
    assert.equal(fs.lstatSync(held, { bigint: true }).ino, oldId)
    // Undo only the controlled fixture alias; a real unexpected replacement would be retained.
    fs.unlinkSync(W.join(swap, 'run.json'))
    fs.rmdirSync(swap)
    fs.renameSync(held, swap)
    assert.equal(fs.lstatSync(swap, { bigint: true }).ino, oldId)
    assert.equal(inspectRun(swapCtx).manifestSha256, oldManifest.manifestSha256)
    const result = exitRun(swapCtx, exitRequest(oldManifest.manifestSha256, [entry(proof), entry(W.join(swap, 'run.json'))]))
    assert.equal(result.runAbsent, true)
  })
  await t.test('interrupted claim without a manifest: actual unknown retained, no reinitialization or automatic cleanup', () => {
    const missingCtx = { ...c, runId: c.runId + '-missing' }
    const missing = W.join(group, missingCtx.runId), marker = W.join(missing, 'untransferred.txt')
    assert.equal(fs.existsSync(missing), false)
    fs.mkdirSync(missing, { recursive: false })
    fs.writeFileSync(marker, 'owned fixture: not yet transferred', { flag: 'wx' })
    const original = inspectBytes(marker)
    const id = fs.lstatSync(missing, { bigint: true }).ino
    denied(() => claim(missingCtx))
    assert.throws(() => inspectRun(missingCtx), e => e instanceof RunBoundaryError && e.outcome === 'unknown')
    assert.throws(() => writeRunFile(missingCtx, W.join(missing, 'never-write.txt'), Buffer.from('never')), e =>
      e instanceof RunBoundaryError && e.outcome === 'unknown')
    assert.throws(() => exitRun(missingCtx, { removeRun: true }), e =>
      e instanceof RunBoundaryError && e.outcome === 'unknown')
    assert.deepEqual(fs.readdirSync(missing), ['untransferred.txt'])
    assert.deepEqual(inspectBytes(marker), original)
    assert.equal(fs.lstatSync(missing, { bigint: true }).ino, id)
    // This is a deliberately generated test-only object, not unknown external evidence.
    fs.unlinkSync(marker)
    fs.rmdirSync(missing)
    assert.equal(fs.existsSync(missing), false)
  })
  await t.test('actual interruption after file creation: cold handoff requires explicit observed original and permission context', () => {
    const interrupted = W.join(run, 'interrupted.txt')
    const script = 'const m=await import(process.env.FIXTURE_RUNNER);const p=JSON.parse(process.env.FIXTURE_CONTEXT);' +
      'm.writeRunFile(p.context,p.target,Buffer.from("interrupted output"));process.exit(7)'
    const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
      env: { ...process.env, FIXTURE_RUNNER: new URL('../scripts/run-boundary.mjs', import.meta.url).href,
        FIXTURE_CONTEXT: JSON.stringify({ context: c, target: interrupted }) }, encoding: 'utf8', windowsHide: true, timeout: 120000 })
    assert.equal(child.status, 7, child.stderr)
    assert.equal(fs.readFileSync(interrupted, 'utf8'), 'interrupted output')
    const original = inspectRun(c)
    const next = { ...c, responsible: c.responsible + '-test-successor', authorityReceipt: c.authorityReceipt + ' / controlled fixture successor' }
    nextContext = next
    denied(() => inspectRun(next))
    const handoff = { manifestSha256: original.manifestSha256, previousResponsible: c.responsible,
      previousAuthorityReceipt: c.authorityReceipt, currentAuthorityReceipt: next.authorityReceipt,
      handoffReceipt: evidence, releaseEvidence: 'actual fixture child exited with 7; author has ceased fixture writes',
      dependencyEvidence: 'fixture child completed; interrupted output intentionally preserved for inspection' }
    fixtureHandoff = handoff
    const resumed = inspectRun(next, handoff)
    assert.equal(resumed.manifest.responsible, c.responsible)
    assert.ok(resumed.children.some(x => x.name === 'interrupted.txt'))
    assert.equal(fs.readFileSync(interrupted, 'utf8'), 'interrupted output')
    writeRunFile(next, W.join(run, 'successor.txt'), Buffer.from('explicit authorized fixture continuation'), handoff)
    // Controlled fixture only: external revocation is not enforced by reading the old manifest.
    assert.equal(inspectRun(c).authorizationVerifiedByTool, false)
    assert.equal(inspectRun(c).manifest.responsible, c.responsible)
  })
  assert.ok(fs.existsSync(W.join(run, 'interrupted.txt')) && fs.existsSync(W.join(run, 'successor.txt')), 'handoff precondition failed; preserve actual test files and stop exit tests')
  await t.test('unknown extra and changed hash refusal preserve exact run; then authorized exit of only known fixture', () => {
    const unexpected = W.join(run, 'unknown-to-exit-plan.txt')
    fs.writeFileSync(unexpected, 'controlled extra fixture', { flag: 'wx' }) // Test-owned rawfs example, not intercepted by this tool.
    const m = inspectRun(nextContext, fixtureHandoff), manifest = W.join(run, 'run.json')
    const confirmed = [entry(W.join(run, 'proof.txt')), entry(W.join(run, 'case.txt')), entry(W.join(run, 'interrupted.txt')), entry(W.join(run, 'successor.txt')), entry(manifest)]
    const before = fs.readdirSync(run).sort()
    denied(() => exitRun(nextContext, exitRequest(m.manifestSha256, confirmed), fixtureHandoff))
    assert.deepEqual(fs.readdirSync(run).sort(), before)
    const wrong = confirmed.map((x, i) => i === 0 ? { ...x, sha256: '0'.repeat(64) } : x)
    denied(() => exitRun(nextContext, { ...exitRequest(m.manifestSha256, wrong.filter(x => x.target !== manifest)), removeRun: false }, fixtureHandoff))
    assert.deepEqual(fs.readdirSync(run).sort(), before)
    // Test itself created and identified the extra; explicit fixture disposition now covers it too.
    const complete = [...confirmed, entry(unexpected)]
    const beforeWrongType = complete.map(x => inspectBytes(x.target))
    denied(() => exitRun(nextContext, { ...exitRequest(m.manifestSha256, complete), removeRun: 'false' }, fixtureHandoff))
    assert.deepEqual(complete.map(x => inspectBytes(x.target)), beforeWrongType)
    assert.deepEqual(fs.readdirSync(run).sort(), before)
    const done = exitRun(nextContext, exitRequest(m.manifestSha256, complete), fixtureHandoff)
    assert.equal(done.runAbsent, true); assert.equal(fs.existsSync(run), false)
    const neighborManifest = inspectRun(nctx)
    const neighborDone = exitRun(nctx, exitRequest(neighborManifest.manifestSha256, [
      entry(W.join(other, 'sentinel.txt')), entry(W.join(other, 'run.json'))]))
    assert.equal(neighborDone.runAbsent, true); assert.equal(fs.existsSync(other), false)
    if (!groupExisted && fs.existsSync(group) && fs.readdirSync(group).length === 0) {
      assert.equal(fs.lstatSync(group).isSymbolicLink(), false)
      fs.rmdirSync(group) // Only the fixture-created, now empty work container.
    }
  })
})
