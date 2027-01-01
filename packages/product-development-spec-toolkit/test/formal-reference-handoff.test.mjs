import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createFormalReferenceHandoff,classifyFormalReferenceUse} from '../formal-reference-handoff.mjs'
const sha=b=>createHash('sha256').update(b).digest('hex')
const canon=x=>Array.isArray(x)?x.map(canon):x!==null&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x
const dg=x=>sha(Buffer.from(JSON.stringify(canon(x)),'utf8'))
const eq=(a,b)=>dg(a)===dg(b)
const clone=x=>structuredClone(x)
const omit=(x,...ks)=>Object.fromEntries(Object.entries(x).filter(([k])=>!ks.includes(k)))
const identity={head:'synthetic-engineering-a',profileIdentity:'synthetic-profile-a',projectKey:'product-agent-team-book',profileId:'book-authority-diagnostics',profileVersion:'1.0.0',ruleId:'authority-reference-consumer',ruleVersion:'1.0.0',domainId:'artifact-authority',scopeId:'declared-artifact-authority-relations',checker:{id:'authority-reference-v2',version:'2.0.0'}}
export function fixture(options={}){
  let ms=Date.parse('2030-01-01T00:00:00.000Z'), n=0
  const clock={now:()=>new Date(ms).toISOString()}, tick=()=>{ms+=1;return clock.now()}
  const start='2029-01-01T00:00:00.000Z',end='2031-01-01T00:00:00.000Z'
  const expected={scope:'declared-work-ref',complete:true,basis:'page_sample_review#basis',target:'artifact-v2',authority:'authority-v3',
    authorityUse:{mode:'current',authorityKey:'authority-v3',asOf:null,currentAccessConfirmed:true,authorityUseConfirmed:true},
    sources:{current_authoritative_rules:'page_sample_rules',current_development_practice_experience:'page_sample_practice',current_error_tracking_index:'page_sample_errors'},
    rules:[{id:'sample-consumer',rule_basis:[{type:'Current Norm',reference:'page_sample_norm#section',purpose:'Required relation',purposeId:'same-use',actual_current_version_source:'page_sample_norm_fixed',fixed_sha256:'1'.repeat(64)}]}]}
  const doc={schema_version:'2.0',status:'draft',sources:{current_authoritative_rules:'page_sample_rules',current_development_practice_experience:'page_sample_practice',current_error_tracking_index:'page_sample_errors'},
    rules:[{id:'sample-consumer',rule_basis:[{type:'Current Norm',reference:'page_sample_norm#section',purpose:'Required relation',purposeId:'same-use',actual_current_version_source:'page_sample_norm_fixed',fixed_sha256:'1'.repeat(64),prior_field:null,prior_position:null,prior_reference:null}]}]}
  if(options.actualDifference)doc.rules[0].rule_basis[0].type='Historical Practice'
  if(options.expectedIncomplete)expected.complete=false
  const bytes=Buffer.from(options.duplicateJson?'{"schema_version":"2.0","schema_version":"2.0"}':JSON.stringify(doc),'utf8')
  const eb=Buffer.from(JSON.stringify(expected),'utf8')
  const B={requestId:options.requestId??'req-1',actor:'operator-a',work:'work-a',contract:'contract-v2',scope:'declared-work-ref',purpose:options.purpose??'before-formal-handoff',
    candidate:{sourceRef:{pageId:'page_sample_candidate',reference:'library-file:sample-fixed-2'},version:'artifact-v2',bytes:bytes.length,sha256:sha(bytes)},
    target:{pageId:'page_sample_target',streamKind:'content',blockId:options.blockId??'sample-block-A',expectedHash:'native-old-hash',throughSequence:options.noSequence||options.seqTransition==='appear'?null:7}}
  const rd=dg(B)
  const routes={work:B.work,contract:B.contract,scope:B.scope,expectedSource:{pageId:'page_sample_review',reference:'library-file:sample-independent-expected'},
    authoritySource:{pageId:'page_sample_authority',reference:'library-file:sample-current'},decisionSource:{pageId:'page_sample_decision',reference:'library-file:sample-decision'},
    displaySource:{pageId:'page_sample_display',reference:'library-file:sample-display-proof'},observerRoute:'independent-fake-pages-ledger',resultStoreRoute:'independent-fake-control-evidence'}
  const pos={pageId:B.target.pageId,streamKind:'content',blockId:B.target.blockId}, tickmark=String.fromCharCode(96)
  const markdown=(r,v,h)=>'正式引用：[固定原件]('+r+')；版本：'+tickmark+v+tickmark+'；SHA-256：'+tickmark+h+tickmark+'；作用域：'+tickmark+B.scope+tickmark+'；用途：'+tickmark+B.purpose+tickmark+'。'
  const newMarkdown=markdown('library-file:sample-fixed-2','artifact-v2',sha(bytes))
  const oldMarkdown=options.noChange?newMarkdown:markdown('library-file:sample-fixed-1','artifact-v1','2'.repeat(64))
  let state={binding:B,...pos,kind:'markdown',hash:options.staleHash?'actual-different':B.target.expectedHash,markdown:oldMarkdown,throughSequence:B.target.throughSequence,
    selectionComplete:true,completeBlock:true,blockIndex:3,pageBlockCount:10,previousBlockId:null,nextBlockId:null,neighborCoverage:'not-required',metadataProof:null,observedAt:clock.now()}
  const initial=clone(state);let beforeNative=null,targetReads=0
  const spies={lookups:[],sources:[],lint:[],native:[],effects:[],observes:[],events:[],alloc:[],saves:[],reads:[],releases:[],holds:[],gates:[],windows:[]}
  const grantFields={...pos,candidate:B.candidate,markdownSha256:sha(Buffer.from(newMarkdown,'utf8')),audience:'sample-target-authorized-audience'}
  const slotFields={route:routes.resultStoreRoute,requestDigest:rd,recordId:options.recordId??'record-1'}
  const rows=[
    [{kind:'expected',sourceRef:routes.expectedSource},'read-bound-source','exact-source'],
    [{kind:'candidate',sourceRef:B.candidate.sourceRef},'read-bound-source','exact-source'],
    [{kind:'authority',sourceRef:routes.authoritySource},'read-bound-source','exact-source'],
    [{kind:'decision',sourceRef:routes.decisionSource},'read-bound-source','exact-source'],
    [{kind:'display-source',sourceRef:routes.displaySource},'read-bound-source','exact-source'],
    [{kind:'target',...pos},'read-bound-block','exact-block-with-authorized-envelope'],
    [{kind:'display',...grantFields},'present-fixed-reference','display-only'],
    [{kind:'write',...grantFields},'replace-bound-reference-block','single-guarded-block-replacement'],
    [{kind:'observer',...pos,route:routes.observerRoute},'observe-bound-effect','authorized-effect-observation'],
    [{kind:'control-evidence',...slotFields,recordId:null},'record-control-result','authorized-control-evidence'],
    [{kind:'control-evidence',...slotFields},'record-control-result','authorized-control-evidence'],
    [{kind:'control-evidence',...slotFields},'read-control-result','authorized-control-evidence']]
  const permissions=rows.map(([resource,action,capability],i)=>({binding:B,resource,action,capability,verdict:'ALLOW',permissionSource:'fixture-actual-permission-source',permission:'permission-'+i,revision:'grant-v1',validFrom:start,validUntil:end}))
  const accessed=new Map(),seenSources=new Map()
  let revoke=false,drift=false,decisionRevoked=false,displayDrift=false,readRevoked=false,stored=null
  const shared=options.shared??{requests:new Map(),targets:new Map(),records:new Map(),events:[]}
  const receipt=()=> 'actual-receipt-'+(++n)
  function permission(query){
    const p=permissions.find(x=>eq(x.binding,query.binding)&&eq(x.resource,query.resource)&&x.action===query.action)
    if(!p||query.resource.kind===options.denyKind||revoke&&query.resource.kind==='write'||readRevoked&&query.action==='read-control-result')return {...query,verdict:'DENY',permissionSource:null,permission:null,revision:null,receipt:null,validFrom:null,validUntil:null,capability:null}
    return {...p,receipt:receipt()}
  }
  const resolveAccess=async query=>{
    spies.lookups.push(clone(query));const p=permission(query)
    if(p.verdict==='ALLOW')accessed.set('access/'+p.resource.kind+'/'+p.action+'/'+dg(p.resource),clone(p))
    return p
  }
  const source=(sourceRef,version,data)=>({binding:B,sourceRef,version,byteSize:data.length,sha256:sha(data),contentBase64:data.toString('base64'),representation:'source',complete:true,observedAt:clock.now(),acquisitionReceipt:receipt(),sourceProof:'fixed-source-proof-'+version})
  function exp(){return {...source(routes.expectedSource,'review-v1',eb),basis:expected.basis,formedBy:'expectation-author',independentEvidence:'independent-review',coverageEvidence:'expected-complete',authorityKey:'authority-v3',scope:B.scope,purpose:B.purpose,effectiveFrom:start,effectiveUntil:end}}
  function cand(){return {...source(options.wrongCandidate?{pageId:'wrong-object',reference:B.candidate.sourceRef.reference}:B.candidate.sourceRef,B.candidate.version,bytes),producer:'candidate-author',fixedIdentityEvidence:'fixed-identity',coverageEvidence:'actual-complete'}}
  function authority(){return {binding:B,sourceRef:routes.authoritySource,version:drift?'authority-v4':'authority-v3',authorityKey:drift?'authority-v4':'authority-v3',authorityUse:'current',scope:B.scope,effectiveFrom:start,effectiveUntil:end,decisionRef:'adoption-v3',authorityEvidence:'independent-authority',complete:true,observedAt:clock.now()}}
  function decision(){return {binding:B,sourceRef:routes.decisionSource,version:'decision-v1',decisionId:'accept-1',decider:'lead-b',evaluator:options.selfReview?'candidate-author':'reviewer-c',evaluationRef:'evaluation-v1',evaluationAuthorityEvidence:'reviewer-authority',evidenceAccessProof:'review-evidence-access',decisionAuthorityEvidence:'specific-accept-authority',decision:decisionRevoked?'REFUSE':'ACCEPT_REFERENCE_HANDOFF',evaluatedCandidate:B.candidate,acceptedTarget:B.target,authorityKey:'authority-v3',scope:B.scope,purpose:B.purpose,actualIndependentEvaluationEvidence:'independent-candidate-judgement',independentBlockScopeEvidence:'independent-reference-only',dependency:options.crossBlock?'cross-block-or-unknown':'independent-reference-block',effectiveFrom:start,effectiveUntil:end,observedAt:clock.now()}}
  function display(){return {binding:B,sourceRef:routes.displaySource,sourceVersion:displayDrift?'display-v2':'display-v1',authorityKey:'authority-v3',candidate:B.candidate,targetPageId:pos.pageId,streamKind:'content',blockId:pos.blockId,audience:B.actor,permissionAudience:'sample-target-authorized-audience',purpose:'present-fixed-reference',routeKind:'confirmed-existing-attachment',reference:'library-file:sample-fixed-2',version:B.candidate.version,sha256:B.candidate.sha256,scope:B.scope,trigger:B.purpose,fixedRepresentationEvidence:'independent-fixed-display-relation',displayEvidence:'actual-audience-display',effectiveFrom:start,effectiveUntil:end,observedAt:clock.now()}}
  const sourceFactories={'expected':exp,'candidate':cand,'authority':authority,'decision':decision,'display-source':display}
  function readSource(k){const x=sourceFactories[k]();spies.sources.push(k);seenSources.set(k,clone(x));return x}
  function actualWindow(phase,attemptId,from,through){
    // Derive actual facts from independent fake source and permission stores,
    // not from controller-provided requiredFacts. Real receipt per observation.
    const required=[],items=[]
    for(const [k] of seenSources){
      const x=sourceFactories[k](),key='source/'+k,h=dg(omit(x,'observedAt','acquisitionReceipt'))
      required.push({key,kind:'source',bindingSha256:rd,stableFactSha256:h,sourceRef:x.sourceRef,resource:null,action:null})
      items.push({key,stableFactSha256:h,stableFrom:start,stableThrough:end,acquisitionReceipt:x.acquisitionReceipt??null,accessReceipt:null,observationRef:'source-observation-'+receipt(),evidenceRef:'source-continuity-'+receipt()})
    }
    for(const [key,p] of accessed){
      const x=permission({binding:B,resource:p.resource,action:p.action})
      const h=dg(omit(x,'receipt'))
      required.push({key,kind:'access',bindingSha256:rd,stableFactSha256:h,sourceRef:null,resource:p.resource,action:p.action})
      items.push({key,stableFactSha256:h,stableFrom:start,stableThrough:end,acquisitionReceipt:null,accessReceipt:x.receipt,observationRef:'access-observation-'+receipt(),evidenceRef:'access-continuity-'+receipt()})
    }
    required.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0)
    if(options.coverageGap&&phase==='DISPATCH_GATE')for(const item of items)item.stableThrough=through
    const observation={binding:B,observationId:options.gateDuplicateId&&phase==='DISPATCH_GATE'?'fixed-pre-observation':options.gateDuplicateId&&phase==='PRE_DISPATCH'?'fixed-pre-observation':'window-'+receipt(),phase,attemptId:options.gatePreWrongAttempt&&phase==='DISPATCH_GATE'?'wrong-before-attempt':attemptId,from,through,requiredFactsSha256:dg(required),items,coverage:drift||options.noChangeCoverageGap&&phase==='PRE_DISPATCH'?'PARTIAL':'COMPLETE',observedAt:clock.now()}
    return {requiredFacts:required,observation}
  }
  const ports={lintIdentity:identity,readExpected:()=>readSource('expected'),readCandidate:()=>readSource('candidate'),currentAuthority:()=>readSource('authority'),readDecision:()=>readSource('decision'),readDisplay:()=>readSource('display-source'),
    readTarget:()=>{targetReads++;if(targetReads===2&&options.seqTransition){state={...state,throughSequence:options.seqTransition==='disappear'?null:8}}const actual={...clone(state),observedAt:clock.now()};if(targetReads===2&&options.displayDriftAfterLastTarget)displayDrift=true;return actual},
    runLint:(b,{trigger,stdinBytes})=>{
      spies.lint.push({trigger,stdinBytes:Buffer.from(stdinBytes)})
      if(options.authorityDriftAfterLint)drift=true
      if(options.decisionRevokedAfterLint)decisionRevoked=true
      const code=options.lintCode??0,mechanical=options.mechanical??(code===0?'matched':code===2?'different':'unconfirmed')
      const out={schemaVersion:1,code,mechanical,businessPermission:false,professionalSemantics:'not-evaluated',coverage:'declared-independent-inputs-only',projectKey:identity.projectKey,profileId:identity.profileId,profileVersion:identity.profileVersion,trigger,
        checks:[{ruleId:identity.ruleId,ruleVersion:identity.ruleVersion,domainId:identity.domainId,scopeId:options.wrongScope?'wrong-scope':identity.scopeId,checker:identity.checker,code,mechanical,findings:code===2?[{code:2,reason:'wrong-type',location:{}}]:[]}]}
      return {binding:b,invocationId:'fictional-lint-1',head:identity.head,profileIdentity:identity.profileIdentity,inputSha256:sha(stdinBytes),exit:code,signal:null,processError:null,stdoutBase64:Buffer.from(JSON.stringify(out)).toString('base64'),stderrBase64:'',startedAt:clock.now(),observedAt:clock.now()}
    },
    confirmWindow:(_b,{phase,attemptId,from,through})=>{const observed=actualWindow(phase,attemptId,from,through).observation;spies.windows.push(clone(observed));return observed},
    apply:async(_b,_permit,{attemptId,operation,preDispatchWindow,checkDispatchGate})=>{
      tick()
      let authorization=null,gate=null,transportEntered=false
      const zero=()=>({binding:B,attemptId,gate:authorization?.gate??null,dispatchState:'NOT_INVOKED',dispatchEvidence:'actual-zero-transport',nativeInvocationRef:null,invokedAt:null,outcome:'NOT_SENT',observedAt:clock.now(),nativeResponse:null})
      // Independent fake transport boundary; explicit bypass neighbors test
      // reconciliation, not supposed hard control of arbitrary host code.
      const transport=(fixedOperation,lastPermit)=>{
        transportEntered=true
        if(options.unknownDispatch)throw Error('transport unknown')
        assert.equal(lastPermit.action,'replace-bound-reference-block')
        const invokedAt=tick(),nativeInvocationRef='fake-native-invocation-1'
        spies.native.push(clone(fixedOperation))
        beforeNative={...clone(state),observedAt:clock.now()}
        const item=fixedOperation.operations[0]
        assert.equal(item.block_id,state.blockId);assert.equal(item.expected_hash,state.hash)
        assert.equal(fixedOperation.page_id,state.pageId)
        if(state.throughSequence===null)assert.equal(Object.hasOwn(fixedOperation,'base_sequence'),false)
        else assert.equal(fixedOperation.base_sequence,state.throughSequence)
        const actualId=options.wrongEffect?'other-block':item.block_id
        if(!options.ignoredNoop&&!options.notCommitted){
          if(!options.wrongEffect)state={...state,markdown:item.block_units[0].markdown,hash:'native-new-hash',throughSequence:state.throughSequence===null?null:state.throughSequence+1,observedAt:tick()}
          spies.effects.push({eventId:'native-event-1',nativeInvocationRef,pageId:state.pageId,streamKind:'content',affectedBlockIds:[actualId],deletedBlockIds:[],sequence:state.throughSequence,attribution:'THIS_ATTEMPT',effectAt:clock.now(),observedAt:clock.now(),observationRef:'independent-real-effect'})
        }
        if(options.driftInApply)drift=true
        if(options.revokeAfter)revoke=true
        const nativeResponse=options.ignoredNoop?{operation_results:[{operation_index:0,status:'applied',ignored_reason:'block_deleted',created_block_ids:[],affected_blocks:[]}]}:options.notCommitted?{commit_status:'not_committed',operation_results:[]}:{operation_results:[{operation_index:0,affected_blocks:[{block_id:options.wrongReceipt?'other-block':item.block_id,hash:state.hash}],created_block_ids:[],status:'applied',ignored_reason:null}],...(state.throughSequence===null?{}:{new_sequence:state.throughSequence,through_sequence:state.throughSequence})}
        return {invokedAt,nativeInvocationRef,nativeResponse}
      }
      let actual
      if(options.gateMissing||options.pseudoGate){
        // Deliberate unsupported adapter bypass; actual effects remain.
        const fake=actualWindow('DISPATCH_GATE',attemptId,preDispatchWindow.observation.through,clock.now())
        gate=options.pseudoGate?{...fake,operationSha256:dg(operation),consumedAt:clock.now()}:null
        actual=transport(operation,_permit)
      }else{
        if(options.gateMissingNoCall)return zero()
        if(options.denyAtGate)revoke=true
        try{
          authorization=await checkDispatchGate()
          if(options.duplicateGate){try{await checkDispatchGate()}catch{}}
          if(options.expiredGate)ms=Date.parse(end)+1
          if(options.coverageGap)tick()
          const proposed=clone(operation)
          if(options.wrongGateOperation==='hash')proposed.operations[0].expected_hash='unproved-hash'
          if(options.wrongGateOperation==='target')proposed.page_id='other-page'
          if(options.wrongGateOperation==='representation')proposed.operations[0].block_units[0].markdown='invented-representation'
          actual=authorization.consume(proposed,transport)
          if(options.duplicateConsume){try{authorization.consume(proposed,transport)}catch{}}
          gate=authorization.gate
        }catch(e){if(transportEntered)throw e;return zero()}
      }
      spies.gates.push(clone(gate))
      if(options.gateWrongAttempt)gate.observation.attemptId='different-attempt'
      if(options.gateLate)gate.observation.observedAt=tick()
      return {binding:B,attemptId,gate,dispatchState:'INVOKED',dispatchEvidence:'actual-transport-invocation',nativeInvocationRef:actual.nativeInvocationRef,invokedAt:actual.invokedAt,outcome:options.lostReceipt?'UNKNOWN':'RETURNED',observedAt:tick(),nativeResponse:options.lostReceipt?null:actual.nativeResponse}
    },
    observe:(_b,_p,{attemptId})=>{spies.observes.push(attemptId);const effects=clone(spies.effects);return {binding:B,attemptId,observedBefore:clone(beforeNative??initial),observedAfter:{...clone(state),observedAt:clock.now()},actualEffect:effects.length?'EXACT_SINGLE_REPLACEMENT':'NO_EFFECT',attribution:effects.length?'THIS_ATTEMPT':'UNKNOWN',coverage:'COMPLETE',coveredOnlyIndependentBlock:true,events:effects,observationEvidence:'independent-observation',observedAt:clock.now()}},
    prepareControlResult:(_b,_p,{requestDigest})=>{spies.alloc.push(requestDigest);if(options.allocUnknown)throw Error('allocation unknown');return {binding:B,requestDigest,storeRoute:routes.resultStoreRoute,recordId:slotFields.recordId,allocationEvidence:'actual-slot-allocation',allocatedAt:clock.now()}},
    saveControlResult:(_b,_p,slot,record)=>{spies.saves.push(clone(record));if(options.saveUnknown)throw Error('actual unknown save');stored={storeRoute:slot.storeRoute,recordId:slot.recordId,recordRef:'private-synthetic-result-ref',version:'record-v1',recordSha256:dg(record),saveEvidence:'actual-store-write',savedAt:tick(),record:clone(record)};shared.records.set(record.requestDigest,clone(stored));return clone(stored)},
    readControlResult:(_b,_p,id)=>{spies.reads.push(id);if(!stored||options.readbackUnknown)throw Error('actual unknown readback');if(options.driftDuringReadback)drift=true;return {...omit(clone(stored),'saveEvidence','savedAt'),recordId:options.wrongReadback?'wrong-record':id,readbackEvidence:'independent-readback-'+receipt(),observedAt:tick()}}
  }
  const ledger={
    reserve({requestId,requestDigest,targetKey}){
      const prior=shared.requests.get(requestId),key=dg(targetKey)
      if(prior){if(prior.requestDigest!==requestDigest)return {state:'CONFLICT',reservationId:null,priorRecordId:null,priorReceiptRef:null};return {state:prior.state,reservationId:null,priorRecordId:prior.state==='REPLAY'?shared.records.get(requestDigest)?.recordId??null:null,priorReceiptRef:null}}
      if(shared.targets.has(key))return {state:'HELD',reservationId:null,priorRecordId:null,priorReceiptRef:null}
      const reservationId='reservation-'+requestId;const rec={requestId,requestDigest,targetKey,state:'IN_FLIGHT',reservationId};shared.requests.set(requestId,rec);shared.targets.set(key,rec)
      return {state:'RESERVED',reservationId,priorRecordId:null,priorReceiptRef:null}
    },
    writeObservation(e){spies.events.push(clone(e));shared.events.push(clone(e))},
    release(id){const r=[...shared.requests.values()].find(x=>x.reservationId===id);assert.ok(r&&shared.events.some(e=>e.kind==='terminal_confirmed'&&e.reservationId===id));spies.releases.push(id);r.state='REPLAY';shared.targets.delete(dg(r.targetKey))},
    hold(id,affected){const r=[...shared.requests.values()].find(x=>x.reservationId===id);assert.ok(r);spies.holds.push({id,affected:clone(affected)});r.state='HELD';for(const t of affected)shared.targets.set(dg(t),r)}
  }
  return {request:B,routes,clock,resolveAccess,ports,ledger,spies,initial,newMarkdown,expected,doc,shared, get state(){return clone(state)},revokeRead:()=>{readRevoked=true},controller:()=>createFormalReferenceHandoff({routes,resolveAccess,ports,ledger,clock})}
}
if(import.meta.main){
  const run=async(options,expect,attempted,actualCalls)=>{
    const f=fixture(options),r=await f.controller().handoff(f.request)
    assert.equal(r.status,expect,JSON.stringify(r));assert.equal(r.attempted,attempted);assert.equal(f.spies.native.length,actualCalls)
    assert.equal(r.dependentRelease,false);assert.equal(r.actionAuthorized,false);assert.equal(r.safeReceiptRef,null);assert.doesNotMatch(JSON.stringify(r),/private-synthetic-result-ref|正式引用/)
    return {f,r}
  }
  test('same fixed authority with freshly acquired receipts, actual mutation and independent record confirmation',async()=>{
    const {f,r}=await run({},'OBSERVED',true,1)
    assert.equal(f.state.markdown,f.newMarkdown);assert.equal(f.spies.effects.length,1);assert.equal(r.operationAttribution,'THIS_ATTEMPT')
    assert.equal(f.spies.saves[0].state,'TERMINAL_CANDIDATE');assert.equal(f.spies.reads.length,1);assert.equal(f.spies.alloc.length,1);assert.deepEqual(f.spies.saves[0].affectedTargetKeys,[{pageId:f.request.target.pageId,streamKind:'content',blockId:f.request.target.blockId}])
    assert.ok(f.spies.events.findIndex(x=>x.kind==='result_saved')<f.spies.events.findIndex(x=>x.kind==='terminal_confirmed'));assert.equal(f.spies.releases.length,1)
    assert.equal(f.spies.gates[0].observation.phase,'DISPATCH_GATE')
  })
  test('hash-only independent single block',async()=>{await run({noSequence:true},'OBSERVED',true,1)})
  test('independent same hash and representation allows first absent sequence then real final sequence, not initial known lost or unexplained different',async()=>{const {f}=await run({seqTransition:'appear'},'OBSERVED',true,1);assert.equal(f.spies.native[0].base_sequence,8);assert.equal(f.request.target.throughSequence,null);await run({seqTransition:'disappear'},'UNKNOWN',false,0);await run({seqTransition:'different'},'UNKNOWN',false,0)})
  test('stable independent current identical block is confirmed no change only after legal readback and re-observation',async()=>{const {f}=await run({noChange:true},'NO_CHANGE',false,0);assert.deepEqual(f.spies.saves[0].affectedTargetKeys,[]);assert.equal(f.spies.lint.length,1);assert.equal(f.spies.gates.length,0);assert.equal(f.spies.effects.length,0);assert.equal(f.spies.releases.length,1);assert.ok(!f.spies.events.some(e=>e.kind==='attempt_started'));assert.equal(f.spies.windows.length,2);assert.ok(f.spies.windows.every(w=>w.phase==='PRE_DISPATCH'&&w.attemptId===null));assert.ok(f.spies.sources.filter(x=>x==='authority').length>=4)})
  test('identical text cannot renew authority drift, revoked decision or changed display after actual last target read',async()=>{for(const opt of [{authorityDriftAfterLint:true},{decisionRevokedAfterLint:true},{displayDriftAfterLastTarget:true},{noChangeCoverageGap:true}]){const f=fixture({noChange:true,...opt}),c=f.controller(),r=await c.handoff(f.request);assert.equal(r.status,'UNKNOWN',JSON.stringify(r));assert.equal(r.attempted,false);assert.equal(f.spies.lint.length,1);assert.equal(f.spies.native.length,0);assert.equal(f.spies.gates.length,0);assert.equal(f.spies.releases.length,0);assert.ok(!f.spies.events.some(e=>e.kind==='terminal_confirmed'||e.kind==='attempt_started'));assert.equal(f.spies.saves[0].state,'HOLD');assert.equal((await c.handoff(f.request)).status,'UNKNOWN');assert.equal(f.spies.lint.length,1)}})
  test('zero action candidate actually saved and read back but authority drifts during storage: no terminal and no replay',async()=>{const f=fixture({noChange:true,driftDuringReadback:true}),c=f.controller(),r=await c.handoff(f.request);assert.equal(r.status,'UNKNOWN',JSON.stringify(r));assert.equal(r.attempted,false);assert.equal(f.spies.saves.length,1);assert.equal(f.spies.saves[0].state,'TERMINAL_CANDIDATE');assert.equal(f.spies.saves[0].status,'NO_CHANGE');assert.equal(f.spies.reads.length,1);assert.equal(f.spies.releases.length,0);assert.equal(f.spies.native.length,0);assert.ok(!f.spies.events.some(e=>e.kind==='terminal_confirmed'));const replay=await c.handoff(f.request);assert.equal(replay.status,'UNKNOWN');assert.equal(f.spies.lint.length,1);assert.equal(f.spies.native.length,0)})
  test('candidate same digest wrong identity is not accepted',async()=>{await run({wrongCandidate:true},'UNKNOWN',false,0)})
  test('duplicate JSON keys refuse',async()=>{await run({duplicateJson:true},'DENIED',false,0)})
  test('self-review and cross-block dependency stop',async()=>{await run({selfReview:true},'UNKNOWN',false,0);await run({crossBlock:true},'UNKNOWN',false,0)})
  test('old hash and denied candidate access have no target mutation',async()=>{
    await run({staleHash:true},'DENIED',false,0)
    const {f}=await run({denyKind:'candidate'},'DENIED',false,0);assert.ok(!f.spies.sources.includes('candidate'))
  })
  test('lint 2,3, help/NA and wrong scope are no-write',async()=>{
    await run({lintCode:2},'DENIED',false,0);await run({lintCode:3},'UNKNOWN',false,0)
    await run({mechanical:'help-only'},'UNKNOWN',false,0);await run({mechanical:'not-applicable'},'UNKNOWN',false,0)
    await run({wrongScope:true},'UNKNOWN',false,0)
  })
  test('true last gate refusal and wrapper throw distinguish false/null',async()=>{
    await run({denyAtGate:true},'UNKNOWN',false,0);await run({gateMissingNoCall:true},'UNKNOWN',false,0);await run({unknownDispatch:true},'UNKNOWN',null,0)
  })
  test('one-use real gate refuses duplicate, invalid actual hash/target/representation, expired or uncovered consume, and wrong observation before transport',async()=>{for(const opt of [{duplicateGate:true},{wrongGateOperation:'hash'},{wrongGateOperation:'target'},{wrongGateOperation:'representation'},{expiredGate:true},{coverageGap:true},{gatePreWrongAttempt:true},{gateDuplicateId:true}]){const {f}=await run(opt,'UNKNOWN',false,0);assert.equal(f.spies.effects.length,0);assert.equal(f.spies.releases.length,0)}})
  test('actual mutation with no gate, wrong gate attempt, post drift or revoked write preserved',async()=>{
    for(const options of [{gateMissing:true},{pseudoGate:true},{gateWrongAttempt:true},{gateLate:true},{duplicateConsume:true},{driftInApply:true},{revokeAfter:true},{lostReceipt:true},{wrongReceipt:true}]){
      const {f}=await run(options,'UNKNOWN',true,1);assert.equal(f.spies.effects.length,1);assert.equal(f.spies.releases.length,0);assert.ok(f.spies.holds.length)
    }
  })
  test('actual wrong effect holds both original and independently observed wrong target',async()=>{
    const {f}=await run({wrongEffect:true},'UNKNOWN',true,1);assert.equal(f.spies.effects[0].affectedBlockIds[0],'other-block')
    assert.ok(f.spies.holds[0].affected.some(x=>x.blockId==='other-block'))
  })
  test('ignored deleted block does not become observed',async()=>{const {f,r}=await run({ignoredNoop:true},'DENIED',true,1);assert.equal(r.reason,'native-no-op-block-deleted');assert.equal(f.spies.effects.length,0)})
  test('save unknown / actual readback unknown / wrong readback cannot finalize or retry',async()=>{
    for(const opt of [{saveUnknown:true},{readbackUnknown:true},{wrongReadback:true},{driftDuringReadback:true}]){const f=fixture(opt),c=f.controller(),r=await c.handoff(f.request);assert.equal(r.status,'UNKNOWN');assert.equal(r.attempted,true);assert.equal(f.spies.effects.length,1);assert.equal(f.spies.releases.length,0);assert.equal((await c.handoff({...f.request,requestId:'req-new'})).status,'UNKNOWN');assert.equal(f.spies.native.length,1)}
  })
  test('unknown allocation and missing concrete record rights stop before native; allocation not blindly repeated',async()=>{const f=fixture({allocUnknown:true});const r=await f.controller().handoff(f.request);assert.equal(r.status,'UNKNOWN');assert.equal(r.attempted,false);assert.equal(f.spies.alloc.length,1);assert.equal(f.spies.native.length,0)})
  test('actual shared ledger holds identical target while independent target remains normally writable',async()=>{const f=fixture({lostReceipt:true}),r=await f.controller().handoff(f.request);assert.equal(r.status,'UNKNOWN');const g=fixture({shared:f.shared,requestId:'req-independent',blockId:'sample-block-B',recordId:'record-2'});const x=await g.controller().handoff(g.request);assert.equal(x.status,'OBSERVED',JSON.stringify(x));assert.equal(f.spies.native.length,1);assert.equal(g.spies.native.length,1);const h=fixture({shared:f.shared,requestId:'req-conflict',recordId:'record-3'});assert.equal((await h.controller().handoff(h.request)).status,'UNKNOWN');assert.equal(h.spies.native.length,0)})
  test('replay legitimate readback has no new native/CLI/effect; revoked current result read holds',async()=>{
    const f=fixture(),c=f.controller();assert.equal((await c.handoff(f.request)).status,'OBSERVED')
    const r=await c.handoff(f.request);assert.deepEqual([r.status,r.attempted,r.operationAttribution,r.observationComplete,r.safeReceiptRef],['REPLAY',false,'NONE',false,null])
    assert.equal(f.spies.native.length,1);assert.equal(f.spies.lint.length,1);f.revokeRead()
    assert.equal((await c.handoff(f.request)).status,'UNKNOWN');assert.equal(f.spies.native.length,1)
  })
  test('independent external history or drafting is NA, caller invalid purpose is not',async()=>{
    const f=fixture(),scopeBinding=omit(f.request,'requestId','purpose','candidate','target')
    const r=await classifyFormalReferenceUse({routes:f.routes,scopeBinding,clock:f.clock,classifyPurpose:()=>({...scopeBinding,kind:'LEGAL_HISTORY',authoritySource:f.routes.authoritySource,authorityVersion:'history-v1',applicabilityEvidence:'historically-applicable',effectiveFrom:'2029-01-01T00:00:00.000Z',effectiveUntil:null,observedAt:f.clock.now()})})
    assert.equal(r.status,'NOT_APPLICABLE');assert.equal(f.spies.lookups.length,0)
    assert.equal((await f.controller().handoff({...f.request,purpose:'draft'})).status,'DENIED')
  })
}
