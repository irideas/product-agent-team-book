import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createCloseReadiness } from '../packages/product-development-spec-toolkit/close-work-readiness.mjs'
import { pathToFileURL } from 'node:url'
import { parseStrictJson } from '../packages/product-development-spec-toolkit/index.mjs'

// Project composition: explicit public repository/project, no arbitrary URL,
// query, input file, credential or executable supplied by the request.
// The caller must have independent current access authorization before calling.
// This adapter is read-only by construction; it does not install a write port.
const repository = Object.freeze({ owner:'irideas', name:'product-agent-team-book', project:13 })
const query = 'query Native($owner:String!,$repo:String!,$number:Int!,$project:Int!){repository(owner:$owner,name:$repo){planningStatuses(first:50){nodes{id name}totalCount pageInfo{hasNextPage endCursor}} issue(number:$number){id url updatedAt state stateReason closedAt status{id name} viewerCanSetStatus projectItems(first:50){totalCount pageInfo{hasNextPage endCursor}nodes{id isArchived project{id number owner{... on User{login} ... on Organization{login}}} fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue{optionId name field{... on ProjectV2SingleSelectField{id name}}}}}} timelineItems(first:50,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT,CLOSED_EVENT]){totalCount pageInfo{hasNextPage endCursor}nodes{__typename ... on ProjectV2ItemStatusChangedEvent{id createdAt actor{login} wasAutomated} ... on ClosedEvent{id createdAt actor{login}}}}}} user(login:$owner){projectV2(number:$project){id number closed field(name:"Status"){... on ProjectV2SingleSelectField{id name options{id name}}} workflows(first:50){totalCount pageInfo{hasNextPage endCursor}nodes{id name enabled updatedAt}}}}}'
const issueFields = 'id,number,url,state,stateReason,updatedAt,closedAt,projectItems'
const goodNumber = x => Number.isSafeInteger(x) && x > 0
const nonempty = x => typeof x === 'string' && x.length > 0
const complete = c => c && Array.isArray(c.nodes) && Number.isSafeInteger(c.totalCount) &&
  c.totalCount === c.nodes.length && c.pageInfo?.hasNextPage === false &&
  c.nodes.every(x=>nonempty(x?.id)) && new Set(c.nodes.map(x=>x.id)).size===c.nodes.length
const same = (a,b) => JSON.stringify(a)===JSON.stringify(b)
const unknown = reason => ({close:'REFUSED', readiness:'UNKNOWN', reason,
  nativeMutationAvailable:false, dependentRelease:false, automatic:'UNKNOWN'})

function readGh(args) {
  const r = spawnSync('gh',args,{encoding:'utf8',windowsHide:true,timeout:30000,
    maxBuffer:1024*1024, shell:false})
  if (r.error || r.status !== 0 || r.signal) throw new Error('native-read-unavailable')
  return parseStrictJson(r.stdout)
}
function issueArgs(number) {
  return ['issue','view',String(number),'-R',repository.owner+'/'+repository.name,'--json',issueFields]
}
function queryArgs(number) {
  return ['api','graphql','-f','query='+query,'-f','owner='+repository.owner,
    '-f','repo='+repository.name,'-F','number='+number,'-F','project='+repository.project]
}

// A finite target read, not a full board or authority resolver. Incomplete or
// contradictory pagination/versions are unknown, never evidence of absence.
export function interpretReadOnly(number, first, raw, last) {
  if (!goodNumber(number) || !raw || raw.errors?.length || !raw.data) return unknown('native-query-incomplete')
  const repo=raw.data.repository, i=repo?.issue, p=raw.data.user?.projectV2
  if (!i || !p || !complete(repo.planningStatuses) || !complete(i.projectItems) ||
      !complete(i.timelineItems) || !complete(p.workflows) || !same(first,last))
    return unknown('native-coverage-or-version-unresolved')
  const expectedUrl='https://github.com/'+repository.owner+'/'+repository.name+'/issues/'+number
  if (first?.number!==number || first.id!==i.id || i.url!==expectedUrl ||
      first.url!==i.url || first.updatedAt!==i.updatedAt || first.state!==i.state ||
      first.closedAt!==i.closedAt || (first.stateReason||null)!==(i.stateReason||null) ||
      p.number!==repository.project || p.closed!==false ||
      !nonempty(p.id) || !nonempty(p.field?.id) || p.field.name!=='Status' ||
      !Array.isArray(p.field.options) || !nonempty(i.status?.id) ||
      typeof i.viewerCanSetStatus!=='boolean') return unknown('native-target-or-version-mismatch')
  const items = i.projectItems.nodes.filter(x=>x.project?.id===p.id && x.isArchived===false)
  // Multiple rows even on the same project cannot be treated as unique.
  if (items.length!==1 || i.projectItems.nodes.some(x=>x.project?.id===p.id && typeof x.isArchived!=='boolean'))
    return unknown('unique-project-item-unresolved')
  const item=items[0], value=item.fieldValueByName
  const match=(xs,name)=>xs.filter(x=>x?.name===name)
  const statuses=repo.planningStatuses.nodes, options=p.field.options
  const issueDone=match(statuses,'Done'), projectDone=match(options,'Done')
  const actualStatus=match(statuses,i.status.name), actualOption=match(options,value?.name)
  const cliOptions=Array.isArray(first.projectItems)?first.projectItems.filter(x=>x?.status?.optionId===value?.optionId && x?.status?.name===value?.name):[]
  if (!nonempty(value?.optionId) || !nonempty(value?.name) || value.field?.id!==p.field.id ||
      item.project.number!==p.number || item.project.owner?.login!==repository.owner ||
      cliOptions.length!==1 || issueDone.length!==1 || projectDone.length!==1 ||
      !nonempty(projectDone[0].id) || actualStatus.length!==1 || actualStatus[0].id!==i.status.id ||
      actualOption.length!==1 || actualOption[0].id!==value.optionId ||
      new Set(options.map(x=>x.id)).size!==options.length || !options.every(x=>nonempty(x.id)&&nonempty(x.name)))
    return unknown('status-mapping-unresolved')
  const workflows=p.workflows.nodes
  if (!workflows.every(x=>nonempty(x.name)&&typeof x.enabled==='boolean'&&nonempty(x.updatedAt)))
    return unknown('workflow-coverage-unresolved')
  const events=i.timelineItems.nodes
  if (!events.every(e=>nonempty(e.createdAt) && ['ClosedEvent','ProjectV2ItemStatusChangedEvent'].includes(e.__typename) &&
      (e.__typename!=='ProjectV2ItemStatusChangedEvent'||typeof e.wasAutomated==='boolean')))
    return unknown('event-coverage-unresolved')
  const flagConflict=events.filter(e=>e.actor?.login==='github-project-automation'&&e.wasAutomated===false).length
  // Configuration lacks the workflow's concrete triggering filter. Even a
  // complete list and empty history do not prove no auto for this transition.
  return {
    close:'REFUSED',readiness:'UNKNOWN',reason:'no-authorized-current-contract-evaluation-and-overall-decision-provider',
    nativeMutationAvailable:false,dependentRelease:false,
    observedAt:new Date().toISOString(),
    target:{number,issue:i.id,project:p.id,item:item.id,field:p.field.id},
    issue:{updatedAt:i.updatedAt,state:i.state,stateReason:i.stateReason,closedAt:i.closedAt,
      status:i.status,viewerCanSetStatus:i.viewerCanSetStatus,doneStatusId:issueDone[0].id},
    project:{status:value.name,optionId:value.optionId,doneOptionId:projectDone[0].id},
    coverage:{issueProjectItems:i.projectItems.totalCount,planningStatuses:statuses.length,
      selectedEvents:events.length,workflows:workflows.length,completeForSelectedQueries:true,
      fullBusinessRelationsVerified:false,workflowTriggerFiltersVisible:false},
    automation:{assessment:'UNKNOWN',enabled:workflows.filter(w=>w.enabled).map(w=>w.name),
      eventActorFlagConflicts:flagConflict,automaticAbsenceProven:false},
    automatic:'UNKNOWN',
    // Describes protocol only, not an executable mutation or permission.
    possibleRoute:['independent-current-preconditions','issue-planning-status-first',
      'independent-readback','wait-or-authorized-exact-project-repair','independent-postcheck']
  }
}

/** read is an injected test seam ONLY, fixed read commands are chosen here. */
export function diagnoseNativeClose(number, read = readGh) {
  if (!goodNumber(number)) return unknown('explicit-issue-number-required')
  try {
    const first=read(issueArgs(number)), raw=read(queryArgs(number)), last=read(issueArgs(number))
    return interpretReadOnly(number,first,raw,last)
  } catch { return unknown('native-read-unavailable') }
}


// Expanded readiness observations are separate from the adopted earlier
// metadata-only command. Body text is never printed or used as a contract
// version. Relationship presence/counts are read only on the authorized
// native issue; nonzero relationships need distinct legal coverage, not
// automatic dereference of other (possibly protected) issues.
const readinessRoute=Object.freeze({provider:'book-native-readiness-provider',
  sourceIdentity:'github:book-project-native',sourceVersion:'native-readiness-v1'})
const readinessQuery = query
  .replace('query Native(', 'query NativeReadiness(')
  .replace('id url updatedAt state stateReason closedAt status{id name} viewerCanSetStatus',
    'id url updatedAt lastEditedAt body state stateReason closedAt status{id name} viewerCanSetStatus parent{__typename} subIssues(first:1){totalCount} blockedBy(first:1){totalCount} blocking(first:1){totalCount} relatesTo(first:1){totalCount}')
  .replace('nodes{id isArchived project{id number','nodes{id isArchived updatedAt project{id number')
const digest=value=>createHash('sha256').update(value).digest('hex')
const canonicalInstant=x=>typeof x==='string'&&Number.isFinite(Date.parse(x))?new Date(x).toISOString():null
const readinessQueryArgs=number=>['api','graphql','-f','query='+readinessQuery,'-f','owner='+repository.owner,
  '-f','repo='+repository.name,'-F','number='+number,'-F','project='+repository.project]
const unavailable=reason=>({complete:false,readiness:'UNKNOWN',reason,readOnly:true,nativeMutationAvailable:false})

const nativeAccessValid=(a,target,at)=>a&&a.channel==='native'&&a.provider===readinessRoute.provider&&
  a.purpose==='inspect-close-readiness'&&a.action==='read-bound-source'&&a.verdict==='ALLOW'&&a.effective===true&&
  a.capability==='authorized-content'&&['whole-work','native-body-observation'].includes(a.sourceScope)&&
  a.sourceIdentity===readinessRoute.sourceIdentity&&a.sourceVersion===readinessRoute.sourceVersion&&
  ['source','permission','accessReceipt','revision'].every(k=>nonempty(a[k]))&&
  same(a.binding?.target,target)&&nonempty(a.binding?.work)&&nonempty(a.binding?.actor)&&
  ['current','historical'].includes(a.binding.mode)&&a.binding.scope==='whole-work'&&
  (a.binding.mode==='current'?a.binding.asOf===null:canonicalInstant(a.binding.asOf)!==null)&&
  Date.parse(a.validFrom)<=at&&at<Date.parse(a.validUntil)

/**
 * This read-only transport seam is for an actual trusted composition root.
 * No live body-fetching GH transport is installed by default; raw flags and
 * a boolean callback cannot obtain content. An externally installed transport
 * must be authorized separately and re-resolve the exact access receipt on
 * each actual read. Raw JS with ambient process permissions is not sandboxed.
 */
export async function observeNativeReadiness(target,{read,access,resolveAccess}={}){
  if(!target||!goodNumber(target.number)||!nonempty(target.issue)||!nonempty(target.project)||
      typeof read!=='function'||typeof resolveAccess!=='function'||
      !nativeAccessValid(access,target,Date.now()))return unavailable('trusted-native-target-access-unresolved')
  async function step(args,kind){
    const fresh=await resolveAccess({binding:access.binding,channel:'native',provider:readinessRoute.provider,
      purpose:'inspect-close-readiness',action:'read-bound-source'})
    if(!nativeAccessValid(fresh,target,Date.now())||!same(fresh,access))throw new Error('native-access-unresolved')
    return await read(args)
  }
  try{
    const first=await step(issueArgs(target.number),'identity-and-status')
    if(first?.id!==target.issue||first.number!==target.number)return unavailable('native-identity-before-content-mismatch')
    const raw=await step(readinessQueryArgs(target.number),'contract-and-row-observation')
    if(raw?.errors?.length||raw?.data?.repository?.issue?.id!==target.issue||
        raw?.data?.user?.projectV2?.id!==target.project)
      return unavailable('native-contract-or-project-unresolved')
    const raw2=await step(readinessQueryArgs(target.number),'contract-and-row-reobservation')
    const last=await step(issueArgs(target.number),'identity-and-status-reobservation')
    if(!same(raw,raw2))return unavailable('native-contract-row-or-relation-drift')
    const base=interpretReadOnly(target.number,first,raw,last)
    if(base.coverage?.completeForSelectedQueries!==true||base.target.issue!==target.issue||
      base.target.project!==target.project)return unavailable('native-coverage-or-version-unresolved')
    const i=raw.data.repository.issue,p=raw.data.user.projectV2
    const row=i.projectItems.nodes.find(x=>x.id===base.target.item)
    const updatedAt=canonicalInstant(i.updatedAt),rowUpdatedAt=canonicalInstant(row?.updatedAt)
    const lastEditedAt=i.lastEditedAt===null?null:canonicalInstant(i.lastEditedAt)
    if(typeof i.body!=='string'||!updatedAt||!rowUpdatedAt||
      (i.lastEditedAt!==null&&!lastEditedAt))return unavailable('native-body-or-row-version-unresolved')
    const counts=Object.fromEntries(['subIssues','blockedBy','blocking','relatesTo'].map(k=>[k,i[k]?.totalCount]))
    if(!Object.values(counts).every(x=>Number.isSafeInteger(x)&&x>=0)||
      !(i.parent===null||i.parent?.__typename==='Issue'))
      return unavailable('native-relation-count-coverage-unresolved')
    const relation={parentPresent:i.parent!==null,...counts}
    const relationshipCoverage=!relation.parentPresent&&Object.values(counts).every(x=>x===0)
    // No body text or arbitrary linked target is returned. These hashes bind
    // actual observations, not facts of professional acceptance or authorization.
    const body=Buffer.from(i.body,'utf8')
    return {
      complete:true,readiness:'UNKNOWN',reason:'native-observation-only-independent-provider-required',
      sourceIdentity:readinessRoute.sourceIdentity,sourceVersion:readinessRoute.sourceVersion,
      observedAt:new Date().toISOString(),
      target:base.target,
      issue:{...base.issue,status:base.issue.status.name,statusId:base.issue.status.id,updatedAt,lastEditedAt,bodySha256:digest(body),bodyBytes:body.length},
      project:{...base.project,updatedAt:rowUpdatedAt},
      coverage:{uniqueActiveRow:true,statusMapping:true,selectedEvents:true,workflows:true,
        beforeAfterMatch:true,relationships:relationshipCoverage,
        relationCounts:relation,workflowTriggerFiltersVisible:false,
        fullBusinessRelationsVerified:false},
      relationDigest:digest(JSON.stringify(relation)),
      eventDigest:digest(JSON.stringify(i.timelineItems)),
      workflowDigest:digest(JSON.stringify(p.workflows)),
      mappingDigest:digest(JSON.stringify({statuses:raw.data.repository.planningStatuses,field:p.field})),
      automation:base.automation,automatic:'UNKNOWN',readOnly:true,nativeMutationAvailable:false
    }
  }catch{return unavailable('native-read-or-access-unavailable')}
}

/** Bind actual project transport to the trusted per-read access resolver.
 * The actual independent C/D/F ports are supplied by the composition root,
 * not by CLI flags, unsigned documents, or an unverified source envelope.
 */
export function createProjectReadiness({resolveAccess,ports,read}){
  // The fixed project route is not a real permission provider. A composition
  // root that does not have an externally authorized content transport cannot
  // acquire it from a callback claiming ALLOW or from the old metadata path.
  const native=typeof read==='function'?{...readinessRoute,async read({binding,access}){
    return observeNativeReadiness(binding.target,{read,access,resolveAccess})
  }}:undefined
  return createCloseReadiness({resolveAccess,ports:{C:ports?.C,D:ports?.D,F:ports?.F,native}})
}

function cli(args) {
  if (args.length===1 && args[0]==='--help') {
    console.log('Usage: node scripts/product-development-close-work.mjs --read-only --issue NUMBER')
    console.log('Explicit current access authority is required BEFORE use. No mutation or business closure permission is available.')
    console.log('Readiness requires a trusted configured source/access composition; CLI flags do not install that authority.')
    return 0
  }
  if(args[0]==='--readiness'){
    console.log(JSON.stringify(unknown('trusted-readiness-source-composition-unavailable')));return 3
  }
  if (args.length!==3 || args[0]!=='--read-only' || args[1]!=='--issue' ||
      !/^[1-9][0-9]{0,9}$/.test(args[2])) {
    console.log(JSON.stringify(unknown('invalid-read-only-arguments'))); return 3
  }
  console.log(JSON.stringify(diagnoseNativeClose(Number(args[2]))))
  return 3
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  process.exitCode=cli(process.argv.slice(2))
