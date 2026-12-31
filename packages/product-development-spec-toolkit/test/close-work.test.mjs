import test from 'node:test'
import assert from 'node:assert/strict'
import { createCloseWorkControl, assessClose } from '../close-work.mjs'

const cp=x=>structuredClone(x)
const req=(suffix='a',requestId='request-'+suffix)=>({requestId,actor:'executor',
  work:'work-'+suffix,contract:'contract-2',scope:'whole-work'})
const binding=r=>({work:r.work,contract:r.contract,scope:r.scope})
const actuals=[{type:'Artifact',id:'artifact-a',version:'fixed-7',producer:'author-a',provenance:'artifact-proof'},
  {type:'Outcome',id:'outcome-a',version:'observed-3',producer:'author-b',provenance:'outcome-proof'}]
const criteria=['criterion-content','criterion-effect']
const obligations=['obligation-correct-content','obligation-real-outcome']
const kinds=['prerequisite','successor','exit','relation']
function data(r,{repair=false,auto=true}={}) {
  const b=binding(r), suffix=r.work.slice(5)
  const target={issue:'issue-'+suffix,project:'project-x',item:'item-'+suffix,field:'field-status',
    doneIssueStatusId:'native-done',doneProjectOptionId:'project-done'}
  const expected=actuals.map((a,i)=>({id:'result-'+i,necessity:'REQUIRED',scope:'scope-'+i,
    type:a.type,criteria:[criteria[i]],obligations:[{criterion:criteria[i],obligation:obligations[i]}]}))
  const fulfilments=actuals.map((a,i)=>({binding:b,result:expected[i].id,scope:expected[i].scope,
    actual:cp(a),state:'PRESENT',evidence:'actual-evidence-'+i}))
  const evaluations=actuals.map((a,i)=>({binding:b,result:expected[i].id,criterion:criteria[i],
    scope:expected[i].scope,obligation:obligations[i],actual:cp(a),id:'evaluation-'+i,reviewer:'reviewer-'+i,
    qualified:true,independent:true,evidence:'evaluation-proof-'+i,
    expectation:'independent-expectation-'+i,verification:'verification-'+i,judgement:'SATISFIED'}))
  const conditions=kinds.map(k=>({binding:b,id:'condition-'+k,kind:k,state:'SATISFIED',evidence:'proof-'+k}))
  return {
    facts:{complete:true,binding:b,revision:'authority-2',
      contract:{binding:b,effective:true,source:'contract-source',acceptance:'acceptance-spec',
        nativeIssue:target.issue,nativeProject:target.project,expected,
        conditions:conditions.map(({id,kind})=>({id,kind}))},
      fulfilments,evaluations,conditions,
      absenceObservations:[],
      evaluationAuthorities:actuals.map((a,i)=>({binding:b,result:'result-'+i,criterion:criteria[i],
        obligation:obligations[i],scope:'scope-'+i,actual:cp(a),finding:'evaluation-'+i,
        reviewer:'reviewer-'+i,authorityRevision:'authority-2',action:'evaluate-result',effective:true,
        verdict:'ALLOW',source:'independent-review-grant-'+i,qualificationEvidence:'reviewer-qualification-'+i,
        independenceEvidence:'reviewer-independence-'+i})),
      evidenceAccess:actuals.map((a,i)=>({binding:b,result:'result-'+i,criterion:criteria[i],
        obligation:obligations[i],scope:'scope-'+i,actual:cp(a),finding:'evaluation-'+i,
        reviewer:'reviewer-'+i,authorityRevision:'authority-2',action:'obtain-evaluation-evidence',effective:true,
        verdict:'ALLOW',source:'separate-evidence-grant-'+i,coverageEvidence:'evidence-coverage-'+i,
        acquisitionEvidence:'legal-evidence-acquisition-'+i,complete:true,
        observed:{evidence:'evaluation-proof-'+i,expectation:'independent-expectation-'+i,verification:'verification-'+i}})),
      decision:{binding:b,kind:'overall-acceptance',acceptance:'acceptance-spec',effective:true,
        decider:'decider',source:'decision-proof',id:'decision-2',authorityVerified:true,
        findings:evaluations.map(v=>({result:v.result,criterion:v.criterion,obligation:v.obligation,actual:v.actual,finding:v.id})),verdict:'ACCEPTED'},
      authorization:{binding:b,actor:r.actor,action:'close-work',decision:'decision-2',
        effective:true,source:'grant-proof',nativeIssue:target.issue,nativeProject:target.project,
        exclusiveMaintainer:true,verdict:'ALLOW'},
      propagation: auto?{mode:'POSSIBLE'}:{mode:'NO_AUTO_PROVEN',complete:true,
        evidence:'independent-exact-no-auto-proof',target,revision:'row-1'},
      repairAuthorization:repair?{binding:b,actor:r.actor,action:'repair-project-status',
        decision:'decision-2',effective:true,source:'exact-repair-grant',verdict:'ALLOW',
        target,projectRevision:'row-1'}:null},
    native:{complete:true,uniqueActiveItem:true,relationEvidence:'native-membership-proof',
      doneIssueStatusId:'native-done',doneProjectOptionId:'project-done',
      issue:{id:target.issue,revision:'issue-1',statusId:'native-review',status:'In review',
        state:'OPEN',reason:null,closedAt:null,canSetStatus:true},
      project:{id:target.project,item:target.item,issue:target.issue,field:target.field,
        option:'project-review',status:'In review',revision:'row-1'}},
    auto
  }
}
// This is a real memory store, separate from the request, protocol and returned
// receipt. Writes mutate the actual selected record. Observer reads the actual
// transition ledger, never a protocol-produced "success" flag.
function rig(options={}) {
  const r=req(), a=data(r,options), b=data(req('b'),options), c=data(req('c'),options)
  const rows=new Map([[r.work,a],[req('b').work,b],[req('c').work,c]])
  const initialRows=new Map([...rows.values()].map(x=>[x.native.issue.id,cp(x.native.project)]))
  const ledger=[], calls=[], reads=[], settled=[], observedCoverage=[]
  let seq=0, authRead=0, nativeRead=0, hold
  const targetOf=n=>({issue:n.issue.id,project:n.project.id,item:n.project.item,field:n.project.field,
    doneIssueStatusId:n.doneIssueStatusId,doneProjectOptionId:n.doneProjectOptionId})
  function rowFor(op) { return [...rows.values()].find(x=>x.native.issue.id===op.target.issue) }
  function emit(kind,op,row,side,change,actor='executor',causedBy=null) {
    const prior=cp(row.native[side]); change(row.native[side])
    const eventId='event-'+(++seq), receipt='receipt-'+seq
    const e={eventId,receipt,operation:op.id,requestId:op.requestId??null,attempt:op.attempt??op.id,
      kind,actor,causedBy,target:targetOf(row.native),
      before:prior,after:cp(row.native[side])}
    ledger.push(e); return e
  }
  function projectChange(value){value.status='Done';value.option='project-done';value.revision='row-2'}
  function issueChange(v){v.state='CLOSED';v.reason='COMPLETED';v.closedAt='2030-01-02T00:00:00Z';v.status='Done';v.statusId='native-done';v.revision='issue-2'}
  function relatedWrong(op){emit('issue-status',{id:'additional-operation',requestId:op.requestId,attempt:op.id},b,'issue',issueChange,'executor')}
  function otherProjectChange(op,row){emit('project-status',{id:'other-project-op',requestId:'unrelated-request'},row,'project',v=>{v.status='Todo';v.option='project-todo';v.revision='row-2'},'another-actor')}
  const controller=createCloseWorkControl({
    authority:{async read(x){
      authRead++;reads.push({side:'authority',work:x.work,at:authRead})
      options.authorityRead?.(rows.get(x.work),authRead)
      return cp(rows.get(x.work).facts)
    }},
    native:{async read(x){
      nativeRead++;reads.push({side:'native',work:x.work,at:nativeRead})
      options.nativeRead?.(rows.get(x.work),nativeRead)
      return cp(rows.get(x.work).native)
    },async updateIssueStatus(op){
      calls.push({kind:'issue',op:cp(op)})
      if(options.pause){await new Promise(resolve=>{hold=resolve})}
      if(options.issueNoEffect)throw new Error('simulated lost response without known coverage')
      if(options.provenNoEffect){
        const row=rowFor(op), before=cp(row.native)
        settled.push({operation:op.id,actor:'executor',kind:'issue-status',target:targetOf(row.native),
          before,after:cp(row.native),settled:true,evidence:'settled-rejected-'+op.id})
        throw new Error('independently recorded settled rejection')
      }
      const requested=rowFor(op)
      const row=options.wrongIssue?b:requested
      const e=emit('issue-status',op,row,'issue',issueChange,options.rival?'another-actor':'executor')
      if(row.auto&&!options.delay)emit('project-auto',{id:'automation-'+seq},row,'project',projectChange,'automation',e.eventId)
      if(options.projectRival&&requested===a)otherProjectChange(op,row)
      if(options.extraWrong&&requested===a)relatedWrong(op)
      if(options.extraUnrelated&&requested===a)emit('issue-status',{id:'unrelated-op',requestId:'unrelated-request'},b,'issue',v=>{v.revision='other-observed-revision'},'independent-actor')
      if(options.issueTimeout)throw new Error('simulated timeout after actual effect')
      return {id:e.receipt,operation:op.id,actor:'executor',kind:'issue-status',target:op.target,accepted:true}
    },async updateProjectStatus(op){
      calls.push({kind:'project',op:cp(op)})
      const row=rowFor(op)
      const e=emit('project-status',op,row,'project',projectChange,options.repairRival?'other-actor':'executor')
      if(options.repairTimeout)throw new Error('simulated repair timeout after actual effect')
      return {id:e.receipt,operation:op.id,actor:'executor',kind:'project-status',target:op.target,accepted:true}
    }},
    observer:{async read(op){
      if(options.noObservation) return {complete:false,events:[]}
      const row=rowFor(op)
      const p=initialRows.get(row.native.issue.id)
      const actualCoverage={target:targetOf(row.native),beforeRevision:p.revision,afterRevision:row.native.project.revision,
        complete:options.unknownCoverage!==true,evidence:'independent-row-event-coverage'}
      observedCoverage.push({operation:op.id,coverage:cp(actualCoverage)})
      return {complete:true,events:cp(ledger),projectCoverage:actualCoverage,
        noEffect:cp(settled.find(s=>s.operation===op.id)||null)}
    }}
  })
  return {r,a,b,c,controller,calls,ledger,reads,settled,observedCoverage,release:()=>hold?.(),
    lateAuto(){const e=ledger.find(x=>x.kind==='issue-status'&&x.target.issue===a.native.issue.id)
      emit('project-auto',{id:'late-automation'},a,'project',projectChange,'automation',e.eventId)},
    lateRival(){emit('project-status',{id:'other-operation'},a,'project',projectChange,'other-actor')},
    lateWrong(){relatedWrong(calls[0].op)}
  }
}
function proveMissing(f,i){
  f.fulfilments[i].state='MISSING'
  f.absenceObservations.push({binding:cp(f.binding),result:'result-'+i,scope:'scope-'+i,
    resultType:actuals[i].type,obligations:[{criterion:criteria[i],obligation:obligations[i]}],
    state:'MISSING',complete:true,evidence:'actual-evidence-'+i,authorityRevision:'authority-2',observer:'observer-missing',
    source:'absence-observation-source',accessAuthority:'absence-access-grant',coverageEvidence:'absence-coverage',
    accessVerdict:'ALLOW',effective:true})
}
function zero(g,prior) {
  assert.equal(g.calls.length,0);assert.equal(g.ledger.length,0)
  if(prior)assert.deepEqual(g.a.native,prior)
  else {assert.equal(g.a.native.issue.state,'OPEN');assert.equal(g.a.native.project.status,'In review')}
}
function observed(g) {
  // Publish only fixture-derived non-sensitive actual boundary evidence.
  console.log('CLOSE_FIXTURE '+JSON.stringify({calls:g.calls,ledger:g.ledger,settled:g.settled,observedCoverage:g.observedCoverage,final:g.a.native,other:g.b.native}))
}
test('real two-sided automatic propagation, no direct Project edit',async()=>{
  const g=rig(), answer=await g.controller.execute(g.r)
  assert.equal(answer.status,'COMPLETED');assert.equal(answer.closurePropagationSatisfied,true)
  assert.equal(answer.dependentRelease,false) // not downstream business authorization
  assert.deepEqual(g.calls.map(c=>c.kind),['issue'])
  assert.deepEqual(g.ledger.map(e=>e.kind),['issue-status','project-auto'])
  assert.equal(g.a.native.issue.state,'CLOSED');assert.equal(g.a.native.issue.reason,'COMPLETED')
  assert.equal(g.a.native.project.status,'Done'); observed(g)
})
test('proved no automation plus exact separate authority actually repairs once',async()=>{
  const g=rig({auto:false,repair:true}), answer=await g.controller.execute(g.r)
  assert.equal(answer.status,'COMPLETED');assert.equal(answer.closurePropagationSatisfied,true)
  assert.deepEqual(g.calls.map(c=>c.kind),['issue','project'])
  assert.deepEqual(g.ledger.map(e=>e.kind),['issue-status','project-status'])
  assert.equal(g.calls[0].op.desired,'native-done');assert.equal(g.calls[1].op.desired,'project-done')
  assert.equal(g.a.native.project.status,'Done'); observed(g)
})
test('observed short difference and unresolved automation wait, no repair',async()=>{
  const g=rig({delay:true,repair:true})
  assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  assert.equal(g.a.native.issue.state,'CLOSED');assert.equal(g.a.native.project.status,'In review')
  assert.deepEqual(g.calls.map(c=>c.kind),['issue']); observed(g)
  assert.equal((await g.controller.execute({...g.r,requestId:'renamed'})).status,'UNKNOWN')
  assert.equal(g.calls.length,1)
})
test('no-auto proof is not repair authority; mismatched proof is not no-auto',async()=>{
  for (const variant of ['absent-grant','wrong-row','wrong-propagation-revision']) {
    const g=rig({auto:false,repair:variant!=='absent-grant'})
    if(variant==='wrong-row')g.a.facts.repairAuthorization.target.item='other-item'
    if(variant==='wrong-propagation-revision')g.a.facts.propagation.revision='old-row'
    assert.ok(['UNKNOWN','WAITING'].includes((await g.controller.execute(g.r)).status))
    assert.deepEqual(g.calls.map(c=>c.kind),['issue']);observed(g)
  }
})
test('each necessary result, evaluation, acceptance and current grant separately enforced',async()=>{
  const variants=[
    ['missing-result',f=>{proveMissing(f,1)},'DENIED'],
    ['missing-wrong-scope',f=>{proveMissing(f,1);f.fulfilments[1].scope='other-scope'},'UNKNOWN'],
    ['missing-no-independent-observation',f=>{f.fulfilments[1].state='MISSING'},'UNKNOWN'],
    ['unknown-result',f=>{f.fulfilments.pop()},'UNKNOWN'],
    ['wrong-contract',f=>{f.contract.binding.contract='contract-1'},'UNKNOWN'],
    ['wrong-result',f=>{f.fulfilments[1].actual.id='other-outcome'},'UNKNOWN'],
    ['wrong-actual-version',f=>{f.evaluations[1].actual.version='old'},'UNKNOWN'],
    ['wrong-result-type',f=>{f.fulfilments[0].actual.type='Outcome'},'UNKNOWN'],
    ['author-evaluation',f=>{f.evaluations[0].reviewer='author-a'},'UNKNOWN'],
    ['unauthorized-qualified-reviewer',f=>{f.evaluationAuthorities[0].verdict='DENY'},'UNKNOWN'],
    ['unauthorized-reviewer-failed-judgement',f=>{f.evaluationAuthorities[0].verdict='DENY';f.evaluations[0].judgement='FAILED'},'UNKNOWN'],
    ['evidence-access-unknown',f=>{f.evidenceAccess[1].verdict='UNKNOWN'},'UNKNOWN'],
    ['evidence-obligation-mismatch',f=>{f.evidenceAccess[1].obligation='other-obligation'},'UNKNOWN'],
    ['evidence-acquisition-unknown',f=>{f.evidenceAccess[1].acquisitionEvidence=null},'UNKNOWN'],
    ['failed-criterion',f=>{f.evaluations[1].judgement='FAILED'},'DENIED'],
    ['local-not-overall',f=>{f.decision.kind='local-acceptance'},'UNKNOWN'],
    ['partial-decision',f=>{f.decision.findings.pop()},'UNKNOWN'],
    ['role-not-authority',f=>{f.authorization.source=null;f.authorization.role='Lead'},'UNKNOWN'],
    ['denied-grant',f=>{f.authorization.verdict='DENY'},'DENIED'],
    ['exit-failed',f=>{f.conditions.find(c=>c.kind==='exit').state='FAILED'},'DENIED'],
    ['consumer-unknown',f=>{f.conditions.find(c=>c.kind==='successor').state='UNKNOWN'},'UNKNOWN'],
    ['omitted-category',f=>{f.contract.conditions.pop()},'UNKNOWN']
  ]
  for(const [name,modify,wanted] of variants){
    const g=rig();modify(g.a.facts)
    const prior=cp(g.a.native), out=await g.controller.execute(g.r)
    assert.equal(out.status,wanted,name);zero(g,prior)
    console.log('CLOSE_ZERO '+JSON.stringify({case:name,status:out.status,reason:out.reason,calls:g.calls.length,effects:g.ledger.length,unchanged:true}))
  }
})
test('strict requests, wrong native target, non-review and incomplete structure cannot write',async()=>{
  const g=rig();assert.equal((await g.controller.execute({...g.r,allow:true})).status,'DENIED');zero(g)
  for(const modify of [n=>{n.issue.id='wrong-issue'},n=>{n.uniqueActiveItem=false},
    n=>{n.issue.canSetStatus=false},n=>{n.issue.status='Todo';n.project.status='Todo'},
    n=>{n.project.issue='other-issue'}]){
    const s=rig();modify(s.a.native);const prior=cp(s.a.native),out=await s.controller.execute(s.r)
    assert.notEqual(out.status,'COMPLETED');zero(s,prior)
    console.log('CLOSE_ZERO '+JSON.stringify({case:'native-precondition',status:out.status,reason:out.reason,calls:s.calls.length,effects:s.ledger.length,unchanged:true}))
  }
})
test('scope condition explicit NA and independent correct result remains usable',async()=>{
  const g=rig(); g.a.facts.contract.expected.push({id:'conditional',necessity:'CONDITIONAL',
    applies:false,applicabilityEvidence:'independent-exclusion',scope:'local',type:'Outcome',criteria:['c-extra'],obligations:[{criterion:'c-extra',obligation:'conditional-obligation'}]})
  assert.equal(assessClose(g.r,g.a.facts).status,'READY')
  assert.equal((await g.controller.execute(g.r)).status,'COMPLETED')
})
test('authority or native revisions drift before first effect; no mutation',async()=>{
  for(const mode of ['authority','native']){
    const g=rig(mode==='authority'?{authorityRead:(row,n)=>{if(n===2)row.facts.revision='authority-3'}}
      :{nativeRead:(row,n)=>{if(n===2)row.native.project.revision='changed-row'}})
    assert.equal((await g.controller.execute(g.r)).status,'UNKNOWN');zero(g)
  }
})
test('actual close then authority drift retains true effect without release',async()=>{
  const g=rig({authorityRead:(row,n)=>{if(n===3)row.facts.revision='authority-3'}})
  const out=await g.controller.execute(g.r);assert.equal(out.status,'UNKNOWN')
  assert.equal(out.operations[0].attribution,'OBSERVED');assert.equal(out.dependentRelease,false)
  assert.equal(g.ledger.length,2);observed(g)
})
test('timeout after actual issue/automatic effect: no blind replay or favorable attribution',async()=>{
  const g=rig({issueTimeout:true})
  const out=await g.controller.execute(g.r)
  assert.equal(out.status,'UNKNOWN');assert.equal(out.operations[0].attribution,'UNKNOWN')
  assert.equal(g.a.native.issue.state,'CLOSED');assert.equal(g.a.native.project.status,'Done')
  assert.equal(g.ledger.length,2)
  assert.equal((await g.controller.execute(g.r)).status,'REPLAY_BLOCKED')
  assert.equal((await g.controller.execute({...g.r,requestId:'different'})).status,'UNKNOWN')
  assert.equal(g.calls.length,1);observed(g)
})
test('same final closed state from another actor is not this request effect',async()=>{
  const g=rig({rival:true});const out=await g.controller.execute(g.r)
  assert.equal(out.status,'UNKNOWN');assert.equal(out.operations[0].attribution,'UNKNOWN')
  assert.equal(g.ledger[0].actor,'another-actor');assert.equal(g.a.native.issue.state,'CLOSED');observed(g)
})
test('wrong actual native issue mutation retains observed other object and holds it',async()=>{
  const g=rig({wrongIssue:true});const out=await g.controller.execute(g.r)
  assert.equal(out.status,'UNKNOWN');assert.equal(g.a.native.issue.state,'OPEN')
  assert.equal(g.b.native.issue.state,'CLOSED')
  assert.equal(out.operations[0].observedEvents[0].target.issue,'issue-b')
  assert.equal((await g.controller.execute(req('b'))).status,'UNKNOWN');assert.equal(g.calls.length,1);observed(g)
})
test('post-write incomplete observation cannot infer effect or authorize repair',async()=>{
  const g=rig({noObservation:true,auto:false,repair:true});const out=await g.controller.execute(g.r)
  assert.equal(out.status,'UNKNOWN');assert.equal(g.ledger.length,1);assert.equal(g.calls.length,1)
  assert.equal(g.a.native.project.status,'In review');observed(g)
})
test('project repair unknown after real write does not repeat either operation',async()=>{
  const g=rig({auto:false,repair:true,repairTimeout:true});const out=await g.controller.execute(g.r)
  assert.equal(out.status,'UNKNOWN');assert.equal(out.operations[0].attribution,'OBSERVED')
  assert.equal(out.operations[1].attribution,'UNKNOWN'); assert.equal(g.a.native.project.status,'Done')
  assert.equal((await g.controller.execute({...g.r,requestId:'new-id'})).status,'UNKNOWN')
  assert.equal(g.calls.length,2);observed(g)
})
test('in-flight duplicate, conflicting request identity, independent object',async()=>{
  const g=rig({pause:true});const first=g.controller.execute(g.r)
  while(g.calls.length===0)await new Promise(resolve=>setImmediate(resolve))
  assert.equal((await g.controller.execute(g.r)).status,'REPLAY_BLOCKED')
  assert.equal((await g.controller.execute({...g.r,work:'work-b'})).status,'DENIED')
  assert.equal((await g.controller.execute({...g.r,requestId:'concurrent-new'})).status,'UNKNOWN')
  assert.equal(g.calls.length,1)
  g.release();assert.equal((await first).status,'COMPLETED')
  const other=g.controller.execute(req('b'))
  while(g.calls.length===1)await new Promise(resolve=>setImmediate(resolve))
  g.release();assert.equal((await other).status,'COMPLETED')
  assert.equal(g.calls.length,2);observed(g)
})
test('unresolved one work does not block truly separate issue',async()=>{
  const g=rig({delay:true});assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  // Independently authorized other object has separately proven auto.
  g.b.auto=false;g.b.facts.propagation={mode:'NO_AUTO_PROVEN',complete:true,
    evidence:'proof-other',target:{issue:'issue-b',project:'project-x',item:'item-b',field:'field-status',
    doneIssueStatusId:'native-done',doneProjectOptionId:'project-done'},revision:'row-1'}
  g.b.facts.repairAuthorization={binding:binding(req('b')),actor:'executor',action:'repair-project-status',
    decision:'decision-2',effective:true,source:'grant-other',verdict:'ALLOW',
    target:cp(g.b.facts.propagation.target),projectRevision:'row-1'}
  assert.equal((await g.controller.execute(req('b'))).status,'COMPLETED')
  assert.deepEqual(g.calls.map(c=>c.kind),['issue','issue','project']);observed(g)
})

test('automatic delay resolves by same-request independent read-only late causal observation',async()=>{
  const g=rig({delay:true})
  assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  assert.equal((await g.controller.observeWaiting(g.r)).status,'WAITING')
  assert.equal(g.calls.length,1);assert.equal(g.ledger.length,1)
  g.lateAuto()
  const o=await g.controller.observeWaiting(g.r)
  assert.equal(o.status,'COMPLETED');assert.equal(o.closurePropagationSatisfied,true)
  assert.equal(o.observationOnly,true);assert.equal(o.propagationObservation.causedBy,g.ledger[0].eventId)
  assert.equal(g.calls.length,1);assert.equal(g.ledger.length,2)
  assert.equal((await g.controller.execute(g.r)).status,'REPLAY_BLOCKED')
  observed(g)
})
test('late other actor same terminal state is not the original automatic propagation',async()=>{
  const g=rig({delay:true});assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  g.lateRival();const o=await g.controller.observeWaiting(g.r)
  assert.equal(o.status,'UNKNOWN');assert.equal(g.a.native.project.status,'Done')
  assert.equal(g.ledger[1].actor,'other-actor')
  assert.equal((await g.controller.execute({...g.r,requestId:'new-rename'})).status,'UNKNOWN')
  assert.equal(g.calls.length,1);observed(g)
})
test('late automatic observation cannot release after current authority has drifted',async()=>{
  const g=rig({delay:true});assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  g.lateAuto();g.a.facts.revision='authority-3'
  assert.equal((await g.controller.observeWaiting(g.r)).status,'UNKNOWN')
  assert.equal(g.a.native.project.status,'Done');assert.equal(g.calls.length,1);observed(g)
})
test('explicit independently settled no-effect differs from unknown and does not blindly repeat',async()=>{
  const g=rig({provenNoEffect:true})
  const o=await g.controller.execute(g.r)
  assert.equal(o.status,'NOT_APPLIED');assert.equal(o.operations[0].attribution,'NO_EFFECT')
  assert.equal(g.ledger.length,0);assert.equal(g.calls.length,1);assert.equal(g.settled.length,1)
  assert.equal(g.a.native.issue.state,'OPEN')
  assert.equal((await g.controller.execute(g.r)).status,'REPLAY_BLOCKED')
  assert.equal(g.calls.length,1)
  const unclear=rig({issueNoEffect:true});const u=await unclear.controller.execute(unclear.r)
  assert.equal(u.status,'UNKNOWN');assert.equal(unclear.calls.length,1);assert.equal(unclear.ledger.length,0)
  assert.equal((await unclear.controller.execute({...unclear.r,requestId:'rename-unknown'})).status,'UNKNOWN')
  assert.equal(unclear.calls.length,1);observed(g);observed(unclear)
})

test('legitimate short difference requires actual unchanged same row and complete independent coverage',async()=>{
  for(const opts of [{delay:true,projectRival:true,repair:true},{auto:false,projectRival:true,repair:true},
    {delay:true,unknownCoverage:true,repair:true},{auto:false,unknownCoverage:true,repair:true}]){
    const g=rig(opts)
    const o=await g.controller.execute(g.r)
    assert.equal(o.status,'UNKNOWN')
    assert.equal(o.reason,'project-short-difference-or-coverage-not-proven')
    assert.equal(o.operations[0].attribution,'OBSERVED')
    assert.equal(g.a.native.issue.state,'CLOSED');assert.equal(g.calls.length,1)
    if(opts.projectRival){
      assert.equal(g.a.native.project.status,'Todo');assert.equal(g.a.native.project.revision,'row-2')
      assert.ok(o.operations[0].observedEvents.some(e=>e.actor==='another-actor'&&e.after.status==='Todo'))
    }else{assert.equal(g.a.native.project.status,'In review')}
    assert.equal((await g.controller.observeWaiting(g.r)).status,'UNKNOWN')
    observed(g)
  }
})
test('same request associated extra wrong actual issue defeats otherwise correct own close',async()=>{
  const g=rig({extraWrong:true}),o=await g.controller.execute(g.r)
  assert.equal(o.status,'UNKNOWN');assert.equal(o.reason,'correlated-unexpected-actual-effect')
  assert.equal(o.operations[0].attribution,'OBSERVED')
  assert.equal(g.a.native.issue.state,'CLOSED');assert.equal(g.a.native.project.status,'Done')
  assert.equal(g.b.native.issue.state,'CLOSED');assert.equal(g.calls.length,1)
  assert.ok(o.operations[0].observedEvents.some(e=>e.target.issue==='issue-b'&&e.requestId===g.r.requestId))
  const other=await g.controller.execute(req('b'));assert.equal(other.reason,'same-native-effect-unresolved-or-in-flight')
  assert.equal(g.calls.length,1)
  assert.equal((await g.controller.execute(req('c'))).status,'COMPLETED')
  assert.equal(g.calls.length,2);observed(g)
})
test('same request new wrong effect found during late read-only observation preserves other actual target',async()=>{
  const g=rig({delay:true});assert.equal((await g.controller.execute(g.r)).status,'WAITING')
  g.lateAuto();g.lateWrong()
  const o=await g.controller.observeWaiting(g.r)
  assert.equal(o.status,'UNKNOWN');assert.equal(o.reason,'late-correlated-unexpected-actual-effect')
  assert.equal(g.a.native.project.status,'Done');assert.equal(g.b.native.issue.state,'CLOSED')
  assert.ok(o.operations[0].lateObservedEvents.some(e=>e.target.issue==='issue-b'))
  assert.equal((await g.controller.execute(req('b'))).reason,'same-native-effect-unresolved-or-in-flight')
  assert.equal(g.calls.length,1);observed(g)
})
test('different actual independent request on unrelated issue is not a global hold',async()=>{
  const g=rig({extraUnrelated:true})
  const o=await g.controller.execute(g.r)
  assert.equal(o.status,'COMPLETED');assert.equal(g.b.native.issue.state,'OPEN')
  assert.equal(g.b.native.issue.revision,'other-observed-revision')
  assert.equal((await g.controller.execute(req('c'))).status,'COMPLETED')
  assert.equal(g.calls.length,2);observed(g)
})
