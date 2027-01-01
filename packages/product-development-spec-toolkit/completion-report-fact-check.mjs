import { createHash, randomUUID } from 'node:crypto'

// Mechanical verification only. The composition root must really establish
// independent authority, observation, current access, and any effect attribution.
// No service, file, GitHub or user-message transport is installed in this module.
const SCOPE = new Set(['WORK_STATE','MILESTONE_STATE','WORK_REGISTRATION'])
const KINDS = new Set(['OBSERVED_STATE','ATTRIBUTED_EFFECT'])
const CHANNELS = new Set(['ISSUE','PROJECT_ITEMS','MILESTONE_MEMBERS','LABELS','TIMELINE','HARD_BLOCKED_BY','PARENT','CHILDREN','RELATED'])
const STATE = ['OPEN','CLOSED']
const REASONS = ['COMPLETED','NOT_PLANNED','REOPENED']
const EVENT = ['ClosedEvent','ReopenedEvent','ProjectStatusChanged']
const RELATION = ['HARD_BLOCKED_BY','PARENT_OF','LOCAL_RELATED']
const LIMIT=4096
const privatePreparations=new WeakMap()
class Failure extends Error {constructor(reason){super(reason);this.reason=reason}}
const fail=reason=>{throw new Failure(reason)}
const need=(x,reason='MALFORMED')=>{if(!x)fail(reason)}
const own=(p,k)=>Object.hasOwn(p,k)
function record(value,required,optional=[]){
  need(value!==null&&typeof value==='object'&&!Array.isArray(value)&&[Object.prototype,null].includes(Object.getPrototypeOf(value)))
  const fields=Reflect.ownKeys(value),allowed=new Set([...required,...optional])
  need(fields.every(k=>typeof k==='string'&&allowed.has(k)&&Object.getOwnPropertyDescriptor(value,k)?.enumerable===true&&own(Object.getOwnPropertyDescriptor(value,k),'value'))&&required.every(k=>own(value,k)))
  return value
}
function list(value,limit=LIMIT){
  need(Array.isArray(value)&&value.length<=limit&&Reflect.ownKeys(value).length===value.length+1)
  for(let i=0;i<value.length;i++)need(own(value,i)&&own(Object.getOwnPropertyDescriptor(value,i),'value'))
  return value
}
function text(value,max=512){
  need(typeof value==='string'&&value.length>0&&value.length<=max&&value.isWellFormed()&&!/[\u0000-\u001f\u007f\u2028\u2029]/u.test(value)&&value.trim()===value)
  return value
}
function numeric(value,min=1){need(Number.isSafeInteger(value)&&value>=min&&!Object.is(value,-0));return value}
function digestValue(value){need(typeof value==='string'&&/^[0-9a-f]{64}$/.test(value));return value}
function one(value,values){need(values.includes(value));return value}
function time(value){
  if(typeof value!=='string')fail('TIME_UNKNOWN_OR_CONFLICT')
  const m=/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d{1,9}))?Z$/.exec(value)
  if(!m)fail('TIME_UNKNOWN_OR_CONFLICT')
  const epoch=Date.parse(m[1]+'Z')
  if(!Number.isFinite(epoch)||new Date(epoch).toISOString().slice(0,19)!==m[1])fail('TIME_UNKNOWN_OR_CONFLICT')
  return {raw:value,precise:BigInt(epoch)*1000000n+BigInt((m[2]??'').padEnd(9,'0'))}
}
function le(a,b){return time(a).precise<=time(b).precise}
function compareCodePoints(a,b){
  const x=Array.from(a),y=Array.from(b),len=Math.min(x.length,y.length)
  for(let i=0;i<len;i++){const d=x[i].codePointAt(0)-y[i].codePointAt(0);if(d)return d}
  return x.length-y.length
}
function canonical(value){
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']'
  if(value!==null&&typeof value==='object')return '{'+Object.keys(value).sort(compareCodePoints).map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}'
  return JSON.stringify(value)
}
const same=(a,b)=>canonical(a)===canonical(b)
const sha=b=>createHash('sha256').update(b).digest('hex')
const typed=(type,value)=>sha(Buffer.from(canonical({domain:'completion-report-fact-check',schemaVersion:1,type,value}),'utf8'))
function ordered(values,key=x=>x){
  const pairs=values.map(x=>[canonical(key(x)),x])
  need(new Set(pairs.map(x=>x[0])).size===pairs.length)
  return pairs.sort((a,b)=>compareCodePoints(a[0],b[0])).map(x=>x[1])
}
const ids=value=>ordered(list(value).map(x=>text(x)))
function target(scope,value){
  const base=['repoId','number']
  if(scope==='WORK_STATE'){record(value,[...base,'workId']);return {repoId:text(value.repoId),workId:text(value.workId),number:numeric(value.number)}}
  if(scope==='MILESTONE_STATE'){record(value,[...base,'milestoneId']);return {repoId:text(value.repoId),milestoneId:text(value.milestoneId),number:numeric(value.number)}}
  if(scope==='WORK_REGISTRATION'){record(value,[...base,'milestoneId','projectId']);return {repoId:text(value.repoId),milestoneId:text(value.milestoneId),number:numeric(value.number),projectId:text(value.projectId)}}
  fail('UNSUPPORTED_SCOPE')
}
export function completionTargetDigest(scope,input){
  if(!SCOPE.has(scope))fail('UNSUPPORTED_SCOPE')
  return typed('target',{scope,target:target(scope,input)})
}
function project(p){
  record(p,['projectId','rowId','optionId','status'])
  return {projectId:text(p.projectId),rowId:text(p.rowId),optionId:text(p.optionId),status:text(p.status,128)}
}
function event(e){
  record(e,['eventId','kind','occurredAt'])
  return {eventId:text(e.eventId),kind:one(e.kind,EVENT),occurredAt:time(e.occurredAt).raw}
}
function workFacts(f){
  record(f,['issueState'],['stateReason','project','event'])
  const value={issueState:one(f.issueState,STATE)}
  if(own(f,'stateReason')){
    value.stateReason=one(f.stateReason,REASONS)
    need((value.issueState==='OPEN')===(value.stateReason==='REOPENED'),'FACT_CONFLICT')
  }
  if(own(f,'project'))value.project=project(f.project)
  if(own(f,'event'))value.event=event(f.event)
  return value
}
function uniqueWorks(works){
  need(new Set(works.map(x=>x.workId)).size===works.length&&new Set(works.map(x=>x.number)).size===works.length)
  const rows=works.filter(x=>x.project).map(x=>x.project.rowId)
  need(new Set(rows).size===rows.length)
  return ordered(works,x=>[x.workId,x.number])
}
function milestoneFacts(f){
  record(f,['milestoneState'],['members'])
  const value={milestoneState:one(f.milestoneState,STATE)}
  if(own(f,'members'))value.members=uniqueWorks(list(f.members).map(m=>{
    record(m,['workId','number'],['issueState','project'])
    return {workId:text(m.workId),number:numeric(m.number),...(own(m,'issueState')?{issueState:one(m.issueState,STATE)}:{}),...(own(m,'project')?{project:project(m.project)}:{})}
  }))
  return value
}
function relation(r){
  record(r,['kind','fromWorkId','toWorkId'])
  const kind=one(r.kind,RELATION);let fromWorkId=text(r.fromWorkId),toWorkId=text(r.toWorkId)
  need(fromWorkId!==toWorkId)
  if(kind==='LOCAL_RELATED'&&compareCodePoints(fromWorkId,toWorkId)>0)[fromWorkId,toWorkId]=[toWorkId,fromWorkId]
  return {kind,fromWorkId,toWorkId}
}
function registrationFacts(f,t){
  record(f,['works','nativeRelations'],['contractStatements'])
  const works=uniqueWorks(list(f.works).map(w=>{
    record(w,['workId','number','title','body','labels','issueState','milestone','project'])
    record(w.body,['byteSize','sha256']);record(w.milestone,['milestoneId','number'])
    const m={milestoneId:text(w.milestone.milestoneId),number:numeric(w.milestone.number)},p=project(w.project)
    need(m.milestoneId===t.milestoneId&&m.number===t.number&&p.projectId===t.projectId,'IDENTITY_MISMATCH')
    return {workId:text(w.workId),number:numeric(w.number),title:text(w.title,1024),
      body:{byteSize:numeric(w.body.byteSize,0),sha256:digestValue(w.body.sha256)},labels:ids(w.labels),
      issueState:one(w.issueState,STATE),milestone:m,project:p}
  }))
  need(works.length>0)
  const names=new Set(works.map(x=>x.workId))
  const nativeRelations=ordered(list(f.nativeRelations).map(relation),r=>[r.kind,r.fromWorkId,r.toWorkId])
  // Do not convert the reported registration subset into a whole-graph claim.
  need(nativeRelations.every(x=>names.has(x.fromWorkId)||names.has(x.toWorkId)),'IDENTITY_MISMATCH')
  const value={works,nativeRelations}
  if(own(f,'contractStatements'))value.contractStatements=ordered(list(f.contractStatements).map(v=>{
    record(v,['workId','sourceVersion','statementSha256'])
    const workId=text(v.workId);need(names.has(workId),'IDENTITY_MISMATCH')
    return {workId,sourceVersion:text(v.sourceVersion),statementSha256:digestValue(v.statementSha256)}
  }),x=>[x.workId,x.sourceVersion,x.statementSha256])
  return value
}
function facts(scope,value,t){
  switch(scope){case 'WORK_STATE':return workFacts(value);case 'MILESTONE_STATE':return milestoneFacts(value);case 'WORK_REGISTRATION':return registrationFacts(value,t);default:fail('UNSUPPORTED_SCOPE')}
}
function pageRead(p){
  record(p,['requestCursor','endCursor','hasNextPage','observedIds'])
  need(typeof p.hasNextPage==='boolean')
  return {requestCursor:p.requestCursor===null?null:text(p.requestCursor),endCursor:p.endCursor===null?null:text(p.endCursor),hasNextPage:p.hasNextPage,observedIds:ids(p.observedIds)}
}
function coverage(value){
  return ordered(list(value).map(v=>{
    record(v,['channel','subjectId','queryRef','pageReads','observedIds'])
    need(CHANNELS.has(v.channel))
    const row={channel:v.channel,subjectId:text(v.subjectId),queryRef:text(v.queryRef),pageReads:list(v.pageReads).map(pageRead),observedIds:ids(v.observedIds)}
    const pp=row.pageReads
    if(row.channel==='PARENT'){
      // Issue.parent is one direct nullable native object, not a connection.
      // A claimed PARENT_OF edge needs exactly one observed parent ID.
      need(pp.length===0&&row.observedIds.length===1,'INCOMPLETE_COVERAGE')
    }else if(pp.length){
      need(pp[0].requestCursor===null&&pp.at(-1).hasNextPage===false,'INCOMPLETE_COVERAGE')
      const cursors=new Set()
      for(let i=0;i<pp.length;i++){
        const p=pp[i]
        if(i<pp.length-1)need(p.hasNextPage===true&&p.endCursor!==null&&pp[i+1].requestCursor===p.endCursor,'INCOMPLETE_COVERAGE')
        if(p.endCursor!==null){need(!cursors.has(p.endCursor),'INCOMPLETE_COVERAGE');cursors.add(p.endCursor)}
      }
      const all=pp.flatMap(p=>p.observedIds)
      need(new Set(all).size===all.length&&same(ordered(all),row.observedIds),'INCOMPLETE_COVERAGE')
    }else need(row.channel==='ISSUE'&&same(row.observedIds,[row.subjectId]),'INCOMPLETE_COVERAGE')
    return row
  }),x=>[x.channel,x.subjectId])
}
function demandCoverage(scope,t,f,rows){
  const map=new Map(rows.map(row=>[canonical([row.channel,row.subjectId]),row])),used=new Set()
  const require=(channel,subjectId,wanted,exact=false)=>{
    const key=canonical([channel,subjectId]),r=map.get(key);need(r,'INCOMPLETE_COVERAGE');used.add(key)
    const all=new Set(r.observedIds)
    need(wanted.every(x=>all.has(x))&&(!exact||all.size===wanted.length),'INCOMPLETE_COVERAGE')
    if(channel==='PARENT')need(r.pageReads.length===0&&wanted.length===1,'INCOMPLETE_COVERAGE')
    else if(channel!=='ISSUE')need(r.pageReads.length>0,'INCOMPLETE_COVERAGE')
    return r
  }
  const issue=id=>require('ISSUE',id,[id],true)
  // The pure input has actual row IDs but no raw row-to-project/archive mapping.
  // The precise row must appear; a trusted host must independently confirm
  // uniqueness of the unarchived target project row before an actual send.
  const projectRow=(id,p)=>require('PROJECT_ITEMS',id,[p.rowId])
  if(scope==='WORK_STATE'){
    issue(t.workId)
    if(f.project)projectRow(t.workId,f.project)
    if(f.event)require('TIMELINE',t.workId,[f.event.eventId])
  }else if(scope==='MILESTONE_STATE'){
    // The non-paginated exact milestone state is the observation's own query.
    // Membership is separate and required only when that assertion is made.
    if(f.members){
      require('MILESTONE_MEMBERS',t.milestoneId,f.members.map(x=>x.workId),true)
      for(const w of f.members){if(w.issueState)issue(w.workId);if(w.project)projectRow(w.workId,w.project)}
    }
  }else{
    for(const w of f.works){issue(w.workId);const labels=require('LABELS',w.workId,[]);need(labels.observedIds.length===w.labels.length,'INCOMPLETE_COVERAGE');projectRow(w.workId,w.project)}
    const required=new Map()
    const add=(channel,subject,id,exact=false)=>{
      const k=canonical([channel,subject]),entry=required.get(k)??{channel,subject,exact,ids:new Set()}
      entry.ids.add(id);required.set(k,entry)
    }
    for(const r of f.nativeRelations){
      if(r.kind==='HARD_BLOCKED_BY')add('HARD_BLOCKED_BY',r.fromWorkId,r.toWorkId)
      if(r.kind==='PARENT_OF'){add('CHILDREN',r.fromWorkId,r.toWorkId);add('PARENT',r.toWorkId,r.fromWorkId,true)}
      if(r.kind==='LOCAL_RELATED'){add('RELATED',r.fromWorkId,r.toWorkId);add('RELATED',r.toWorkId,r.fromWorkId)}
    }
    for(const {channel,subject,ids,exact}of required.values())require(channel,subject,[...ids],exact)
  }
  need(rows.length===used.size,'INCOMPLETE_COVERAGE')
}
function receivedAction(value,scope,t,observed){
  record(value,['operationId','attemptId','requestDigest','targetDigest','dispatchRef','receiptRef','nativeEffectRefs','dispatchTime','receiptTime'])
  const action={operationId:text(value.operationId),attemptId:text(value.attemptId),requestDigest:digestValue(value.requestDigest),
    targetDigest:digestValue(value.targetDigest),dispatchRef:text(value.dispatchRef),receiptRef:text(value.receiptRef),
    nativeEffectRefs:ids(value.nativeEffectRefs),dispatchTime:time(value.dispatchTime).raw,receiptTime:time(value.receiptTime).raw}
  need(action.targetDigest===completionTargetDigest(scope,t)&&action.nativeEffectRefs.length>0&&action.dispatchRef!==action.receiptRef,'ATTRIBUTION_UNRESOLVED')
  need(le(action.dispatchTime,action.receiptTime)&&le(action.receiptTime,observed.readCompletedAt),'ATTRIBUTION_UNRESOLVED')
  if(observed.facts.event)need(le(action.dispatchTime,observed.facts.event.occurredAt),'ATTRIBUTION_UNRESOLVED')
  // A real request digest and independent effect reference must be verified by
  // the trusted host. Mechanical shape/matching never proves real causation.
  return action
}
function block(reason,scope){return {disposition:'BLOCK_COMPLETION',reason,...(SCOPE.has(scope)?{unconfirmedScope:[scope]}:{})}}
export function prepareCompletionReport(input){
  let scope
  try{
    record(input,['schemaVersion','claim','expected','observation'],['actionEvidence']);need(input.schemaVersion===1)
    const c=input.claim,e=input.expected,o=input.observation
    record(c,['claimId','kind','scope','target','facts'])
    const claimId=text(c.claimId);scope=c.scope;need(SCOPE.has(scope),'UNSUPPORTED_SCOPE');need(KINDS.has(c.kind),'MALFORMED')
    const t=target(scope,c.target),f=facts(scope,c.facts,t)
    if(e===null||e===undefined)fail('EXPECTED_UNRESOLVED')
    record(e,['claimId','scope','target','source','facts']);record(e.source,['sourceRef','sourceVersion'])
    const et=target(scope,e.target)
    need(e.claimId===claimId&&e.scope===scope&&same(t,et),'IDENTITY_MISMATCH')
    const source={sourceRef:text(e.source.sourceRef),sourceVersion:text(e.source.sourceVersion)},ef=facts(scope,e.facts,et)
    need(same(f,ef),'FACT_CONFLICT')
    record(o,['claimId','scope','target','queryRef','observerRef','readStartedAt','readCompletedAt','facts','coverage'])
    const ot=target(scope,o.target)
    need(o.claimId===claimId&&o.scope===scope&&same(t,ot),'IDENTITY_MISMATCH')
    const of=facts(scope,o.facts,ot),queryRef=text(o.queryRef),observerRef=text(o.observerRef),
      readStartedAt=time(o.readStartedAt).raw,readCompletedAt=time(o.readCompletedAt).raw
    need(le(readStartedAt,readCompletedAt)&&(!of.event||le(of.event.occurredAt,readCompletedAt)),'TIME_UNKNOWN_OR_CONFLICT')
    need(same(f,of),'FACT_CONFLICT')
    const rows=coverage(o.coverage);demandCoverage(scope,t,of,rows)
    const observed={claimId,scope,target:ot,queryRef,observerRef,readStartedAt,readCompletedAt,facts:of,coverage:rows}
    let action=null
    if(c.kind==='ATTRIBUTED_EFFECT'){
      need(own(input,'actionEvidence')&&input.actionEvidence!==null,'ATTRIBUTION_UNRESOLVED')
      action=receivedAction(input.actionEvidence,scope,t,observed)
    }else need(!own(input,'actionEvidence'),'MALFORMED')
    const claimDigest=typed('claim',{claimId,kind:c.kind,scope,target:t,facts:f,expected:{source,facts:ef}}),observationDigest=typed('observation',observed)
    const outcome={disposition:c.kind==='OBSERVED_STATE'?'SEND_OBSERVED_FACT':'SEND_ATTRIBUTED_EFFECT',reason:'OK',claimDigest,observationDigest,readCompletedAt,confirmedFacts:structuredClone(f)}
    privatePreparations.set(outcome,{claimId,scope,kind:c.kind,target:t,facts:f,claimDigest,observationDigest,readCompletedAt,coverage:rows,action})
    return outcome
  }catch(error){return block(error instanceof Failure?error.reason:'MALFORMED',scope)}
}

// Fixed renderer: no message argument, no free narrative, no internal proof
// references. The caller still needs actual display authority for typed facts.
const stateWord={OPEN:'OPEN',CLOSED:'CLOSED'}
const quoted=s=>JSON.stringify(s)
function projectText(p){return 'Project '+quoted(p.projectId)+' / row '+quoted(p.rowId)+' / option '+quoted(p.optionId)+' / '+quoted(p.status)}
function messageFor(value){
  const {scope,target:t,facts:f,readCompletedAt,kind}=value
  const lines=[kind==='OBSERVED_STATE'?'已核对的观察事实':'作用声明（实际归因由受权宿主独立确认）','截至实际观察：'+readCompletedAt,'范围：'+scope+'，仓库 '+quoted(t.repoId)]
  if(scope==='WORK_STATE'){
    lines.push('工作 #'+t.number+'（'+quoted(t.workId)+'）现况：'+stateWord[f.issueState])
    if(f.stateReason)lines.push('状态原因：'+f.stateReason)
    if(f.project)lines.push(projectText(f.project))
    if(f.event)lines.push('已观察的历史事件：'+f.event.kind+' / '+quoted(f.event.eventId)+' / '+f.event.occurredAt)
  }else if(scope==='MILESTONE_STATE'){
    lines.push('里程碑 #'+t.number+'（'+quoted(t.milestoneId)+'）现况：'+stateWord[f.milestoneState])
    if(own(f,'members'))lines.push('已核本次完整成员集合：'+f.members.length+'项')
    if(own(f,'members'))for(const v of f.members)lines.push('成员 #'+v.number+'（'+quoted(v.workId)+'）'+(v.issueState?'：'+stateWord[v.issueState]:'')+(v.project?'；'+projectText(v.project):''))
  }else{
    lines.push('本次登记集合（'+f.works.length+'项）：里程碑 #'+t.number+' / '+quoted(t.milestoneId)+'，Project '+quoted(t.projectId))
    for(const v of f.works)lines.push('工作 #'+v.number+'（'+quoted(v.workId)+'）：'+quoted(v.title)+'；正文 '+v.body.byteSize+'B / '+v.body.sha256+'；标签 '+v.labels.map(quoted).join('、')+'；'+stateWord[v.issueState]+'；'+projectText(v.project))
    for(const r of f.nativeRelations)lines.push('原生关系：'+r.kind+' '+quoted(r.fromWorkId)+(r.kind==='LOCAL_RELATED'?' ↔ ':' → ')+quoted(r.toWorkId))
    for(const m of f.contractStatements??[])lines.push('合同声明局部（非原生登记）：'+quoted(m.workId)+' / '+quoted(m.sourceVersion)+' / '+m.statementSha256)
  }
  return lines.join('\n')
}
export function renderCompletionReport(prepared){
  const bound=privatePreparations.get(prepared)
  if(!bound)return null
  const message=messageFor(bound),bytes=Buffer.from(message,'utf8')
  return Object.freeze({message,byteSize:bytes.length,messageSha256:sha(bytes),claimDigest:bound.claimDigest,observationDigest:bound.observationDigest,readCompletedAt:bound.readCompletedAt})
}

// Receipt, visibility and actual read are distinct. A real platform effect is
// retained even where its send time is too early for the prepared assertion.
// This takes only matched evidence from a lawful host, never reads a thread.
export function assessCompletionDelivery(prepared,binding,evidence={}){
  const bound=privatePreparations.get(prepared),render=renderCompletionReport(prepared)
  const result={platform:'UNKNOWN',visible:'UNKNOWN',userRead:'UNKNOWN',timing:'UNKNOWN',completionVerified:false}
  if(!bound||!render)return result
  let recipientId,sendAttemptId
  try{
    record(binding,['recipientId','sendAttemptId'])
    recipientId=text(binding.recipientId);sendAttemptId=text(binding.sendAttemptId)
    record(evidence,[],['receipt','visible','userRead'])
  }catch{return result}
  const matched=x=>x.recipientId===recipientId&&x.sendAttemptId===sendAttemptId&&x.claimDigest===bound.claimDigest&&
    x.observationDigest===bound.observationDigest&&x.messageSha256===render.messageSha256
  const fields=['recipientId','sendAttemptId','messageId','messageSha256','claimDigest','observationDigest']
  let messageId=null,sentAt=null
  // A valid binding proves the observed layer even when its chronology
  // contradicts the claimed completion. Conflict is monotonic across layers.
  const observeTime=when=>{
    if(!le(bound.readCompletedAt,when)||(sentAt&&!le(sentAt,when)))result.timing='CONFLICT'
  }
  if(own(evidence,'receipt'))try{
    const r=evidence.receipt
    record(r,[...fields,'receiptRef','sentAt','state'])
    need(matched(r),'IDENTITY_MISMATCH');const state=one(r.state,['ACCEPTED','REJECTED','UNKNOWN'])
    const mid=r.messageId===null?null:text(r.messageId)
    need(state!=='ACCEPTED'||mid!==null);text(r.receiptRef)
    const when=time(r.sentAt).raw
    messageId=mid;sentAt=when;result.platform=state
    result.timing=le(bound.readCompletedAt,when)?'VALID':'CONFLICT'
  }catch { /* No actual receipt binding; do not infer it from other layers. */ }
  if(own(evidence,'visible'))try{
    const v=evidence.visible;record(v,[...fields,'observationRef','observedAt'])
    need(matched(v)&&(!messageId||v.messageId===messageId),'IDENTITY_MISMATCH')
    const mid=text(v.messageId);text(v.observationRef);const when=time(v.observedAt).raw
    messageId=mid;result.visible='VISIBLE';observeTime(when)
  }catch { /* Independent visible evidence absent/invalid. */ }
  if(own(evidence,'userRead'))try{
    const v=evidence.userRead;record(v,[...fields,'readRef','readAt'])
    need(matched(v)&&messageId&&v.messageId===messageId,'IDENTITY_MISMATCH')
    text(v.readRef);const when=time(v.readAt).raw
    result.userRead='READ';observeTime(when)
  }catch { /* No independent actual user-read proof. */ }
  result.completionVerified=result.platform==='ACCEPTED'&&result.timing==='VALID'
  return result
}

// Extra trusted-host proof, deliberately not part of the public pure input
// schema. Raw native rows and label IDs cannot be inferred from typed facts.
// The installed host obtains these independently from the actual query.
function verifyHostBindings(bound,proof){
  const {scope,target:t,facts:f,coverage:rows,action}=bound
  const byKey=new Map(rows.map(r=>[canonical([r.channel,r.subjectId]),r]))
  const wantedProjects=[],wantedLabels=[]
  if(scope==='WORK_STATE'&&f.project)wantedProjects.push({workId:t.workId,fact:f.project})
  if(scope==='MILESTONE_STATE')for(const w of f.members??[])if(w.project)wantedProjects.push({workId:w.workId,fact:w.project})
  if(scope==='WORK_REGISTRATION')for(const w of f.works){wantedProjects.push({workId:w.workId,fact:w.project});wantedLabels.push({workId:w.workId,labels:w.labels})}
  if(!wantedProjects.length&&!wantedLabels.length){need(proof===undefined,'INCOMPLETE_COVERAGE');return null}
  need(proof!==undefined,'INCOMPLETE_COVERAGE')
  record(proof,['projectItems','labels'])
  const projects=ordered(list(proof.projectItems).map(entry=>{
    record(entry,['workId','queryRef','proofRef','rows'])
    const workId=text(entry.workId),queryRef=text(entry.queryRef),proofRef=text(entry.proofRef),wanted=wantedProjects.find(x=>x.workId===workId)
    const cover=byKey.get(canonical(['PROJECT_ITEMS',workId]))
    need(wanted&&cover&&queryRef===cover.queryRef,'INCOMPLETE_COVERAGE')
    const actualRows=ordered(list(entry.rows).map(row=>{
      record(row,['rowId','projectId','archived'],['optionId','status'])
      need(typeof row.archived==='boolean')
      return {rowId:text(row.rowId),projectId:text(row.projectId),archived:row.archived,
        ...(own(row,'optionId')?{optionId:text(row.optionId)}:{}),...(own(row,'status')?{status:text(row.status,128)}:{})}
    }),x=>x.rowId)
    need(same(ordered(actualRows.map(x=>x.rowId)),cover.observedIds),'INCOMPLETE_COVERAGE')
    const targetRows=actualRows.filter(x=>x.projectId===wanted.fact.projectId&&x.archived===false)
    need(targetRows.length===1&&targetRows[0].rowId===wanted.fact.rowId&&targetRows[0].optionId===wanted.fact.optionId&&targetRows[0].status===wanted.fact.status,'INCOMPLETE_COVERAGE')
    return {workId,queryRef,proofRef,rows:actualRows}
  }),x=>x.workId)
  const labels=ordered(list(proof.labels).map(entry=>{
    record(entry,['workId','queryRef','proofRef','entries'])
    const workId=text(entry.workId),queryRef=text(entry.queryRef),proofRef=text(entry.proofRef),wanted=wantedLabels.find(x=>x.workId===workId)
    const cover=byKey.get(canonical(['LABELS',workId]))
    need(wanted&&cover&&queryRef===cover.queryRef,'INCOMPLETE_COVERAGE')
    const actualLabels=ordered(list(entry.entries).map(label=>{record(label,['id','name']);return {id:text(label.id),name:text(label.name)}}),x=>x.id)
    need(same(ordered(actualLabels.map(x=>x.id)),cover.observedIds)&&same(ordered(actualLabels.map(x=>x.name)),wanted.labels),'INCOMPLETE_COVERAGE')
    return {workId,queryRef,proofRef,entries:actualLabels}
  }),x=>x.workId)
  need(projects.length===wantedProjects.length&&labels.length===wantedLabels.length,'INCOMPLETE_COVERAGE')
  return {projectItems:projects,labels}
}
function verifyHostAttribution(bound,proof){
  if(!bound.action){need(proof===undefined,'ATTRIBUTION_UNRESOLVED');return null}
  need(proof!==undefined,'ATTRIBUTION_UNRESOLVED')
  record(proof,['sourceRef','sourceVersion','scope','target','effectFacts','actionEvidence'])
  need(proof.scope===bound.scope&&same(target(proof.scope,proof.target),bound.target),'ATTRIBUTION_UNRESOLVED')
  const independent=receivedAction(proof.actionEvidence,bound.scope,bound.target,{facts:bound.facts,readCompletedAt:bound.readCompletedAt})
  need(same(independent,bound.action)&&same(facts(bound.scope,proof.effectFacts,bound.target),bound.facts),'ATTRIBUTION_UNRESOLVED')
  return {sourceRef:text(proof.sourceRef),sourceVersion:text(proof.sourceVersion),scope:bound.scope,target:bound.target,effectFacts:bound.facts,actionEvidence:independent}
}

// Optional, explicitly trusted composition ports. No real sender/authority
// resolver installed. The host is responsible for actual identity, authority,
// request/attempt/effect bindings, live permission, and real receipt evidence.
export function createCompletionReportHost({resolveAuthorizedReport,readExpected,confirmSend,send,clock=()=>new Date()}={}){
  if(typeof resolveAuthorizedReport!=='function'||typeof readExpected!=='function'||typeof confirmSend!=='function'||typeof send!=='function'||typeof clock!=='function')throw new TypeError('Trusted completion report ports required')
  const attemptedClaims=new Set(),attemptedMessages=new Set(),attemptedActions=new Set(),inFlight=new Set()
  const outcome=(reason)=>({disposition:'BLOCK_COMPLETION',reason,sendAttempted:false,delivery:null})
  return async request=>{
    let key=null,acquired=false,attempted=false
    try{
      record(request,['claimId','recipientId']);const claimId=text(request.claimId),recipientId=text(request.recipientId);key=canonical([claimId,recipientId])
      if(inFlight.has(key)||attemptedClaims.has(key))return outcome('REPLAY_PROTECTED')
      inFlight.add(key);acquired=true
      const actual=await resolveAuthorizedReport(Object.freeze({claimId,recipientId}))
      record(actual,['input','recipientId','authorityRef'],['nativeBindings','attributionBinding']);need(actual.recipientId===recipientId&&actual.input?.claim?.claimId===claimId,'IDENTITY_MISMATCH');text(actual.authorityRef)
      const declared=prepareCompletionReport(actual.input)
      if(declared.disposition==='BLOCK_COMPLETION')return {...outcome(declared.reason),precheck:declared}
      const candidate=privatePreparations.get(declared)
      // The caller's asserted expected result is not the independent decision.
      // A separate trusted port must obtain that current actual decision.
      const independentExpected=await readExpected(Object.freeze({claimId,recipientId,scope:candidate.scope,target:Object.freeze({...candidate.target})}))
      need(independentExpected!==undefined&&independentExpected!==null,'EXPECTED_UNRESOLVED')
      const prepared=prepareCompletionReport({...actual.input,expected:independentExpected})
      if(prepared.disposition==='BLOCK_COMPLETION')return {...outcome(prepared.reason),precheck:prepared}
      need(prepared.claimDigest===declared.claimDigest&&prepared.observationDigest===declared.observationDigest,'EXPECTED_UNRESOLVED')
      const render=renderCompletionReport(prepared),bound=privatePreparations.get(prepared)
      need(same(candidate.action,bound.action),'ATTRIBUTION_UNRESOLVED')
      const nativeBindings=verifyHostBindings(bound,actual.nativeBindings),attribution=verifyHostAttribution(bound,actual.attributionBinding)
      const hostEvidenceDigest=typed('host-evidence',{nativeBindings,attribution})
      const mkey=canonical([recipientId,render.messageSha256]),
        akey=bound.action?canonical([recipientId,bound.action.operationId,bound.action.attemptId]):null
      if(attemptedMessages.has(mkey)||(akey&&attemptedActions.has(akey)))return outcome('REPLAY_PROTECTED')
      const sendAttemptId=randomUUID()
      const binding={claimId,recipientId,sendAttemptId,claimDigest:render.claimDigest,observationDigest:render.observationDigest,messageSha256:render.messageSha256,hostEvidenceDigest,
        ...(bound.action?{actionDigest:typed('action-evidence',bound.action)}:{})}
      const grant=await confirmSend(Object.freeze({...binding}),Object.freeze({authorityRef:actual.authorityRef}))
      record(grant,[...Object.keys(binding),'authorityRef','confirmationRef','confirmedAt','validUntil']);text(grant.confirmationRef)
      need(Object.keys(binding).every(k=>grant[k]===binding[k])&&grant.authorityRef===actual.authorityRef,'IDENTITY_MISMATCH')
      const now=clock();const nowText=typeof now==='string'?time(now).raw:(now instanceof Date&&Number.isFinite(now.valueOf())?now.toISOString():fail('TIME_UNKNOWN_OR_CONFLICT'));need(le(render.readCompletedAt,grant.confirmedAt)&&le(grant.confirmedAt,nowText)&&time(nowText).precise<time(grant.validUntil).precise,'TIME_UNKNOWN_OR_CONFLICT')
      // Reserve immediately before native dispatch; no new message is generated
      // by caller after this exact binding. Thrown or ambiguous send holds it.
      if(attemptedMessages.has(mkey)||(akey&&attemptedActions.has(akey)))return outcome('REPLAY_PROTECTED')
      attemptedClaims.add(key);attemptedMessages.add(mkey);if(akey)attemptedActions.add(akey);attempted=true
      let evidence
      try{evidence=await send(Object.freeze({...binding,message:render.message,byteSize:render.byteSize}))}catch{evidence={}}
      const delivery=assessCompletionDelivery(prepared,{recipientId,sendAttemptId},evidence)
      return {disposition:prepared.disposition,reason:'OK',sendAttempted:true,claimDigest:prepared.claimDigest,observationDigest:prepared.observationDigest,messageSha256:render.messageSha256,sendAttemptId,delivery}
    }catch(error){return attempted?{disposition:'BLOCK_COMPLETION',reason:'UNKNOWN_SEND_EFFECT',sendAttempted:true,delivery:{platform:'UNKNOWN',visible:'UNKNOWN',userRead:'UNKNOWN',timing:'UNKNOWN',completionVerified:false}}:outcome(error instanceof Failure?error.reason:'MALFORMED')}
    finally{if(acquired)inFlight.delete(key)}
  }
}
