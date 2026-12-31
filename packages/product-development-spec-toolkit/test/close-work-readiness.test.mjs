import test from 'node:test'
import assert from 'node:assert/strict'
import {createCloseReadiness} from '../close-work-readiness.mjs'

const cp=x=>structuredClone(x)
const req=(suffix='a')=>({requestId:'request-'+suffix,actor:'actual-close-actor',
  work:'work-'+suffix,contract:'contract-v7',scope:'whole-work',mode:'current',asOf:null,
  target:{number:suffix==='a'?710001:710002,issue:'native-'+suffix,project:'project-fixture'}})
const bind=r=>({work:r.work,contract:r.contract,scope:r.scope})
const b=r=>cp(r)
const iso=t=>new Date(t).toISOString()
const digest='a'.repeat(64), relation='b'.repeat(64), event='c'.repeat(64), workflow='d'.repeat(64), mapping='e'.repeat(64)
const types=['Artifact','Outcome'], criteria=['content-criterion','outcome-criterion'],
  obligations=['content-obligation','outcome-obligation']
const portsDesc=Object.fromEntries(['native','C','D','F'].map(k=>[k,{provider:'independent-'+k,
  sourceIdentity:'source-'+k,sourceVersion:'source-version-'+k}]))
function native(r){
  return {complete:true,sourceIdentity:'source-native',sourceVersion:'source-version-native',
    target:{...r.target,item:'item-'+r.work,field:'field-fixture'},
    issue:{updatedAt:'2026-01-01T00:00:00.000Z',lastEditedAt:'2025-12-31T00:00:00.000Z',
      bodySha256:digest,bodyBytes:100,state:'OPEN',status:'In review',statusId:'issue-review',
      viewerCanSetStatus:true,closedAt:null,stateReason:null},
    project:{updatedAt:'2026-01-01T00:00:00.000Z',status:'In review',optionId:'row-review'},
    coverage:{uniqueActiveRow:true,relationships:true,selectedEvents:true,workflows:true,
      statusMapping:true,beforeAfterMatch:true},
    relationDigest:relation,eventDigest:event,workflowDigest:workflow,mappingDigest:mapping}
}
function basis(n){
  return {issue:n.target.issue,project:n.target.project,item:n.target.item,field:n.target.field,
    issueRevision:n.issue.updatedAt,lastEditedAt:n.issue.lastEditedAt,bodySha256:n.issue.bodySha256,
    rowRevision:n.project.updatedAt,optionId:n.project.optionId,
    relationDigest:n.relationDigest,eventDigest:n.eventDigest,workflowDigest:n.workflowDigest,mappingDigest:n.mappingDigest}
}
function fixture(r){
  const n=native(r), binding=bind(r)
  const act=types.map((type,i)=>({type,id:'actual-'+type,version:'fixed-representation-'+i,
    producer:'producer-'+i,provenance:'provenance-'+i}))
  const expected=types.map((type,i)=>({id:'result-'+i,necessity:'REQUIRED',scope:'scope-'+i,
    type,criteria:[criteria[i]],obligations:[{criterion:criteria[i],obligation:obligations[i]}]}))
  const conditions=['prerequisite','successor','exit','relation'].map(kind=>({binding,id:'condition-'+kind,
    kind,state:'SATISFIED',evidence:'condition-proof-'+kind}))
  const C={
    contract:{binding,effective:true,source:'independent-fixed-contract',acceptance:'acceptance-spec',
      nativeIssue:r.target.issue,nativeProject:r.target.project,expected,
      conditions:conditions.map(({kind,id})=>({kind,id}))},
    fulfilments:act.map((a,i)=>({binding,result:'result-'+i,state:'PRESENT',scope:'scope-'+i,
      evidence:'fulfilment-proof-'+i,actual:cp(a)})),
    absenceObservations:[],
    actualVersions:act.map((a,i)=>({binding,result:'result-'+i,scope:'scope-'+i,actual:cp(a),
      representationVersion:a.version,kind:i===0?'fixed-artifact-version':'fixed-outcome-observation',
      source:'version-source-'+i,representationProof:'version-proof-'+i,authorityRevision:'authority-v10'}))
  }
  const D={
    evaluations:act.map((a,i)=>({binding,result:'result-'+i,criterion:criteria[i],obligation:obligations[i],
      scope:'scope-'+i,actual:cp(a),id:'finding-'+i,reviewer:'reviewer-'+i,qualified:true,independent:true,
      evidence:'evaluation-proof-'+i,expectation:'independent-expectation-'+i,
      verification:'verification-'+i,judgement:'SATISFIED'})),
    evaluationAuthorities:act.map((a,i)=>({binding,result:'result-'+i,criterion:criteria[i],obligation:obligations[i],
      scope:'scope-'+i,actual:cp(a),finding:'finding-'+i,reviewer:'reviewer-'+i,authorityRevision:'authority-v10',
      action:'evaluate-result',verdict:'ALLOW',effective:true,source:'review-grant-'+i,
      qualificationEvidence:'qualification-'+i,independenceEvidence:'independence-'+i})),
    evidenceAccess:act.map((a,i)=>({binding,result:'result-'+i,criterion:criteria[i],obligation:obligations[i],
      scope:'scope-'+i,actual:cp(a),finding:'finding-'+i,reviewer:'reviewer-'+i,authorityRevision:'authority-v10',
      action:'obtain-evaluation-evidence',verdict:'ALLOW',effective:true,complete:true,source:'evidence-grant-'+i,
      coverageEvidence:'coverage-'+i,acquisitionEvidence:'acquisition-'+i,
      observed:{evidence:'evaluation-proof-'+i,expectation:'independent-expectation-'+i,verification:'verification-'+i}}))
  }
  const F={conditions,
    decision:{binding,kind:'overall-acceptance',acceptance:'acceptance-spec',effective:true,
      decider:'actual-decider',source:'actual-decision-source',id:'decision-3',authorityVerified:true,
      findings:act.map((a,i)=>({result:'result-'+i,criterion:criteria[i],obligation:obligations[i],
        actual:cp(a),finding:'finding-'+i})),verdict:'ACCEPTED'},
    authorization:{binding,actor:r.actor,action:'close-work',decision:'decision-3',
      effective:true,source:'actual-action-grant',nativeIssue:r.target.issue,nativeProject:r.target.project,
      exclusiveMaintainer:true,verdict:'ALLOW'},
    occupancy:{binding:b(r),state:'CLEAR',authorityRevision:'authority-v10',source:'occupancy-source',
      observationEvidence:'independent-occupancy-observation'}}
  const contractVersionRef={type:'ContractVersion',work:r.work,scope:'whole-work',version:'contract-v7',
    source:'independent-fixed-contract',sourceIdentity:'source-C',sourceVersion:'source-version-C',locator:'anchor-C',
    authorityRevision:'authority-v10',decisionRef:'adoption-decision-C',authoritySourceRef:'adoption-source-C',
    use:'current',asOf:null,evidence:'independently-confirmed-professional-contract-version'}
  return {r,n,C,D,F,contractVersionRef}
}
function rig(options={}){
  const a=fixture(req()),other=fixture(req('b'))
  const data=new Map([[a.r.work,a],[other.r.work,other]])
  const log=[], calls={native:0,C:0,D:0,F:0}, gates={native:0,C:0,D:0,F:0}
  const now=Date.now(), validFrom=iso(now-100000),validUntil=iso(now+100000)
  // The authority map is independent of the provider records. This is a
  // trusted SYNTHETIC composition root; the caller cannot add proof fields.
  const authorization=new Map()
  for(const item of data.values())for(const channel of Object.keys(portsDesc)){
    const p=portsDesc[channel]
    authorization.set(item.r.work+':'+channel,{binding:b(item.r),channel,provider:p.provider,
      purpose:'inspect-close-readiness',action:'read-bound-source',verdict:'ALLOW',effective:true,
      source:'independent-access-authority-'+channel,permission:'permission-'+channel,
      revision:'grant-revision-1',accessReceipt:'access-receipt-'+channel,sourceIdentity:p.sourceIdentity,
      sourceVersion:p.sourceVersion,sourceScope:'whole-work',capability:'authorized-content',validFrom,validUntil})
  }
  const ports={}
  for(const [channel,desc] of Object.entries(portsDesc)){
    if(options.missing===channel)continue
    ports[channel]={...desc,async read({binding,access}){
      const x=data.get(binding.work)
      calls[channel]++;log.push({actualCall:channel,work:binding.work,provider:desc.provider})
      options.read?.(x,channel,calls[channel])
      if(channel==='native')return {...cp(x.n),observedAt:iso(Date.now())}
      const payload=cp(x[channel])
      let envelope={channel,provider:desc.provider,binding:b(x.r),sourceIdentity:desc.sourceIdentity,
        sourceVersion:desc.sourceVersion,accessReceipt:access.accessReceipt,accessRevision:access.revision,
        sourceProof:'real-synthetic-source-proof-'+channel,coverageProof:'coverage-proof-'+channel,
        acquisitionProof:'acquisition-proof-'+channel,complete:true,authorityRevision:'authority-v10',
        observedAt:iso(Date.now()),nativeBasis:basis(x.n),payload,
        sourceRef:{type:'professional-'+channel,namespace:'fiction',objectId:'object-'+channel,
          version:desc.sourceVersion,locator:'anchor-'+channel,scope:access.sourceScope,use:x.r.mode,asOf:x.r.asOf},
        applicability:{verdict:'APPLICABLE',sourceIdentity:desc.sourceIdentity,sourceVersion:desc.sourceVersion,
          locator:'anchor-'+channel,scope:access.sourceScope,use:x.r.mode,asOf:x.r.asOf,
          decisionRef:'adoption-decision-'+channel,authoritySourceRef:'adoption-source-'+channel,
          effectiveFrom:'2020-01-01T00:00:00.000Z',effectiveUntil:null}}
      if(channel==='C')envelope.contractVersionRef=cp(x.contractVersionRef)
      envelope=options.envelope?.(envelope,channel,calls[channel])??envelope
      return envelope
    }}
  }
  const control=createCloseReadiness({ports,async resolveAccess({binding,channel}){
    gates[channel]++;log.push({actualGate:channel,work:binding.work})
    const a=authorization.get(binding.work+':'+channel)
    options.gate?.(a,channel,gates[channel])
    return cp(a)
  }})
  function historical(){
    a.r.mode='historical';a.r.asOf='2025-12-31T00:00:00.000Z'
    for(const channel of Object.keys(portsDesc))authorization.get(a.r.work+':'+channel).binding=b(a.r)
    a.F.occupancy.binding=b(a.r)
    a.contractVersionRef.use='historical';a.contractVersionRef.asOf=a.r.asOf
  }
  function partial(){
    a.r.contract=null;a.contractVersionRef=null;a.n.coverage.relationships=false
    a.C={contract:null,fulfilments:null};a.D={evaluations:[]};a.F={conditions:[],occupancy:null}
    for(const channel of Object.keys(portsDesc)){
      const p=authorization.get(a.r.work+':'+channel);p.binding=b(a.r)
      if(channel!=='native')p.sourceScope='partial-'+channel
    }
  }
  return {a,other,control,log,calls,gates,authorization,historical,partial}
}
const check=(o,expected)=>{assert.equal(o.readiness,expected);assert.equal(o.readOnly,true);
  assert.equal(o.actionAuthorized,false);assert.equal(o.nativeMutationAvailable,false);assert.equal(o.dependentRelease,false)}
const evidence=(g,o)=>console.log('READINESS_FIXTURE '+JSON.stringify({actualCalls:g.calls,actualGates:g.gates,log:g.log,result:o}))
function missing(x,i){
  x.C.fulfilments[i].state='MISSING'
  x.C.absenceObservations.push({binding:bind(x.r),result:'result-'+i,scope:'scope-'+i,resultType:types[i],
    obligations:[{criterion:criteria[i],obligation:obligations[i]}],state:'MISSING',complete:true,
    evidence:'fulfilment-proof-'+i,authorityRevision:'authority-v10',observer:'absence-observer',
    source:'absence-source',accessAuthority:'absence-grant',coverageEvidence:'absence-coverage',
    accessVerdict:'ALLOW',effective:true})
}
test('real independent trusted synthetic provider observations produce READY but not authority',async()=>{
  const g=rig(),o=await g.control.inspect(g.a.r);check(o,'READY')
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
  assert.deepEqual(g.gates,{native:4,C:4,D:4,F:4})
  assert.equal(o.sources.length,3);assert.equal(o.requestedVersionPresent,true);assert.equal(o.contractVersionKnown,true);evidence(g,o)
})
test('raw caller proof, ALLOW, or extra body is never an input to trusted ports',async()=>{
  const g=rig()
  for(const field of [{facts:g.a.C},{proof:{verdict:'ALLOW'}},{allow:true},{body:'untrusted'}]){
    check(await g.control.inspect({...g.a.r,...field}),'UNKNOWN')
  }
  assert.deepEqual(g.calls,{native:0,C:0,D:0,F:0});evidence(g,await g.control.inspect({}))
})
test('no authenticated source access, wrong scope/source, or metadata-only cannot invoke that content port',async()=>{
  for(const variant of ['DENY','UNKNOWN','wrong-source','wrong-version','metadata-only','expired','other-target']){
    const g=rig({gate:(x,k)=>{if(k==='C'){
      if(variant==='DENY'||variant==='UNKNOWN')x.verdict=variant
      if(variant==='wrong-source')x.sourceIdentity='other-source'
      if(variant==='wrong-version')x.sourceVersion='old-route'
      if(variant==='metadata-only')x.capability='authorized-metadata'
      if(variant==='expired')x.validUntil='2020-01-01T00:00:00.000Z'
      if(variant==='other-target')x.binding.target.issue='another-issue'
    }}})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.deepEqual(g.calls,{native:2,C:0,D:2,F:2});evidence(g,o)
  }
})
test('native permission denial makes zero native or professional calls',async()=>{
  const g=rig({gate:(x,k)=>{if(k==='native')x.verdict='DENY'}})
  check(await g.control.inspect(g.a.r),'UNKNOWN')
  assert.deepEqual(g.calls,{native:0,C:0,D:0,F:0})
})
test('known lawful same-scope missing result denied; wrong scope and missing proof remain unknown',async()=>{
  for(const variant of ['known','wrong-scope','no-proof']){
    const g=rig();missing(g.a,1)
    if(variant==='wrong-scope')g.a.C.fulfilments[1].scope='other-scope'
    if(variant==='no-proof')g.a.C.absenceObservations=[]
    const o=await g.control.inspect(g.a.r);check(o,variant==='known'?'DENIED':'UNKNOWN')
    evidence(g,o)
  }
})
test('independently observed known C absence rejects without guessing D/F; otherwise missing provider unknown',async()=>{
  const g=rig({missing:'D'});missing(g.a,0)
  check(await g.control.inspect(g.a.r),'DENIED');assert.equal(g.calls.D,0)
  const g2=rig({missing:'F'});check(await g2.control.inspect(g2.a.r),'UNKNOWN');assert.equal(g2.calls.F,0)
})
test('actual Outcome missing fixed reference or independently verified representation is unknown',async()=>{
  for(const v of ['no-version','no-version-proof','wrong-version']){
    const g=rig()
    if(v==='no-version')delete g.a.C.fulfilments[1].actual.version
    if(v==='no-version-proof')g.a.C.actualVersions.pop()
    if(v==='wrong-version')g.a.C.actualVersions[1].representationVersion='old-version'
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.reason,'outcome-fixed-representation-unresolved');evidence(g,o)
  }
})
test('wrong provider identity, work/version/scope, prior native digest and coverage cannot pass',async()=>{
  const variants=[
    ['provider',e=>{e.provider='different-member'}],['work',e=>{e.binding.work='other-work'}],
    ['version',e=>{e.binding.contract='old-contract'}],['scope',e=>{e.binding.scope='partial-work'}],
    ['native-basis',e=>{e.nativeBasis.bodySha256='f'.repeat(64)}],
    ['coverage',e=>{e.complete=false}],['acquisition',e=>{e.acquisitionProof=null}],
    ['source-revision',e=>{e.sourceVersion='old'}]
  ]
  for(const [caseName,edit] of variants){
    const g=rig({envelope:(e,k)=>{if(k==='D')edit(e);return e}})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN');evidence(g,o)
  }
})
test('actual evaluator authority, lawful evidence and competing maintainer bound',async()=>{
  for(const variant of ['reviewer-denied','evidence-unknown','busy-unknown','busy-confirmed']){
    const g=rig()
    if(variant==='reviewer-denied')g.a.D.evaluationAuthorities[0].verdict='DENY'
    if(variant==='evidence-unknown')g.a.D.evidenceAccess[1].verdict='UNKNOWN'
    if(variant==='busy-unknown')g.a.F.occupancy.state='UNKNOWN'
    if(variant==='busy-confirmed')g.a.F.occupancy.state='BUSY'
    const o=await g.control.inspect(g.a.r);check(o,variant==='busy-confirmed'?'DENIED':'UNKNOWN');evidence(g,o)
  }
})
test('read-before/after authority, native and grant drift with real observations remain unknown',async()=>{
  for(const v of ['native-body','native-row','C-source','access-after']){
    const g=rig({read:(x,k,n)=>{
      if(v==='native-body'&&k==='native'&&n===2)x.n.issue.bodySha256='f'.repeat(64)
      if(v==='native-row'&&k==='native'&&n===2)x.n.project.updatedAt='2026-01-02T00:00:00.000Z'
      if(v==='C-source'&&k==='C'&&n===2)x.C.contract.source='other-contract-source'
    },gate:(x,k,n)=>{if(v==='access-after'&&k==='D'&&n===2)x.revision='grant-revision-2'}})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN');evidence(g,o)
  }
})
test('valid historical evidence remains historical not current; stale history cannot masquerade as current',async()=>{
  const g=rig();g.historical()
  const h=await g.control.inspect(g.a.r);check(h,'UNKNOWN');assert.equal(h.historicalObservation,'BOUND');assert.equal(h.requestedVersionPresent,true);assert.equal(h.contractVersionKnown,true)
  const fake={...g.a.r,mode:'current',asOf:null}
  check(await g.control.inspect(fake),'UNKNOWN')
  assert.equal(g.calls.native,2);evidence(g,h)
})
test('native preconditions remain separate; rightful independent request not globally blocked',async()=>{
  const g=rig()
  g.a.n.issue.status='In progress';g.a.n.project.status='In progress'
  const x=await g.control.inspect(g.a.r);check(x,'DENIED')
  const y=await g.control.inspect(g.other.r);check(y,'READY')
  evidence(g,x);evidence(g,y)
})
test('partial verified native coverage permits independent source observations; identity mismatch stops',async()=>{
  const g=rig();g.a.n.coverage.relationships=false
  const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN');assert.equal(o.reason,'native-necessary-coverage-unresolved')
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
  const other=rig();other.a.n.target.issue='other-native'
  check(await other.control.inspect(other.a.r),'UNKNOWN')
  assert.equal(other.calls.C,0);assert.equal(other.calls.D,0);assert.equal(other.calls.F,0)
})

test('unknown actual contract version and partial relation still legally consume distinct partial C/D/F',async()=>{
  const g=rig({envelope:(e,k)=>{e.complete=false;return e}});g.partial()
  const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN');assert.equal(o.reason,'true-contract-version-unresolved')
  assert.equal(o.requestedVersionPresent,false);assert.equal(o.contractVersionKnown,false);assert.equal(o.nativeNecessaryCoverage,false)
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
  assert.deepEqual(o.sources.map(s=>[s.channel,s.observed,s.scope]),[['C',true,'partial-C'],['D',true,'partial-D'],['F',true,'partial-F']])
  assert.ok(o.sources[0].missing.includes('true-contract-version'))
  assert.ok(o.sources[1].missing.includes('actual-evaluator-authority'))
  assert.ok(o.sources[2].missing.includes('actual-overall-decision'))
  evidence(g,o)
})
test('partial contract with one source unpermitted still observes only the other two',async()=>{
  const g=rig({gate:(a,k)=>{if(k==='D')a.verdict='UNKNOWN'},envelope:e=>{e.complete=false;return e}})
  g.partial();const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
  assert.deepEqual(g.calls,{native:2,C:2,D:0,F:2})
  assert.deepEqual(o.sources.map(s=>s.observed),[true,false,true]);evidence(g,o)
})
test('old source or adoption outside current actual use is not a current READY',async()=>{
  for(const v of ['historical','expired-adoption','unproven-adoption','scope-mismatch','version-mismatch']){
    const g=rig({envelope:(e,k)=>{if(k==='D'){
      if(v==='historical'){e.sourceRef.use='historical';e.sourceRef.asOf='2025-01-01T00:00:00.000Z';
        e.applicability.use='historical';e.applicability.asOf=e.sourceRef.asOf}
      if(v==='expired-adoption')e.applicability.effectiveUntil='2025-01-01T00:00:00.000Z'
      if(v==='unproven-adoption')e.applicability.decisionRef=null
      if(v==='scope-mismatch')e.applicability.scope='other-scope'
      if(v==='version-mismatch')e.applicability.sourceVersion='old-version'
    }return e}})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.sources[1].observed,true);assert.equal(o.sources[1].coverage.applicabilityProven,false)
    evidence(g,o)
  }
})
test('native and source diagnostic output is explicit safe whitelist, not arbitrary canary',async()=>{
  const canary='SYNTHETIC_PRIVATE_CANARY_DO_NOT_PRINT'
  const g=rig({envelope:(e,k)=>{if(k==='D'){
    e.payload.privateText=canary;e.privateField=canary;e.sourceRef.privateField=canary
  }return e}})
  g.a.n.issue.body=canary;g.a.n.project.unexpected=canary;g.a.n.coverage.extra=canary
  const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
  assert.ok(!JSON.stringify(o).includes(canary));assert.equal(o.sources[1].observed,true)
  assert.equal(o.sources[1].sourceRef,null)
  evidence(g,o)
})

test('caller nonempty version is not independent true current ContractVersion evidence',async()=>{
  for(const mode of ['missing','wrong-version','historical-only','wrong-source-proof']){
    const g=rig()
    if(mode==='missing'){g.a.C.contract=null;g.a.contractVersionRef=null}
    if(mode==='wrong-version'){
      g.a.r.contract='caller-arbitrary-version'
      for(const k of Object.keys(portsDesc))g.authorization.get(g.a.r.work+':'+k).binding=b(g.a.r)
    }
    if(mode==='historical-only'){g.a.contractVersionRef.use='historical';g.a.contractVersionRef.asOf='2025-12-31T00:00:00.000Z'}
    if(mode==='wrong-source-proof')g.a.contractVersionRef.source='different-contract-source'
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.requestedVersionPresent,true);assert.equal(o.contractVersionKnown,false)
    evidence(g,o)
  }
})
test('actual same-scope ContractVersion independently known even if other results or native coverage unknown',async()=>{
  for(const mode of ['missing-D','missing-results','native-partial','request-null-known']){
    const g=rig(mode==='missing-D'?{missing:'D'}:{})
    if(mode==='missing-results'){g.a.C.contract.expected=[];g.a.C.fulfilments=[]}
    if(mode==='native-partial')g.a.n.coverage.relationships=false
    if(mode==='request-null-known'){
      g.a.r.contract=null
      for(const k of Object.keys(portsDesc))g.authorization.get(g.a.r.work+':'+k).binding=b(g.a.r)
    }
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.requestedVersionPresent,mode!=='request-null-known')
    assert.equal(o.contractVersionKnown,true);evidence(g,o)
  }
})
