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
const check=(o,expected)=>{assert.equal(o.readiness,expected);assert.equal(o.diagnosticSchemaVersion,2);assert.ok(o.coverage);assert.equal(o.readOnly,true);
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

// Independent fixtures define concrete actual scope, not the output of the
// diagnostic. No protected or real service objects, and no new target discovery.
function inventoryWitness(e){
  return {binding:cp(e.payload.contract.binding),sourceIdentity:e.sourceIdentity,sourceVersion:e.sourceVersion,
    contractSource:e.payload.contract.source,authorityRevision:e.authorityRevision,use:e.sourceRef.use,asOf:e.sourceRef.asOf,
    complete:true,coverageEvidence:'independent-whole-inventory-observation'}
}
function local(x,index=0,suffix='a'){
  return {observationId:'local-observation-'+suffix,binding:bind(x.r),authorityRevision:'authority-v10',
    result:'result-'+index,criterion:criteria[index],obligation:obligations[index],expectedScope:'scope-'+index,
    actualObject:{type:'Evidence',namespace:'fixture',objectId:'observed-local-'+suffix,version:suffix==='b'?null:'revision-a',locator:'object-locator-'+suffix},
    actualScope:{id:suffix==='b'?null:'local-scope-a',locator:'local-locator-'+suffix},
    scopeRelation:suffix==='b'?'UNKNOWN':'PARTIAL',scopeRelationEvidence:suffix==='b'?null:'independent-local-relation',
    sourceReportedJudgement:'SATISFIED',sourceEvidenceLocator:'independent-finding-'+suffix,reviewer:'local-reviewer-'+suffix,
    evaluationAuthorityLocator:suffix==='b'?null:'local-grant-a',evidenceAccessLocator:suffix==='b'?null:'local-acquisition-a'}
}
function partialCoverageRig({transform=()=>{},deny=null,unknownInventory=false}={}){
  const g=rig({gate:(a,k)=>{if(k===deny)a.verdict='DENY'},envelope:(e,k,count)=>{
    e.complete=false
    if(k==='C'&&!unknownInventory)e.inventoryCoverage=inventoryWitness(e)
    if(k==='D')e.partialObservations=[local(g.a,0,'a'),local(g.a,1,'b')]
    transform(e,k,count);return e
  }})
  g.a.C.contract.conditions.push({id:'condition-second-prerequisite',kind:'prerequisite'})
  g.a.C.fulfilments=[];g.a.C.actualVersions=[]
  g.a.D={evaluations:[],evaluationAuthorities:[],evidenceAccess:[]}
  g.a.F.conditions=g.a.F.conditions.slice(0,1)
  g.a.F.decision=null;g.a.F.authorization=null;g.a.F.occupancy=null
  for(const k of ['D','F'])g.authorization.get(g.a.r.work+':'+k).sourceScope='lawful-part-'+k
  g.a.n.coverage.relationships=false
  return g
}
test('v2 complete separately acquired inventory, exact result and criterion coverage and four conditions',async()=>{
  const g=rig(),o=await g.control.inspect(g.a.r);check(o,'READY')
  assert.equal(o.diagnosticSchemaVersion,2)
  assert.equal(o.coverage.expectedSetKnown,true)
  assert.deepEqual(o.coverage.expectedResults.map(x=>[x.result,x.required,x.applicable,x.applicabilityEvidenceLocator,x.fulfilmentState,x.representationKnown]),
    [['result-0',true,'APPLICABLE',null,'PRESENT',true],['result-1',true,'APPLICABLE',null,'PRESENT',true]])
  assert.deepEqual(o.coverage.evaluationRows.map(x=>[x.criterion,x.wholeJudgement,x.wholeCoverage,x.partialObservations.length]),
    [['content-criterion','SATISFIED','MATCHED',0],['outcome-criterion','SATISFIED','MATCHED',0]])
  assert.equal(o.coverage.conditionCoverageComplete,true)
  assert.equal(o.coverage.conditionRows.length,4)
  assert.ok(o.coverage.conditionRows.every(x=>x.sourceReportedState==='SATISFIED'&&x.structuralCoverage==='MATCHED'))
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
})
test('v2 lawful part evidence keeps local reports even without whole outcomes, F one of five still missing',async()=>{
  const g=partialCoverageRig(),o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
  assert.equal(o.contractVersionKnown,true);assert.equal(o.coverage.expectedSetKnown,true)
  assert.deepEqual(o.coverage.expectedResults.map(x=>[x.result,x.fulfilmentState,x.representationKnown]),
    [['result-0','UNKNOWN',false],['result-1','UNKNOWN',false]])
  const rs=o.coverage.evaluationRows
  assert.deepEqual(rs.map(x=>[x.wholeJudgement,x.wholeCoverage,x.partialObservations.length]),
    [['UNKNOWN','UNCONFIRMED',1],['UNKNOWN','UNCONFIRMED',1]])
  assert.equal(rs[0].partialObservations[0].sourceReportedJudgement,'SATISFIED')
  assert.equal(rs[0].partialObservations[0].scopeRelation,'PARTIAL')
  assert.equal(rs[1].partialObservations[0].actualScope.id,null)
  assert.equal(rs[1].partialObservations[0].scopeRelation,'UNKNOWN')
  assert.equal(rs[1].partialObservations[0].bindingStatus,'MATCHED')
  assert.equal(rs[1].partialObservations[0].localEvidenceReferenceStatus,'UNCONFIRMED')
  assert.deepEqual(o.coverage.unassociatedPartialObservations,[])
  assert.deepEqual(o.coverage.conditionRows.map(x=>[x.id,x.sourceReportedState,x.structuralCoverage]),
    [['condition-prerequisite','SATISFIED','MATCHED'],['condition-successor',null,'MISSING'],
      ['condition-exit',null,'MISSING'],['condition-relation',null,'MISSING'],['condition-second-prerequisite',null,'MISSING']])
  assert.equal(o.coverage.conditionCoverageComplete,false)
  assert.ok(o.sources.find(x=>x.channel==='F').missing.includes('necessary-condition-and-successor-coverage'))
  assert.ok(o.sources.find(x=>x.channel==='D').missing.includes('independent-criterion-evaluations'))
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
})
test('v2 unknown inventory neither guesses an empty complete set nor erases lawful unassociated local and condition facts',async()=>{
  for(const variant of ['no-proof','duplicate-result','duplicate-condition','bad-conditional','wrong-inventory-source']){
    const g=partialCoverageRig({unknownInventory:variant==='no-proof',transform:(e,k)=>{
      if(k==='C'&&variant==='wrong-inventory-source')e.inventoryCoverage.sourceVersion='wrong-source-version'
    }})
    if(variant==='duplicate-result')g.a.C.contract.expected.push(cp(g.a.C.contract.expected[0]))
    if(variant==='duplicate-condition')g.a.C.contract.conditions.push(cp(g.a.C.contract.conditions[0]))
    if(variant==='bad-conditional')Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:null,applicabilityEvidence:'incompatible'})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.contractVersionKnown,true);assert.equal(o.coverage.expectedSetKnown,false)
    assert.deepEqual(o.coverage.expectedResults,[]);assert.deepEqual(o.coverage.conditionRows,[])
    assert.deepEqual(o.coverage.unassociatedPartialObservations.map(x=>x.sourceReportedJudgement),['SATISFIED','SATISFIED'])
    assert.equal(o.coverage.unassociatedConditions[0].sourceReportedState,'SATISFIED')
    assert.equal(o.coverage.conditionCoverageComplete,false);evidence(g,o)
  }
})
test('v2 diagnostic conditional null is distinct from malformed inventory and from genuinely not required',async()=>{
  for(const v of ['unknown','false','optional','true']){
    const g=rig()
    const x=g.a.C.contract.expected[1]
    if(v==='optional')x.necessity='OPTIONAL'
    else Object.assign(x,{necessity:'CONDITIONAL',applies:v==='unknown'?null:v==='true',
      applicabilityEvidence:v==='unknown'?null:'private-applicability-proof'})
    if(v==='false'||v==='optional')g.a.F.decision.findings.pop()
    const o=await g.control.inspect(g.a.r);check(o,v==='unknown'?'UNKNOWN':'READY')
    assert.equal(o.coverage.expectedSetKnown,true)
    const y=o.coverage.expectedResults[1],d=o.coverage.evaluationRows[1]
    const expected=v==='unknown'?[null,'UNKNOWN','UNKNOWN','UNCONFIRMED']:
      v==='false'?[false,'NOT_APPLICABLE','NOT_APPLICABLE','NOT_REQUIRED']:
      v==='optional'?[false,'UNKNOWN',null,'NOT_REQUIRED']:[true,'APPLICABLE','SATISFIED','MATCHED']
    assert.deepEqual([y.required,y.applicable,d.wholeJudgement,d.wholeCoverage],expected)
    assert.equal(y.applicabilityEvidenceLocator,null);assert.ok(!JSON.stringify(o).includes('private-applicability-proof'))
    evidence(g,o)
  }
})
function presentRecord(e,x){
  return {binding:cp(e.binding),audience:x.r.actor,purpose:'present-applicability-evidence-locator',
    result:'result-1',expectedScope:'scope-1',sourceIdentity:e.sourceIdentity,sourceVersion:e.sourceVersion,
    authorityRevision:e.authorityRevision,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE',projectionEvidence:'private-projection-relation',
    locator:'displayable-proof-locator',verdict:'ALLOW',permissionSource:'private-permission-source',permission:'private-permission-id',
    permissionRevision:'display-revision-1',permissionReceipt:'private-display-receipt',validFrom:'2020-01-01T00:00:00.000Z',
    validUntil:'2099-01-01T00:00:00.000Z'}
}
function displayRig(variant){
  const g=rig({envelope:(e,k,n)=>{
    if(k==='C'){
      const p=presentRecord(e,g.a)
      if(variant==='wrong-actor')p.binding.actor='other-operator'
      if(variant==='wrong-audience')p.audience='other-operator'
      if(variant==='wrong-purpose')p.purpose='read-bound-source'
      if(variant==='wrong-expected')p.expectedScope='other-scope'
      if(variant==='wrong-version')p.sourceVersion='wrong-version'
      if(variant==='wrong-authority')p.authorityRevision='wrong-authority'
      if(variant==='wrong-evidence')p.applicabilityEvidence='wrong-private-evidence'
      if(variant==='expired')p.validUntil='2020-01-02T00:00:00.000Z'
      if(variant==='bad-locator')p.locator='arbitrary free text'
      if(variant==='only-safe-atom')p.permission=null
      if(variant==='bad-relation')p.projectionEvidence=null
      if(variant==='denied')p.verdict='DENY'
      if(variant==='display-drift'&&n===2)p.permissionRevision='display-revision-2'
      if(variant==='private-equals-display')p.locator=p.applicabilityEvidence
      if(variant==='canary')p.extra='PRIVATE_CANARY_DISPLAY'
      if(variant!=='absent'&&!(variant==='drift-revoked'&&n===2))e.applicabilityPresentations=variant==='duplicate'?[p,cp(p)]:[p]
    }
    if(k==='D'&&n===2&&variant==='drift-revoked')e.payload.evaluations[0].judgement='FAILED'
    return e
  }})
  Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
  g.a.F.decision.findings.pop()
  return g
}
test('v2 applicability display independently permitted for the actual current audience; otherwise only null, not altered decision',async()=>{
  for(const v of ['allowed','absent','denied','wrong-actor','wrong-audience','wrong-purpose','wrong-expected','wrong-version',
    'wrong-authority','wrong-evidence','expired','bad-locator','only-safe-atom','bad-relation','display-drift','private-equals-display','duplicate','canary']){
    const g=displayRig(v),o=await g.control.inspect(g.a.r);check(o,'READY')
    const y=o.coverage.expectedResults[1]
    assert.equal(y.required,false);assert.equal(y.applicable,'NOT_APPLICABLE')
    assert.equal(y.applicabilityEvidenceLocator,v==='allowed'?'displayable-proof-locator':null,v)
    for(const p of ['PRIVATE_APPLICABILITY_EVIDENCE','private-projection-relation','private-permission-source','private-permission-id','private-display-receipt','PRIVATE_CANARY_DISPLAY'])
      assert.ok(!JSON.stringify(o).includes(p),v)
    assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
    assert.deepEqual(g.gates,{native:4,C:4,D:4,F:4})
  }
})
test('v2 actual professional drift does not leak formerly allowed display through old observation',async()=>{
  const g=displayRig('drift-revoked'),o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
  assert.equal(o.reason,'professional-authority-observation-drift')
  assert.equal(o.coverage.expectedSetKnown,false)
  assert.ok(o.priorObserved&&o.laterObserved)
  assert.ok(!JSON.stringify(o).includes('displayable-proof-locator'))
  assert.ok(!JSON.stringify(o).includes('PRIVATE_APPLICABILITY_EVIDENCE'))
  assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
})
test('v2 partial stable obligation keys, distinct actual objects, duplicate/conflict and wrong source/unknown access',async()=>{
  for(const v of ['same-criterion','duplicate','conflict','wrong-key','wrong-work','wrong-contract','unknown-key','wrong-source','deny']){
    const g=partialCoverageRig({deny:v==='deny'?'D':null,transform:(e,k)=>{
      if(k!=='D')return
      if(v==='same-criterion')e.partialObservations[1]=local(g.a,0,'b')
      if(v==='duplicate')e.partialObservations.push(cp(e.partialObservations[0]))
      if(v==='conflict')e.partialObservations.push({...cp(e.partialObservations[0]),observationId:'opposite',sourceReportedJudgement:'FAILED'})
      if(v==='wrong-key')e.partialObservations[0].obligation='wrong-obligation'
      if(v==='wrong-work')e.partialObservations[0].binding.work='wrong-work'
      if(v==='wrong-contract')e.partialObservations[0].binding.contract='wrong-contract'
      if(v==='unknown-key')e.partialObservations[0].privateText='PRIVATE_CANARY_PARTIAL'
      if(v==='wrong-source')e.applicability.sourceVersion='old-source'
    }})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    const matched=o.coverage.evaluationRows.flatMap(x=>x.partialObservations),unmatched=o.coverage.unassociatedPartialObservations
    if(v==='same-criterion'){assert.equal(o.coverage.evaluationRows[0].partialObservations.length,2);assert.equal(o.coverage.evaluationRows[1].partialObservations.length,0)}
    if(v==='duplicate'){assert.equal(matched.length,2);assert.ok(o.coverage.issues.some(x=>x.reason==='duplicate-partial-observation'))}
    if(v==='conflict'){assert.equal(matched.length,1);assert.equal(unmatched.filter(x=>x.bindingStatus==='CONFLICT').length,2)}
    if(v==='wrong-key'){assert.equal(matched.length,1);assert.equal(unmatched[0].bindingStatus,'UNCONFIRMED')}
    if(['wrong-work','wrong-contract','unknown-key'].includes(v)){assert.equal(matched.length,1);assert.ok(!JSON.stringify(o).includes('PRIVATE_CANARY_PARTIAL'));assert.ok(o.coverage.issues.some(x=>x.reason==='invalid-partial-observation'))}
    if(v==='wrong-source'){assert.equal(matched.length,0);assert.equal(unmatched.length,2)}
    if(v==='deny'){assert.equal(g.calls.D,0);assert.equal(matched.length,0);assert.equal(unmatched.length,0)}
    assert.ok(o.coverage.evaluationRows.every(x=>x.wholeJudgement==='UNKNOWN'));evidence(g,o)
  }
})
test('v2 condition exact structural coverage independent of actual condition judgement and source refusal',async()=>{
  for(const v of ['failed','state-unknown','duplicate','wrong-kind','wrong-binding','native-basis','deny']){
    const g=rig({gate:(a,k)=>{if(v==='deny'&&k==='F')a.verdict='DENY'},envelope:(e,k)=>{
      if(v==='native-basis'&&k==='F')e.nativeBasis.relationDigest='f'.repeat(64);return e}})
    const row=g.a.F.conditions[0]
    if(v==='failed')row.state='FAILED'
    if(v==='state-unknown')row.state='UNKNOWN'
    if(v==='duplicate')g.a.F.conditions.push(cp(row))
    if(v==='wrong-kind')row.kind='relation'
    if(v==='wrong-binding')row.binding={...row.binding,contract:'old-contract'}
    const o=await g.control.inspect(g.a.r);check(o,v==='failed'?'DENIED':'UNKNOWN')
    const x=o.coverage.conditionRows[0]
    if(v==='failed'||v==='state-unknown'){
      assert.equal(o.coverage.conditionCoverageComplete,true);assert.equal(x.structuralCoverage,'MATCHED')
      assert.equal(x.sourceReportedState,v==='failed'?'FAILED':'UNKNOWN')
    }else{
      assert.equal(o.coverage.conditionCoverageComplete,false);assert.equal(x.structuralCoverage,v==='duplicate'?'CONFLICT':'UNCONFIRMED')
      assert.equal(x.sourceReportedState,v==='native-basis'?'SATISFIED':null)
    }
    if(v==='deny')assert.equal(g.calls.F,0)
    evidence(g,o)
  }
})

test('v2 current display validity rechecked immediately before final result, not professional authority',async t=>{
  // A deterministic test clock simulates elapsed diagnostic time after both
  // actual C observations; normal source read grants remain valid.
  const base=Date.now();let armed=false,checksAfterLastRead=0
  t.mock.method(Date,'now',()=>armed&&++checksAfterLastRead>=4?base+1000:base)
  const g=rig({gate:(a,k,n)=>{if(k==='F'&&n===4)armed=true},envelope:(e,k)=>{
    if(k==='C'){
      const p=presentRecord(e,g.a);p.validFrom=iso(base-1000);p.validUntil=iso(base+50)
      e.applicabilityPresentations=[p]
    }
    return e
  }})
  Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
  g.a.F.decision.findings.pop()
  const o=await g.control.inspect(g.a.r);check(o,'READY')
  assert.ok(checksAfterLastRead>=4)
  assert.equal(o.coverage.expectedResults[1].applicable,'NOT_APPLICABLE')
  assert.equal(o.coverage.expectedResults[1].applicabilityEvidenceLocator,null)
  assert.ok(!JSON.stringify(o).includes('displayable-proof-locator'));assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
})


test('v2 display projection cannot alias internal proof, permission or receipt across legal observations',async()=>{
  const aliases={
    'applicabilityEvidence':'PRIVATE_APPLICABILITY_EVIDENCE',
    'projectionEvidence':'private-projection-relation',
    'permissionSource':'private-permission-source',
    'permission':'private-permission-id',
    'permissionRevision':'display-revision-1',
    'permissionReceipt':'private-display-receipt',
    'read-receipt':'access-receipt-C',
    'contract-proof':'independently-confirmed-professional-contract-version',
    'other-result-proof':'fulfilment-proof-0',
    'other-source-proof':'qualification-0',
    'independent-expectation':'independent-expectation-0',
    'verification-reference':'verification-0',
    'internal-provenance':'provenance-0',
    'contract-source-proof':'independent-fixed-contract',
    'other-round-proof':'different-round-projection'
  }
  for(const v of ['allowed',...Object.keys(aliases),'historical-receipt','drift-proof']){
    const g=rig({envelope:(e,k,n)=>{
      if(k==='C'){
        const p=presentRecord(e,g.a)
        if(Object.hasOwn(aliases,v))p.locator=aliases[v]
        if(v==='other-round-proof'&&n===1)p.projectionEvidence='different-round-projection'
        if(v==='historical-receipt')p.locator=p.permissionReceipt
        if(v==='drift-proof')p.locator=p.projectionEvidence
        e.applicabilityPresentations=[p]
      }
      if(k==='D'&&n===2&&v==='drift-proof')e.payload.evaluations[0].judgement='FAILED'
      return e
    }})
    if(v==='historical-receipt')g.historical()
    Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
    g.a.F.decision.findings.pop()
    const o=await g.control.inspect(g.a.r)
    check(o,['historical-receipt','drift-proof'].includes(v)?'UNKNOWN':'READY')
    const covers=[o.coverage,o.priorObserved?.coverage,o.laterObserved?.coverage].filter(Boolean)
    for(const c of covers){
      const y=c.expectedResults.find(x=>x.result==='result-1')
      if(y){
        assert.equal(y.applicable,'NOT_APPLICABLE');assert.equal(y.required,false)
        assert.equal(y.applicabilityEvidenceLocator,v==='allowed'?'displayable-proof-locator':null,v)
      }
    }
    if(v==='historical-receipt')assert.equal(o.historicalObservation,'BOUND')
    if(v==='drift-proof')assert.ok(o.priorObserved&&o.laterObserved)
    const forbidden=aliases[v]??(v==='historical-receipt'?'private-display-receipt':v==='drift-proof'?'private-projection-relation':'PRIVATE_APPLICABILITY_EVIDENCE')
    assert.ok(!JSON.stringify(o).includes(forbidden),v)
    assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
  }
})

test('v2 legacy complete historical source binding remains BOUND even when new diagnostic inventory is unknown',async()=>{
  for(const v of ['normal','legacy-additive-expected-metadata','truly-incomplete-source']){
    const g=rig({envelope:(e,k)=>{if(k==='D'&&v==='truly-incomplete-source')e.complete=false;return e}})
    g.historical()
    // The original assessor accepts harmless extra expected metadata. V2 has
    // stricter inventory shape, which cannot redefine original historical binding.
    if(v==='legacy-additive-expected-metadata')g.a.C.contract.expected[0].legacyAnnotation='historical-annotation'
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    assert.equal(o.reason,'historical-evidence-not-current')
    assert.equal(o.historicalObservation,v==='truly-incomplete-source'?'PARTIAL':'BOUND')
    assert.equal(o.coverage.expectedSetKnown,v!=='legacy-additive-expected-metadata')
    if(v==='legacy-additive-expected-metadata'){
      assert.equal(o.sources.find(x=>x.channel==='C').full,false)
      assert.ok(o.sources.find(x=>x.channel==='C').missing.includes('complete-expected-result-set'))
    }
    assert.equal(o.contractVersionKnown,true);assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
  }
})

test('v2 independently bound D partial findings survive unknown native basis, not contradictory native identity',async()=>{
  for(const v of ['full','null','absent','partial','unknown-identities','wrong-work','wrong-issue','wrong-project','wrong-nested-target','malformed']){
    const g=partialCoverageRig({transform:(e,k)=>{
      if(k!=='D')return
      if(v==='null')e.nativeBasis=null
      if(v==='absent')delete e.nativeBasis
      if(v==='partial')e.nativeBasis={issue:e.nativeBasis.issue}
      if(v==='unknown-identities')e.nativeBasis={work:null,issue:null,project:null}
      if(v==='wrong-work')e.nativeBasis.work='other-work'
      if(v==='wrong-issue')e.nativeBasis.issue='other-native-issue'
      if(v==='wrong-project')e.nativeBasis.project='other-native-project'
      if(v==='wrong-nested-target')e.nativeBasis.target={issue:'other-native-issue'}
      if(v==='malformed')e.nativeBasis='not-a-native-basis'
    }})
    const o=await g.control.inspect(g.a.r);check(o,'UNKNOWN')
    const good=['full','null','absent','partial','unknown-identities'].includes(v)
    assert.equal(o.coverage.expectedSetKnown,true)
    const rows=o.coverage.evaluationRows
    assert.ok(rows.every(x=>x.wholeJudgement==='UNKNOWN'))
    assert.equal(rows.flatMap(x=>x.partialObservations).length,good?2:0,v)
    assert.equal(o.coverage.unassociatedPartialObservations.length,good?0:2,v)
    if(good){assert.equal(rows[1].partialObservations[0].bindingStatus,'MATCHED')
      assert.equal(rows[1].partialObservations[0].actualScope.id,null)
      assert.equal(rows[1].partialObservations[0].scopeRelation,'UNKNOWN')}
    else assert.ok(o.coverage.unassociatedPartialObservations.every(x=>x.bindingStatus==='UNCONFIRMED'))
    if(v!=='full')assert.equal(o.sources.find(x=>x.channel==='D').coverage.sameNativeBasis,false)
    assert.equal(o.coverage.conditionRows[0].structuralCoverage,'MATCHED')
    assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
  }
})


test('v2 typed role isolation across all read authorities, source evidence, and public business identities',async()=>{
  const auths=['native','C','D','F'].flatMap(channel=>['source','permission','revision','accessReceipt'].map(role=>({channel,role})))
  const cases=[...auths.map(v=>({...v,kind:'access',locator:'PRIVATE-'+v.channel+'-'+v.role})),
    ...['item-work-a','work-a','contract-v7','authority-v10','source-version-C','2026-01-01T00:00:00.000Z','anchor-C'].map(locator=>({kind:'public',locator})),
    {kind:'private-envelope',locator:'PRIVATE-SOURCE-RECEIPT'},
    {kind:'cross-source',locator:'PRIVATE-OTHER-EVIDENCE'},
    {kind:'unknown-extension',locator:'known-independent-display'},
    {kind:'unknown-native',locator:'known-independent-display'},
    {kind:'cross-round',locator:'PRIVATE-PREVIOUS-NATIVE-REVISION'},
    {kind:'historical',locator:'PRIVATE-native-revision'},
    {kind:'denied',locator:'known-independent-display'}]
  for(const v of cases){
    const g=rig({gate:(a,k,n)=>{
      if(v.kind==='access'&&k===v.channel)a[v.role]=v.locator
      if(v.kind==='cross-round'&&k==='native')a.revision=n<3?v.locator:'next-native-revision'
      if(v.kind==='historical'&&k==='native')a.revision=v.locator
      if(v.kind==='denied'&&k==='C')a.verdict='DENY'
    },read:(x,k)=>{
      if(k==='native'&&v.kind==='unknown-native')x.n.unclassifiedPrivateExtension={opaque:'PRIVATE-NATIVE-EXTENSION'}
    },envelope:(e,k)=>{
      if(k==='C'){
        const p=presentRecord(e,g.a);p.locator=v.locator;e.applicabilityPresentations=[p]
        if(v.kind==='private-envelope'){
          // A genuine independently confirmed contract proof reference is
          // limited to that original purpose, not a display locator.
          e.contractVersionRef.evidence=v.locator
        }
      }
      if(k==='F'&&v.kind==='cross-source')e.payload.occupancy.observationEvidence=v.locator
      if(k==='D'&&v.kind==='unknown-extension')e.unclassifiedPrivateExtension={opaque:'PRIVATE-UNCLASSIFIED-EXTENSION'}
      return e
    }})
    Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
    g.a.F.decision.findings.pop()
    if(v.kind==='historical')g.historical()
    const o=await g.control.inspect(g.a.r)
    check(o,['historical','cross-round','denied'].includes(v.kind)?'UNKNOWN':'READY')
    const visible=v.kind==='public'?v.locator:null
    for(const c of [o.coverage,o.priorObserved?.coverage,o.laterObserved?.coverage].filter(Boolean)){
      for(const row of c.expectedResults.filter(x=>x.result==='result-1')){
        assert.equal(row.applicable,'NOT_APPLICABLE');assert.equal(row.required,false)
        assert.equal(row.applicabilityEvidenceLocator,visible,JSON.stringify(v))
      }
    }
    if(v.kind==='public')assert.equal(o.coverage.expectedResults[1].applicabilityEvidenceLocator,v.locator)
    if(v.kind==='cross-round')assert.ok(o.priorObserved&&o.laterObserved)
    if(v.kind==='historical')assert.equal(o.historicalObservation,'BOUND')
    if(v.kind==='denied'){assert.equal(g.calls.C,0);assert.equal(o.coverage.expectedSetKnown,false)}
    else assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
    if(v.kind!=='public')assert.ok(!JSON.stringify(o).includes(v.locator),JSON.stringify(v))
    assert.ok(!JSON.stringify(o).includes('PRIVATE-UNCLASSIFIED-EXTENSION'))
    assert.ok(!JSON.stringify(o).includes('PRIVATE-NATIVE-EXTENSION'))
    evidence(g,o)
  }
})

test('v2 typed display classification budget fails closed without changing proven unrelated obligations',async()=>{
  const g=rig({envelope:(e,k)=>{
    if(k==='C')e.applicabilityPresentations=[presentRecord(e,g.a)]
    if(k==='D'){
      // Real typed irrelevant observations, not unknown extension fields. The
      // original assessor only consumes the declared relevant obligation.
      const exemplar=e.payload.evaluations[0]
      for(let j=0;j<3000;j++)e.payload.evaluations.push({...cp(exemplar),result:'unrelated-'+j,id:'unrelated-finding-'+j})
    }
    return e
  }})
  Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
  g.a.F.decision.findings.pop()
  const o=await g.control.inspect(g.a.r);check(o,'READY')
  assert.equal(o.coverage.expectedSetKnown,true)
  assert.equal(o.coverage.expectedResults[1].applicable,'NOT_APPLICABLE')
  assert.equal(o.coverage.expectedResults[1].applicabilityEvidenceLocator,null)
  assert.ok(!JSON.stringify(o).includes('displayable-proof-locator'));assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2});evidence(g,o)
})


test('v2 role classifier retains actual SafeAtom anchors containing # but still refuses their reuse as a locator',async()=>{
  const refs={
    'C-decision':'private-adoption#C-decision',
    'F-authority':'private-adoption#F-authority',
    'D-relation':'private-local#relation',
    'D-finding':'private-local#finding',
    'D-authority':'private-local#authority',
    'D-acquisition':'private-local#acquisition'
  }
  for(const type of ['legal-display',...Object.keys(refs),'illegal-source-atom','illegal-partial-atom','illegal-read-token','illegal-display-token']){
    const display=refs[type]??'independently-allowed#display'
    const g=rig({gate:(a,k)=>{if(k==='C'&&type==='illegal-read-token')a.revision='not-a-token#revision'},
      envelope:(e,k)=>{
        e.applicability.decisionRef=k==='C'?refs['C-decision']:'adoption#'+k
        e.applicability.authoritySourceRef=k==='F'?refs['F-authority']:'authority#'+k
        if(k==='C'){
          // Actual C VersionRef repeats two genuinely SafeAtom adoption anchors.
          e.contractVersionRef.decisionRef=e.applicability.decisionRef
          e.contractVersionRef.authoritySourceRef=e.applicability.authoritySourceRef
          const p=presentRecord(e,g.a);p.locator=display
          if(type==='illegal-display-token')p.permissionReceipt='not-a-token#receipt'
          e.applicabilityPresentations=[p]
        }
        if(k==='D'){
          const x=local(g.a)
          x.scopeRelationEvidence=refs['D-relation']
          x.sourceEvidenceLocator=refs['D-finding']
          x.evaluationAuthorityLocator=refs['D-authority']
          x.evidenceAccessLocator=refs['D-acquisition']
          x.actualObject.locator='fictional-object#local'
          if(type==='illegal-source-atom')e.applicability.decisionRef='not a SafeAtom'
          if(type==='illegal-partial-atom')x.sourceEvidenceLocator='not a SafeAtom'
          e.partialObservations=[x]
        }
        return e
      }})
    Object.assign(g.a.C.contract.expected[1],{necessity:'CONDITIONAL',applies:false,applicabilityEvidence:'PRIVATE_APPLICABILITY_EVIDENCE'})
    g.a.F.decision.findings.pop()
    const o=await g.control.inspect(g.a.r)
    check(o,['illegal-source-atom','illegal-read-token'].includes(type)?'UNKNOWN':'READY')
    if(type==='illegal-read-token'){
      assert.equal(g.calls.C,0);assert.equal(o.coverage.expectedSetKnown,false)
    }else{
      assert.deepEqual(g.calls,{native:2,C:2,D:2,F:2})
      const row=o.coverage.expectedResults[1]
      assert.equal(row.applicable,'NOT_APPLICABLE');assert.equal(row.required,false)
      assert.equal(row.applicabilityEvidenceLocator,type==='legal-display'?display:null,type)
      if(!['illegal-source-atom','illegal-partial-atom'].includes(type)){
        const part=o.coverage.evaluationRows[0].partialObservations[0]
        assert.equal(part.bindingStatus,'MATCHED');assert.equal(part.sourceEvidenceLocator,refs['D-finding'])
      }
    }
    // Already approved limited-purpose source/partial anchors remain in their
    // own original fields; none of these may substitute for the new locator.
    assert.ok(!JSON.stringify(o).includes('PRIVATE_APPLICABILITY_EVIDENCE'))
    assert.ok(!JSON.stringify(o).includes('not-a-token#receipt'))
    evidence(g,o)
  }
})
