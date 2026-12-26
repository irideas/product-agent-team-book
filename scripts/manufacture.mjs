// #55: one reviewed-source original and its independent byte receipt.
// No deployment, no dependency, no product semantic acceptance.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { closeSync, existsSync, lstatSync, mkdirSync, openSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, posix, resolve } from 'node:path'
import { inflateRawSync } from 'node:zlib'

const REPO = 'irideas/product-agent-team-book'
const WF = '.github/workflows/build.yml'
const ORIGINAL = '5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19'
const TAG = '9a906329bcff3e38af0add663cf2d12bde9ec168'
const DISTRIBUTION = '4aa21aa4f42780fff1c5b1c9256879fa6d32e909'
const FROZEN_ZIP = '117838716a856f4d948b2fd0eba0c043e7a3be7262ea1bb1f5b388d8f0d11982'
const FROZEN_LIST = '33290c82017a9dfdaf212415985b54a2ab1afc8d3504f350a096496803f7aa2f'
const FROZEN_FILES = 574 // identity of the fixed v1.0 distribution, not a 2.0 page-count oracle
const ARCHIVE = 'site.tar'
const LIST = 'SHA256SUMS'
const RECEIPT = 'manufacture.json'
const sha256 = (b) => createHash('sha256').update(b).digest('hex')
const utf8 = (b) => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(b)
const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 })
const gitText = (...args) => utf8(git(...args)).trim()
const hex40 = (s) => typeof s === 'string' && /^[a-f0-9]{40}$/.test(s)
const hex64 = (s) => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s)
const positiveId = (s) => typeof s === 'string' && /^[1-9][0-9]*$/.test(s)
const zero = (b) => b.every((x) => x === 0)
const eq = (a, b, why) => assert.equal(a, b, why)
const sort = (names) => [...names].sort()

function safePath(name) {
  assert(typeof name === 'string' && name.length > 0, 'empty path')
  assert(!name.startsWith('/') && !/[\\:\u0000-\u001f\u007f]/u.test(name), 'unsafe path: ' + name)
  assert(name.split('/').every((s) => s && s !== '.' && s !== '..'), 'unsafe path segment: ' + name)
  eq(posix.normalize(name), name, 'non-canonical path')
  eq(utf8(Buffer.from(name, 'utf8')), name, 'invalid path encoding')
  return name
}

function parseSumList(buf) {
  const text = utf8(buf)
  assert(text.endsWith('\n') && !text.includes('\r'), 'invalid manifest line terminator')
  const map = new Map()
  for (const line of text.slice(0, -1).split('\n')) {
    const match = /^([a-f0-9]{64})  (.+)$/u.exec(line)
    assert(match, 'invalid SHA256SUMS record')
    const path = safePath(match[2])
    assert(!map.has(path), 'duplicate manifest path: ' + path)
    map.set(path, match[1])
  }
  return map
}

function frozenFacts() {
  eq(gitText('rev-parse', 'refs/tags/v1.0'), TAG, 'wrong frozen tag object')
  eq(gitText('rev-parse', 'refs/tags/v1.0^{}'), ORIGINAL, 'wrong frozen author source')
  eq(gitText('rev-parse', 'refs/remotes/origin/distribution/1.0'), DISTRIBUTION, 'wrong frozen distribution')
  const zip = git('cat-file', 'blob', DISTRIBUTION + ':site.zip')
  const list = git('cat-file', 'blob', DISTRIBUTION + ':SHA256SUMS')
  eq(sha256(zip), FROZEN_ZIP, 'wrong original frozen ZIP bytes')
  eq(sha256(list), FROZEN_LIST, 'wrong original frozen list bytes')
  const expected = parseSumList(list)
  eq(expected.size, FROZEN_FILES, 'wrong fixed frozen file set')
  assert(expected.has('index.html'), 'missing frozen index')
  return { zip, expected }
}

// Only the identified, digest-checked v1.0 ZIP is an allowed input here.
// Its actual 574 entries are regular files, all deflate, no flags/central extras, no directories.
function expandFrozen({ zip, expected }) {
  const end = zip.length - 22
  assert(end >= 0, 'truncated ZIP')
  eq(zip.readUInt32LE(end), 0x06054b50, 'invalid fixed ZIP footer')
  eq(zip.readUInt16LE(end + 4), 0); eq(zip.readUInt16LE(end + 6), 0)
  eq(zip.readUInt16LE(end + 20), 0, 'unexpected ZIP comment')
  const count = zip.readUInt16LE(end + 10)
  eq(count, zip.readUInt16LE(end + 8)); eq(count, FROZEN_FILES)
  const start = zip.readUInt32LE(end + 16)
  eq(start + zip.readUInt32LE(end + 12), end, 'wrong central directory boundary')
  const files = new Map(), spans = []
  let p = start
  for (let i = 0; i < count; i++) {
    assert(p + 46 <= end, 'truncated central header')
    eq(zip.readUInt32LE(p), 0x02014b50)
    eq(zip.readUInt16LE(p + 8), 0); eq(zip.readUInt16LE(p + 10), 8)
    const crc = zip.readUInt32LE(p + 16)
    const csize = zip.readUInt32LE(p + 20), usize = zip.readUInt32LE(p + 24)
    const nlen = zip.readUInt16LE(p + 28)
    eq(zip.readUInt16LE(p + 30), 0); eq(zip.readUInt16LE(p + 32), 0)
    eq(zip.readUInt16LE(p + 34), 0)
    const kind = (zip.readUInt32LE(p + 38) >>> 16) & 0xf000
    assert(kind === 0 || kind === 0x8000, 'non-regular frozen ZIP entry')
    const offset = zip.readUInt32LE(p + 42)
    assert(p + 46 + nlen <= end, 'truncated ZIP name')
    const nameBytes = zip.subarray(p + 46, p + 46 + nlen)
    const name = safePath(utf8(nameBytes))
    assert(expected.has(name) && !files.has(name), 'unexpected/duplicate frozen path: ' + name)
    assert(offset + 30 <= start, 'bad local ZIP offset')
    eq(zip.readUInt32LE(offset), 0x04034b50)
    eq(zip.readUInt16LE(offset + 6), 0); eq(zip.readUInt16LE(offset + 8), 8)
    eq(zip.readUInt32LE(offset + 14), crc)
    eq(zip.readUInt32LE(offset + 18), csize); eq(zip.readUInt32LE(offset + 22), usize)
    eq(zip.readUInt16LE(offset + 26), nlen)
    const d = offset + 30 + nlen + zip.readUInt16LE(offset + 28)
    assert(d + csize <= start, 'truncated ZIP payload')
    assert(zip.subarray(offset + 30, offset + 30 + nlen).equals(nameBytes), 'ZIP name disagreement')
    const bytes = inflateRawSync(zip.subarray(d, d + csize), { maxOutputLength: Math.max(1, usize) })
    eq(bytes.length, usize, 'wrong frozen expanded size')
    eq(sha256(bytes), expected.get(name), 'wrong frozen expanded bytes: ' + name)
    files.set('1.0/' + name, bytes)
    spans.push([offset, d + csize])
    p += 46 + nlen
  }
  eq(p, end); eq(files.size, expected.size)
  spans.sort((a, b) => a[0] - b[0])
  for (let i = 1; i < spans.length; i++) assert(spans[i - 1][1] <= spans[i][0], 'overlapping frozen entries')
  return files
}

function readDist() {
  const dist = resolve(root, 'src/book/.vitepress/dist')
  assert(lstatSync(dist).isDirectory(), 'no fresh regular dist')
  eq(realpathSync(dist), dist, 'dist is not at its actual regular path')
  const out = new Map()
  function visit(directory, parent = '') {
    for (const name of readdirSync(directory)) {
      const key = safePath(parent + name)
      assert(key !== '1.0' && !key.startsWith('1.0/'), '2.0 output invades independent frozen scope')
      const file = join(directory, name)
      const st = lstatSync(file)
      if (st.isDirectory()) visit(file, key + '/')
      else {
        assert(st.isFile() && !st.isSymbolicLink(), 'non-regular 2.0 output: ' + key)
        assert(!out.has(key), 'duplicate output path: ' + key)
        out.set(key, readFileSync(file))
      }
    }
  }
  visit(dist)
  assert(out.has('index.html') && out.has('changelog.html'), 'missing actual root or Build entry')
  return out
}

function attr(attrs, name) {
  const match = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1', 'i').exec(attrs)
  return match?.[2]
}

function timeLabel(at) {
  const date = new Date(at)
  assert(Number.isFinite(date.getTime()) && date.toISOString() === at, 'invalid canonical Build at')
  const parts = new Intl.DateTimeFormat('en-GB-u-nu-latn', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(date)
  const values = Object.fromEntries(parts.filter((p) => p.type !== 'literal').map((p) => [p.type, p.value]))
  const short = values.year.slice(-2) + values.month + values.day + values.hour + values.minute
  assert(/^[0-9]{10}$/.test(short), 'invalid short Build representation')
  return '2.0 build ' + short
}

// Read the captured production value from actual output; not Git/deploy time, not a second now().
function actualBuild(files) {
  let value
  for (const name of sort(files.keys())) {
    if (!name.endsWith('.html') || name === '404.html' || name.startsWith('1.0/')) continue
    const html = utf8(files.get(name))
    const links = [...html.matchAll(/<a\b([^>]*?)>([\s\S]*?)<\/a\s*>/gi)].filter(
      (m) => (attr(m[1], 'class') ?? '').split(/\s+/u).includes('build-link')
    )
    eq(links.length, 1, 'missing/duplicate Build entry: ' + name)
    eq(attr(links[0][1], 'href'), '/changelog.html', 'wrong Build entry: ' + name)
    const m = /^\s*<time\b([^>]*?)>([^<]*)<\/time\s*>\s*$/i.exec(links[0][2])
    assert(m, 'missing manufactured Build value: ' + name)
    const at = attr(m[1], 'datetime'), label = m[2].trim()
    assert(typeof at === 'string', 'missing original Build ISO')
    eq(label, timeLabel(at), 'invalid Beijing short Build: ' + name)
    if (!value) value = { at, label }
    else { eq(at, value.at, 'drifting Build at: ' + name); eq(label, value.label, 'drifting Build label: ' + name) }
  }
  assert(value && files.has('index.html') && files.has('changelog.html'), 'no manufactured Build entry')
  return value
}

function assertFileTree(files) {
  for (const name of files.keys()) {
    const pieces = safePath(name).split('/')
    for (let i = 1; i < pieces.length; i++)
      assert(!files.has(pieces.slice(0, i).join('/')), 'file/directory path conflict: ' + name)
  }
}

function makeList(files) {
  assertFileTree(files)
  return Buffer.from(sort(files.keys()).map((name) => sha256(files.get(name)) + '  ' + name + '\n').join(''), 'utf8')
}

function putString(b, start, size, value) {
  const bytes = Buffer.from(value, 'utf8')
  assert(bytes.length <= size, 'USTAR field too long')
  bytes.copy(b, start)
}

function putOctal(b, start, size, value) {
  assert(Number.isSafeInteger(value) && value >= 0, 'invalid USTAR number')
  const digits = value.toString(8)
  assert(digits.length < size, 'USTAR number out of range')
  putString(b, start, size, digits.padStart(size - 1, '0') + '\0')
}

function ustarName(path) {
  safePath(path)
  if (Buffer.byteLength(path) <= 100) return [path, '']
  for (let i = path.lastIndexOf('/'); i > 0; i = path.lastIndexOf('/', i - 1)) {
    if (Buffer.byteLength(path.slice(i + 1)) <= 100 && Buffer.byteLength(path.slice(0, i)) <= 155)
      return [path.slice(i + 1), path.slice(0, i)]
  }
  throw Error('path cannot be represented by USTAR: ' + path)
}

function checksum(header) {
  let sum = 0
  for (let i = 0; i < header.length; i++) sum += (i >= 148 && i < 156) ? 32 : header[i]
  return sum
}

function headerFor(path, size, at) {
  const [name, prefix] = ustarName(path)
  const h = Buffer.alloc(512)
  putString(h, 0, 100, name)
  putOctal(h, 100, 8, 0o644); putOctal(h, 108, 8, 0); putOctal(h, 116, 8, 0)
  putOctal(h, 124, 12, size); putOctal(h, 136, 12, Math.floor(Date.parse(at) / 1000))
  h.fill(32, 148, 156)
  h[156] = 48 // regular file only; directories are implied by paths
  putString(h, 257, 6, 'ustar\0'); putString(h, 263, 2, '00')
  putOctal(h, 329, 8, 0); putOctal(h, 337, 8, 0)
  putString(h, 345, 155, prefix)
  putString(h, 148, 8, checksum(h).toString(8).padStart(6, '0') + '\0 ')
  return h
}

function writeOriginal(file, files, at) {
  const fd = openSync(file, 'wx')
  try {
    for (const path of sort(files.keys())) {
      const b = files.get(path)
      writeFileSync(fd, headerFor(path, b.length, at))
      writeFileSync(fd, b)
      const padding = (512 - b.length % 512) % 512
      if (padding) writeFileSync(fd, Buffer.alloc(padding))
    }
    writeFileSync(fd, Buffer.alloc(1024))
  } finally { closeSync(fd) }
}

function readField(b) {
  const firstNull = b.indexOf(0)
  if (firstNull < 0) return utf8(b)
  assert(zero(b.subarray(firstNull)), 'invalid USTAR field padding')
  return utf8(b.subarray(0, firstNull))
}

function readOctal(b) {
  const m = /^([0-7]+)(?:\0| )*$/u.exec(utf8(b))
  assert(m, 'invalid USTAR octal field')
  const n = Number.parseInt(m[1], 8)
  assert(Number.isSafeInteger(n) && n >= 0, 'USTAR number out of range')
  return n
}

// Only the documented original format is accepted: regular USTAR files, no
// extension headers, hard/symbolic links, traversal or duplicate paths.
function parseOriginal(buf) {
  assert(buf.length >= 1024 && buf.length % 512 === 0, 'invalid original size')
  let p = 0
  const files = new Map()
  while (p + 512 <= buf.length) {
    const h = buf.subarray(p, p + 512)
    if (zero(h)) {
      eq(buf.length - p, 1024, 'extra/truncated archive end')
      assert(zero(buf.subarray(p)), 'invalid USTAR end')
      assertFileTree(files)
      return files
    }
    eq(utf8(h.subarray(257, 263)), 'ustar\0', 'wrong original format')
    eq(utf8(h.subarray(263, 265)), '00')
    eq(h[156], 48, 'non-regular original entry')
    eq(readOctal(h.subarray(100, 108)), 0o644, 'unexpected file mode')
    eq(readOctal(h.subarray(108, 116)), 0, 'unexpected owner')
    eq(readOctal(h.subarray(116, 124)), 0, 'unexpected group')
    assert(zero(h.subarray(157, 257)), 'unexpected USTAR link target')
    eq(readOctal(h.subarray(148, 156)), checksum(h), 'bad USTAR header checksum')
    const name = readField(h.subarray(0, 100)), prefix = readField(h.subarray(345, 500))
    assert(name, 'empty USTAR name')
    const path = safePath(prefix ? prefix + '/' + name : name)
    assert(!files.has(path), 'duplicate original path: ' + path)
    const size = readOctal(h.subarray(124, 136)), start = p + 512
    const end = start + size, next = end + (512 - size % 512) % 512
    assert(Number.isSafeInteger(next) && next <= buf.length - 1024, 'truncated original data')
    assert(zero(buf.subarray(end, next)), 'invalid USTAR file padding')
    files.set(path, buf.subarray(start, end))
    p = next
  }
  throw Error('missing original archive end')
}

function verifyFrozenEntries(files, expected) {
  const index = [...files].filter(([name]) => name.startsWith('1.0/'))
  eq(index.length, expected.size, 'wrong independent frozen output set')
  for (const [name, bytes] of index) {
    const original = name.slice(4)
    assert(expected.has(original), 'unexpected frozen output: ' + original)
    eq(sha256(bytes), expected.get(original), 'wrong frozen output bytes: ' + original)
  }
}

function sourceFacts(commit, ref) {
  assert(hex40(commit) && typeof ref === 'string' && ref.startsWith('refs/heads/'), 'invalid reviewed source identity')
  eq(gitText('rev-parse', commit + '^{commit}'), commit, 'reviewed Git object not present')
  return {
    repository: REPO, ref, commit,
    tree: gitText('rev-parse', commit + '^{tree}'),
    workflow: REPO + '/' + WF + '@' + ref, workflowCommit: commit,
    workflowBlob: gitText('rev-parse', commit + ':' + WF)
  }
}

function artifactName(run, attempt, commit) {
  return 'book-manufacture-' + run + '-' + attempt + '-' + commit
}

function readReceipt(directory) {
  assert(lstatSync(directory).isDirectory(), 'receipt is not a regular directory')
  eq(JSON.stringify(sort(readdirSync(directory))), JSON.stringify(sort([ARCHIVE, LIST, RECEIPT])), 'wrong receipt file set')
  const read = (name) => {
    const file = join(directory, name)
    assert(lstatSync(file).isFile(), 'not a regular receipt file: ' + name)
    return readFileSync(file)
  }
  const packageBytes = read(ARCHIVE), manifest = read(LIST), receipt = JSON.parse(utf8(read(RECEIPT)))
  return { packageBytes, manifest, receipt }
}

// 'expected' is derived independently from the authorized source, successful
// native workflow run/attempt and recorded original digests, never from this receipt.
function verifyOriginal(directory, expected, frozen) {
  const { packageBytes, manifest, receipt } = readReceipt(directory)
  eq(receipt.version, 1); eq(receipt.purpose, 'independent-manufacture-no-deployment')
  for (const [key, value] of Object.entries(expected.source)) eq(receipt.source[key], value, 'wrong source field: ' + key)
  eq(receipt.run.id, expected.run); eq(receipt.run.attempt, expected.attempt)
  eq(receipt.run.artifactName, artifactName(expected.run, expected.attempt, expected.source.commit))
  eq(receipt.runtime.node, 'v24.22.1'); eq(receipt.runtime.npm, '11.19.1')
  eq(receipt.frozen.tagObject, TAG); eq(receipt.frozen.authorSource, ORIGINAL)
  eq(receipt.frozen.distribution, DISTRIBUTION); eq(receipt.frozen.originalZipSha256, FROZEN_ZIP)
  eq(receipt.frozen.originalManifestSha256, FROZEN_LIST)
  eq(receipt.package.file, ARCHIVE); eq(receipt.package.bytes, packageBytes.length)
  eq(receipt.package.sha256, expected.packageSha256); eq(sha256(packageBytes), expected.packageSha256, 'wrong original package')
  eq(receipt.manifest.file, LIST); eq(receipt.manifest.bytes, manifest.length)
  eq(receipt.manifest.sha256, expected.manifestSha256); eq(sha256(manifest), expected.manifestSha256, 'wrong original expanded manifest')
  const files = parseOriginal(packageBytes)
  assert(files.size > 0, 'empty original')
  assert(makeList(files).equals(manifest), 'actual expanded files differ from original manifest')
  verifyFrozenEntries(files, frozen.expected)
  const build = actualBuild(files)
  eq(receipt.build.at, build.at); eq(receipt.build.label, build.label)
  eq(receipt.observedFiles, files.size)
  return { files, receipt }
}

function create(directory, reviewed, ref) {
  const e = process.env
  const source = sourceFacts(reviewed, ref)
  eq(e.GITHUB_EVENT_NAME, 'workflow_dispatch')
  eq(e.GITHUB_REPOSITORY, REPO); eq(e.GITHUB_REF, ref); eq(e.GITHUB_SHA, reviewed)
  eq(e.GITHUB_WORKFLOW_REF, source.workflow); eq(e.GITHUB_WORKFLOW_SHA, reviewed)
  eq(gitText('rev-parse', 'HEAD'), reviewed, 'checked out wrong source')
  eq(gitText('status', '--porcelain', '--untracked-files=all'), '', 'author source or untracked workspace changed')
  eq(process.version, 'v24.22.1')
  const npm = execFileSync('npm', ['--version'], { encoding: 'utf8', cwd: root }).trim()
  eq(npm, '11.19.1')
  const run = e.GITHUB_RUN_ID, attempt = e.GITHUB_RUN_ATTEMPT
  assert(positiveId(run) && positiveId(attempt), 'missing native run/attempt')
  const out = resolve(directory)
  const temp = realpathSync(e.RUNNER_TEMP)
  eq(realpathSync(dirname(out)), temp, 'wrong own output parent')
  eq(basename(out), 'book-manufacture-' + run + '-' + attempt, 'wrong own output directory')
  assert(!existsSync(out), 'existing output is not a new original')

  const two = readDist()
  const build = actualBuild(two)
  const frozen = frozenFacts()
  const files = new Map([...two, ...expandFrozen(frozen)])
  eq(files.size, two.size + FROZEN_FILES, 'frozen/2.0 path collision')
  const manifest = makeList(files)
  mkdirSync(out)
  writeOriginal(join(out, ARCHIVE), files, build.at)
  writeFileSync(join(out, LIST), manifest, { flag: 'wx' })
  const raw = readFileSync(join(out, ARCHIVE))
  const receipt = {
    version: 1, purpose: 'independent-manufacture-no-deployment',
    source, run: { id: run, attempt, artifactName: artifactName(run, attempt, reviewed) },
    runtime: { node: process.version, npm }, build,
    frozen: {
      tagObject: TAG, authorSource: ORIGINAL, distribution: DISTRIBUTION,
      originalZipSha256: FROZEN_ZIP, originalManifestSha256: FROZEN_LIST
    },
    package: { file: ARCHIVE, bytes: raw.length, sha256: sha256(raw) },
    manifest: { file: LIST, bytes: manifest.length, sha256: sha256(manifest) },
    observedFiles: files.size
  }
  writeFileSync(join(out, RECEIPT), JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' })
  // Producer checks exact generated bytes; downstream independence comes from
  // separately obtaining this original and real run/artifact expectations.
  verifyOriginal(out, {
    source, run, attempt,
    packageSha256: receipt.package.sha256, manifestSha256: receipt.manifest.sha256
  }, frozen)
  console.log(JSON.stringify(receipt, null, 2))
}

function api(endpoint) {
  return JSON.parse(utf8(execFileSync('gh', ['api', endpoint], {
    cwd: root, maxBuffer: 4 * 1024 * 1024
  })))
}

function requireSuccess(job, names) {
  assert(job && job.status === 'completed' && job.conclusion === 'success', 'actual required job did not succeed')
  for (const name of names) {
    const step = job.steps.filter((x) => x.name === name)
    eq(step.length, 1, 'missing/duplicate actual required step: ' + name)
    eq(step[0].status, 'completed'); eq(step[0].conclusion, 'success')
  }
}

function nativeArtifact(expected, id, platformSha) {
  assert(positiveId(id) && hex64(platformSha), 'explicit native artifact ID and recorded platform SHA are required')
  const base = 'repos/' + REPO + '/actions/'
  const run = api(base + 'runs/' + expected.run + '/attempts/' + expected.attempt)
  eq(String(run.id), expected.run); eq(String(run.run_attempt), expected.attempt)
  eq(run.path, WF); eq(run.event, 'workflow_dispatch')
  eq(run.head_sha, expected.source.commit)
  eq(run.head_branch, expected.source.ref.slice('refs/heads/'.length))
  eq(run.status, 'completed'); eq(run.conclusion, 'success')
  const jobs = api(base + 'runs/' + expected.run + '/attempts/' + expected.attempt + '/jobs?per_page=100')
  eq(jobs.total_count, jobs.jobs.length, 'actual job list incomplete')
  const guards = jobs.jobs.filter((x) => x.name === 'source')
  const manufacture = jobs.jobs.filter((x) => x.name === 'manufacture')
  eq(guards.length, 1); eq(manufacture.length, 1)
  requireSuccess(guards[0], ['Bind the reviewed dispatch (wrong source fails)'])
  requireSuccess(manufacture[0], [
    'Lock actual manufacture inputs', 'Make one fresh original from the approved source',
    'Upload the original package and receipt', 'Record the platform envelope identity'
  ])
  const artifact = api(base + 'artifacts/' + id)
  eq(String(artifact.id), id)
  eq(artifact.name, artifactName(expected.run, expected.attempt, expected.source.commit))
  eq(String(artifact.workflow_run.id), expected.run)
  eq(artifact.workflow_run.head_sha, expected.source.commit)
  eq(artifact.workflow_run.head_branch, expected.source.ref.slice('refs/heads/'.length))
  eq(artifact.expired, false, 'actual original expired')
  assert(artifact.size_in_bytes > 0, 'empty native artifact')
  eq(artifact.digest, 'sha256:' + platformSha, 'wrong platform archive identity')
  return { id, platformSha, started: manufacture[0].started_at, completed: manufacture[0].completed_at }
}

function verify(directory, reviewed, ref, run, attempt, originalSha, manifestSha, nativeId, platformSha) {
  assert(positiveId(run) && positiveId(attempt) && hex64(originalSha) && hex64(manifestSha), 'explicit independently obtained identity and digests are required')
  const expected = {
    source: sourceFacts(reviewed, ref), run, attempt,
    packageSha256: originalSha, manifestSha256: manifestSha
  }
  const native = nativeArtifact(expected, nativeId, platformSha)
  const { receipt } = verifyOriginal(resolve(directory), expected, frozenFacts())
  const started = Date.parse(native.started), completed = Date.parse(native.completed)
  const at = Date.parse(receipt.build.at)
  assert(Number.isFinite(started) && Number.isFinite(completed) && started <= completed, 'actual job clock range missing')
  // Native timestamps have second precision; the original Build has millisecond precision.
  assert(at >= started - 1000 && at <= completed + 1000, 'Build is outside the actual manufacture job time range')
  console.log(JSON.stringify({
    ...receipt, independentlyReadNativeArtifactId: native.id,
    nativePlatformArchiveSha256: native.platformSha,
    verification: 'actual native identity, original package and expanded content; no deployment or product acceptance'
  }, null, 2))
}

const [mode, ...args] = process.argv.slice(2)
if (mode === 'create' && args.length === 3) create(...args)
else if (mode === 'verify' && args.length === 9) verify(...args)
else throw Error('Usage: manufacture.mjs create <own-runner-directory> <reviewed-commit> <reviewed-ref> | verify <actual-receipt-directory> <reviewed-commit> <reviewed-ref> <run-id> <attempt> <original-sha256> <manifest-sha256> <artifact-id> <platform-archive-sha256-without-prefix>')
