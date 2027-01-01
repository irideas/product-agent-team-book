import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createSSRApp,h} from 'vue'
import {renderToString} from '@vue/server-renderer'
import {createLookupReaderData} from '../src/book/.vitepress/book-lookup-reader-data.mjs'
import {createLookupReaderModel,READER_SCOPE} from '../src/book/.vitepress/theme/book-lookup-reader-model.mjs'
import BookLookupReader from '../src/book/.vitepress/theme/BookLookupReader.mjs'
import {SOURCE_FAMILY,SOURCE_REVISION} from '../src/book/.vitepress/book-lookup-slice.mjs'

const version='chapter-23@0123456789012345678901234567890123456789'
const other='chapter-23@abcdef0123456789abcdef0123456789abcdef01'
const descriptor={scope:READER_SCOPE,scopeVersion:version,target:{path:'chapters/chapter-23.md',title:'23.1 什么证据足以作决定',headingId:'_23-1-什么证据足以作决定',firstLine:3,lastLine:6,href:'/chapters/chapter-23.html#'+encodeURIComponent('_23-1-什么证据足以作决定')}}
const digest=b=>createHash('sha256').update(b).digest('hex')
const p='phases/7-launch/outcomes/go-no-go-decision-package.md',d='phases/7-launch/outcomes/go-no-go-decision.md'
const key=path=>SOURCE_FAMILY+'|Outcome|'+path
const b1=Buffer.from('synthetic approved preparation fixture\n'),b2=Buffer.from('synthetic approved decision fixture\n')
const chapter=Buffer.from('# Synthetic reader fixture\n\n## 23.1 什么证据足以作决定\n\nSynthetic exact bounded section.\n\n## 23.2 Next\n')
const row=(path,name,primaryRole,activity,practices,b)=>({key:key(path),family:SOURCE_FAMILY,type:'Outcome',canonicalPath:path,name,primaryRole,stage:'Launch',activity,practices,byteSize:b.length,sha256:digest(b)})
function expected(){return {bookId:'synthetic-private-book',scopeVersion:version,scope:READER_SCOPE,sourceRevision:SOURCE_REVISION,sourceRef:'PRIVATE_ACCEPTANCE_CANARY',sourceVersion:'private-accepted-version',state:'ACCEPTED_COMPLETE_SLICE',
  records:[row(p,'开放判断准备已充分','Project Manager','coordinate-launch-review',['P19'],b1),row(d,'是否开放的决定','Product Owner','review-go-no-go',['P19','P26','P29'],b2)],
  chapter:{path:'chapters/chapter-23.md',byteSize:chapter.length,sha256:digest(chapter),title:'23.1 什么证据足以作决定',headingId:'_23-1-什么证据足以作决定',firstLine:3,lastLine:6}}}
function observed(){return {bookId:'synthetic-private-book',scopeVersion:version,scope:READER_SCOPE,sourceRevision:SOURCE_REVISION,sourceRef:'PRIVATE_OBS_CANARY',sourceVersion:'private-observation-version',state:'COMPLETE_LOCAL_OBSERVATION',
 records:[row(d,'是否开放的决定','Product Owner','review-go-no-go',['P29','P19','P26'],b2),row(p,'开放判断准备已充分','Project Manager','coordinate-launch-review',['P19'],b1)],
 chapter:{path:'chapters/chapter-23.md',bytes:Buffer.from(chapter)},sources:[{key:key(p),sourceRevision:SOURCE_REVISION,bytes:Buffer.from(b1)},{key:key(d),sourceRevision:SOURCE_REVISION,bytes:Buffer.from(b2)}]}}
function fixture({context,access,observation,clock=()=>new Date('2027-01-01T12:00:00Z')}={}){
  const calls={context:[],access:[],expected:0,observed:0}
  const adapter=createLookupReaderData({
    clock,
    resolveCurrentScope:async({phase,scopeVersion})=>{calls.context.push(phase);const a={actorId:'PRIVATE_ACTOR_CANARY',bookId:'synthetic-private-book',scopeVersion:version,scope:READER_SCOPE,sourceRevision:SOURCE_REVISION,
      presentation:{state:'AUTHORIZED_BOUNDED_READER_PROJECTION',permissionRef:'PRIVATE_PRESENTATION_CANARY',validFrom:'2027-01-01T00:00:00Z',validUntil:'2027-01-02T00:00:00Z'}};return context?context(a,phase):a},
    resolveAccess:async({request:r,phase})=>{calls.access.push(phase);const a={actorId:r.actorId,bookId:r.bookId,scopeVersion:r.scopeVersion,scope:r.scope,purpose:r.purpose,sourceRevision:r.sourceRevision,
      validFrom:'2027-01-01T00:00:00Z',validUntil:'2027-01-02T00:00:00Z',authority:{sourceRef:'PRIVATE_ACCEPTANCE_CANARY',sourceVersion:'private-accepted-version',permissionRef:'PRIVATE_READ_A_CANARY',state:'AUTHORIZED_EXACT_READ'},observation:{sourceRef:'PRIVATE_OBS_CANARY',sourceVersion:'private-observation-version',permissionRef:'PRIVATE_READ_O_CANARY',state:'AUTHORIZED_EXACT_READ'}};return access?access(a,phase):a},
    readExpected:async()=>{calls.expected++;return expected()},
    readObserved:async()=>{calls.observed++;const o=observed();return observation?observation(o):o}
  })
  const bridge=adapter.lookup
  return {adapter,bridge,calls,model:createLookupReaderModel({descriptor,lookup:bridge})}
}
const ssr=model=>renderToString(createSSRApp({render:()=>h(BookLookupReader,{model})}))
const safe=v=>assert.doesNotMatch(typeof v==='string'?v:JSON.stringify(v),/PRIVATE_|synthetic approved|Synthetic exact|sourceRef|permissionRef|actorId|readExpected|readObserved/)
test('actual C01 to public response to real Vue SSR: ambiguous P19, explicit selection and distinct actual same target',async()=>{
  const {model,calls}=fixture()
  await model.search({kind:'practice',practice:'P19'})
  assert.equal(model.state.value.status,'AMBIGUOUS');assert.equal(model.state.value.items.length,2)
  let html=await ssr(model);safe(html);assert.match(html,/找到多个候选/);assert.match(html,/选择此知识对象/);assert.match(html,/开放判断准备已充分/);assert.match(html,/是否开放的决定/);assert.doesNotMatch(html,/href="\/chapters/)
  assert.match(html,/role="status"/);assert.match(html,/aria-live="polite"/)
  const both=model.state.value.items
  assert.notEqual(both[0].objectKey,both[1].objectKey);assert.deepEqual(both[0].target,both[1].target)
  await model.choose(key(p));assert.equal(model.state.value.status,'FOUND');assert.equal(model.state.value.items[0].objectKey,key(p))
  html=await ssr(model);safe(html);assert.match(html,/找到知识对象/);assert.match(html,/查阅路径：P19/);assert.match(html,/href="\/chapters\/chapter-23\.html#_23-1-/);assert.doesNotMatch(html,/没有本次关联来路/)
  assert.equal(calls.expected,2);assert.equal(calls.observed,2)
})
test('actual role-stage and direct lookup: no fabricated return, proper UNKNOWN vs complete local zero in actual Vue markup',async()=>{
  const {model,calls}=fixture()
  await model.search({kind:'role-stage',role:'Product Owner',stage:'Launch',activity:'review-go-no-go'})
  assert.equal(model.state.value.items[0].objectKey,key(d));let html=await ssr(model);assert.match(html,/查阅路径：产品负责人/);safe(html)
  await model.search({kind:'term',name:'是否开放的决定'});assert.equal(model.state.value.via,null);html=await ssr(model)
  assert.match(html,/直接查阅，没有本次关联来路/);assert.match(html,/class="book-lookup-reader vp-raw"/);assert.doesNotMatch(html,/查阅路径：/)
  await model.search({kind:'practice',practice:'P6'});assert.equal(model.state.value.status,'NO_MATCH_IN_SCOPE');html=await ssr(model)
  assert.match(html,/不是全书无结果/);assert.doesNotMatch(html,/href="\/chapters/)
  const f=fixture({observation:o=>{o.sources.pop();return o}})
  await f.model.search({kind:'practice',practice:'P6'});assert.equal(f.model.state.value.status,'UNKNOWN');html=await ssr(f.model)
  assert.match(html,/依据、版本或查阅范围未确认/);assert.doesNotMatch(html,/不是全书无结果|href="\/chapters/);safe(html);assert.equal(f.calls.observed,1)
  assert.equal(calls.expected,3);assert.equal(calls.observed,3)
})
test('actual separate presentation qualification and C01 read permission: no read on denied or wrong scope; later loss hides projection',async()=>{
  for(const opts of [{context:a=>({...a,presentation:{...a.presentation,state:'DENIED'}})},{context:a=>({...a,scopeVersion:other})},{access:a=>({...a,authority:{...a.authority,state:'DENIED'}})}]){
    const f=fixture(opts);await f.model.search({kind:'practice',practice:'P19'});assert.equal(f.model.state.value.status,'UNKNOWN');assert.equal(f.calls.expected,0);assert.equal(f.calls.observed,0)
  }
  const f=fixture({context:(a,phase)=>phase==='AFTER_LOOKUP'?{...a,presentation:{...a.presentation,state:'DENIED'}}:a})
  const value=await f.bridge({requestId:1,scopeVersion:version,query:{kind:'practice',practice:'P19'}})
  assert.equal(value.status,'UNKNOWN');assert.deepEqual(value.items,[]);assert.equal(f.calls.observed,1);safe(value)
  const g=fixture();assert.equal(await g.bridge({requestId:1,scopeVersion:version,query:{kind:'practice',practice:'P19'},actorId:'caller-fake'}),null)
  assert.deepEqual(g.calls,{context:[],access:[],expected:0,observed:0})
})
test('real response promises are bound to the active request and version: earlier effects cannot replace newer state',async()=>{
  const f=fixture();const deferred=[]
  const model=createLookupReaderModel({descriptor,lookup:r=>new Promise(resolve=>deferred.push({r,resolve}))})
  const old=model.search({kind:'practice',practice:'P19'}),fresh=model.search({kind:'term',name:'是否开放的决定'})
  assert.equal(model.state.value.status,'PENDING');assert.equal(deferred.length,2);assert.notEqual(deferred[0].r.requestId,deferred[1].r.requestId)
  deferred[1].resolve(await f.bridge(deferred[1].r));await fresh;assert.equal(model.state.value.items[0].objectKey,key(d))
  deferred[0].resolve(await f.bridge(deferred[0].r));await old;assert.equal(model.state.value.items[0].objectKey,key(d))
  const third=model.search({kind:'practice',practice:'P19'});model.setDescriptor({...descriptor,scopeVersion:other})
  deferred[2].resolve(await f.bridge(deferred[2].r));await third;assert.equal(model.state.value.status,'IDLE');assert.deepEqual(model.state.value.items,[])
  const fourth=model.search({kind:'practice',practice:'P19'})
  deferred[3].resolve({...await f.bridge(deferred[0].r),requestId:deferred[3].r.requestId});await fourth
  assert.equal(model.state.value.status,'UNKNOWN');assert.deepEqual(model.state.value.items,[])
  const malformed=model.search({kind:'practice',practice:'P19'})
  const reply=await f.bridge(deferred[0].r)
  deferred[4].resolve({...reply,scopeVersion:other,requestId:deferred[4].r.requestId,permissionRef:'PRIVATE_CANARY'});await malformed
  assert.equal(model.state.value.status,'UNKNOWN');safe(await ssr(model))
})

test('descriptor comes from separate actual C01 verification before a reader is prepared; missing or unpermitted preparation is zero content',async()=>{
  const f=fixture()
  const got=await f.adapter.prepareDescriptor(version)
  assert.deepEqual(got,descriptor);assert.equal(f.calls.expected,1);assert.equal(f.calls.observed,1)
  const m=createLookupReaderModel({descriptor:got,lookup:f.bridge})
  await m.search({kind:'practice',practice:'P19'});assert.equal(m.state.value.status,'AMBIGUOUS')
  await m.choose(key(p));assert.equal(m.state.value.items[0].objectKey,key(p));assert.equal(f.calls.expected,3);assert.equal(f.calls.observed,3)
  const absent=fixture();const bad=createLookupReaderModel({scopeVersion:version,lookup:absent.bridge})
  await bad.search({kind:'practice',practice:'P19'});assert.equal(bad.state.value.status,'UNKNOWN');assert.deepEqual(absent.calls,{context:[],access:[],expected:0,observed:0})
  const denied=fixture({context:a=>({...a,presentation:{...a.presentation,state:'DENIED'}})})
  assert.equal(await denied.adapter.prepareDescriptor(version),null);assert.equal(denied.calls.access.length,0);assert.equal(denied.calls.expected,0);assert.equal(denied.calls.observed,0)
  const noRead=fixture({access:a=>({...a,authority:{...a.authority,state:'DENIED'}})})
  assert.equal(await noRead.adapter.prepareDescriptor(version),null);assert.equal(noRead.calls.expected,0);assert.equal(noRead.calls.observed,0)
})
test('correct envelope identity is insufficient: actual wrong professional answer, role, revision, target, text or via stays UNKNOWN',async()=>{
  const f=fixture(),good=await f.bridge({requestId:1,scopeVersion:version,query:{kind:'practice',practice:'P26'}})
  const prep=await f.bridge({requestId:2,scopeVersion:version,query:{kind:'practice',practice:'P19',objectKey:key(p)}})
  assert.equal(good.status,'FOUND');assert.equal(prep.status,'FOUND');assert.notEqual(good.items[0].objectKey,prep.items[0].objectKey)
  for(const [label,mutate] of [
    ['different actually valid Outcome',v=>{v.items[0]=structuredClone(prep.items[0])}],
    ['wrong role',v=>{v.items[0].primaryRole='Project Manager'}],
    ['wrong fixed source revision',v=>{v.items[0].sourceRevision='0'.repeat(40)}],
    ['self-consistent but nonexistent anchor',v=>{v.items[0].target.headingId='synthetic-absent-anchor';v.items[0].target.href='/chapters/chapter-23.html#synthetic-absent-anchor'}],
    ['source text canary',v=>{v.items[0].name='PRIVATE_BAD_NAME_CANARY'}],
    ['via text canary',v=>{v.via.label='PRIVATE_BAD_VIA_CANARY'}],
    ['valid via from wrong query',v=>{v.via=structuredClone(prep.via)}],
    ['wrong range',v=>{v.items[0].target.lastLine++}],
    ['false local zero',v=>{v.status='NO_MATCH_IN_SCOPE';v.items=[]}]
  ]){
    const bad=structuredClone(good);mutate(bad)
    assert.notDeepEqual(bad,good,label);assert.equal(bad.requestId,good.requestId);assert.equal(bad.scopeVersion,good.scopeVersion)
    const model=createLookupReaderModel({descriptor,lookup:async r=>({...bad,requestId:r.requestId})})
    await model.search({kind:'practice',practice:'P26'})
    assert.equal(model.state.value.status,'UNKNOWN',label);assert.deepEqual(model.state.value.items,[])
    const html=await ssr(model);safe(html);assert.doesNotMatch(html,/synthetic-absent-anchor|href="\/chapters/);assert.match(html,/依据、版本或查阅范围未确认/)
  }
  const legit=createLookupReaderModel({descriptor,lookup:f.bridge})
  await legit.search({kind:'practice',practice:'P26'});assert.equal(legit.state.value.items[0].objectKey,key(d))
  await legit.search({kind:'practice',practice:'P19',objectKey:key(p)});assert.equal(legit.state.value.items[0].objectKey,key(p))
  await legit.search({kind:'object',objectKey:'garbage'});assert.equal(legit.state.value.status,'UNKNOWN');assert.equal(f.calls.expected,4)
})
test('strict UTC actual presentation qualification: invalid normalized dates are not permission; half-open valid edge works',async()=>{
  const clock=()=>new Date('2027-03-02T00:00:00Z')
  const actualReadWindow=a=>({...a,validFrom:'2027-03-02T00:00:00Z',validUntil:'2027-03-03T00:00:00Z'})
  const window=(from,until)=>(a=>({...a,presentation:{...a.presentation,validFrom:from,validUntil:until}}))
  assert.equal(new Date(Date.parse('2027-02-30T00:00:00Z')).toISOString(),'2027-03-02T00:00:00.000Z')
  for(const [from,until] of [
    ['2027-02-30T00:00:00Z','2027-03-03T00:00:00Z'],
    ['2027-03-01T24:00:00Z','2027-03-03T00:00:00Z'],
    ['2027-03-02T00:00:00+00:00','2027-03-03T00:00:00Z'],
    ['2027-03-01T00:00:00Z','2027-03-02T00:00:00Z']
  ]){
    const f=fixture({clock,context:window(from,until),access:actualReadWindow})
    assert.equal(await f.adapter.prepareDescriptor(version),null)
    await f.model.search({kind:'practice',practice:'P19'});assert.equal(f.model.state.value.status,'UNKNOWN')
    assert.equal(f.calls.access.length,0);assert.equal(f.calls.expected,0);assert.equal(f.calls.observed,0)
  }
  const f=fixture({clock,context:window('2027-03-02T00:00:00Z','2027-03-03T00:00:00Z'),access:actualReadWindow})
  assert.deepEqual(await f.adapter.prepareDescriptor(version),descriptor)
  await f.model.search({kind:'practice',practice:'P19'});assert.equal(f.model.state.value.status,'AMBIGUOUS');assert.equal(f.calls.access.length,6);assert.equal(f.calls.expected,2);assert.equal(f.calls.observed,2)
})
