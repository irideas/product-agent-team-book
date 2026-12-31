import { spawnSync } from 'node:child_process'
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

function cli(args) {
  if (args.length===1 && args[0]==='--help') {
    console.log('Usage: node scripts/product-development-close-work.mjs --read-only --issue NUMBER')
    console.log('Explicit current access authority is required BEFORE use. No mutation or business closure permission is available.')
    return 0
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
