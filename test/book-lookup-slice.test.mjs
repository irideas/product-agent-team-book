import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createBookLookupSlice,lookupObjectKeys,LOOKUP_SCOPE,SOURCE_FAMILY,SOURCE_REVISION} from '../src/book/.vitepress/book-lookup-slice.mjs'

const digest=b=>createHash('sha256').update(b).digest('hex')
const packagePath='phases/7-launch/outcomes/go-no-go-decision-package.md'
const decisionPath='phases/7-launch/outcomes/go-no-go-decision.md'
const packageKey=SOURCE_FAMILY+'|Outcome|'+packagePath,decisionKey=SOURCE_FAMILY+'|Outcome|'+decisionPath
assert.deepEqual(lookupObjectKeys,[packageKey,decisionKey])
const preparedBytes=Buffer.from('synthetic independently fixed preparation source\n')
const decisionBytes=Buffer.from('synthetic independently fixed decision source\n')
const knownChapter=Buffer.from('# Synthetic local book\n\n## 23.1 什么证据足以作决定\n\nSynthetic accepted bounded explanation.\n\n## 23.2 Another section\n')
const scopeVersion='synthetic-accepted-chapter-version-1',bookId='synthetic-local-book'
function request(query={kind:'practice',practice:'P19',objectKey:packageKey}){
  return {actorId:'synthetic-trusted-reader',bookId,scopeVersion,scope:LOOKUP_SCOPE,purpose:'read-accepted-knowledge-slice',sourceRevision:SOURCE_REVISION,query}
}
function exactAccess(r){return {actorId:r.actorId,bookId:r.bookId,scopeVersion:r.scopeVersion,scope:r.scope,purpose:r.purpose,sourceRevision:r.sourceRevision,
  validFrom:'2027-01-01T00:00:00Z',validUntil:'2027-01-02T00:00:00Z',
  authority:{sourceRef:'independent-acceptance-source',sourceVersion:'exact-accepted-projection',permissionRef:'authority-grant',state:'AUTHORIZED_EXACT_READ'},
  observation:{sourceRef:'independent-actual-source',sourceVersion:'exact-observation',permissionRef:'actual-read-grant',state:'AUTHORIZED_EXACT_READ'}}
}
// Independent fixture expectations are declared before, not computed from
// an actual observation. Two fixed byte expectations and two actual reads.
function expectation(){
  return {bookId,scopeVersion,scope:LOOKUP_SCOPE,sourceRevision:SOURCE_REVISION,sourceRef:'independent-acceptance-source',sourceVersion:'exact-accepted-projection',state:'ACCEPTED_COMPLETE_SLICE',
    records:[{key:packageKey,family:SOURCE_FAMILY,type:'Outcome',canonicalPath:packagePath,name:'开放判断准备已充分',primaryRole:'Project Manager',stage:'Launch',activity:'coordinate-launch-review',practices:['P19'],byteSize:preparedBytes.length,sha256:digest(preparedBytes)},
      {key:decisionKey,family:SOURCE_FAMILY,type:'Outcome',canonicalPath:decisionPath,name:'是否开放的决定',primaryRole:'Product Owner',stage:'Launch',activity:'review-go-no-go',practices:['P19','P26','P29'],byteSize:decisionBytes.length,sha256:digest(decisionBytes)}],
    chapter:{path:'chapters/chapter-23.md',byteSize:knownChapter.length,sha256:digest(knownChapter),title:'23.1 什么证据足以作决定',headingId:'_23-1-什么证据足以作决定',firstLine:3,lastLine:6}}
}
function observation(){
  const raw1=Buffer.from('synthetic independently fixed preparation source\n'),raw2=Buffer.from('synthetic independently fixed decision source\n'),
    chapter=Buffer.from('# Synthetic local book\n\n## 23.1 什么证据足以作决定\n\nSynthetic accepted bounded explanation.\n\n## 23.2 Another section\n')
  return {bookId:'synthetic-local-book',scopeVersion:'synthetic-accepted-chapter-version-1',scope:LOOKUP_SCOPE,sourceRevision:SOURCE_REVISION,sourceRef:'independent-actual-source',sourceVersion:'exact-observation',state:'COMPLETE_LOCAL_OBSERVATION',
    records:[{key:decisionKey,family:SOURCE_FAMILY,type:'Outcome',canonicalPath:decisionPath,name:'是否开放的决定',primaryRole:'Product Owner',stage:'Launch',activity:'review-go-no-go',practices:['P29','P19','P26'],byteSize:raw2.length,sha256:digest(raw2)},
      {key:packageKey,family:SOURCE_FAMILY,type:'Outcome',canonicalPath:packagePath,name:'开放判断准备已充分',primaryRole:'Project Manager',stage:'Launch',activity:'coordinate-launch-review',practices:['P19'],byteSize:raw1.length,sha256:digest(raw1)}],
    chapter:{path:'chapters/chapter-23.md',bytes:chapter},
    sources:[{key:packageKey,sourceRevision:SOURCE_REVISION,bytes:raw1},{key:decisionKey,sourceRevision:SOURCE_REVISION,bytes:raw2}]}
}
function fixture({access,expected,observed}={}){
  const counts={checks:[],expected:0,observed:0}
  const lookup=createBookLookupSlice({
    clock:()=>new Date('2027-01-01T12:00:00Z'),
    resolveAccess:async({request:r,phase})=>{counts.checks.push(phase);const a=exactAccess(r);return access?access(a,phase):a},
    readExpected:async({sourceRef,sourceVersion})=>{counts.expected++;assert.equal(sourceRef,'independent-acceptance-source');assert.equal(sourceVersion,'exact-accepted-projection');const e=expectation();return expected?expected(e):e},
    readObserved:async({sourceRef,sourceVersion})=>{counts.observed++;assert.equal(sourceRef,'independent-actual-source');assert.equal(sourceVersion,'exact-observation');const o=observation();return observed?observed(o):o}
  })
  return {lookup,counts}
}
test('complete two real-typed outcomes share one actual generated H2 but distinct identities and real scoped query labels',async()=>{
  const f=fixture();const r=await f.lookup(request({kind:'practice',practice:'P19',objectKey:packageKey}))
  assert.equal(r.status,'FOUND',JSON.stringify(r));assert.equal(r.object.key,packageKey)
  assert.equal(r.object.type,'Outcome');assert.equal(r.object.primaryRole,'Project Manager');assert.equal(r.object.name,'开放判断准备已充分')
  assert.equal(r.object.sourceRevision,SOURCE_REVISION);assert.equal(r.scopeVersion,scopeVersion)
  assert.deepEqual(r.target,{path:'chapters/chapter-23.md',title:'23.1 什么证据足以作决定',headingId:'_23-1-什么证据足以作决定',firstLine:3,lastLine:6,href:'/chapters/chapter-23.html#'+encodeURIComponent('_23-1-什么证据足以作决定')})
  assert.deepEqual(r.via,{kind:'practice',practice:'P19',label:'P19 发布准备与受控开放'})
  assert.equal(r.authorizationVerifiedByTool,false);assert.equal(r.historyCreated,false)
  const d=await f.lookup(request({kind:'role-stage',role:'Product Owner',stage:'Launch',activity:'review-go-no-go',objectKey:decisionKey}))
  assert.equal(d.status,'FOUND',JSON.stringify(d));assert.equal(d.object.key,decisionKey);assert.notEqual(r.object.key,d.object.key);assert.deepEqual(r.target,d.target)
  assert.equal(d.object.name,'是否开放的决定');assert.deepEqual(d.object.practices,['P19','P26','P29'])
  assert.equal(d.via.label,'产品负责人 / 发布阶段 / 评议是否开放')
  const role=await f.lookup(request({kind:'role-stage',role:'Project Manager',stage:'Launch',activity:'coordinate-launch-review'}))
  assert.equal(role.status,'FOUND');assert.equal(role.object.key,packageKey);assert.equal(role.via.label,'项目经理 / 发布阶段 / 协调开放评议并核准备情况')
  const direct=await f.lookup(request({kind:'object',objectKey:decisionKey}))
  assert.equal(direct.status,'FOUND');assert.equal(direct.via,null);assert.equal(direct.historyCreated,false)
  assert.equal(f.counts.expected,4);assert.equal(f.counts.observed,4)
})
test('P19 without object selector remains two candidates; only truly complete local scope permits no-match',async()=>{
  const f=fixture();const p=await f.lookup(request({kind:'practice',practice:'P19'}))
  assert.equal(p.status,'AMBIGUOUS',JSON.stringify(p));assert.deepEqual(new Set(p.candidates.map(x=>x.object.key)),new Set([packageKey,decisionKey]));assert.deepEqual(p.candidates[0].target,p.candidates[1].target)
  const wrong=await f.lookup(request({kind:'role-stage',role:'synthetic-private-unknown-selector',stage:'Launch'}))
  assert.equal(wrong.status,'NO_MATCH_IN_SCOPE');assert.equal(wrong.coverage,'COMPLETE_LOCAL_TWO_OBJECTS');assert.equal(wrong.via,null);assert.doesNotMatch(JSON.stringify(wrong),/synthetic-private-unknown-selector/)
  const wrongType=await f.lookup(request({kind:'object',objectKey:SOURCE_FAMILY+'|Artifact|'+packagePath}))
  assert.equal(wrongType.status,'NO_MATCH_IN_SCOPE')
  const mixed=await f.lookup(request({kind:'role-stage',role:'Project Manager',stage:'Launch',objectKey:decisionKey}))
  assert.equal(mixed.status,'NO_MATCH_IN_SCOPE')
  const local=await f.lookup(request({kind:'practice',practice:'P26'}));assert.equal(local.status,'FOUND');assert.equal(local.object.key,decisionKey)
  for(const change of [e=>{e.records.pop();return e},e=>({...e,state:'PARTIAL'})]){
    const bad=fixture({expected:change});const r=await bad.lookup(request({kind:'practice',practice:'P6'}));assert.equal(r.status,'UNKNOWN');assert.equal(bad.counts.observed,0)
  }
  const missing=fixture({observed:o=>{o.sources.pop();return o}});assert.equal((await missing.lookup(request({kind:'practice',practice:'P6'}))).status,'UNKNOWN');assert.equal(missing.counts.observed,1)
})
test('access exact scope and validity before both independent reads; affected reads are genuinely not invoked',async()=>{
  for(const mutate of [
    a=>{a.observation.state='NOT_AUTHORIZED';return a},
    a=>{a.authority.sourceRef=a.observation.sourceRef;return a},
    a=>{a.actorId='wrong-actor';return a},
    a=>{a.validUntil='2027-01-01T11:59:59Z';return a},
    a=>{a.scopeVersion='wrong-version';return a}
  ]){
    const f=fixture({access:mutate});const r=await f.lookup(request());assert.equal(r.status,'UNKNOWN');assert.equal(f.counts.expected,0);assert.equal(f.counts.observed,0)
  }
  for(const q of [{...request(),sourceRevision:'other'}, {...request(),scopeVersion:''}, {...request(),scope:'whole-book'}, {...request(),allow:true}]){
    const f=fixture();assert.equal((await f.lookup(q)).status,'UNKNOWN');assert.equal(f.counts.checks.length,0);assert.equal(f.counts.expected+f.counts.observed,0)
  }
  const revoke=fixture({access:(a,phase)=>{if(phase==='BEFORE_OBSERVED')a.observation.state='NOT_AUTHORIZED';return a}})
  assert.equal((await revoke.lookup(request())).status,'UNKNOWN');assert.equal(revoke.counts.expected,1);assert.equal(revoke.counts.observed,0)
  const drift=fixture({access:(a,phase)=>{if(phase==='AFTER_OBSERVED')a.observation.permissionRef='different-real-permission';return a}})
  const res=await drift.lookup(request());assert.equal(res.status,'UNKNOWN');assert.equal(drift.counts.expected,1);assert.equal(drift.counts.observed,1);assert.equal(res.object,undefined)
  assert.deepEqual(drift.counts.checks,['BEFORE_EXPECTED','BEFORE_OBSERVED','AFTER_OBSERVED'])
})
test('wrong type, canonical path, same-name substitution, wrong version or duplicate is not a valid local result',async()=>{
  const bads=[
    e=>{e.records[0].canonicalPath='phases/7-launch/artifacts/go-no-go-checklist.md';return e},
    e=>{e.records[0].type='Artifact';return e},
    e=>{e.records[1].name=e.records[0].name;return e},
    e=>{e.records[1]=structuredClone(e.records[0]);return e},
    e=>{e.records.find(x=>x.key===packageKey).primaryRole='Product Owner';return e},
    e=>{e.records[0].practices=['P26'];return e},
    e=>{e.sourceRevision='another-revision';return e},
    e=>{e.scopeVersion='wrong-book-slice';return e}
  ]
  for(const [i,mutate] of bads.entries()){
    const e0=expectation(),beforeExpected=JSON.stringify(e0),e1=mutate(e0)
    assert.notEqual(JSON.stringify(e1),beforeExpected,'expected mutation '+i)
    const f=fixture({expected:()=>e1}),w=await f.lookup(request());assert.equal(w.status,'UNKNOWN','wrong expected '+i);assert.equal(f.counts.observed,0)
    const o0=observation(),beforeObserved=JSON.stringify(o0),o1=mutate(o0)
    assert.notEqual(JSON.stringify(o1),beforeObserved,'observed mutation '+i)
    const actual=fixture({observed:()=>o1}),o=await actual.lookup(request());assert.equal(o.status,'UNKNOWN','wrong observed '+i);assert.equal(actual.counts.observed,1)
  }
})
test('actual byte identity and actual generated chapter anchor/range reject missing, wrong or duplicated data',async()=>{
  for(const mutate of [
    o=>{o.sources[0].bytes=Buffer.from('wrong bytes');return o},
    o=>{o.sources[0].sourceRevision='wrong-revision';return o},
    o=>{o.sources[1]=structuredClone(o.sources[0]);return o},
    o=>{o.chapter.bytes=Buffer.from('# Truncated chapter\n');return o},
    o=>{o.chapter.path='chapters/chapter-22.md';return o}
  ]){const f=fixture({observed:mutate});assert.equal((await f.lookup(request())).status,'UNKNOWN');assert.equal(f.counts.observed,1)}
  for(const mutate of [e=>{e.chapter.headingId='another-heading';return e}, e=>{e.chapter.lastLine=5;return e},e=>{e.chapter.firstLine=4;return e}]){
    const f=fixture({expected:mutate});assert.equal((await f.lookup(request())).status,'UNKNOWN')
  }
  // Actual duplicate title and valid exact byte binding still cannot create
  // an unambiguous section. The original expectation fixes the title/anchor.
  const dup=Buffer.from('# Synthetic\n\n## 23.1 什么证据足以作决定\n\nFirst.\n\n## 23.1 什么证据足以作决定\n\nSecond.\n')
  const f=fixture({expected:e=>{e.chapter.byteSize=dup.length;e.chapter.sha256=digest(dup);return e},observed:o=>{o.chapter.bytes=dup;return o}})
  const result=await f.lookup(request());assert.equal(result.status,'UNKNOWN');assert.equal(result.reason,'AMBIGUOUS_CHAPTER_TARGET')
})

test('every object-key selector rejects malformed structure before any port; well-formed non-local keys remain local no-match',async()=>{
  const queries=[
    key=>({kind:'object',objectKey:key}),
    key=>({kind:'practice',practice:'P19',objectKey:key}),
    key=>({kind:'role-stage',role:'Project Manager',stage:'Launch',activity:'coordinate-launch-review',objectKey:key})
  ]
  for(const query of queries){
    const f=fixture()
    for(const key of ['garbage',SOURCE_FAMILY+'|Outcome',SOURCE_FAMILY+'||'+packagePath,
      SOURCE_FAMILY+'|Outcome|/'+packagePath,SOURCE_FAMILY+'|Outcome|phases/../'+packagePath,
      SOURCE_FAMILY+'|Outcome|phases//'+packagePath,SOURCE_FAMILY+'|Outcome|phases/%2e%2e/'+packagePath,
      SOURCE_FAMILY+'|Outcome|phases\\launch.md',SOURCE_FAMILY+'|Outcome|file.md?query',
      SOURCE_FAMILY+'|Outcome|file.md|extra','|Outcome|'+packagePath]){
      const normal=request(query(packageKey)),bad=request(query(key))
      assert.notDeepEqual(bad,normal);assert.equal(bad.query.objectKey,key)
      const result=await f.lookup(bad);assert.equal(result.status,'UNKNOWN',JSON.stringify(result))
      assert.equal(f.counts.checks.length,0);assert.equal(f.counts.expected,0);assert.equal(f.counts.observed,0)
    }
    const good=await f.lookup(request(query(packageKey)))
    assert.equal(good.status,'FOUND',JSON.stringify(good));assert.equal(good.object.key,packageKey)
    for(const key of [SOURCE_FAMILY+'|Artifact|'+packagePath,'github:synthetic/other|Outcome|another/path.md']){
      const result=await f.lookup(request(query(key)));assert.equal(result.status,'NO_MATCH_IN_SCOPE',JSON.stringify(result))
      assert.equal(result.coverage,'COMPLETE_LOCAL_TWO_OBJECTS')
    }
    assert.equal(f.counts.expected,3);assert.equal(f.counts.observed,3)
  }
})

test('the actual locked renderer must have exactly one target title across all heading levels and that title must be H2',async()=>{
  const title=expectation().chapter.title,base=knownChapter.toString('utf8')
  const cases=[
    {text:base+'\n### '+title+'\n',description:'H3 duplicate outside target range'},
    {text:base+'\n# '+title+'\n',description:'H1 duplicate outside target range'},
    {text:base.replace('## '+title,'### '+title),description:'only H3'},
    {text:base+'\n###### '+title+'\n',description:'H6 duplicate outside target range'}
  ]
  for(const c of cases){
    const actual=Buffer.from(c.text)
    assert.notEqual(digest(actual),digest(knownChapter),c.description)
    const e=expectation(),o=observation()
    e.chapter.byteSize=actual.length;e.chapter.sha256=digest(actual);o.chapter.bytes=actual
    assert.equal(e.chapter.sha256,digest(o.chapter.bytes));assert.notEqual(e.chapter.sha256,expectation().chapter.sha256)
    const f=fixture({expected:()=>e,observed:()=>o}),r=await f.lookup(request())
    assert.equal(r.status,'UNKNOWN',c.description+' '+JSON.stringify(r));assert.equal(r.reason,'AMBIGUOUS_CHAPTER_TARGET',c.description)
    assert.equal(f.counts.expected,1);assert.equal(f.counts.observed,1)
  }
  const f=fixture()
  const a=await f.lookup(request({kind:'object',objectKey:packageKey})),b=await f.lookup(request({kind:'object',objectKey:decisionKey}))
  assert.equal(a.status,'FOUND');assert.equal(b.status,'FOUND');assert.deepEqual(a.target,b.target)
  assert.notEqual(a.object.key,b.object.key);assert.equal(f.counts.expected,2);assert.equal(f.counts.observed,2)
})
