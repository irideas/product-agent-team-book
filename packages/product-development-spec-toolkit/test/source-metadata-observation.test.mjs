import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createRequire, syncBuiltinESMExports } from 'node:module'
import { observeDeclaredSourceMetadata as observe } from '../source-metadata-observation.mjs'

const FORMAT = 'markdown-frontmatter-sources-v1'
const SHA = c => c.repeat(64), GIT = c => c.repeat(40)
const sha = b => createHash('sha256').update(b).digest('hex')
const fixedIdentity = {identity:'fiction-artifact',version:'edition-7'}
const req = {resource:'urn:test:req',fixed:'urn:test:req:v2',sha256:SHA('a'),role:'虚构 requirement'}
const git = {resource:'urn:test:git',fixed:'https://example.invalid/repo/tree/'+GIT('1'),role:'技术 (tree '+GIT('2')+')'}
const row = v => '  - '+JSON.stringify(v)
function source(items,{eol='\n',after=[],body=['# synthetic document']}={}) {
  return ['---','type: Design','sources:',...items,...after,'---',...body].join(eol)+eol
}
function fixture(fixed, actual = fixed, targets) {
  // The test's expected comes from an independently fixed fictional original;
  // actual is a separate copy (or deliberately altered stimulus).
  const independentlyFixed = Buffer.from(fixed)
  const input = {schemaVersion:1,artifact:{...fixedIdentity},expected:{...fixedIdentity,byteSize:independentlyFixed.length,sha256:sha(independentlyFixed)},
    bytes:typeof actual==='string'?Buffer.from(actual):actual,format:FORMAT}
  if(targets!==undefined)input.targets=targets
  return input
}
const run = (items, targets, options) => {
  const fixed=source(items,options);return observe(fixture(fixed,fixed,targets))
}
const status = (r, state, reason) => {assert.equal(r.status,state);assert.equal(r.reason,reason)}
function boundary(r){
  assert.deepEqual(r.boundary,{scope:'NOT_EVALUATED',permission:'NOT_EVALUATED',authority:'NOT_EVALUATED',profileUse:'NOT_ESTABLISHED',checkerInvocations:0})
}
function rejected(r,why){
  status(r,'REJECTED',why);assert.equal(r.artifact,null);assert.deepEqual(r.rows,[]);assert.deepEqual(r.targets,[])
  assert.equal(r.coverage.inventoryComplete,false);assert.equal(r.coverage.selectionComplete,false);boundary(r)
}
function unknown(r,why){status(r,'UNKNOWN',why);assert.equal(r.coverage.inventoryComplete,false);assert.equal(r.coverage.selectionComplete,false);boundary(r)}
function spanOf(fixed,first,last,eol='\n'){
  const lines=fixed.split(eol)
  const before=lines.slice(0,first-1).join(eol)+(first>1?eol:'')
  const raw=Buffer.from(lines.slice(first-1,last).join(eol),'utf8'),start=Buffer.byteLength(before,'utf8')
  return {firstLine:first,lastLine:last,byteStart:start,byteEndExclusive:start+raw.length,byteSize:raw.length,sha256:sha(raw)}
}
const items = [
  row(req),
  '  - {resource: "urn:test:former", sha256: "'+SHA('b')+'"}',
  '  - resource: "urn:test:two-lines"',
  '    sha256: "'+SHA('c')+'"',
  '  - {',
  '    "resource":"'+git.resource+'",',
  '    "fixed":"'+git.fixed+'",',
  '    "role":"'+git.role+'"',
  '    }'
]
test('independently fixed original yields four literal occurrences and exact UTF8 byte spans in all three formats',()=>{
  for(const eol of ['\n','\r\n']){
    const fixed=source(items,{eol,body:['# synthetic document',row(req)]}),input=fixture(fixed)
    const before=Buffer.from(input.bytes),r=observe(input);status(r,'OBSERVED','source-metadata-observed');boundary(r)
    assert.deepEqual(r.artifact,{...fixedIdentity,byteSize:Buffer.byteLength(fixed),sha256:sha(Buffer.from(fixed))})
    const regionSpan=spanOf(fixed,3,12,eol)
    const {byteSize,sha256,...region}=regionSpan
    assert.deepEqual(r.coverage,{format:FORMAT,sourceRegion:region,selection:'ALL',rowCount:4,inventoryComplete:true,selectionComplete:true})
    assert.deepEqual(r.rows.map(x=>[x.rowIndex,x.format,x.resource,x.fixed,x.declaredSha256,x.digestStatus,x.status]),[
      [1,'strict-json-flow',req.resource,req.fixed,SHA('a'),'DECLARED','OBSERVED'],
      [2,'limited-flow-two-fields','urn:test:former',null,SHA('b'),'DECLARED','OBSERVED'],
      [3,'limited-two-indent-lines','urn:test:two-lines',null,SHA('c'),'DECLARED','OBSERVED'],
      [4,'strict-json-flow',git.resource,git.fixed,null,'ABSENT','OBSERVED']])
    assert.deepEqual(r.rows.map(x=>x.span),[[4,4],[5,5],[6,7],[8,12]].map(([a,b])=>spanOf(fixed,a,b,eol)))
    assert.equal(r.rows[0].role,req.role);assert.equal(r.rows[3].role,git.role)
    assert.deepEqual(r.rows[3].git,{commitLiteral:GIT('1'),treeLiteral:GIT('2'),interpretation:'LITERAL_ONLY'})
    assert.deepEqual(r.issues,[]);assert.deepEqual(r.targets,[]);assert.deepEqual(input.bytes,before)
    assert.deepEqual(observe(input),r)
  }
})
test('actual Uint8Array slice is exact; EOF without EOL and a genuine later column-0 revision-id are legal',()=>{
  const fixed=source([row(req)],{after:['revision-id: "v2"','  unrelated: nested']}).slice(0,-1)
  const padded=Buffer.concat([Buffer.from('wrong prefix'),Buffer.from(fixed),Buffer.from('suffix')])
  const actual=new Uint8Array(padded.buffer,padded.byteOffset+12,Buffer.byteLength(fixed))
  const r=observe(fixture(fixed,actual));status(r,'OBSERVED','source-metadata-observed');assert.equal(r.coverage.rowCount,1)
  assert.deepEqual(r.rows[0].span,spanOf(fixed,4,4))
})
test('exact actual identity version and original bytes are independently bound before parsing',()=>{
  const fixed=source([row(req)])
  for(const bad of [{identity:'fiction-other',version:fixedIdentity.version},{identity:fixedIdentity.identity,version:'other-version'}]){
    const input=fixture(fixed);input.artifact=bad;rejected(observe(input),'identity-mismatch')
  }
  rejected(observe(fixture(fixed,fixed.slice(0,-1))),'size-or-sha256-mismatch')
  rejected(observe(fixture(fixed,row(req))),'size-or-sha256-mismatch')
  {const input=fixture(fixed);input.expected.sha256=SHA('0');rejected(observe(input),'size-or-sha256-mismatch')}
  {const input=fixture(fixed);input.expected.byteSize++;rejected(observe(input),'size-or-sha256-mismatch')}
  {const input=fixture(fixed);input.expected.sha256=SHA('a')+'\n';rejected(observe(input),'invalid-input')}
})
test('actual malformed bytes, BOM, NUL and mixed/orphan EOL are rejected even with their real fixed digest',()=>{
  const good=Buffer.from(source([row(req)]))
  for(const bytes of [Buffer.concat([good,Buffer.from([0xc0,0x80])]),Buffer.concat([Buffer.from([0xef,0xbb,0xbf]),good]),Buffer.concat([good,Buffer.from([0])])])
    rejected(observe(fixture(bytes,bytes)),'invalid-utf8')
  for(const fixed of [source([row(req)],{eol:'\r\n'}).replace('\r\n','\n'),source([row(req)])+'body\r',source([row(req)])+'body\r\n'])
    rejected(observe(fixture(fixed)),'invalid-line-endings')
})
test('strict real ingress rejects unknown schema format types fields getters proxies and shared bytes without calling them',()=>{
  const fixed=source([row(req)])
  for(const [change,why] of [
    [i=>i.schemaVersion=2,'unsupported-schema-or-format'],[i=>i.format='yaml','unsupported-schema-or-format'],
    [i=>i.bytes=fixed,'invalid-input'],[i=>i.targets=[],'invalid-input'],
    [i=>i.targets=[{resource:req.resource,permission:'ALLOW'}],'invalid-input'],
    [i=>i.callback=()=>{throw Error('must not invoke')},'invalid-input'],
    [i=>i.artifact.extra='bad','invalid-input'],[i=>i.expected.byteSize=NaN,'invalid-input']
  ]){const i=fixture(fixed);change(i);rejected(observe(i),why)}
  let calls=0
  const input=fixture(fixed);Object.defineProperty(input,'bytes',{get(){calls++;throw Error('canary')}})
  rejected(observe(input),'invalid-input')
  rejected(observe(new Proxy(fixture(fixed),{ownKeys(){calls++;throw Error('proxy-canary')}})),'invalid-input')
  const t=fixture(fixed, fixed, [new Proxy({resource:req.resource},{get(){calls++;throw Error('target-canary')}})])
  rejected(observe(t),'invalid-input')
  const shared=new Uint8Array(new SharedArrayBuffer(Buffer.byteLength(fixed)));shared.set(Buffer.from(fixed))
  rejected(observe(fixture(fixed,shared)),'invalid-input')
  const b=Buffer.from(fixed);Object.defineProperty(b,'byteLength',{get(){calls++;throw Error('typed-canary')}})
  rejected(observe(fixture(fixed,b)),'invalid-input');assert.equal(calls,0)
})
test('frontmatter closure and source region boundaries distinguish valid identifier from invalid colon and unknown empty',()=>{
  const legal=run([row(req)],undefined,{after:['revision-id: "v2"']});status(legal,'OBSERVED','source-metadata-observed')
  for(const after of [[':v2'],['revision-id:v2'],['revision-id:\tv2'],['not a key']]) {
    const r=run([row(req)],undefined,{after});unknown(r,'source-region-unconfirmed');assert.deepEqual(r.rows,[]);assert.equal(r.coverage.sourceRegion,null)
  }
  const empty=run([]);unknown(empty,'source-region-unconfirmed');assert.equal(empty.coverage.rowCount,null)
  const noHeader='type: Design\nsources:\n'+row(req)+'\n---\n'
  unknown(observe(fixture(noHeader)),'frontmatter-unconfirmed')
  const noClose='---\nsources:\n'+row(req)+'\n'
  unknown(observe(fixture(noClose)),'frontmatter-unconfirmed')
  const dup=run([row(req)],undefined,{after:['revision: done','sources:',row(req)]})
  unknown(dup,'source-region-unconfirmed');assert.deepEqual(dup.rows,[])
  const unknownRegion=run([row(req),' - resource: "urn:test:broken"'])
  unknown(unknownRegion,'source-region-unconfirmed');assert.deepEqual(unknownRegion.rows,[])
})
test('unsupported row with clear occurrence keeps other rows, no unknown content leak, no target uniqueness',()=>{
  const canary='fiction-held-back-unknown-body'
  for(const bad of [
    '  - {"resource":"urn:test:bad","resource":"urn:test:bad2"}',
    row({resource:'urn:test:bad',hidden:canary}), row({resource:'urn:test:bad',role:5}),
    row({resource:'urn:test:bad',sha256:SHA('d')+'\n'}),
    row({resource:'urn:test:bad',fixed:null}),
    '  - {sha256: "'+SHA('b')+'", resource: "urn:test:bad"}',
    '  - resource: "urn:test:bad"'
  ]){
    const fixed=source([row(req),bad,row(git)],{body:[canary]}),r=observe(fixture(fixed,fixed,[{resource:req.resource}]))
    unknown(r,'row-unconfirmed');assert.equal(r.coverage.rowCount,3);assert.deepEqual(r.rows.map(x=>x.resource),[req.resource])
    assert.deepEqual(r.targets,[{targetIndex:1,status:'UNKNOWN',rowIndices:[1]}])
    assert.deepEqual(r.issues,[{code:'row-unconfirmed',rowIndex:2,span:spanOf(fixed,5,5)}])
    assert.doesNotMatch(JSON.stringify(r),/fiction-held-back-unknown-body/)
  }
})
test('exact targets select one declared source without all inventory and literal nonmatch is NOT_FOUND',()=>{
  const fixed=source(items),r=observe(fixture(fixed,fixed,[{resource:req.resource,fixed:req.fixed},{resource:'urn:test:unrelated'}]))
  status(r,'OBSERVED','exact-targets-observed');assert.equal(r.coverage.rowCount,4);assert.equal(r.coverage.inventoryComplete,false);assert.equal(r.coverage.selectionComplete,true)
  assert.deepEqual(r.rows.map(x=>x.rowIndex),[1]);assert.deepEqual(r.targets,[{targetIndex:1,status:'OBSERVED',rowIndices:[1]},{targetIndex:2,status:'NOT_FOUND',rowIndices:[]}])
  const nonmatch=run([row(req)],[{resource:'urn:test:re'},{resource:'urn:test:REQ'},{resource:req.resource,fixed:null},{resource:req.resource,fixed:'urn:test:req:v1'}])
  status(nonmatch,'OBSERVED','exact-targets-observed');assert.deepEqual(nonmatch.targets.map(v=>v.status),['NOT_FOUND','NOT_FOUND','NOT_FOUND','NOT_FOUND'])
})
test('literal nonmatches and explicit absent fixed do not use digest, substring or canonicalization',()=>{
  const actual=[row(req),row({resource:'urn:other',sha256:req.sha256}),row({resource:'urn:absent'})]
  const targets=[{resource:'urn:test:re'},{resource:'urn:test:REQ'},{resource:req.resource,fixed:'urn:test:req:v1'},{resource:'urn:absent',fixed:null}]
  const r=run(actual,targets);status(r,'OBSERVED','exact-targets-observed')
  assert.deepEqual(r.targets.map(t=>[t.status,t.rowIndices]),[['NOT_FOUND',[]],['NOT_FOUND',[]],['NOT_FOUND',[]],['OBSERVED',[3]]])
  assert.equal(r.coverage.inventoryComplete,false);assert.deepEqual(r.rows.map(v=>v.rowIndex),[3])
})
const A1 = {resource:'urn:A',fixed:'urn:A:v1',sha256:SHA('a'),role:'fictional A private canary'}
const A2 = {...A1,sha256:SHA('b'),role:'fictional A conflicting canary'}
const B = {resource:'urn:B',fixed:'urn:B:v2',sha256:SHA('c')}
const At = {resource:A1.resource,fixed:A1.fixed}, Bt = {resource:B.resource,fixed:B.fixed}
test('true duplicate actual occurrences preserve original fields and positions, ALL unknown but unrelated B is observed',()=>{
  for(const a2 of [A2,A1]){
    const fixed=source([row(A1),row(a2),row(B)]),actual=observe(fixture(fixed))
    unknown(actual,'duplicate-or-conflicting-edge');assert.deepEqual(actual.rows.map(x=>x.status),['AMBIGUOUS','AMBIGUOUS','OBSERVED'])
    assert.deepEqual(actual.rows.slice(0,2).map(x=>[x.declaredSha256,x.role]),[[A1.sha256,A1.role],[a2.sha256,a2.role]])
    assert.deepEqual(actual.rows.map(x=>x.span),[4,5,6].map(n=>spanOf(fixed,n,n)))
    const t=observe(fixture(fixed,fixed,[Bt]));status(t,'OBSERVED','exact-targets-observed')
    assert.equal(t.coverage.rowCount,3);assert.equal(t.coverage.inventoryComplete,false);assert.equal(t.coverage.selectionComplete,true)
    assert.deepEqual(t.rows.map(x=>x.rowIndex),[3]);assert.deepEqual(t.targets,[{targetIndex:1,status:'OBSERVED',rowIndices:[3]}]);assert.deepEqual(t.issues,[])
    assert.doesNotMatch(JSON.stringify(t),/fictional A|urn:A/)
  }
})
test('possible unsupported B row prevents unique target while a real double hit stays ambiguous',()=>{
  const r=run([row(A1),row(A2),row(B),'  - {unrecognized: "maybe B"}'],[At,Bt])
  unknown(r,'row-unconfirmed');assert.deepEqual(r.targets,[{targetIndex:1,status:'AMBIGUOUS',rowIndices:[1,2]},{targetIndex:2,status:'UNKNOWN',rowIndices:[3]}])
  assert.deepEqual(r.rows.map(v=>v.rowIndex),[1,2,3]);assert.ok(r.issues.some(i=>i.code==='row-unconfirmed'&&i.rowIndex===4))
})
test('actual target request overlap/duplicates only affect related targets; actual two hits take precedence',()=>{
  for(const [aRows,expect,reason] of [[[A1,A2],'AMBIGUOUS','duplicate-or-conflicting-edge'],[[A1],'UNKNOWN','target-selection-unconfirmed']]){
    const targets=[{resource:A1.resource},At,Bt],r=run([...aRows.map(row),row(B)],targets)
    unknown(r,reason);assert.deepEqual(r.targets.map(t=>t.status),[expect,expect,'OBSERVED'])
    assert.ok(r.issues.some(i=>i.code==='overlapping-target'))
  }
  const r=run([row(A1),row(B)],[At,At,Bt]);unknown(r,'target-selection-unconfirmed')
  assert.deepEqual(r.targets.map(t=>t.status),['UNKNOWN','UNKNOWN','OBSERVED']);assert.ok(r.issues.some(i=>i.code==='duplicate-target'))
})
test('same resource different fixed rows remain independent; unqualified actual dual match is ambiguous',()=>{
  const second={...A1,fixed:'urn:A:v2'}
  const exact=run([row(A1),row(second)],[At,{resource:second.resource,fixed:second.fixed}])
  status(exact,'OBSERVED','exact-targets-observed');assert.deepEqual(exact.targets.map(t=>t.status),['OBSERVED','OBSERVED'])
  const broad=run([row(A1),row(second)],[{resource:A1.resource}]);unknown(broad,'target-selection-unconfirmed')
  assert.equal(broad.targets[0].status,'AMBIGUOUS');assert.deepEqual(broad.rows.map(t=>t.status),['OBSERVED','OBSERVED'])
})
test('Git SHA absent partial success preserves actual commit literal, repeated malformed or absent tree unknown',()=>{
  const good=run([row({...git,role:'历史 （tree '+GIT('2')+'）'})]);assert.deepEqual(good.rows[0].git,{commitLiteral:GIT('1'),treeLiteral:GIT('2'),interpretation:'LITERAL_ONLY'})
  for(const role of ['no marker','(tree 1234)','(tree '+GIT('2')+'z)','(tree '+GIT('2')+') (tree '+GIT('2')+')',
    '(tree '+GIT('2')+') (tree bad)','tree '+GIT('2')+' tree '+GIT('2')]){
    const r=run([row({...git,role})]);status(r,'OBSERVED','source-metadata-observed')
    const x=r.rows[0];assert.equal(x.role,role);assert.equal(x.digestStatus,'ABSENT');assert.equal(x.declaredSha256,null)
    assert.deepEqual(x.git,{commitLiteral:GIT('1'),treeLiteral:null,interpretation:'UNKNOWN'})
  }
  const invalidFixed=run([row({...git,fixed:git.fixed+'?v=1'})]);assert.deepEqual(invalidFixed.rows[0].git,{commitLiteral:null,treeLiteral:null,interpretation:'UNKNOWN'})
  unknown(run([row({...git,sha256:GIT('1')})]),'row-unconfirmed')
  const absence=run([row({resource:'urn:test:ordinary',role:'former source only'})])
  status(absence,'OBSERVED','source-metadata-observed');assert.equal(absence.rows[0].digestStatus,'ABSENT')
})
test('bounded input, source region, row count, row bytes and individual fields fail without fabricated completion',()=>{
  const huge=Buffer.alloc(16*1024*1024+1,65)
  rejected(observe(fixture(huge,huge)),'input-limit')
  const f=source([row(req)]);rejected(observe(fixture(f,f,Array.from({length:257},(_,i)=>({resource:'urn:test:'+i})))),'input-limit')
  const overCount=Array.from({length:4097},(_,i)=>row({resource:'urn:count:'+i}))
  const countResult=run(overCount,[{resource:'urn:count:0'}]);unknown(countResult,'source-limit');assert.equal(countResult.coverage.rowCount,null);assert.equal(countResult.targets[0].status,'UNKNOWN')
  const overRegion=Array.from({length:3000},(_,i)=>row({resource:'urn:region:'+i,role:'x'.repeat(720)}))
  unknown(run(overRegion),'source-limit')
  unknown(run([row(req),row({resource:'urn:row:large',role:'x'.repeat(17*1024)})]),'source-limit')
  const overLiteral=run([row(req),row({resource:'urn:field:large',role:'x'.repeat(4097)})])
  unknown(overLiteral,'row-unconfirmed');assert.equal(overLiteral.coverage.rowCount,2);assert.equal(overLiteral.rows.length,1)
})
test('pure observation does not perform URL/file/network/Git/checker or logging side effects; no host authority',()=>{
  const require=createRequire(import.meta.url)
  const spy=[['node:fs','readFileSync'],['node:fs','writeFileSync'],['node:fs','openSync'],['node:fs','readFile'],['node:fs','writeFile'],
    ['node:child_process','spawnSync'],['node:child_process','execFileSync'],['node:child_process','spawn'],
    ['node:http','request'],['node:https','request'],['node:net','connect'],['node:dns','lookup']]
  const restore=[],calls=[]
  const originalFetch=globalThis.fetch,oldLog=console.log,oldError=console.error
  const fixed=source([row({resource:'https://example.invalid/no-access',fixed:'file:///fictional-protected',role:'fixture only'}),row(req)])
  const input=fixture(fixed,fixed,[{resource:req.resource}]);let actual
  const fail=label=>function(){calls.push(label);throw Error('effect forbidden')}
  try {
    for(const [mod,key] of spy){const o=require(mod),old=o[key];restore.push(()=>{o[key]=old});o[key]=fail(mod+'.'+key)}
    syncBuiltinESMExports();globalThis.fetch=fail('fetch');console.log=fail('console.log');console.error=fail('console.error')
    actual=observe(input)
  } finally {
    for(const r of restore.reverse())r()
    globalThis.fetch=originalFetch;console.log=oldLog;console.error=oldError;syncBuiltinESMExports()
  }
  assert.deepEqual(calls,[]);status(actual,'OBSERVED','exact-targets-observed');boundary(actual)
  assert.doesNotMatch(JSON.stringify(actual),/fictional-protected|example.invalid/)
})
test('trusted host hypothetical legitimate read and later denied access remain independent of pure receipt',()=>{
  const fixed=source([row(req)]),evidence={sourceReads:0,display:0,checker:0},ledger=[]
  const sourceAccess={current:true}
  // Independent fictional host owns its facts; the pure component only sees
  // the by-value bytes on a permitted acquisition. No real A or provider is installed.
  const acquire=()=>{evidence.sourceReads++;return fixture(fixed)}
  if(sourceAccess.current){ const result=observe(acquire()); ledger.push(result); boundary(result) }
  sourceAccess.current=false
  if(sourceAccess.current){evidence.display++;evidence.checker++;observe(acquire())}
  assert.equal(ledger.length,1);assert.deepEqual(evidence,{sourceReads:1,display:0,checker:0})
  assert.equal(ledger[0].status,'OBSERVED');assert.equal(ledger[0].boundary.authority,'NOT_EVALUATED')
})

test('Git commit candidate uses only the actual raw URI path, never authority, query or normalized spelling',()=>{
  const a=GIT('a'), b=GIT('b'), role='fixture (tree '+b+')'
  const cases=[
    ['https://tree/'+a,false], ['https://user@tree:443/'+a,false], ['https://tree:443/'+a,false],
    ['https://tree',false], ['fiction://',false], ['fiction:tree/'+a,false],
    ['https://tree/tree/'+a,true], ['https://user@tree:443/repo/tree/'+a,true],
    ['file:///tree/'+a,true], ['fiction:/tree/'+a,true], ['fiction:repo/tree/'+a,true],
    ['https://host/tree/'+a+'?query=x',false], ['https://host/tree/'+a+'#fragment',false],
    ['https://host/%74ree/'+a,false], ['https://host/tree/'+a+'/',false], ['https://host/?q=/tree/'+a,false]
  ]
  for(const [fixed,known] of cases){
    const r=run([row({resource:'urn:fiction:path-test',fixed,role})]);status(r,'OBSERVED','source-metadata-observed')
    assert.equal(r.rows[0].fixed,fixed);assert.equal(r.rows[0].role,role);assert.equal(r.rows[0].digestStatus,'ABSENT')
    assert.deepEqual(r.rows[0].git,known?{commitLiteral:a,treeLiteral:b,interpretation:'LITERAL_ONLY'}:{commitLiteral:null,treeLiteral:null,interpretation:'UNKNOWN'},fixed)
  }
  const partial=run([row({resource:'urn:fiction:partial',fixed:'https://tree/tree/'+a,role:'(tree '+b+') (tree invalid)'})])
  assert.deepEqual(partial.rows[0].git,{commitLiteral:a,treeLiteral:null,interpretation:'UNKNOWN'})
})
