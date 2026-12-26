// Exact Pages preparation and separately authorized manual release/restore.
// Preparation has no Pages permission, OIDC or deployment call. No mode rebuilds.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { inflateRawSync } from 'node:zlib'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, chmodSync } from 'node:fs'
import { resolve, join, dirname } from 'node:path'

const repo = 'irideas/product-agent-team-book'
const wf = '.github/workflows/pages.yml'
const buildWf = '.github/workflows/build.yml'
const legacy = {
  source: '5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19',
  ref: 'refs/heads/main', run: '51490979667', attempt: '1',
  id: '17728932860',
  platform: 'a41ea3589337d323f570f14b625eb21df177105f41f37cc731720282d6e016a7',
  label: '2026.12.24 10:23', at: '2026-12-24T02:23:49.413Z',
  manifest: '2e3d1f768140fd30d30ad0722423324bea8372c353d6f085ae5311bb1ebca3d3',
  tarSha: '42880218d8d30e4cc4246ba29e94c4d016987a0f1a6e96ef2e38846de663b988',
}
const distribution = '4aa21aa4f42780fff1c5b1c9256879fa6d32e909'
const frozenList = '33290c82017a9dfdaf212415985b54a2ab1afc8d3504f350a096496803f7aa2f'
const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 })
const utf8 = b => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(b)
const sha = b => createHash('sha256').update(b).digest('hex')
const eq = (a,b,m) => assert.equal(a,b,m)
const hash = /^[0-9a-f]{64}$/
const commit = /^[a-f0-9]{40}$/
const id = /^[1-9][0-9]*$/
const maxBytes = 512 * 1024 * 1024 // bounded for these observed ~52MB originals; larger inputs need explicit review
const env = process.env
const base = 'repos/' + repo + '/actions/'
const api = (endpoint,raw=false) => {
  const bytes = execFileSync('gh',['api',endpoint],{maxBuffer:maxBytes})
  return raw ? bytes : JSON.parse(utf8(bytes))
}
function expected() {
  const e = {
    kind:env.ORIGINAL_KIND, source:env.ORIGINAL_SOURCE_SHA, ref:env.ORIGINAL_SOURCE_REF,
    run:env.ORIGINAL_RUN, attempt:env.ORIGINAL_ATTEMPT, id:env.ORIGINAL_ARTIFACT,
    platform:env.ORIGINAL_PLATFORM_SHA, tar:env.ORIGINAL_TAR_SHA || '',
    manifest:env.ORIGINAL_MANIFEST_SHA
  }
  assert(['manufacture','legacy-r26'].includes(e.kind))
  assert(commit.test(e.source) && /^refs\/heads\/[A-Za-z0-9._/-]+$/.test(e.ref))
  assert([e.run,e.attempt,e.id].every(x=>id.test(x)) && hash.test(e.platform) && hash.test(e.manifest))
  if(e.kind==='manufacture') assert(hash.test(e.tar),'independent original package hash required')
  else {
    for(const k of ['source','ref','run','attempt','id','platform','manifest']) eq(e[k],legacy[k],'not the independently accepted R26')
    eq(e.tar,'','old native archive identity differs from inner tar')
  }
  return e
}
function dispatch() {
  eq(env.GITHUB_EVENT_NAME,'workflow_dispatch')
  eq(env.GITHUB_REPOSITORY,repo)
  assert(commit.test(env.DISPATCH_SHA) && /^refs\/heads\/[A-Za-z0-9._/-]+$/.test(env.DISPATCH_REF))
  eq(env.GITHUB_WORKFLOW_SHA,env.DISPATCH_SHA)
  eq(env.GITHUB_SHA,env.DISPATCH_SHA); eq(env.GITHUB_REF,env.DISPATCH_REF)
  eq(env.GITHUB_WORKFLOW_REF,repo+'/'+wf+'@'+env.DISPATCH_REF)
  eq(utf8(git('rev-parse','HEAD')).trim(),env.DISPATCH_SHA)
  assert(id.test(env.GITHUB_RUN_ID) && id.test(env.GITHUB_RUN_ATTEMPT))
  assert(env.RUNNER_TEMP && env.GITHUB_STEP_SUMMARY)
  return join(env.RUNNER_TEMP,'book-pages-'+env.GITHUB_RUN_ID+'-'+env.GITHUB_RUN_ATTEMPT)
}
function runAndArtifact(e,name,workflow=buildWf) {
  const r=api(base+'runs/'+e.run+'/attempts/'+e.attempt)
  eq(String(r.id),e.run); eq(String(r.run_attempt),e.attempt)
  eq(r.path,workflow); eq(r.event,'workflow_dispatch')
  eq(r.head_sha,e.source); eq(r.head_branch,e.ref.slice('refs/heads/'.length))
  eq(r.head_repository.full_name,repo); eq(r.status,'completed'); eq(r.conclusion,'success')
  const a=api(base+'artifacts/'+e.id)
  eq(String(a.id),e.id); eq(a.name,name); eq(a.expired,false,'artifact expired')
  eq(String(a.workflow_run.id),e.run); eq(a.workflow_run.head_sha,e.source)
  eq(a.workflow_run.head_branch,r.head_branch); eq(a.workflow_run.repository_id,r.repository.id)
  eq(a.digest,'sha256:'+e.platform); assert(a.size_in_bytes>0)
  return {r,a}
}
function nativeArchive(artifactId,platform) {
  assert(id.test(artifactId) && hash.test(platform))
  const raw=api(base+'artifacts/'+artifactId+'/zip',true)
  eq(sha(raw),platform,'native ZIP byte digest mismatch')
  return raw
}
// Only the independently identified native ZIP can enter. Read central directory,
// whitelist those exact members; never extract arbitrary paths or links.
function unzip(raw,names) {
  let end=-1
  for(let p=raw.length-22;p>=Math.max(0,raw.length-65557);p--) {
    if(raw.readUInt32LE(p)===0x06054b50 && p+22+raw.readUInt16LE(p+20)===raw.length){end=p;break}
  }
  assert(end>=0,'ZIP end absent')
  eq(raw.readUInt16LE(end+4),0); eq(raw.readUInt16LE(end+6),0)
  const count=raw.readUInt16LE(end+10), start=raw.readUInt32LE(end+16)
  eq(count,raw.readUInt16LE(end+8)); eq(count,names.length)
  eq(start+raw.readUInt32LE(end+12),end)
  let p=start,total=0
  const entries=new Map(),spans=[]
  for(let i=0;i<count;i++){
    assert(p+46<=end);eq(raw.readUInt32LE(p),0x02014b50)
    const flags=raw.readUInt16LE(p+8), method=raw.readUInt16LE(p+10)
    assert((flags & ~(0x800|8|6))===0 && [0,8].includes(method),'unsupported ZIP flags or compression')
    const crc=raw.readUInt32LE(p+16), size=raw.readUInt32LE(p+20), expanded=raw.readUInt32LE(p+24)
    const n=raw.readUInt16LE(p+28), extra=raw.readUInt16LE(p+30), comment=raw.readUInt16LE(p+32)
    eq(raw.readUInt16LE(p+34),0)
    const type=(raw.readUInt32LE(p+38)>>>16)&0xf000
    assert(type===0 || type===0x8000,'ZIP nonregular member')
    const offset=raw.readUInt32LE(p+42)
    assert(p+46+n+extra+comment<=end && offset+30<=start)
    const path=utf8(raw.subarray(p+46,p+46+n))
    assert(names.includes(path) && !entries.has(path),'unexpected/duplicate ZIP path '+path)
    eq(raw.readUInt32LE(offset),0x04034b50); eq(raw.readUInt16LE(offset+6),flags); eq(raw.readUInt16LE(offset+8),method)
    const localName=raw.readUInt16LE(offset+26)
    eq(localName,n); eq(utf8(raw.subarray(offset+30,offset+30+n)),path)
    const begin=offset+30+n+raw.readUInt16LE(offset+28)
    assert(begin+size<=start)
    if(!(flags&8)){eq(raw.readUInt32LE(offset+14),crc);eq(raw.readUInt32LE(offset+18),size);eq(raw.readUInt32LE(offset+22),expanded)}
    total+=expanded; assert(total<=maxBytes,'bounded expanded ZIP size exceeded')
    const data=raw.subarray(begin,begin+size)
    const bytes=method===0?data:inflateRawSync(data,{maxOutputLength:Math.max(1,expanded)})
    eq(bytes.length,expanded)
    entries.set(path,bytes);spans.push([offset,begin+size])
    p+=46+n+extra+comment
  }
  eq(p,end);eq(entries.size,names.length)
  spans.sort((a,b)=>a[0]-b[0])
  for(let i=1;i<spans.length;i++)assert(spans[i-1][1]<=spans[i][0])
  return entries
}
const zero=b=>b.every(x=>x===0)
function field(b){const n=b.indexOf(0);return utf8(n<0?b:b.subarray(0,n))}
function oct(b){const s=field(b).trim();assert(/^[0-7]+$/.test(s));return Number.parseInt(s,8)}
function pathOf(raw,dir){
  const name=raw.replace(/^\.\//,'').replace(dir?/\/$/:/$^/,'')
  if(dir&&(raw==='.'||raw==='./'))return ''
  assert(/^[\w@.-]+(?:\/[\w@.-]+)*$/.test(name)&&name.split('/').every(p=>!p.startsWith('.')),'unsafe tar path '+raw)
  return name
}
// Historic GNU ustar permits actual directory entries and ./ prefixes;
// normalize only these, reject duplicate normalized paths and file/directory conflicts.
function tarFiles(bytes,strictTransport=false){
  const files=new Map(),dirs=new Set()
  let p=0
  for(;p+512<=bytes.length;){
    const h=bytes.subarray(p,p+512);if(zero(h))break
    const check=h.reduce((s,b,i)=>s+(i>=148&&i<156?32:b),0)
    eq(check,oct(h.subarray(148,156)),'tar header checksum')
    eq(field(h.subarray(257,263)),'ustar')
    const type=h[156], dir=type===53
    assert(dir||type===48||type===0,'nonregular tar member')
    assert(zero(h.subarray(157,257)),'tar linkname not empty')
    const pref=field(h.subarray(345,500)), short=field(h.subarray(0,100))
    const raw=pref?pref+'/'+short:short
    if(strictTransport){
      assert(raw.startsWith('./'),'Pages transport member requires raw ./ prefix')
      assert(!raw.includes('..'),'Pages transport member must not contain ..')
      eq(oct(h.subarray(100,108)),dir?0o755:0o644,'wrong transport member mode')
      if(dir)assert(raw.endsWith('/'),'transport directory lacks trailing slash')
    }
    const name=pathOf(raw,dir)
    assert(!files.has(name)&&!dirs.has(name),'duplicate normalized tar path')
    const size=oct(h.subarray(124,136)), start=p+512
    assert(Number.isSafeInteger(size)&&size>=0&&start+size<=bytes.length)
    if(dir){eq(size,0);dirs.add(name)}else files.set(name,bytes.subarray(start,start+size))
    p=start+Math.ceil(size/512)*512
    if(strictTransport)assert(p<=bytes.length&&zero(bytes.subarray(start+size,p)),'nonzero or missing transport padding')
  }
  assert(p+1024<=bytes.length&&zero(bytes.subarray(p)),'tar trailing members or absent end')
  assert(files.has('index.html'),'no actual root entry')
  for(const name of [...files.keys(),...dirs]){
    const parts=name.split('/')
    for(let i=1;i<parts.length;i++)assert(!files.has(parts.slice(0,i).join('/')),'tar file/directory conflict')
  }
  if(strictTransport){
    const expectedDirs=new Set([''])
    for(const name of files.keys()){
      const parts=name.split('/')
      for(let i=1;i<parts.length;i++)expectedDirs.add(parts.slice(0,i).join('/'))
    }
    assert.deepEqual([...dirs].sort(),[...expectedDirs].sort(),'transport root/parent directory set differs')
  }
  return files
}
function listing(files){
  return Buffer.from([...files.keys()].sort().map(p=>sha(files.get(p))+'  '+p+'\n').join(''))
}
function oldBuild(files,e){
  const txt=utf8(files.get('lookup/changes.html'))
  const m=txt.match(/class="build-record"><strong>Build <time datetime="([^"]+)"/)
  assert(m,'missing genuine R26 publication marker')
  const at=m[1], d=new Date(at)
  eq(at,legacy.at)
  assert(Number.isFinite(d.getTime()))
  const sh=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d)
  const f=Object.fromEntries(sh.map(x=>[x.type,x.value]))
  const label=f.year+'.'+f.month+'.'+f.day+' '+f.hour+':'+f.minute
  eq(label,legacy.label)
  const home=utf8(files.get('index.html'))
  assert(home.includes('edition-build')&&home.includes('data-commit="'+e.source+'"')&&home.includes('<time datetime="'+at+'">'+label+'</time>'),'root Build identity absent')
  assert(txt.includes('/commit/'+e.source)&&txt.includes('<time datetime="'+at+'">'+label+'</time>'),'old original publication identity absent')
  // R26 HTML embeds source/Build, not run/attempt; native run identity was checked separately.
  return {at,label}
}
function oldDistributionComparison(files){
  eq(utf8(git('rev-parse','refs/remotes/origin/distribution/1.0')).trim(),distribution)
  const bytes=git('cat-file','blob',distribution+':SHA256SUMS')
  eq(sha(bytes),frozenList)
  const old= new Map(utf8(bytes).trimEnd().split('\n').map(l=>[l.slice(66),l.slice(0,64)]))
  eq(old.size,574)
  let same=0;const changed=[],missing=[],extra=[]
  for(const [p,h] of old){if(!files.has(p))missing.push(p);else if(sha(files.get(p))===h)same++;else changed.push(p)}
  for(const p of files.keys())if(!old.has(p))extra.push(p)
  return {distribution,manifest:frozenList,same,changed:changed.sort(),missing:missing.sort(),extra:extra.sort(),
    note:'R26 root original and later /1.0 adapted distribution are separate identities; differences require actual review, not substitution'}
}
function legacyJobs(e){
  const j=api(base+'runs/'+e.run+'/attempts/'+e.attempt+'/jobs?per_page=100')
  eq(j.total_count,j.jobs.length)
  const b=j.jobs.filter(x=>x.name==='build');eq(b.length,1);eq(b[0].conclusion,'success')
  for(const name of ['Build and verify the reviewed commit','Package only the verified site','Store the reviewed files without deploying','Identify this exact build']){
    const s=b[0].steps.filter(x=>x.name===name);eq(s.length,1);eq(s[0].conclusion,'success')
  }
  return b[0]
}
function verifyOriginal(e,dir){
  const name=e.kind==='manufacture'?'book-manufacture-'+e.run+'-'+e.attempt+'-'+e.source:'github-pages'
  runAndArtifact(e,name)
  const raw=nativeArchive(e.id,e.platform)
  if(e.kind==='legacy-r26'){
    const job=legacyJobs(e)
    const tar=unzip(raw,['artifact.tar']).get('artifact.tar'),files=tarFiles(tar)
    eq(sha(tar),legacy.tarSha,'wrong independently verified R26 inner original tar')
    eq(sha(listing(files)),e.manifest,'wrong independently recorded R26 manifest')
    const build=oldBuild(files,e), at=Date.parse(build.at), start=Date.parse(job.started_at), finish=Date.parse(job.completed_at)
    assert(Number.isFinite(start)&&Number.isFinite(finish)&&at>=start-1000&&at<=finish+1000,'old Build outside actual native job time')
    return {tar,build,count:files.size,comparison:oldDistributionComparison(files)}
  }
  const members=unzip(raw,['site.tar','SHA256SUMS','manufacture.json'])
  const archive=join(dir,'original')
  mkdirSync(archive)
  for(const [name,data] of members)writeFileSync(join(archive,name),data,{flag:'wx'})
  // Reuse the actual accepted #55 verifier instead of a second original-manufacture oracle.
  const result=execFileSync(process.execPath,['scripts/manufacture.mjs','verify',archive,e.source,e.ref,e.run,e.attempt,e.tar,e.manifest,e.id,e.platform],{cwd:root,maxBuffer:1024*1024})
  const receipt=JSON.parse(utf8(result))
  const tar=members.get('site.tar')
  eq(sha(tar),e.tar)
  const files=tarFiles(tar)
  assert(listing(files).equals(members.get('SHA256SUMS')))
  return {tar,build:receipt.build,count:files.size}
}
const mechanismPaths=new Set(['.github/workflows/pages.yml','scripts/pages.mjs','docs/design/publishing.md','docs/operations/publishing.md'])
function sourcePolicy(){
  const policy=env.SOURCE_POLICY||'current-exact'
  assert(['current-exact','mechanism-only','restore-original'].includes(policy),'invalid source policy')
  return policy
}
function continuity(e,mechanism,ref,policy,purpose){
  // This verifies the engineering constraint, not the actual business decision.
  assert(commit.test(mechanism))
  if(purpose==='restore')return // prior actually accepted root original has separate recovery rules
  if(e.kind==='legacy-r26'){
    eq(policy,'current-exact','legacy original does not use source continuity')
    eq(purpose,'prepare','legacy original is not a new publication')
    return
  }
  if(e.ref!=='refs/heads/main'){
    eq(purpose,'prepare','branch capability original is not a production original')
    eq(policy,'current-exact','branch capability cannot use formal mechanism-only continuity')
    return // authorized non-production original, verified by the existing exact #55 checks
  }
  eq(ref,'refs/heads/main','formal source needs actual main preparation')
  if(policy==='restore-original'){
    eq(purpose,'prepare','restore-original policy is forbidden for publish')
    eq(utf8(git('cat-file','-t',e.source)).trim(),'commit')
    return // the actual accepted historical original and current recovery authorization are distinct business evidence
  }
  if(policy==='current-exact'){
    eq(e.source,mechanism,'current exact formal original must match mechanism source')
    return
  }
  eq(policy,'mechanism-only')
  assert(e.source!==mechanism,'mechanism-only requires an actual different descendant; use current-exact for equal source')
  eq(utf8(git('cat-file','-t',e.source)).trim(),'commit')
  eq(utf8(git('cat-file','-t',mechanism)).trim(),'commit')
  try{git('merge-base','--is-ancestor',e.source,mechanism)}catch{
    throw Error('Original formal source is not an actual ancestor of the mechanism commit')
  }
  const delta=utf8(git('diff','--no-renames','--name-only','-z',e.source,mechanism,'--')).split('\0').filter(Boolean)
  assert(delta.length>0,'mechanism-only requires an actual mechanism delta')
  assert(delta.every(p=>mechanismPaths.has(p)),'mechanism-only continuity has changed non-mechanism paths')
}
function sameFiles(a,b){
  eq(a.size,b.size,'transport regular file count differs from original')
  for(const [path,bytes] of a)assert(b.has(path)&&bytes.equals(b.get(path)),'transport bytes differ: '+path)
}
function buildTransport(v,dir,e){
  const original=tarFiles(v.tar)
  eq(sha(listing(original)),e.manifest)
  const expanded=join(dir,'expanded'),dest=join(dir,'transport')
  mkdirSync(expanded,{mode:0o755});chmodSync(expanded,0o755)
  mkdirSync(dest)
  const dirs=new Set([expanded])
  for(const [path,bytes] of original){
    // tarFiles already normalized and rejected absolute/dot/traversal/links/duplicates.
    const file=join(expanded,...path.split('/')),parent=dirname(file)
    mkdirSync(parent,{recursive:true,mode:0o755})
    let p=parent
    while(!dirs.has(p)){chmodSync(p,0o755);dirs.add(p);p=dirname(p)}
    writeFileSync(file,bytes,{flag:'wx',mode:0o644});chmodSync(file,0o644)
  }
  const artifact=join(dest,'artifact.tar')
  // Existing GNU tar, exact historically successful Pages layout.
  execFileSync('tar',['--format=ustar','--owner=0','--group=0','--numeric-owner','-cf',artifact,'-C',expanded,'.'],{stdio:['ignore','pipe','pipe'],maxBuffer:maxBytes})
  const tar=readFileSync(artifact),files=tarFiles(tar,true)
  sameFiles(original,files);eq(sha(listing(files)),e.manifest)
  return sha(tar)
}
function prepare(){
  eq(env.PURPOSE,'prepare')
  const dir=dispatch(), e=expected(),policy=sourcePolicy()
  continuity(e,env.DISPATCH_SHA,env.DISPATCH_REF,policy,'prepare')
  assert(!existsSync(dir),'stale preparation directory')
  mkdirSync(dir)
  const v=verifyOriginal(e,dir)
  const record={purpose:'preparation without deployment',sourcePolicy:policy,original:e,originalTarSha256:sha(v.tar),
    expandedManifestSha256:e.manifest,build:v.build,fileCount:v.count,
    dispatch:{source:env.DISPATCH_SHA,ref:env.DISPATCH_REF,run:env.GITHUB_RUN_ID,attempt:env.GITHUB_RUN_ATTEMPT}}
  if(v.comparison)record.frozenComparison=v.comparison
  if(e.kind==='manufacture'){
    record.transportTarSha256=buildTransport(v,dir,e)
  }
  writeFileSync(join(dir,'prepared.json'),JSON.stringify(record),{flag:'wx'})
  console.log(JSON.stringify(record,null,2))
}
function transportBytes(transport,manifest){
  const a=api(base+'artifacts/'+transport.id)
  eq(String(a.id),transport.id);eq(a.name,'github-pages');eq(a.expired,false)
  eq(String(a.workflow_run.id),transport.run);eq(a.workflow_run.head_sha,transport.source)
  eq(a.workflow_run.head_branch,transport.ref.slice('refs/heads/'.length))
  eq(a.digest,'sha256:'+transport.platform)
  const tar=unzip(nativeArchive(transport.id,transport.platform),['artifact.tar']).get('artifact.tar')
  eq(sha(tar),transport.tarSha,'transport inner tar identity differs')
  const files=tarFiles(tar,true)
  eq(sha(listing(files)),manifest,'transport expanded manifest differs')
  return files
}
function record(){
  eq(env.PURPOSE,'prepare')
  const dir=dispatch(),e=expected()
  const prepared=JSON.parse(readFileSync(join(dir,'prepared.json'),'utf8'))
  assert.deepEqual(prepared.original,e)
  eq(prepared.sourcePolicy,sourcePolicy())
  if(e.kind==='manufacture'){
    const transport={source:env.DISPATCH_SHA,ref:env.DISPATCH_REF,run:env.GITHUB_RUN_ID,
      attempt:env.GITHUB_RUN_ATTEMPT,id:env.TRANSPORT_ID,platform:(env.TRANSPORT_PLATFORM_SHA||'').replace(/^sha256:/,''),tarSha:prepared.transportTarSha256}
    assert(id.test(transport.id)&&hash.test(transport.platform)&&hash.test(transport.tarSha))
    eq(sha(readFileSync(join(dir,'transport','artifact.tar'))),transport.tarSha)
    prepared.transport=transport
    prepared.transportNote='native upload action returned ID/digest; independent check-transport must retrieve actual archive after successful run'
  }else {
    assert(!env.TRANSPORT_ID&&!env.TRANSPORT_PLATFORM_SHA)
    prepared.transport={directExistingArtifact:e.id,note:'no replacement or deployment'}
  }
  writeFileSync(env.GITHUB_STEP_SUMMARY,'\n```json\n'+JSON.stringify(prepared,null,2)+'\n```\n',{flag:'a'})
  console.log(JSON.stringify(prepared,null,2))
  if(e.kind==='manufacture') console.log('PAGES_PREPARATION_IDENTITY '+JSON.stringify({sourcePolicy:prepared.sourcePolicy,original:prepared.original,transport:prepared.transport,dispatch:prepared.dispatch,originalTarSha256:prepared.originalTarSha256,expandedManifestSha256:prepared.expandedManifestSha256,build:prepared.build}))
  rmSync(dir,{recursive:true,force:false}) // only this runner's unique actual preparation directory
}
function checkLegacy(){
  const e=expected();eq(e.kind,'legacy-r26')
  const dir=resolve(env.VERIFY_OWN_DIRECTORY||'')
  assert(env.VERIFY_OWN_DIRECTORY&&!existsSync(dir),'explicit fresh owned verification directory required')
  mkdirSync(dir)
  try{
    const v=verifyOriginal(e,dir)
    console.log(JSON.stringify({original:e,originalTarSha256:sha(v.tar),manifest:e.manifest,build:v.build,fileCount:v.count,frozenComparison:v.comparison,
      result:'actual accepted R26 original verified; not current restoration authorization'},null,2))
  }finally{rmSync(dir,{recursive:true,force:false})}
}
function transportExpected(){
  const t={source:env.PREPARE_SOURCE_SHA,ref:env.PREPARE_SOURCE_REF,run:env.PREPARE_RUN,
    attempt:env.PREPARE_ATTEMPT,id:env.TRANSPORT_ID,platform:env.TRANSPORT_PLATFORM_SHA,tarSha:env.TRANSPORT_TAR_SHA}
  assert(commit.test(t.source)&&/^refs\/heads\/[A-Za-z0-9._/-]+$/.test(t.ref))
  assert([t.run,t.attempt,t.id].every(x=>id.test(x))&&hash.test(t.platform)&&hash.test(t.tarSha))
  return t
}
function validateTransport(e,transport,dir){
  eq(e.kind,'manufacture')
  const {r}=runAndArtifact(transport,'github-pages',wf)
  const jobs=api(base+'runs/'+r.id+'/attempts/'+transport.attempt+'/jobs?per_page=100')
  eq(jobs.total_count,jobs.jobs.length)
  const j=jobs.jobs.filter(x=>x.name==='prepare');eq(j.length,1);eq(j[0].conclusion,'success')
  for(const n of ['Bind the authorized preparation source','Retrieve and validate the exact original without building','Upload only the verified Pages transport tar','Verify and record actual preparation identity']){
    const s=j[0].steps.filter(x=>x.name===n);eq(s.length,1);eq(s[0].conclusion,'success')
  }
  const transported=transportBytes(transport,e.manifest) // reject actual old bare transport before retrieving original
  const policy=sourcePolicy()
  continuity(e,transport.source,transport.ref,policy,'prepare')
  const v=verifyOriginal(e,dir)
  sameFiles(tarFiles(v.tar),transported)
  const jobId=String(j[0].id);assert(id.test(jobId),'missing actual successful preparation job ID')
  // gh api's terminal-control protection rejects this actual raw job log.
  // Use the official structured job log view, capture bytes without displaying the log.
  let logs
  try{
    logs=utf8(execFileSync('gh',['run','view',transport.run,'--repo',repo,'--job',jobId,'--attempt',transport.attempt,'--log'],{maxBuffer:maxBytes,stdio:['ignore','pipe','pipe']}))
  }catch{
    throw Error('Could not read the actual successful preparation job via gh run view')
  }
  const marker=/^prepare\tVerify and record actual preparation identity\t\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z PAGES_PREPARATION_IDENTITY (\{[^\r\n]*\})$/
  const rows=logs.split(/\r?\n/).filter(line=>line.includes('PAGES_PREPARATION_IDENTITY '))
  eq(rows.length,1,'missing or repeated actual preparation identity marker')
  const match=rows[0].match(marker);assert(match,'invalid actual preparation job/step identity marker')
  try{
    assert.deepEqual(JSON.parse(match[1]),{sourcePolicy:policy,original:e,transport,dispatch:{source:transport.source,ref:transport.ref,run:transport.run,attempt:transport.attempt},originalTarSha256:sha(v.tar),expandedManifestSha256:e.manifest,build:v.build})
  }catch{
    throw Error('Actual successful preparation did not bind this original and transport')
  }
  return v
}
function checkTransport(){
  const e=expected(), transport=transportExpected()
  const dir=resolve(env.VERIFY_OWN_DIRECTORY||'')
  assert(env.VERIFY_OWN_DIRECTORY&&!existsSync(dir),'explicit fresh owned verification directory required')
  mkdirSync(dir)
  try{
    const v=validateTransport(e,transport,dir)
    console.log(JSON.stringify({original:e,transport,originalTarSha256:sha(v.tar),manifest:e.manifest,build:v.build,fileCount:v.count,
      result:'original and actual transport proved; no deployment or release decision'},null,2))
  }finally{rmSync(dir,{recursive:true,force:false})}
}
async function deploy(){
  // Technical gates do not grant business authority. Invoke only after the actual
  // specific release/restore decision and approved object, not merely input selection.
  const purpose=env.PURPOSE
  assert(['publish','restore'].includes(purpose))
  const dir=dispatch(),e=expected(),policy=sourcePolicy()
  eq(env.DISPATCH_REF,'refs/heads/main','production requires existing main environment')
  eq(env.GITHUB_RUN_ATTEMPT,'1','do not rerun a possibly submitted deployment')
  eq(e.ref,'refs/heads/main','branch capability originals are not production originals')
  if(purpose==='publish'){
    eq(e.kind,'manufacture','legacy original is restore-only')
    continuity(e,env.DISPATCH_SHA,env.DISPATCH_REF,policy,'publish')
  }
  const main=()=>eq(api('repos/'+repo+'/git/ref/heads/main').object.sha,env.DISPATCH_SHA,'actual main moved after decision')
  main()
  assert(!existsSync(dir),'stale deployment working directory')
  mkdirSync(dir)
  try{
    let v,artifactId,transport=null
    if(e.kind==='manufacture'){
      transport=transportExpected()
      eq(transport.ref,'refs/heads/main','production preparation must be from authorized main')
      if(purpose==='publish')eq(transport.source,env.DISPATCH_SHA,'new production preparation must use reviewed main')
      v=validateTransport(e,transport,dir)
      artifactId=transport.id
    }else{
      eq(purpose,'restore')
      eq(policy,'current-exact','legacy original does not use source continuity')
      assert(!env.TRANSPORT_ID&&!env.TRANSPORT_PLATFORM_SHA&&!env.PREPARE_RUN&&!env.PREPARE_ATTEMPT&&!env.PREPARE_SOURCE_SHA&&!env.PREPARE_SOURCE_REF&&!env.TRANSPORT_TAR_SHA,'legacy direct original requires no replacement')
      v=verifyOriginal(e,dir)
      artifactId=e.id
    }
    const details={purpose,sourcePolicy:policy,original:e,transport,artifactId,build:v.build,originalTarSha256:sha(v.tar),expandedManifestSha256:e.manifest,
      dispatch:{source:env.DISPATCH_SHA,ref:env.DISPATCH_REF,run:env.GITHUB_RUN_ID,attempt:env.GITHUB_RUN_ATTEMPT}}
    // Log the exact intended request identity before the one possible POST.
    writeFileSync(env.GITHUB_STEP_SUMMARY,'\nDeployment intent (technical identity; not business authority):\n```json\n'+JSON.stringify(details,null,2)+'\n```\n',{flag:'a'})
    main()
    assert(env.ACTIONS_ID_TOKEN_REQUEST_URL&&env.ACTIONS_ID_TOKEN_REQUEST_TOKEN,'missing existing environment OIDC')
    const url=new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL)
    eq(url.protocol,'https:')
    const response=await fetch(url,{headers:{Authorization:'Bearer '+env.ACTIONS_ID_TOKEN_REQUEST_TOKEN},signal:AbortSignal.timeout(30000)})
    assert(response.ok,'actual OIDC token request failed')
    const token=(await response.json()).value
    assert(typeof token==='string'&&token.length>0,'missing token')
    main()
    // Official deploy-pages uses this workflow's GITHUB_SHA as pages_build_version;
    // for restore it is the authorized dispatch identity, not the older content SHA.
    // Prior project-specific successful mechanism used the same direct native artifact ID API.
    let result
    try{
      const bytes=execFileSync('gh',['api','--method','POST','repos/'+repo+'/pages/deployments','--input','-'],{
        input:JSON.stringify({artifact_id:Number(artifactId),pages_build_version:env.DISPATCH_SHA,oidc_token:token}),
        maxBuffer:1024*1024,timeout:60000,stdio:['pipe','pipe','pipe']
      })
      result=JSON.parse(utf8(bytes))
    }catch{
      throw Error('Pages POST failed or outcome unknown. Do not retry or rerun; inspect this actual workflow run and Pages deployment status first.')
    }
    const deployment=result.id||String(result.status_url||'').split('/').filter(Boolean).at(-1)
    assert(/^[A-Za-z0-9_-]+$/.test(String(deployment||'')),'deployment outcome unknown; inspect actual Pages status, never resubmit blindly')
    writeFileSync(env.GITHUB_STEP_SUMMARY,'\nActual Pages deployment ID: '+deployment+' (original artifact '+e.id+', submitted artifact '+artifactId+')\n',{flag:'a'})
    console.log('Actual Pages deployment ID '+deployment+'; no repeat POST')
    for(let i=0;i<90;i++){
      const state=api('repos/'+repo+'/pages/deployments/'+deployment).status
      if(state==='succeed'){
        writeFileSync(env.GITHUB_STEP_SUMMARY,'\nPages reports succeed; actual native URL: '+JSON.stringify(result.page_url)+'; public retrieval and reader outcomes remain separate.\n',{flag:'a'})
        const page=new URL(result.page_url)
        assert(['http:','https:'].includes(page.protocol)&&page.hostname==='product-agent-team.irideas.pro'&&!page.username&&!page.password,'Pages reports succeed but native URL is unexpected; inspect actual service, do not resubmit')
        assert(env.GITHUB_OUTPUT)
        writeFileSync(env.GITHUB_OUTPUT,'page_url='+page.href+'\n',{flag:'a'})
        return
      }
      assert(!['errored','failed','cancelled','canceled','deployment_failed'].includes(state),'Pages deployment '+deployment+' returned '+state+'; inspect actual state before any recovery')
      await new Promise(r=>setTimeout(r,5000))
    }
    throw Error('Deployment '+deployment+' not resolved; inspect actual status before recovery; no repeat POST')
  }finally{rmSync(dir,{recursive:true,force:false})}
}
const [mode]=process.argv.slice(2)
if(mode==='prepare')prepare()
else if(mode==='record')record()
else if(mode==='check-transport')checkTransport()
else if(mode==='check-legacy')checkLegacy()
else if(mode==='deploy')await deploy()
else throw Error('Expected prepare, record, check-transport, check-legacy, or separately authorized deploy')
