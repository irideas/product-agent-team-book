import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { inspectRun } from '../../../scripts/run-boundary.mjs'

// Only a trusted, installed host can provide the actual independent authority.
// No production host is installed here. A selection is not permission or release.
const selections = new WeakMap()
const KINDS = new Set(['home', 'reading', 'lookup', 'changelog', 'public-asset'])
const LIMIT = 512
const MAX_FILE = 16 * 1024 * 1024
const MAX_TOTAL = 128 * 1024 * 1024
const sha = b => createHash('sha256').update(b).digest('hex')
const atom = v => typeof v === 'string' && v.length > 0 && v.length <= 256 && !/[\u0000-\u001f\u007f]/u.test(v)
const hash = v => typeof v === 'string' && /^[0-9a-f]{64}$/.test(v)
const keys = (o, k) => o !== null && typeof o === 'object' && !Array.isArray(o) &&
  Object.keys(o).sort().join('\n') === [...k].sort().join('\n')
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value==='object' ? Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])) : value
const equal = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b))
const validTime = v => typeof v === 'string' && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v
const segment = /^[a-z0-9][a-z0-9-]*$/
const reserved = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i
function stop(reason, status = 'UNKNOWN') { throw Object.assign(new Error(reason), { selectionStatus: status }) }
function check(value, reason, status) { if (!value) stop(reason, status) }

function validFile(file, kind) {
  if (!atom(file) || file.length > 160 || file.includes('\\') || !KINDS.has(kind)) return false
  const bits = file.split('/'), leaf = bits.at(-1), stem = leaf.slice(0, leaf.lastIndexOf('.'))
  if (!segment.test(stem) || reserved.test(leaf) || !bits.slice(0, -1).every(x => segment.test(x) && !reserved.test(x))) return false
  if (kind === 'public-asset') return bits[0] === 'public' && bits.length >= 2 && /\.(?:svg|png|jpe?g|webp|gif|avif|ico)$/.test(leaf)
  if (!leaf.endsWith('.md') || bits[0] === 'public') return false
  if (kind === 'home') return file === 'index.md'
  if (kind === 'changelog') return file === 'changelog.md'
  return bits.length >= 2 && file !== 'index.md' && file !== 'changelog.md'
}
function orderedUnique(items, fields) {
  check(Array.isArray(items) && items.length > 0 && items.length <= LIMIT, 'inventory-size-unresolved')
  const ids = new Set(), paths = new Set()
  for (const item of items) {
    check(keys(item, fields) && atom(item.id) && validFile(item.path, item.kind), 'invalid-inventory-item', 'REJECTED')
    check(!ids.has(item.id) && !paths.has(item.path), 'duplicate-inventory-item', 'REJECTED')
    ids.add(item.id); paths.add(item.path)
  }
  return [...items].sort((a, b) => a.path.localeCompare(b.path))
}
function authoritySnapshot(raw, request, binding, now) {
  check(keys(raw, ['expected', 'accepted', 'access', 'publication']), 'authority-unavailable')
  const { expected, accepted, access, publication } = raw
  // Independent actual records, not a request/JSON field accepted as a grant.
  const base = ['bookId', 'bookVersion', 'scope', 'sourceRef', 'sourceVersion', 'decisionRef', 'validFrom', 'validUntil', 'state', 'items']
  const actionFields=['actor','workId','runId','purpose']
  for (const e of [expected, accepted, access, publication]) {
    const action=e===access||e===publication
    check(keys(e, action?[...base,...actionFields]:base) && (!action||actionFields.every(k=>e[k]===binding[k])) && e.bookId === request.bookId && e.bookVersion === request.bookVersion &&
      e.scope === 'whole-book' && atom(e.sourceRef) && atom(e.sourceVersion) && atom(e.decisionRef) &&
      validTime(e.validFrom) && validTime(e.validUntil) && Date.parse(e.validFrom) <= now && now < Date.parse(e.validUntil),
    'authority-identity-scope-or-time-unresolved')
  }
  check(expected.state === 'COMPLETE_REQUIRED_SET' && accepted.state === 'ACCEPTED_COMPLETE' &&
    access.state === 'AUTHORIZED_EXACT_SOURCE_READ' && publication.state === 'AUTHORIZED_PUBLIC_SOURCE_USE', 'whole-book-acceptance-or-access-or-public-use-unresolved')
  check(new Set([expected.decisionRef, accepted.decisionRef, access.decisionRef, publication.decisionRef]).size === 4,
    'independent-decision-records-unresolved')
  const e = orderedUnique(expected.items, ['id', 'path', 'kind'])
  const a = orderedUnique(accepted.items, ['id', 'path', 'kind', 'sourceVersion', 'bytes', 'sha256', 'acceptanceRef'])
  const r = orderedUnique(access.items, ['id', 'path', 'kind', 'sourceVersion', 'sha256', 'permissionRef'])
  const p = orderedUnique(publication.items, ['id', 'path', 'kind', 'sourceVersion', 'sha256', 'permissionRef'])
  check(e.filter(x => x.kind === 'home').length === 1 && e.filter(x => x.kind === 'changelog').length === 1 &&
    e.some(x => x.kind === 'reading') && e.some(x => x.kind === 'lookup') &&
    e.some(x => x.kind === 'public-asset' && x.path === 'public/mark.svg'), 'required-reading-surface-incomplete')
  check(e.length === a.length && e.length === r.length && e.length === p.length, 'whole-book-inventory-incomplete')
  let total = 0
  for (let i = 0; i < e.length; i++) {
    const [x, y, read, z] = [e[i], a[i], r[i], p[i]]
    check(x.id === y.id && x.id === read.id && x.id === z.id && x.path === y.path && x.path === read.path && x.path === z.path &&
      x.kind === y.kind && x.kind === read.kind && x.kind === z.kind && atom(y.sourceVersion) && y.sourceVersion === read.sourceVersion && y.sourceVersion === z.sourceVersion &&
      hash(y.sha256) && y.sha256 === read.sha256 && y.sha256 === z.sha256 && atom(y.acceptanceRef) && atom(read.permissionRef) && atom(z.permissionRef) && read.permissionRef!==z.permissionRef,
      'accepted-read-public-inventory-binding-unresolved')
    check(Number.isSafeInteger(y.bytes) && y.bytes > 0 && y.bytes <= MAX_FILE, 'artifact-size-unresolved')
    total += y.bytes
  }
  check(total <= MAX_TOTAL, 'projection-size-limit')
  return { expected: { ...expected, items: e }, accepted: { ...accepted, items: a },
    access: { ...access, items: r }, publication: { ...publication, items: p } }
}

// This verifies the actual controlled projection; it does not discover or copy
// book sources. The host must create it under a current authorized A run.
function directories(entries) {
  const result = new Map([['', new Set()]])
  for (const { path: file } of entries) {
    const parts = file.split('/')
    for (let i = 0; i < parts.length; i++) {
      const d = parts.slice(0, i).join('/')
      if (!result.has(d)) result.set(d, new Set())
      result.get(d).add(parts[i])
    }
  }
  return result
}
const samePath = (a, b) => process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b
function actualAttributes(filenames) {
  // A's run-root binding does not itself inspect descendants. Check the actual
  // Windows reparse bit for each visited node before descending or opening.
  check(process.platform === 'win32' && process.env.SystemRoot, 'host-physical-attributes-unavailable')
  const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe')
  const data = Buffer.from(JSON.stringify(filenames), 'utf8').toString('base64')
  const command = '[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);$ErrorActionPreference="Stop";' +
    '$ps=([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String("' + data + '"))|ConvertFrom-Json);' +
    '$r=@(foreach($p in $ps){$i=Get-Item -LiteralPath $p -Force;[pscustomobject]@{path=$i.FullName;reparse=[bool]($i.Attributes-band[IO.FileAttributes]::ReparsePoint);directory=[bool]$i.PSIsContainer}});ConvertTo-Json -InputObject $r -Compress'
  const out = spawnSync(exe, ['-NoLogo','-NoProfile','-NonInteractive','-EncodedCommand',Buffer.from(command,'utf16le').toString('base64')],
    { encoding:'utf8', windowsHide:true, timeout:15000, maxBuffer:65536 })
  check(!out.error && out.status === 0, 'host-physical-attributes-unavailable')
  let records
  try { records = JSON.parse(out.stdout) } catch { stop('host-physical-attributes-unavailable') }
  check(Array.isArray(records)&&records.length===filenames.length,'host-physical-attributes-unavailable')
  return records.map((record,i)=>{
    check(typeof record?.directory === 'boolean' && typeof record?.reparse === 'boolean' &&
      typeof record.path === 'string' && samePath(record.path, filenames[i]), 'physical-path-unresolved')
    check(!record.reparse, 'projection-reparse-point', 'REJECTED')
    return record
  })
}
function observation(s, directory) {
  const positiveBigInt = x => typeof x === 'bigint' && x > 0n
  // Undefined, strings, number-valued Stats, zero and negative placeholders
  // are not physical identities. Validate before converting to a comparison key.
  check(positiveBigInt(s?.dev) && positiveBigInt(s?.ino) && positiveBigInt(s?.nlink) && !s.isSymbolicLink() &&
    (directory ? s.isDirectory() : s.isFile() && s.nlink === 1n &&
      typeof s.size === 'bigint' && s.size >= 0n && positiveBigInt(s.mtimeNs) && positiveBigInt(s.ctimeNs)),
    'projection-physical-identity-unresolved')
  return [String(s.dev), String(s.ino), String(s.nlink), ...(directory ? [] : [String(s.size),String(s.mtimeNs),String(s.ctimeNs)])]
}
function physical(filename, directory, verifyHost=true) {
  const before = observation(fs.lstatSync(filename,{bigint:true}), directory)
  if(verifyHost)check(actualAttributes([filename])[0].directory===directory,'projection-physical-identity-unresolved')
  check(samePath(fs.realpathSync.native(filename), filename), 'projection-physical-identity-unresolved')
  check(equal(before, observation(fs.lstatSync(filename,{bigint:true}), directory)), 'projection-physical-drift')
  return before
}
function validateStaticMarkdown(bytes) {
  let source
  try { source = new TextDecoder('utf-8',{fatal:true}).decode(bytes) } catch { stop('markdown-encoding-invalid','REJECTED') }
  check(!bytes.subarray(0,3).equals(Buffer.from([239,187,191])) && !source.includes('\u0000') &&
    !/^(?:---|\+\+\+)\s*(?:\r?\n|$)/.test(source) && !source.startsWith('__VP_PARAMS_START'),
    'unsupported-markdown-representation','REJECTED')
  // The first supported manuscript dialect is plain, static Markdown. Native
  // include/snippet/HTML/attrs are disabled independently in the config.
  // Code fences are literal examples; do not interpret their contents.
  let fence = null
  for (const line of source.split(/\r?\n/)) {
    if (fence) {
      if (new RegExp('^ {0,3}'+fence.char+'{'+fence.length+',}\\s*$').test(line)) fence = null
      continue
    }
    const opening = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(line)
    if (opening) {
      check(/^\s*[a-zA-Z0-9+-]*\s*$/.test(opening[2]), 'unsupported-code-fence-directive','REJECTED')
      fence = {char:opening[1][0],length:opening[1].length}
      continue
    }
    // Native Vue/SFC and raw markup are outside this first source contract,
    // including directives that would otherwise fetch a local file.
    check(!/<(?:[A-Za-z!/?]|<)|\{\{|(?:^|\s)<<<|<!--/u.test(line),
      'unsupported-markdown-directive','REJECTED')
  }
  check(fence === null, 'unclosed-code-fence','REJECTED')
}
function inspectProjection(runContext, entries, validUntil) {
  const stillInWindow=()=>check(Date.now()<validUntil,'source-access-window-expired')
  stillInWindow()
  const run = inspectRun(runContext)
  check(run.outcome === 'observed' && run.children.some(x => x.name === 'source-projection' && x.kind === 'directory'),
    'authorized-projection-not-materialized')
  const root = path.join(run.run,'source-projection')
  const dirs = directories(entries)
  const observed = new Map()
  // Complete exact directory names first: unknown children never get opened,
  // hashed, followed, or read. Only inspect the legally designated projection.
  for (const [dir, names] of dirs) {
    stillInWindow()
    const filename = path.join(root,...dir.split('/').filter(Boolean))
    const chain = dir.split('/').filter(Boolean)
    for (let i=0;i<chain.length;i++) {
      const ancestor = chain.slice(0,i).join('/')
      if (observed.has(ancestor)) check(equal(observed.get(ancestor), physical(path.join(root,...chain.slice(0,i)),true,false)), 'projection-parent-drift')
    }
    const identity = physical(filename,true)
    const actual = fs.readdirSync(filename).sort()
    check(equal(actual,[...names].sort()), 'projection-inventory-not-exact','REJECTED')
    check(equal(identity,physical(filename,true,false)), 'projection-directory-drift')
    observed.set(dir,identity)
  }
  const paths=entries.map(x=>path.join(root,...x.path.split('/')))
  // All parents were individually verified before querying their exact leaves.
  // One bounded host batch per 24 paths avoids a process per byte read.
  function leafAttributes(){for(let i=0;i<paths.length;i+=24)check(actualAttributes(paths.slice(i,i+24)).every(x=>!x.directory),'projection-leaf-kind-unknown')}
  stillInWindow();leafAttributes()
  const files = []
  for (const entry of entries) {
    stillInWindow()
    const bits = entry.path.split('/'), filename = path.join(root,...bits)
    for (let i=0;i<bits.length;i++) {
      const dir = bits.slice(0,i).join('/')
      check(equal(observed.get(dir),physical(path.join(root,...bits.slice(0,i)),true,false)), 'projection-parent-drift')
    }
    const identity = physical(filename,false,false)
    check(identity[3] === String(entry.bytes), 'projection-byte-size-mismatch','REJECTED')
    stillInWindow()
    const fd = fs.openSync(filename,'r')
    let bytes
    try {
      check(equal(identity,observation(fs.fstatSync(fd,{bigint:true}),false)), 'projection-open-identity-drift')
      bytes = Buffer.alloc(entry.bytes)
      let offset=0
      while(offset<bytes.length){const n=fs.readSync(fd,bytes,offset,bytes.length-offset,null);if(!n)break;offset+=n}
      check(offset===bytes.length && equal(identity,observation(fs.fstatSync(fd,{bigint:true}),false)),
        'projection-read-drift')
    } finally { fs.closeSync(fd) }
    check(equal(identity,physical(filename,false,false)) && sha(bytes)===entry.sha256, 'projection-source-digest-or-identity-mismatch','REJECTED')
    if(entry.kind!=='public-asset') validateStaticMarkdown(bytes)
    files.push({path:entry.path,identity,bytes:entry.bytes,sha256:entry.sha256})
  }
  for(const [dir,names] of dirs){
    const filename=path.join(root,...dir.split('/').filter(Boolean))
    check(equal(observed.get(dir),physical(filename,true)) && equal(fs.readdirSync(filename).sort(),[...names].sort()),
      'projection-inventory-drift')
  }
  leafAttributes()
  for(const file of files)check(equal(file.identity,physical(path.join(root,...file.path.split('/')),false,false)),'projection-leaf-drift')
  const end=inspectRun(runContext)
  check(end.run===run.run && end.manifestSha256===run.manifestSha256,'projection-run-binding-drift')
  return {root,manifestSha256:run.manifestSha256,directories:[...observed],files}
}

function exclusions(entries) {
  const out = ['public/**','**/.*','**/.*/**','**/node_modules/**','**/*.paths.*','**/*.data.*','**/config.*']
  for (const [dir,names] of directories(entries)) {
    if (dir==='public'||dir.startsWith('public/')) continue
    // All permitted names have an explicitly constrained grammar. A native
    // ignore pattern rejects any other basename at each reachable level.
    const prefix=dir ? dir+'/' : ''
    const complement=prefix+'!('+[...names].sort().join('|')+')'
    out.push(complement,complement+'/**')
  }
  return out
}

// No manifest parser, file selection, or permission is accepted from callers.
// resolveAuthority is an explicit trusted host port; a real host is not
// installed, and arbitrary JavaScript is outside this cooperative boundary.
export function createBookSourceSelector({ resolveAuthority, runContext }) {
  if(typeof resolveAuthority!=='function'||!runContext) throw new TypeError('Trusted authority port and actual run context required')
  const ctx=structuredClone(runContext)
  async function obtain(request) {
    const binding={actor:ctx.responsible,workId:ctx.workId,runId:ctx.runId,purpose:request.purpose}
    check(Object.values(binding).every(atom),'actual-selection-actor-or-run-unresolved')
    const raw=await resolveAuthority(Object.freeze({...request,...binding}))
    return authoritySnapshot(raw,request,binding,Date.now())
  }
  async function prepare(request) {
    try {
      check(keys(request,['bookId','bookVersion','purpose'])&&atom(request.bookId)&&atom(request.bookVersion)&&
        request.purpose==='prepare-accepted-book-source','invalid-source-request','REJECTED')
      request=structuredClone(request)
      const before=await obtain(request)
      const validUntil=Math.min(...Object.values(before).map(x=>Date.parse(x.validUntil)))
      const actual=inspectProjection(ctx,before.accepted.items,validUntil)
      const after=await obtain(request)
      check(equal(before,after),'source-authority-drift')
      return {request:{...request},authority:before,actual,
        plan:{srcDir:actual.root,publicDir:path.join(actual.root,'public'),srcExclude:exclusions(before.accepted.items),
          reading:before.accepted.items.filter(x=>x.kind==='reading').map(x=>x.path),
          lookup:before.accepted.items.filter(x=>x.kind==='lookup').map(x=>x.path),
          pages:before.accepted.items.filter(x=>x.kind!=='public-asset').map(x=>x.path),
          assets:before.accepted.items.filter(x=>x.kind==='public-asset').map(x=>x.path)}}
    }catch(error){return {failure:{status:error.selectionStatus??'UNKNOWN',reason:error.selectionStatus?error.message:'source-observation-unresolved',
      authorizationVerifiedByTool:false}}}
  }
  return async request=>{
    const result=await prepare(request)
    if(result.failure)return Object.freeze(result.failure)
    const handle=Object.freeze({status:'READY',authorizationVerifiedByTool:false})
    selections.set(handle,{...result,prepare})
    return handle
  }
}

export async function requireBookSourceSelection(handle) {
  const stored=selections.get(handle)
  check(stored,'No accepted new book source: verified source selection required.')
  const actual=await stored.prepare(stored.request)
  check(!actual.failure&&equal(stored.authority,actual.authority)&&equal(stored.actual,actual.actual),
    'accepted-book-selection-no-longer-current')
  return structuredClone(stored.plan)
}

// A renderer-side control, separate from permission and physical selection.
// Only exact selected local pages/assets are reachable through manuscript links.
export function checkBookReference(plan, from, value, image=false) {
  check(plan.pages.includes(from)&&typeof value==='string'&&value.length>0&&!/[\u0000-\u0020\\]/u.test(value),
    'invalid-book-reference','REJECTED')
  if(value.startsWith('#')){check(!image,'invalid-image-reference','REJECTED');return}
  if(/^https:\/\//i.test(value)){check(!image,'remote-image-not-selected','REJECTED');return}
  check(!/^[a-z][a-z0-9+.-]*:|^\/\//i.test(value),'unsupported-reference-scheme','REJECTED')
  const raw=value.split(/[?#]/)[0]
  check(raw&&!raw.includes('%')&&/^[a-z0-9./-]+$/.test(raw),'ambiguous-local-reference','REJECTED')
  const parts=raw.startsWith('/')?[]:from.split('/').slice(0,-1)
  for(const item of raw.split('/').filter(Boolean)){
    if(item==='.')continue
    if(item==='..'){check(parts.length>0,'reference-outside-book','REJECTED');parts.pop()}
    else parts.push(item)
  }
  let dest=parts.join('/')
  if(image){check(raw.startsWith('/')&&plan.assets.includes('public/'+dest),'unselected-book-image','REJECTED');return}
  if(plan.assets.includes('public/'+dest)&&raw.startsWith('/'))return
  if(raw.endsWith('/'))dest=dest?dest+'/index.md':'index.md'
  else if(dest.endsWith('.html'))dest=dest.slice(0,-5)+'.md'
  else if(!dest.endsWith('.md'))dest+='.md'
  check(plan.pages.includes(dest),'unselected-book-page','REJECTED')
}

export function installBookReferenceGuard(md,plan) {
  md.core.ruler.after('inline','accepted-book-reference-scope',state=>{
    const from=state.env.relativePath
    function walk(tokens){for(const token of tokens??[]){
      if(token.type==='link_open')checkBookReference(plan,from,token.attrGet('href'))
      if(token.type==='image')checkBookReference(plan,from,token.attrGet('src'),true)
      if(token.type==='html_block'||token.type==='html_inline')stop('raw-markup-not-selected','REJECTED')
      if(token.type==='text'&&token.content.includes('{{'))stop('vue-expression-not-selected','REJECTED')
      if(token.children)walk(token.children)
    }}
    walk(state.tokens)
  })
}
