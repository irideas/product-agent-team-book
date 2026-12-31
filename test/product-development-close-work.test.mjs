import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { diagnoseNativeClose, interpretReadOnly } from '../scripts/product-development-close-work.mjs'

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
