import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { prepareCompletionReport, renderCompletionReport, assessCompletionDelivery, createCompletionReportHost, completionTargetDigest } from '../completion-report-fact-check.mjs'

const H=b=>createHash('sha256').update(b).digest('hex')
const d=x=>H(Buffer.from(x,'utf8'))
const date='2027-01-01T'
const end=date+'07:47:29.1511964Z',later=date+'07:47:42.443534Z',early=date+'07:46:13.408101Z'
const eventTime=date+'07:46:20Z',projectTime=date+'07:46:23Z'
const repoId='synthetic-repo-stable',projectId='synthetic-project-13',recipientId='synthetic-private-recipient'
const clone=v=>structuredClone(v)
const issueCoverage=id=>({channel:'ISSUE',subjectId:id,queryRef:'actual-issue-'+id,pageReads:[],observedIds:[id]})
const page=(channel,subjectId,observedIds)=>({channel,subjectId,queryRef:'actual-'+channel+'-'+subjectId,
  pageReads:[{requestCursor:null,endCursor:null,hasNextPage:false,observedIds:[...observedIds]}],observedIds:[...observedIds]})
const project=(id,option='opt-done',status='Done')=>({projectId,rowId:'row-'+id,optionId:option,status})
function workState(){
  // Three independently defined synthetic records, not derived by rebuilding
  // the expected record from the checked actual observation.
  const claim={claimId:'fiction-517-state',kind:'OBSERVED_STATE',scope:'WORK_STATE',
    target:{repoId,workId:'work-517',number:517},
    facts:{issueState:'CLOSED',stateReason:'COMPLETED',project:project('work-517'),event:{eventId:'event-close-517',kind:'ClosedEvent',occurredAt:eventTime}}}
  const expected={claimId:'fiction-517-state',scope:'WORK_STATE',target:{repoId,workId:'work-517',number:517},source:{sourceRef:'independent-approved-517-decision',sourceVersion:'fixed-v3'},
    facts:{issueState:'CLOSED',stateReason:'COMPLETED',project:{projectId,rowId:'row-work-517',optionId:'opt-done',status:'Done'},event:{eventId:'event-close-517',kind:'ClosedEvent',occurredAt:eventTime}}}
  const observation={claimId:'fiction-517-state',scope:'WORK_STATE',target:{repoId,workId:'work-517',number:517},
    queryRef:'independent-native-snapshot-517',observerRef:'different-qualified-observer',
    readStartedAt:date+'07:47:00Z',readCompletedAt:end,
    facts:{issueState:'CLOSED',stateReason:'COMPLETED',project:{projectId,rowId:'row-work-517',optionId:'opt-done',status:'Done'},
      event:{eventId:'event-close-517',kind:'ClosedEvent',occurredAt:eventTime}},
    coverage:[issueCoverage('work-517'),page('PROJECT_ITEMS','work-517',['row-work-517','row-unrelated-project']),page('TIMELINE','work-517',['event-close-517','event-project-517'])]}
  return {schemaVersion:1,claim,expected,observation}
}
function directState(){
  return {schemaVersion:1,claim:{claimId:'direct-only',scope:'WORK_STATE',kind:'OBSERVED_STATE',target:{repoId,workId:'direct-work',number:99},facts:{issueState:'OPEN'}},
    expected:{claimId:'direct-only',scope:'WORK_STATE',target:{repoId,workId:'direct-work',number:99},source:{sourceRef:'approved-independent-baseline',sourceVersion:'v1'},facts:{issueState:'OPEN'}},
    observation:{claimId:'direct-only',scope:'WORK_STATE',target:{repoId,workId:'direct-work',number:99},queryRef:'actual-read-direct',observerRef:'other-observer',
      readStartedAt:date+'07:47:01Z',readCompletedAt:end,facts:{issueState:'OPEN'},coverage:[issueCoverage('direct-work')]}}
}
function milieu(){
  // The independent required member set is fixed in the approved expectation;
  // the actual read has its own complete pagination and actual member facts.
  const wanted=[{workId:'m-517',number:517,issueState:'CLOSED'},{workId:'m-518',number:518,issueState:'CLOSED'},
    {workId:'m-519',number:519,issueState:'CLOSED'},{workId:'m-520',number:520,issueState:'CLOSED'}]
  const observed=[{workId:'m-520',number:520,issueState:'CLOSED'},{workId:'m-518',number:518,issueState:'CLOSED'},
    {workId:'m-517',number:517,issueState:'CLOSED'},{workId:'m-519',number:519,issueState:'CLOSED'}]
  return {schemaVersion:1,claim:{claimId:'fiction-M11',kind:'OBSERVED_STATE',scope:'MILESTONE_STATE',target:{repoId,milestoneId:'M-11',number:11},facts:{milestoneState:'OPEN',members:clone(wanted)}},
    expected:{claimId:'fiction-M11',scope:'MILESTONE_STATE',target:{repoId,milestoneId:'M-11',number:11},source:{sourceRef:'approved-M11-exact-identity-list',sourceVersion:'v11'},facts:{milestoneState:'OPEN',members:wanted}},
    observation:{claimId:'fiction-M11',scope:'MILESTONE_STATE',target:{repoId,milestoneId:'M-11',number:11},queryRef:'real-fixture-milestone-page',observerRef:'another-observer',readStartedAt:date+'08:16:00Z',readCompletedAt:date+'08:16:21.1234567Z',
      facts:{milestoneState:'OPEN',members:observed},coverage:[{channel:'MILESTONE_MEMBERS',subjectId:'M-11',queryRef:'actual-paginated-members',
        pageReads:[{requestCursor:null,endCursor:'cursor-1',hasNextPage:true,observedIds:['m-520','m-518']},{requestCursor:'cursor-1',endCursor:'cursor-2',hasNextPage:false,observedIds:['m-517','m-519']}],
        observedIds:['m-517','m-518','m-519','m-520']},...observed.map(x=>issueCoverage(x.workId))]}}
}
function registration(){
  // Synthetic approved exact three, and a separately constructed simulated
  // native source (raw UTF-8 body representation + actual row association).
  const approved=[
    {workId:'w-533',number:533,title:'Synthetic manuscript',body:{byteSize:Buffer.byteLength('Outline α\n'),sha256:d('Outline α\n')},labels:['product','content'],issueState:'OPEN',
      milestone:{milestoneId:'M-12',number:12},project:{projectId,rowId:'row-533',optionId:'opt-todo',status:'Todo'}},
    {workId:'w-534',number:534,title:'Synthetic software',body:{byteSize:Buffer.byteLength('Reader β\n'),sha256:d('Reader β\n')},labels:['software'],issueState:'OPEN',
      milestone:{milestoneId:'M-12',number:12},project:{projectId,rowId:'row-534',optionId:'opt-todo',status:'Todo'}},
    {workId:'w-535',number:535,title:'Synthetic independent quality',body:{byteSize:Buffer.byteLength('Review γ\n'),sha256:d('Review γ\n')},labels:['quality'],issueState:'OPEN',
      milestone:{milestoneId:'M-12',number:12},project:{projectId,rowId:'row-535',optionId:'opt-backlog',status:'Backlog'}}
  ]
  const actualNative=[
    {id:'w-535',number:535,title:'Synthetic independent quality',body:'Review γ\n',labelNames:['quality'],state:'OPEN',nativeMilestone:{milestoneId:'M-12',number:12},nativeRow:{projectId,rowId:'row-535',optionId:'opt-backlog',status:'Backlog'}},
    {id:'w-533',number:533,title:'Synthetic manuscript',body:'Outline α\n',labelNames:['content','product'],state:'OPEN',nativeMilestone:{milestoneId:'M-12',number:12},nativeRow:{projectId,rowId:'row-533',optionId:'opt-todo',status:'Todo'}},
    {id:'w-534',number:534,title:'Synthetic software',body:'Reader β\n',labelNames:['software'],state:'OPEN',nativeMilestone:{milestoneId:'M-12',number:12},nativeRow:{projectId,rowId:'row-534',optionId:'opt-todo',status:'Todo'}}
  ]
  const actual=actualNative.map(x=>({workId:x.id,number:x.number,title:x.title,body:{byteSize:Buffer.byteLength(x.body),sha256:d(x.body)},labels:x.labelNames,issueState:x.state,milestone:x.nativeMilestone,project:x.nativeRow}))
  const approvedRelations=[{kind:'HARD_BLOCKED_BY',fromWorkId:'w-535',toWorkId:'w-534'},{kind:'PARENT_OF',fromWorkId:'w-533',toWorkId:'w-535'},{kind:'LOCAL_RELATED',fromWorkId:'w-533',toWorkId:'w-534'}]
  const actualRelations=[{kind:'LOCAL_RELATED',fromWorkId:'w-534',toWorkId:'w-533'},{kind:'PARENT_OF',fromWorkId:'w-533',toWorkId:'w-535'},{kind:'HARD_BLOCKED_BY',fromWorkId:'w-535',toWorkId:'w-534'}]
  const expectedContracts=[{workId:'w-534',sourceVersion:'contract-v2',statementSha256:d('independent contract statement')}],observedContracts=[{workId:'w-534',sourceVersion:'contract-v2',statementSha256:d('independent contract statement')}]
  return {schemaVersion:1,claim:{claimId:'fiction-M12',kind:'OBSERVED_STATE',scope:'WORK_REGISTRATION',target:{repoId,milestoneId:'M-12',number:12,projectId},facts:{works:clone(approved),nativeRelations:clone(approvedRelations),contractStatements:clone(expectedContracts)}},
    expected:{claimId:'fiction-M12',scope:'WORK_REGISTRATION',target:{repoId,milestoneId:'M-12',number:12,projectId},source:{sourceRef:'independent-approved-three',sourceVersion:'fixed-3'},facts:{works:approved,nativeRelations:approvedRelations,contractStatements:expectedContracts}},
    observation:{claimId:'fiction-M12',scope:'WORK_REGISTRATION',target:{repoId,milestoneId:'M-12',number:12,projectId},queryRef:'actual-three-registration-observation',observerRef:'independent-native-reader',readStartedAt:date+'08:16:01Z',readCompletedAt:date+'08:16:31.1234567Z',
      facts:{works:actual,nativeRelations:actualRelations,contractStatements:observedContracts},
      coverage:[...actual.flatMap(w=>[issueCoverage(w.workId),page('LABELS',w.workId,w.labels.map(name=>'label-id-'+name)),page('PROJECT_ITEMS',w.workId,[w.project.rowId])]),
        page('HARD_BLOCKED_BY','w-535',['w-534']),page('CHILDREN','w-533',['w-535']),
        {channel:'PARENT',subjectId:'w-535',queryRef:'actual-direct-issue-parent-w-535',pageReads:[],observedIds:['w-533']},
        page('RELATED','w-533',['w-534']),page('RELATED','w-534',['w-533'])]}}
}
function proofFor(input){
  if(input.claim.claimId==='fiction-517-state'){
    return {projectItems:[{workId:'work-517',queryRef:'actual-PROJECT_ITEMS-work-517',proofRef:'native-project-items-raw-read-517',
      rows:[{rowId:'row-unrelated-project',projectId:'fixture-other-project',archived:false},
        {rowId:'row-work-517',projectId,archived:false,optionId:'opt-done',status:'Done'}]}],labels:[]}
  }
  if(input.claim.claimId==='fiction-M12'){
    return {
      projectItems:[
        {workId:'w-533',queryRef:'actual-PROJECT_ITEMS-w-533',proofRef:'raw-project-533',rows:[{rowId:'row-533',projectId,archived:false,optionId:'opt-todo',status:'Todo'}]},
        {workId:'w-534',queryRef:'actual-PROJECT_ITEMS-w-534',proofRef:'raw-project-534',rows:[{rowId:'row-534',projectId,archived:false,optionId:'opt-todo',status:'Todo'}]},
        {workId:'w-535',queryRef:'actual-PROJECT_ITEMS-w-535',proofRef:'raw-project-535',rows:[{rowId:'row-535',projectId,archived:false,optionId:'opt-backlog',status:'Backlog'}]}
      ],
      labels:[
        {workId:'w-533',queryRef:'actual-LABELS-w-533',proofRef:'raw-labels-533',entries:[{id:'label-id-content',name:'content'},{id:'label-id-product',name:'product'}]},
        {workId:'w-534',queryRef:'actual-LABELS-w-534',proofRef:'raw-labels-534',entries:[{id:'label-id-software',name:'software'}]},
        {workId:'w-535',queryRef:'actual-LABELS-w-535',proofRef:'raw-labels-535',entries:[{id:'label-id-quality',name:'quality'}]}
      ]}
  }
}
function actionProofFor(input){
  if(input.claim.kind!=='ATTRIBUTED_EFFECT')return undefined
  const t={repoId,workId:'work-517',number:517}
  return {sourceRef:'independent-fixture-operation-and-effect',sourceVersion:'actual-proof-v1',scope:'WORK_STATE',target:t,
    effectFacts:{issueState:'CLOSED',stateReason:'COMPLETED',project:{projectId,rowId:'row-work-517',optionId:'opt-done',status:'Done'},event:{eventId:'event-close-517',kind:'ClosedEvent',occurredAt:eventTime}},
    actionEvidence:{operationId:'fake-native-op',attemptId:'fake-actual-dispatch-attempt',requestDigest:d('independently fixed fake authorized operation request'),targetDigest:completionTargetDigest('WORK_STATE',t),dispatchRef:'independent-dispatch-record',receiptRef:'different-native-receipt',nativeEffectRefs:['independent-event-close'],dispatchTime:date+'07:46:16Z',receiptTime:date+'07:46:25Z'}}
}
function fakeHost(input,{at=later,grantChange,transport,resolve,changeProof,changeActionProof,independentExpected}={}){
  const ledger=[]
  const exec=createCompletionReportHost({
    clock:()=>at,
    resolveAuthorizedReport:resolve??(async r=>{let nativeBindings=proofFor(input),attributionBinding=actionProofFor(input);if(changeProof)nativeBindings=changeProof(nativeBindings);if(changeActionProof)attributionBinding=changeActionProof(attributionBinding);return {input:clone(input),recipientId,authorityRef:'fixture-current-authorized-fact-report',...(nativeBindings===undefined?{}:{nativeBindings}),...(attributionBinding===undefined?{}:{attributionBinding})}}),
    readExpected:independentExpected??(async()=>{switch(input.claim.claimId){case 'fiction-517-state':return workState().expected;case 'direct-only':return directState().expected;case 'fiction-M11':return milieu().expected;case 'fiction-M12':return registration().expected;default:return null}}),
    confirmSend:async(binding,authority)=>{const candidate={...binding,authorityRef:authority.authorityRef,confirmationRef:'independent-current-send-check',confirmedAt:at,validUntil:date+'23:59:59Z'};return grantChange?grantChange(candidate):candidate},
    send:async binding=>{
      // Actual fake adapter entry; digest derived from received message bytes,
      // not from the guard saying it sent. Native ID/time are fixture values.
      const actual={recipientId,sendAttemptId:binding.sendAttemptId,messageId:'fake-native-message-'+(ledger.length+1),
        messageSha256:H(Buffer.from(binding.message)),claimDigest:binding.claimDigest,observationDigest:binding.observationDigest,state:'ACCEPTED',receiptRef:'fake-native-receipt',sentAt:at}
      ledger.push({actual,message:binding.message})
      return transport?transport(actual):{receipt:actual}
    }})
  return {ledger,send:()=>exec({claimId:input.claim.claimId,recipientId})}
}
const notSent=async input=>{const host=fakeHost(input,{at:date+'08:17:00Z'});const result=await host.send();assert.equal(result.sendAttempted,false);assert.equal(host.ledger.length,0);return result}
test('real timestamp ordering model: early #517 completion blocks actual fake send, historical effect retained, corrected observed statement passes',async()=>{
  const input=workState(),p=prepareCompletionReport(input);assert.equal(p.disposition,'SEND_OBSERVED_FACT')
  const render=renderCompletionReport(p);assert.match(render.message,/截至实际观察/);assert.match(render.message,/ClosedEvent/)
  const hostEarly=fakeHost(input,{at:early});const rejected=await hostEarly.send();assert.equal(rejected.sendAttempted,false);assert.equal(hostEarly.ledger.length,0)
  const historical={recipientId,sendAttemptId:'historical-real-attempt-model',messageId:'historical-message',messageSha256:render.messageSha256,claimDigest:p.claimDigest,observationDigest:p.observationDigest}
  const effect=assessCompletionDelivery(p,{recipientId,sendAttemptId:historical.sendAttemptId},{receipt:{...historical,state:'ACCEPTED',receiptRef:'independent-existing-receipt',sentAt:early},
    visible:{...historical,observationRef:'later-existing-message-read',observedAt:later}})
  assert.deepEqual(effect,{platform:'ACCEPTED',visible:'VISIBLE',userRead:'UNKNOWN',timing:'CONFLICT',completionVerified:false})
  assert.ok(early<eventTime&&early<projectTime)
  const absentMapping=fakeHost(input,{changeProof:()=>undefined});assert.equal((await absentMapping.send()).reason,'INCOMPLETE_COVERAGE');assert.equal(absentMapping.ledger.length,0)
  const duplicateProject=fakeHost(input,{changeProof:m=>{m.projectItems[0].rows[0].projectId=projectId;return m}});assert.equal((await duplicateProject.send()).reason,'INCOMPLETE_COVERAGE');assert.equal(duplicateProject.ledger.length,0)
  const host=fakeHost(input);const actual=await host.send();assert.equal(host.ledger.length,1);assert.equal(actual.delivery.platform,'ACCEPTED');assert.equal(actual.delivery.timing,'VALID');assert.equal(actual.delivery.visible,'UNKNOWN');assert.equal(actual.delivery.userRead,'UNKNOWN')
  const wrong=workState();wrong.claim.kind='ATTRIBUTED_EFFECT';assert.equal(prepareCompletionReport(wrong).reason,'ATTRIBUTION_UNRESOLVED');await notSent(wrong)
  const earlier=workState();earlier.observation.readCompletedAt=early;assert.equal(prepareCompletionReport(earlier).reason,'TIME_UNKNOWN_OR_CONFLICT');await notSent(earlier)
})
test('current issue observation needs neither action evidence nor timeline nor unrelated project read',()=>{
  const input=directState(),p=prepareCompletionReport(input);assert.equal(p.disposition,'SEND_OBSERVED_FACT');assert.deepEqual(p.confirmedFacts,{issueState:'OPEN'})
  assert.doesNotMatch(renderCompletionReport(p).message,/Project|Done|历史事件/)
  const wrong=directState();wrong.observation.coverage.push(page('TIMELINE','direct-work',[]));assert.equal(prepareCompletionReport(wrong).reason,'INCOMPLETE_COVERAGE')
})
test('M11 exact members versus wrong same count and actual open milestone despite all members closed',async()=>{
  const input=milieu(),p=prepareCompletionReport(input);assert.equal(p.disposition,'SEND_OBSERVED_FACT');assert.equal(p.confirmedFacts.members.length,4);assert.equal(p.confirmedFacts.milestoneState,'OPEN')
  const wrong=milieu();const x=wrong.observation.facts.members.find(x=>x.number===520);x.number=508;x.workId='m-508'
  wrong.observation.coverage=wrong.observation.coverage.map(v=>v.subjectId==='m-520'?issueCoverage('m-508'):v)
  const cov=wrong.observation.coverage.find(v=>v.channel==='MILESTONE_MEMBERS');cov.observedIds=cov.observedIds.map(x=>x==='m-520'?'m-508':x);cov.pageReads[0].observedIds[0]='m-508'
  assert.equal(prepareCompletionReport(wrong).reason,'FACT_CONFLICT');await notSent(wrong)
  const closed=milieu();closed.claim.facts.milestoneState='CLOSED';closed.expected.facts.milestoneState='CLOSED'
  assert.equal(prepareCompletionReport(closed).reason,'FACT_CONFLICT');await notSent(closed)
  const one=milieu();delete one.claim.facts.members;delete one.expected.facts.members;delete one.observation.facts.members;one.observation.coverage=[]
  assert.equal(prepareCompletionReport(one).disposition,'SEND_OBSERVED_FACT')
})
test('M12 actual fixed independent three, labels, title, body and both local relation ends are exact',async()=>{
  const input=registration(),p=prepareCompletionReport(input);assert.equal(p.disposition,'SEND_OBSERVED_FACT');assert.equal(p.confirmedFacts.works.length,3);assert.equal(p.confirmedFacts.nativeRelations.length,3)
  assert.match(renderCompletionReport(p).message,/合同声明局部（非原生登记）/)
  const host=fakeHost(input,{at:date+'08:17:00Z'});const r=await host.send();assert.equal(r.delivery.platform,'ACCEPTED');assert.equal(host.ledger.length,1)
  const variants=[
    x=>{x.observation.facts.works.find(w=>w.number===533).title='wrong title with same body'},
    x=>{x.observation.facts.works.find(w=>w.number===533).milestone.milestoneId='wrong-milestone'},
    x=>{x.observation.facts.works.find(w=>w.number===533).project.projectId='wrong-project'},
    x=>{delete x.observation.facts.works.find(w=>w.number===533).milestone},
    x=>{delete x.observation.facts.works.find(w=>w.number===533).project},
    x=>{x.observation.facts.works.find(w=>w.number===533).project.rowId='wrong-row'},
    x=>{x.observation.facts.works.find(w=>w.number===533).body.sha256='a'.repeat(64)},
    x=>{x.observation.coverage=x.observation.coverage.filter(q=>!(q.channel==='RELATED'&&q.subjectId==='w-534'))},
    x=>{x.observation.coverage=x.observation.coverage.filter(q=>q.channel!=='PARENT')},
    x=>{x.observation.coverage.find(q=>q.channel==='HARD_BLOCKED_BY').observedIds=['w-533']},
    x=>{x.observation.facts.nativeRelations[0].kind='HARD_BLOCKED_BY'},
    x=>{x.observation.facts.works.push(clone(x.observation.facts.works[0]))}
  ]
  for(const mutate of variants){const wrong=registration();mutate(wrong);assert.equal(prepareCompletionReport(wrong).disposition,'BLOCK_COMPLETION');await notSent(wrong)}
  const missingMap=fakeHost(input,{at:date+'08:17:00Z',changeProof:()=>undefined});assert.equal((await missingMap.send()).reason,'INCOMPLETE_COVERAGE');assert.equal(missingMap.ledger.length,0)
  const badMap=fakeHost(input,{at:date+'08:17:00Z',changeProof:m=>{m.labels[0].entries[0].name='wrong-name';return m}});assert.equal((await badMap.send()).reason,'INCOMPLETE_COVERAGE');assert.equal(badMap.ledger.length,0)
  const forged=registration();for(const side of [forged.claim,forged.expected,forged.observation])side.facts.works.find(w=>w.workId==='w-533').title='same wrong title in every caller record';assert.equal(prepareCompletionReport(forged).reason,'OK');const noForgery=fakeHost(forged,{at:date+'08:17:00Z'});assert.equal((await noForgery.send()).reason,'FACT_CONFLICT');assert.equal(noForgery.ledger.length,0)
  const noExpected=fakeHost(input,{at:date+'08:17:00Z',independentExpected:async()=>null});assert.equal((await noExpected.send()).reason,'EXPECTED_UNRESOLVED');assert.equal(noExpected.ledger.length,0)
  const unknown=registration();unknown.expected=null;const blocked=await notSent(unknown);assert.equal(blocked.reason,'EXPECTED_UNRESOLVED')
})
test('coverage is real ordered pagination, not a complete Boolean, count or arbitrary extra read',async()=>{
  const cases=[
    x=>{x.observation.coverage[0].complete=true},
    x=>{const q=x.observation.coverage[0];q.pageReads.at(-1).hasNextPage=true},
    x=>{const q=x.observation.coverage[0];q.pageReads[0].hasNextPage=false},
    x=>{x.observation.coverage[0].pageReads[1].requestCursor='wrong'},
    x=>{x.observation.coverage[0].pageReads[1].observedIds.push('m-520')},
    x=>{x.observation.coverage[0].observedIds=x.observation.coverage[0].observedIds.slice(1)},
    x=>{x.observation.coverage.push(clone(x.observation.coverage[0]))}
  ]
  for(const [i,mutate] of cases.entries()){const input=milieu(),before=JSON.stringify(input);mutate(input);assert.notEqual(JSON.stringify(input),before,'fixture must actually change '+i);assert.equal(prepareCompletionReport(input).disposition,'BLOCK_COMPLETION','coverage fault '+i);await notSent(input)}
})
test('strict record, exact identity and canonical set vs ordered page, raw time precision and expected revision',()=>{
  const input=registration(),a=prepareCompletionReport(input);assert.equal(a.reason,'OK')
  const variant=registration();for(const side of [variant.claim,variant.expected,variant.observation]){
    side.facts.works.reverse();side.facts.nativeRelations.reverse();for(const v of side.facts.works)v.labels.reverse()
  }
  variant.observation.coverage.reverse();for(const r of variant.observation.coverage){r.observedIds.reverse();for(const p of r.pageReads)p.observedIds.reverse()}
  const b=prepareCompletionReport(variant);assert.equal(b.claimDigest,a.claimDigest);assert.equal(b.observationDigest,a.observationDigest)
  variant.expected.source.sourceVersion='different';const v=prepareCompletionReport(variant);assert.notEqual(v.claimDigest,a.claimDigest)
  variant.observation.readCompletedAt=date+'08:16:31.1234568Z';const w=prepareCompletionReport(variant);assert.notEqual(w.observationDigest,b.observationDigest)
  const wrong=directState();wrong.expected.target.repoId='other';assert.equal(prepareCompletionReport(wrong).reason,'IDENTITY_MISMATCH')
  const unsupported=directState();unsupported.claim.scope='UNKNOWN';assert.equal(prepareCompletionReport(unsupported).reason,'UNSUPPORTED_SCOPE')
  for(const mutate of [x=>{x.claim.extra='secret'},x=>{x.observation.facts.issueState=undefined},x=>{x.claim.target.number=NaN},x=>{x.expected.source.sourceRef=String.fromCharCode(0xd800)},x=>{x.observation.readCompletedAt='2027-02-30T08:00:00Z'}]){
    const x=directState();mutate(x);assert.equal(prepareCompletionReport(x).disposition,'BLOCK_COMPLETION')
  }
})
test('ATTRIBUTED_EFFECT requires independent actual scoped refs and time, ordinary observation does not',async()=>{
  const input=workState();input.claim.kind='ATTRIBUTED_EFFECT'
  input.actionEvidence={operationId:'fake-native-op',attemptId:'fake-actual-dispatch-attempt',requestDigest:d('independently fixed fake authorized operation request'),targetDigest:completionTargetDigest('WORK_STATE',input.claim.target),dispatchRef:'independent-dispatch-record',receiptRef:'different-native-receipt',nativeEffectRefs:['independent-event-close'],dispatchTime:date+'07:46:16Z',receiptTime:date+'07:46:25Z'}
  const result=prepareCompletionReport(input);assert.equal(result.disposition,'SEND_ATTRIBUTED_EFFECT')
  const good=fakeHost(input);assert.equal((await good.send()).sendAttempted,true);assert.equal(good.ledger.length,1)
  const noActual=fakeHost(input,{changeActionProof:()=>undefined});assert.equal((await noActual.send()).reason,'ATTRIBUTION_UNRESOLVED');assert.equal(noActual.ledger.length,0)
  const wrongActual=fakeHost(input,{changeActionProof:p=>{p.actionEvidence.requestDigest=d('different actual operation');return p}});assert.equal((await wrongActual.send()).reason,'ATTRIBUTION_UNRESOLVED');assert.equal(wrongActual.ledger.length,0)
  for(const mutate of [x=>{x.actionEvidence.targetDigest='0'.repeat(64)},x=>{x.actionEvidence.nativeEffectRefs=[]},x=>{x.actionEvidence.dispatchTime=projectTime},x=>{x.actionEvidence.receiptRef=x.actionEvidence.dispatchRef}]){
    const bad=clone(input);mutate(bad);assert.equal(prepareCompletionReport(bad).disposition,'BLOCK_COMPLETION');await notSent(bad)
  }
})
test('sealed renderer and send binding: no invented or appended assertions, wrong target/message and unknown receipt no re-send',async()=>{
  const input=directState(),p=prepareCompletionReport(input),draft=renderCompletionReport(p)
  p.confirmedFacts.issueState='CLOSED';assert.equal(renderCompletionReport(p).message,draft.message);assert.equal(renderCompletionReport({...p}),null)
  assert.doesNotMatch(draft.message,/全书|发布|Done/)
  const wrong=fakeHost(input,{grantChange:v=>({...v,messageSha256:'0'.repeat(64)})});assert.equal((await wrong.send()).sendAttempted,false);assert.equal(wrong.ledger.length,0)
  const drift=fakeHost(input,{grantChange:v=>({...v,observationDigest:'f'.repeat(64)})});assert.equal((await drift.send()).sendAttempted,false);assert.equal(drift.ledger.length,0)
  const denied=fakeHost(input,{grantChange:v=>({...v,recipientId:'other-recipient'})});assert.equal((await denied.send()).sendAttempted,false);assert.equal(denied.ledger.length,0)
  const uncertain=fakeHost(input,{transport:()=>{throw Error('real fake transport unknown')}})
  const a=await uncertain.send();assert.equal(a.sendAttempted,true);assert.equal(a.delivery.platform,'UNKNOWN');assert.equal(uncertain.ledger.length,1)
  const b=await uncertain.send();assert.equal(b.sendAttempted,false);assert.equal(b.reason,'REPLAY_PROTECTED');assert.equal(uncertain.ledger.length,1)
})
test('actual overlapping duplicate claims cannot clear another in-flight reservation',async()=>{
  const input=directState();let release;const barrier=new Promise(r=>{release=r});let resolved=0
  const host=fakeHost(input,{resolve:async()=>{resolved++;await barrier;return {input:clone(input),recipientId,authorityRef:'fixture-authority'}}})
  const pending=host.send();const second=await host.send();const third=await host.send()
  assert.equal(second.reason,'REPLAY_PROTECTED');assert.equal(third.reason,'REPLAY_PROTECTED');assert.equal(resolved,1);assert.equal(host.ledger.length,0)
  release();assert.equal((await pending).sendAttempted,true);assert.equal(host.ledger.length,1)
})
test('receipt, independently visible message, and independently actual read are separate layers',()=>{
  const p=prepareCompletionReport(directState()),r=renderCompletionReport(p)
  const match={recipientId,sendAttemptId:'fake-matched-attempt',messageId:'fake-message',messageSha256:r.messageSha256,claimDigest:p.claimDigest,observationDigest:p.observationDigest}
  const binding={recipientId,sendAttemptId:match.sendAttemptId}
  const receipt={...match,state:'ACCEPTED',receiptRef:'actual-receipt',sentAt:later}
  const visible={...match,observationRef:'actual-message-read',observedAt:date+'07:48:00Z'}
  const userRead={...match,readRef:'actual-user-read-specific',readAt:date+'07:48:01Z'}
  const only=assessCompletionDelivery(p,binding,{receipt});assert.equal(only.platform,'ACCEPTED');assert.equal(only.visible,'UNKNOWN');assert.equal(only.userRead,'UNKNOWN')
  const witnessed=assessCompletionDelivery(p,binding,{receipt:{...receipt,messageSha256:'0'.repeat(64)},visible});assert.equal(witnessed.platform,'UNKNOWN');assert.equal(witnessed.visible,'VISIBLE');assert.equal(witnessed.userRead,'UNKNOWN')
  const wrong=assessCompletionDelivery(p,binding,{receipt,visible:{...visible,sendAttemptId:'other'}});assert.equal(wrong.visible,'UNKNOWN')
  const all=assessCompletionDelivery(p,binding,{receipt,visible,userRead});assert.equal(all.userRead,'READ');assert.equal(all.completionVerified,true)
  const notRead=assessCompletionDelivery(p,binding,{receipt,visible,userRead:{...userRead,recipientId:'other'}});assert.equal(notRead.userRead,'UNKNOWN')
})


test('native PARENT is a direct singleton while CHILDREN retains actual pagination; invalid relation coverage cannot send',async()=>{
  const input=registration(),parent=input.observation.coverage.find(x=>x.channel==='PARENT')
  assert.deepEqual(parent.pageReads,[])
  assert.equal(prepareCompletionReport(input).disposition,'SEND_OBSERVED_FACT')
  const lawful=fakeHost(input,{at:date+'08:17:00Z'});assert.equal((await lawful.send()).delivery.completionVerified,true);assert.equal(lawful.ledger.length,1)
  const variants=[
    x=>{x.observation.coverage=x.observation.coverage.filter(q=>q.channel!=='PARENT')},
    x=>{x.observation.coverage.find(q=>q.channel==='PARENT').observedIds=[]},
    x=>{x.observation.coverage.find(q=>q.channel==='PARENT').observedIds=['w-534']},
    x=>{x.observation.coverage.find(q=>q.channel==='PARENT').observedIds=['w-533','w-534']},
    x=>{x.observation.coverage.find(q=>q.channel==='PARENT').observedIds.push('w-533')},
    x=>{x.observation.coverage.push(clone(x.observation.coverage.find(q=>q.channel==='PARENT')))},
    x=>{x.observation.coverage.find(q=>q.channel==='PARENT').pageReads=page('PARENT','w-535',['w-533']).pageReads},
    x=>{x.observation.coverage.find(q=>q.channel==='CHILDREN').pageReads=[]},
    x=>{x.observation.coverage.find(q=>q.channel==='CHILDREN').pageReads[0].hasNextPage=true}
  ]
  for(const [i,mutate] of variants.entries()){const bad=registration(),before=JSON.stringify(bad);mutate(bad);assert.notEqual(JSON.stringify(bad),before);assert.equal(prepareCompletionReport(bad).disposition,'BLOCK_COMPLETION','relation coverage fault '+i);await notSent(bad)}
})
test('matching independent early visibility and read prove effects but keep timing conflict; other identities do not poison completion',async()=>{
  const p=prepareCompletionReport(directState()),r=renderCompletionReport(p)
  const match={recipientId,sendAttemptId:'fake-r3-independent-attempt',messageId:'fake-r3-message',messageSha256:r.messageSha256,claimDigest:p.claimDigest,observationDigest:p.observationDigest}
  const binding={recipientId,sendAttemptId:match.sendAttemptId}
  const receipt={...match,state:'ACCEPTED',receiptRef:'r3-independent-receipt',sentAt:later}
  const visible=observedAt=>({...match,observationRef:'r3-independent-visible',observedAt})
  const read=readAt=>({...match,readRef:'r3-independent-reader',readAt})
  const between=date+'07:47:35Z',after=date+'07:48:00Z'
  const normal=assessCompletionDelivery(p,binding,{receipt,visible:visible(after),userRead:read(after)})
  assert.deepEqual(normal,{platform:'ACCEPTED',visible:'VISIBLE',userRead:'READ',timing:'VALID',completionVerified:true})
  for(const when of [early,between]){
    assert.deepEqual(assessCompletionDelivery(p,binding,{receipt,visible:visible(when)}),{platform:'ACCEPTED',visible:'VISIBLE',userRead:'UNKNOWN',timing:'CONFLICT',completionVerified:false})
    assert.deepEqual(assessCompletionDelivery(p,binding,{receipt,visible:visible(after),userRead:read(when)}),{platform:'ACCEPTED',visible:'VISIBLE',userRead:'READ',timing:'CONFLICT',completionVerified:false})
  }
  assert.deepEqual(assessCompletionDelivery(p,binding,{visible:visible(early)}),{platform:'UNKNOWN',visible:'VISIBLE',userRead:'UNKNOWN',timing:'CONFLICT',completionVerified:false})
  assert.deepEqual(assessCompletionDelivery(p,binding,{visible:visible(after)}),{platform:'UNKNOWN',visible:'VISIBLE',userRead:'UNKNOWN',timing:'UNKNOWN',completionVerified:false})
  assert.deepEqual(assessCompletionDelivery(p,binding,{visible:visible(early),userRead:read(after)}),{platform:'UNKNOWN',visible:'VISIBLE',userRead:'READ',timing:'CONFLICT',completionVerified:false})
  for(const change of [{recipientId:'another-recipient'},{sendAttemptId:'another-attempt'},{messageId:'another-message'},{messageSha256:'b'.repeat(64)},{claimDigest:'c'.repeat(64)},{observationDigest:'d'.repeat(64)}]){
    assert.deepEqual(assessCompletionDelivery(p,binding,{receipt,visible:{...visible(early),...change},userRead:{...read(early),...change}}),{platform:'ACCEPTED',visible:'UNKNOWN',userRead:'UNKNOWN',timing:'VALID',completionVerified:true})
  }
  const host=fakeHost(directState(),{transport:actual=>({receipt:actual,visible:{...Object.fromEntries(Object.entries(actual).filter(([k])=>!['state','receiptRef','sentAt'].includes(k))),observationRef:'independent-earlier-seen',observedAt:early}})})
  const effect=await host.send();assert.equal(host.ledger.length,1);assert.equal(effect.delivery.platform,'ACCEPTED');assert.equal(effect.delivery.visible,'VISIBLE');assert.equal(effect.delivery.timing,'CONFLICT');assert.equal(effect.delivery.completionVerified,false)
  assert.equal((await host.send()).reason,'REPLAY_PROTECTED');assert.equal(host.ledger.length,1)
})
