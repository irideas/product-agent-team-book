import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {createHash} from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { diagnoseNativeClose, interpretReadOnly, observeNativeReadiness, createProjectReadiness } from '../scripts/product-development-close-work.mjs'

// Explicit artificial number/opaque identifiers. No actual GitHub mutation
// or live target is used in this test; injected read seam captures fixed argv.
const number=987654321
const url='https://github.com/irideas/product-agent-team-book/issues/'+number
const pg=nodes=>({nodes,totalCount:nodes.length,pageInfo:{hasNextPage:false,endCursor:'cursor'}})
function fixture(){
  const first={id:'fiction-issue',url,number,state:'OPEN',stateReason:'',updatedAt:'2030-01-01T00:00:00Z',closedAt:null,
    projectItems:[{status:{optionId:'fiction-review',name:'In review'},title:'fictional synthetic project'}]}
  const raw={data:{repository:{
    planningStatuses:pg([{id:'native-review',name:'In review'},{id:'native-done',name:'Done'}]),
    issue:{...first,stateReason:null,status:{id:'native-review',name:'In review'},viewerCanSetStatus:true,
      projectItems:pg([{id:'fiction-row',isArchived:false,project:{id:'fiction-project',number:13,owner:{login:'irideas'}},
        fieldValueByName:{optionId:'fiction-review',name:'In review',field:{id:'fiction-field',name:'Status'}}}]),
      timelineItems:pg([{id:'fiction-event',__typename:'ProjectV2ItemStatusChangedEvent',
        createdAt:'2030-01-01T00:00:00Z',actor:{login:'github-project-automation'},wasAutomated:false}])}},
    user:{projectV2:{id:'fiction-project',number:13,closed:false,
      field:{id:'fiction-field',name:'Status',options:[{name:'In review',id:'fiction-review'},{name:'Done',id:'fiction-done'}]},
      workflows:pg([{id:'fiction-workflow',name:'Item closed',enabled:true,updatedAt:'2030-01-01T00:00:00Z'}])}}}}
  return {first,raw,last:structuredClone(first)}
}
test('the trusted project adapter executes fixed read-only native commands and returns refusal',()=>{
  const x=fixture(), calls=[], responses=[x.first,x.raw,x.last]
  const out=diagnoseNativeClose(number,args=>{calls.push(args);return responses[calls.length-1]})
  assert.equal(out.close,'REFUSED');assert.equal(out.nativeMutationAvailable,false)
  assert.equal(out.automatic,'UNKNOWN');assert.equal(out.automation.eventActorFlagConflicts,1)
  assert.equal(out.issue.doneStatusId,'native-done');assert.equal(out.project.doneOptionId,'fiction-done')
  assert.equal(out.coverage.completeForSelectedQueries,true)
  assert.deepEqual(calls.map(x=>x.slice(0,2)),[['issue','view'],['api','graphql'],['issue','view']])
  assert.ok(calls[1].find(x=>x.startsWith('query=query Native(')))
  assert.ok(calls.every(x=>x.every(a=>!/\bmutation\b|item-edit|closeIssue|updateIssue/.test(a))))
  console.log('NATIVE_FIXTURE '+JSON.stringify({calls,observed:out}))
})
test('incomplete, duplicate, drifting, and invalid mapping remain unknown',()=>{
  const problems=[
    x=>{x.raw.errors=[{message:'fiction'}]},
    x=>{x.raw.data.repository.issue.projectItems.pageInfo.hasNextPage=true},
    x=>{x.raw.data.repository.issue.timelineItems.totalCount++},
    x=>{x.raw.data.repository.planningStatuses.pageInfo.hasNextPage=true},
    x=>{x.raw.data.user.projectV2.workflows.pageInfo.hasNextPage=true},
    x=>{const p=x.raw.data.repository.issue.projectItems;p.nodes.push({...p.nodes[0],id:'duplicate-row'});p.totalCount++},
    x=>{x.last.updatedAt='2030-01-02T00:00:00Z'},
    x=>{x.raw.data.repository.issue.id='another-object'},
    x=>{x.raw.data.user.projectV2.field.options[1].id='fiction-review'},
    x=>{x.raw.data.user.projectV2.field.options[1].name='Not planned'},
    x=>{x.raw.data.repository.issue.projectItems.nodes[0].isArchived=true}
  ]
  for(const modify of problems){
    const x=fixture();modify(x)
    const out=interpretReadOnly(number,x.first,x.raw,x.last)
    assert.equal(out.close,'REFUSED');assert.equal(out.readiness,'UNKNOWN')
    assert.notEqual(out.coverage?.completeForSelectedQueries,true)
  }
})
test('disabled or empty workflow/event evidence still does not prove no automation',()=>{
  const x=fixture()
  x.raw.data.user.projectV2.workflows.nodes[0].enabled=false
  x.raw.data.repository.issue.timelineItems=pg([])
  const out=interpretReadOnly(number,x.first,x.raw,x.last)
  assert.equal(out.coverage.completeForSelectedQueries,true)
  assert.equal(out.automation.automaticAbsenceProven,false)
  assert.equal(out.automatic,'UNKNOWN');assert.equal(out.close,'REFUSED')
})
test('invalid invocation never calls read adapter, no write mode, help only',()=>{
  for(const v of [-1,0,'987654321',{number,allow:true}]){
    let c=0;const out=diagnoseNativeClose(v,()=>{c++;throw new Error('not called')})
    assert.equal(c,0);assert.equal(out.close,'REFUSED')
  }
  const script=fileURLToPath(new URL('../scripts/product-development-close-work.mjs',import.meta.url))
  for(const args of [['--close','--issue',String(number)],['--read-only','--issue',String(number),'--allow']]){
    const r=spawnSync(process.execPath,[script,...args],{encoding:'utf8'})
    assert.equal(r.status,3);assert.equal(JSON.parse(r.stdout).nativeMutationAvailable,false)
  }
  const h=spawnSync(process.execPath,[script,'--help'],{encoding:'utf8'})
  assert.equal(h.status,0);assert.match(h.stdout,/No mutation/)
})

function extended(){
  const x=fixture(), i=x.raw.data.repository.issue
  i.body='fictional contract body not to print'
  i.lastEditedAt='2029-12-31T00:00:00Z';i.parent=null
  for(const k of ['subIssues','blockedBy','blocking','relatesTo'])i[k]={totalCount:0}
  i.projectItems.nodes[0].updatedAt='2030-01-01T00:00:00Z'
  return x
}
const explicitTarget={number,issue:'fiction-issue',project:'fiction-project'}
function nativeReceipt(){return {binding:{requestId:'request-fixture',actor:'operator-fixture',work:'work-fixture',contract:'fixed-contract-fixture',scope:'whole-work',mode:'current',asOf:null,target:explicitTarget},
  channel:'native',provider:'book-native-readiness-provider',purpose:'inspect-close-readiness',action:'read-bound-source',
  verdict:'ALLOW',effective:true,source:'fiction-source',permission:'fiction-permission',revision:'fiction-grant-revision',
  accessReceipt:'fiction-access-receipt',sourceIdentity:'github:book-project-native',sourceVersion:'native-readiness-v1',sourceScope:'whole-work',
  capability:'authorized-content',validFrom:new Date(Date.now()-10000).toISOString(),validUntil:new Date(Date.now()+10000).toISOString()}}
test('expanded native binding independently reads same body and row before/after, no raw body',async()=>{
  const x=extended(),calls=[],access=[]
  const responses=[x.first,x.raw,structuredClone(x.raw),x.last]
  const receipt=nativeReceipt()
  const o=await observeNativeReadiness(explicitTarget,{read:args=>{calls.push(args);return responses[calls.length-1]},
    access:receipt,resolveAccess:a=>{access.push(a);return structuredClone(receipt)}})
  assert.equal(o.complete,true);assert.equal(o.readiness,'UNKNOWN');assert.equal(o.nativeMutationAvailable,false)
  assert.equal(o.issue.lastEditedAt,'2029-12-31T00:00:00.000Z')
  assert.equal(o.project.updatedAt,'2030-01-01T00:00:00.000Z')
  assert.equal(o.issue.bodyBytes,Buffer.byteLength(x.raw.data.repository.issue.body))
  assert.match(o.issue.bodySha256,/^[a-f0-9]{64}$/)
  assert.equal(o.coverage.relationships,true);assert.equal(o.coverage.fullBusinessRelationsVerified,false)
  assert.equal(o.automation.automaticAbsenceProven,false)
  assert.ok(!JSON.stringify(o).includes(x.raw.data.repository.issue.body))
  assert.equal(calls.length,4);assert.equal(access.length,4)
  assert.ok(calls[1].find(a=>a.includes('query NativeReadiness')&&a.includes('lastEditedAt body')))
  assert.ok(calls.every(a=>a.every(v=>!/\bmutation\b|item-edit|closeIssue|updateIssue/.test(v))))
  console.log('NATIVE_READINESS_FIXTURE '+JSON.stringify({calls: calls.map(a=>a.slice(0,2)),access,observation:o}))
})
test('body, project version or identity drift refusal and no automatic related-target dereference',async()=>{
  for(const mode of ['body','row','identity','related']){
    const x=extended(),raw2=structuredClone(x.raw),calls=[]
    if(mode==='body')raw2.data.repository.issue.body='changed body'
    if(mode==='row')raw2.data.repository.issue.projectItems.nodes[0].updatedAt='2030-01-02T00:00:00Z'
    if(mode==='identity')x.first.id='different-issue'
    if(mode==='related'){
      x.raw.data.repository.issue.blocking.totalCount=2
      raw2.data.repository.issue.blocking.totalCount=2
    }
    const responses=[x.first,x.raw,raw2,x.last]
    const receipt=nativeReceipt()
    const o=await observeNativeReadiness(explicitTarget,{read:args=>{calls.push(args);return responses[calls.length-1]},access:receipt,resolveAccess:()=>structuredClone(receipt)})
    assert.equal(o.readiness,'UNKNOWN')
    if(mode==='related'){
      assert.equal(o.complete,true);assert.equal(o.coverage.relationships,false)
      assert.equal(o.coverage.relationCounts.blocking,2)
      assert.equal(calls.length,4);assert.ok(calls[1].some(a=>a.includes('blocking(first:1){totalCount}')))
    }else{assert.equal(o.complete,false);if(mode==='identity')assert.equal(calls.length,1)}
  }
})
test('each native read needs live trusted access; no default body retrieval from caller target',async()=>{
  const x=extended();let c=0,g=0
  const no=await observeNativeReadiness(explicitTarget,{read:()=>{c++;return x.first}})
  assert.equal(no.complete,false);assert.equal(c,0)
  const responses=[x.first,x.raw,structuredClone(x.raw),x.last]
  const receipt=nativeReceipt()
  const o=await observeNativeReadiness(explicitTarget,{read:()=>responses[c++],access:receipt,
    resolveAccess:()=>{g++;return g<3?structuredClone(receipt):{...receipt,verdict:'DENY'}}})
  assert.equal(o.complete,false); assert.equal(c,2);assert.equal(g,3)
  // The first authorized body read actually happened; a revoked access grant
  // prevents the second call, rather than pretending the earlier read was zero.
  const script=fileURLToPath(new URL('../scripts/product-development-close-work.mjs',import.meta.url))
  const cli=spawnSync(process.execPath,[script,'--readiness','--issue',String(number),'--allow'],{encoding:'utf8'})
  assert.equal(cli.status,3);assert.equal(JSON.parse(cli.stdout).reason,'trusted-readiness-source-composition-unavailable')
})
test('real static native composition uses guarded fixed port and cannot invent missing independent providers',async()=>{
  const x=extended(),calls=[], gates=[]
  const auth=nativeReceipt(),request=auth.binding
  const controller=createProjectReadiness({ports:{},read:args=>{calls.push(args)
    return structuredClone([x.first,x.raw,x.raw,x.last][(calls.length-1)%4])},
    resolveAccess:q=>{gates.push(q);return structuredClone(auth)}})
  const o=await controller.inspect(request)
  assert.equal(o.readiness,'UNKNOWN');assert.equal(o.reason,'current-contract-provider-unresolved')
  assert.equal(o.actionAuthorized,false);assert.equal(calls.length,8);assert.equal(gates.length,12)
  console.log('PROJECT_READINESS_FIXTURE '+JSON.stringify({calls:calls.map(a=>a.slice(0,2)),gateCount:gates.length,result:o}))
})

test('untrusted boolean/callback or a fake resolver without an installed transport cannot fetch body',async()=>{
  const receipt=nativeReceipt(),x=extended()
  let transportCalls=0, gateCalls=0
  const bool=await observeNativeReadiness(explicitTarget,{read:()=>{transportCalls++;return x.first},
    beforeRead:()=>true})
  assert.equal(bool.complete,false);assert.equal(transportCalls,0)
  const fakeGrant=await observeNativeReadiness(explicitTarget,{read:()=>{transportCalls++;return x.first},
    access:receipt,resolveAccess:()=>{gateCalls++;return true}})
  assert.equal(fakeGrant.complete,false);assert.equal(transportCalls,0);assert.equal(gateCalls,1)
  const noInstalled=createProjectReadiness({ports:{},resolveAccess:()=>{gateCalls++;return structuredClone(receipt)}})
  const no=await noInstalled.inspect(receipt.binding)
  assert.equal(no.readiness,'UNKNOWN');assert.equal(no.reason,'trusted-source-port-unavailable')
  assert.equal(gateCalls,1)
})

test('project trusted composition passes v2 C inventory, D local unknown scope, F partial conditions without a write transport',async()=>{
  const x=extended(), auth=nativeReceipt(), request=auth.binding, r=x.raw.data.repository, i=r.issue,p=x.raw.data.user.projectV2
  const b={work:request.work,contract:request.contract,scope:request.scope}
  const hash=v=>createHash('sha256').update(v).digest('hex')
  const nativeBasis={issue:i.id,project:p.id,item:'fiction-row',field:'fiction-field',
    issueRevision:'2030-01-01T00:00:00.000Z',lastEditedAt:'2029-12-31T00:00:00.000Z',bodySha256:hash(i.body),
    rowRevision:'2030-01-01T00:00:00.000Z',optionId:'fiction-review',
    relationDigest:hash(JSON.stringify({parentPresent:false,subIssues:0,blockedBy:0,blocking:0,relatesTo:0})),
    eventDigest:hash(JSON.stringify(i.timelineItems)),workflowDigest:hash(JSON.stringify(p.workflows)),
    mappingDigest:hash(JSON.stringify({statuses:r.planningStatuses,field:p.field}))}
  const conditionKinds=['prerequisite','successor','exit','relation','prerequisite']
  const contract={binding:b,effective:true,source:'actual-synthetic-contract',acceptance:'fiction-acceptance',
    nativeIssue:i.id,nativeProject:p.id,expected:[{id:'expected-a',type:'Outcome',necessity:'REQUIRED',scope:'whole-outcome',
      criteria:['criterion-a'],obligations:[{criterion:'criterion-a',obligation:'obligation-a'}]},
      {id:'conditional-b',type:'Artifact',necessity:'CONDITIONAL',scope:'scope-b',criteria:['criterion-b'],
        obligations:[{criterion:'criterion-b',obligation:'obligation-b'}],applies:false,applicabilityEvidence:'PRIVATE-CONDITIONAL-B'}],
    conditions:conditionKinds.map((kind,n)=>({id:'condition-'+n,kind}))}
  const payloads={C:{contract,fulfilments:[],absenceObservations:[],actualVersions:[]},
    D:{evaluations:[],evaluationAuthorities:[],evidenceAccess:[]},
    F:{conditions:[{binding:b,id:'condition-0',kind:'prerequisite',state:'SATISFIED',evidence:'condition-observation'}],
      decision:null,authorization:null,occupancy:null}}
  const observed=[],accesses=[],nativeCalls=[],grants={native:auth},ports={}
  let displayLocator=nativeBasis.item
  for(const channel of ['C','D','F']){
    const provider='fixture-provider-'+channel,sourceIdentity='fixture-source-'+channel,sourceVersion='fixed-source-v2',
      scope=channel==='C'?'whole-work':'partial-'+channel
    grants[channel]={...structuredClone(auth),channel,provider,sourceIdentity,sourceVersion,sourceScope:scope,source:'actual-grant-'+channel}
    ports[channel]={provider,sourceIdentity,sourceVersion,read({access}){
      observed.push(channel)
      const e={channel,provider,binding:structuredClone(request),sourceIdentity,sourceVersion,accessReceipt:access.accessReceipt,accessRevision:access.revision,
        sourceProof:'source-proof-'+channel,coverageProof:'coverage-proof-'+channel,acquisitionProof:'acquisition-proof-'+channel,
        complete:false,authorityRevision:'current-authority',observedAt:new Date().toISOString(),nativeBasis:structuredClone(nativeBasis),
        payload:structuredClone(payloads[channel]),sourceRef:{type:'source-'+channel,namespace:'fixture',objectId:'object-'+channel,
          version:sourceVersion,locator:'anchor-'+channel,scope,use:'current',asOf:null},
        applicability:{verdict:'APPLICABLE',sourceIdentity,sourceVersion,locator:'anchor-'+channel,scope,use:'current',asOf:null,
          decisionRef:'adoption#'+channel,authoritySourceRef:'authority#'+channel,effectiveFrom:'2020-01-01T00:00:00.000Z',effectiveUntil:null}}
      if(channel==='C'){
        e.contractVersionRef={type:'ContractVersion',work:b.work,scope:b.scope,version:b.contract,source:contract.source,
          sourceIdentity,sourceVersion,locator:'anchor-C',authorityRevision:'current-authority',decisionRef:'adoption#C',
          authoritySourceRef:'authority#C',use:'current',asOf:null,evidence:'actual-contract-observation'}
        e.inventoryCoverage={binding:b,sourceIdentity,sourceVersion,contractSource:contract.source,authorityRevision:'current-authority',
          use:'current',asOf:null,complete:true,coverageEvidence:'actual-full-inventory-proof'}
        e.applicabilityPresentations=[{binding:structuredClone(request),audience:request.actor,purpose:'present-applicability-evidence-locator',
          result:'conditional-b',expectedScope:'scope-b',sourceIdentity,sourceVersion,authorityRevision:'current-authority',
          applicabilityEvidence:'PRIVATE-CONDITIONAL-B',projectionEvidence:'independent-display-relation',locator:displayLocator,
          verdict:'ALLOW',permissionSource:'display-authority',permission:'display-permission',permissionRevision:'display-version',
          permissionReceipt:'display-receipt',validFrom:'2020-01-01T00:00:00.000Z',validUntil:'2099-01-01T00:00:00.000Z'}]
      }
      if(channel==='D')e.partialObservations=[{observationId:'local-report',binding:b,authorityRevision:'current-authority',
        result:'expected-a',criterion:'criterion-a',obligation:'obligation-a',expectedScope:'whole-outcome',
        actualObject:{type:'Evidence',namespace:'fixture',objectId:'local-evidence',version:null,locator:'local-object-anchor'},
        actualScope:{id:null,locator:'actual-local-span'},scopeRelation:'UNKNOWN',scopeRelationEvidence:null,
        sourceReportedJudgement:'SATISFIED',sourceEvidenceLocator:'independent-report#anchor',reviewer:'reviewer-x',
        evaluationAuthorityLocator:null,evidenceAccessLocator:null}]
      return e
    }}
  }
  const control=createProjectReadiness({ports,read:args=>{nativeCalls.push(args);return structuredClone([x.first,x.raw,x.raw,x.last][(nativeCalls.length-1)%4])},
    resolveAccess:q=>{accesses.push(q.channel);return structuredClone(grants[q.channel])}})
  const o=await control.inspect(request)
  assert.equal(o.readiness,'UNKNOWN');assert.equal(o.diagnosticSchemaVersion,2);assert.equal(o.coverage.expectedSetKnown,true)
  assert.equal(o.contractVersionKnown,true);assert.equal(o.coverage.evaluationRows[0].wholeJudgement,'UNKNOWN')
  const local=o.coverage.evaluationRows[0].partialObservations[0]
  assert.equal(local.bindingStatus,'MATCHED');assert.equal(local.actualScope.id,null);assert.equal(local.scopeRelation,'UNKNOWN')
  assert.equal(o.coverage.conditionRows.length,5);assert.equal(o.coverage.conditionRows[0].sourceReportedState,'SATISFIED')
  assert.equal(o.coverage.conditionRows.filter(y=>y.structuralCoverage==='MISSING').length,4)
  assert.equal(o.coverage.conditionCoverageComplete,false)
  assert.equal(o.actionAuthorized,false);assert.equal(o.nativeMutationAvailable,false);assert.equal(o.dependentRelease,false)
  assert.deepEqual(observed,['C','D','F','C','D','F']);assert.equal(nativeCalls.length,8)
  assert.equal(accesses.length,24)
  assert.ok(nativeCalls.every(a=>a.every(v=>!/\bmutation\b|item-edit|closeIssue|updateIssue/.test(v))))
  assert.ok(!JSON.stringify(o).includes(i.body))
  assert.equal(o.coverage.expectedResults[1].applicabilityEvidenceLocator,nativeBasis.item)
  assert.equal(o.coverage.expectedResults[1].applicable,'NOT_APPLICABLE')
  displayLocator=auth.revision
  const withheld=await control.inspect(request)
  assert.equal(withheld.readiness,'UNKNOWN')
  assert.equal(withheld.coverage.expectedResults[1].applicabilityEvidenceLocator,null)
  assert.equal(withheld.coverage.expectedResults[1].applicable,'NOT_APPLICABLE')
  assert.ok(!JSON.stringify(withheld).includes(auth.revision))
  assert.equal(nativeCalls.length,16);assert.equal(observed.length,12);assert.equal(accesses.length,48)
  console.log('PROJECT_DIAGNOSTIC_V2_FIXTURE '+JSON.stringify({nativeCalls:nativeCalls.map(a=>a.slice(0,2)),professionalCalls:observed,accesses,result:o,withheld}))
})
