import { assessClose } from './close-work.mjs'

/**
 * Close-work readiness, read-only. Trust boundary: ports and access resolver
 * are installed by a trusted composition root, not selected by a request or
 * deserialized from stdin. Source references/receipts are checked for binding
 * but this module cannot authenticate a service or grant permission itself.
 */
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype
const token=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:/@-]{0,255}$/.test(x)
const hash=x=>typeof x==='string'&&/^[0-9a-f]{64}$/.test(x)
const keys=(x,arr)=>plain(x)&&Object.keys(x).length===arr.length&&arr.every(k=>Object.hasOwn(x,k))
const canon=x=>Array.isArray(x)?x.map(canon):plain(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x
const equal=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b))
const copy=x=>JSON.parse(JSON.stringify(x))
const instant=x=>typeof x==='string'&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x
const result=(readiness,reason,extra={})=>({readiness,reason,readOnly:true,actionAuthorized:false,
  nativeMutationAvailable:false,dependentRelease:false,requestedVersionPresent:false,contractVersionKnown:false,
  diagnosticSchemaVersion:2,coverage:emptyCoverage(),...extra})
const unknown=(reason,extra)=>result('UNKNOWN',reason,extra)
const names=['native','C','D','F']
const payloadKeys={C:['contract','fulfilments','absenceObservations','actualVersions'],
  D:['evaluations','evaluationAuthorities','evidenceAccess'],
  F:['conditions','decision','authorization','occupancy']}
const reqKeys=['requestId','actor','work','contract','scope','mode','asOf','target']
const simpleKeys=['requestId','actor','work','contract','scope']
function validRequest(r){
  return keys(r,reqKeys)&&simpleKeys.filter(k=>k!=='contract').every(k=>token(r[k]))&&
    (r.contract===null||token(r.contract))&&r.scope==='whole-work'&&
    ['current','historical'].includes(r.mode)&&(r.mode==='current'?r.asOf===null:instant(r.asOf))&&
    keys(r.target,['number','issue','project'])&&Number.isSafeInteger(r.target.number)&&r.target.number>0&&
    safeAtom(r.target.issue)&&safeAtom(r.target.project)
}
function binding(r){return {requestId:r.requestId,actor:r.actor,work:r.work,contract:r.contract,
  scope:r.scope,mode:r.mode,asOf:r.asOf,target:r.target}}
function validAccess(a,r,channel,port,at){
  return plain(a)&&equal(a.binding,binding(r))&&a.channel===channel&&a.provider===port.provider&&
    a.purpose==='inspect-close-readiness'&&a.action==='read-bound-source'&&
    a.verdict==='ALLOW'&&a.effective===true&&token(a.source)&&token(a.permission)&&
    token(a.revision)&&token(a.accessReceipt)&&a.sourceIdentity===port.sourceIdentity&&a.sourceVersion===port.sourceVersion&&token(a.sourceScope)&&
    ['authorized-content','authorized-metadata'].includes(a.capability)&&
    // This particular port actually reads contract bodies/evaluation evidence;
    // metadata-only permission cannot authorize that content access.
    a.capability==='authorized-content'&&instant(a.validFrom)&&instant(a.validUntil)&&
    Date.parse(a.validFrom)<=at&&at<Date.parse(a.validUntil)
}
function nativeBasis(o){
  return {issue:o.target.issue,project:o.target.project,item:o.target.item,field:o.target.field,
    issueRevision:o.issue.updatedAt,lastEditedAt:o.issue.lastEditedAt,
    bodySha256:o.issue.bodySha256,rowRevision:o.project.updatedAt,optionId:o.project.optionId,
    relationDigest:o.relationDigest,eventDigest:o.eventDigest,workflowDigest:o.workflowDigest,mappingDigest:o.mappingDigest}
}
function validNative(o,r,a){
  return plain(o)&&o.complete===true&&o.sourceIdentity===a.sourceIdentity&&
    o.sourceVersion===a.sourceVersion&&plain(o.target)&&o.target.number===r.target.number&&
    o.target.issue===r.target.issue&&o.target.project===r.target.project&&safeAtom(o.target.item)&&safeAtom(o.target.field)&&
    plain(o.issue)&&instant(o.issue.updatedAt)&&
    (o.issue.lastEditedAt===null||instant(o.issue.lastEditedAt))&&hash(o.issue.bodySha256)&&
    Number.isSafeInteger(o.issue.bodyBytes)&&o.issue.bodyBytes>=0&&
    ['OPEN','CLOSED'].includes(o.issue.state)&&typeof o.issue.status==='string'&&
    typeof o.issue.viewerCanSetStatus==='boolean'&&plain(o.project)&&
    instant(o.project.updatedAt)&&safeAtom(o.project.optionId)&&typeof o.project.status==='string'&&
    plain(o.coverage)&&o.coverage.uniqueActiveRow===true&&typeof o.coverage.relationships==='boolean'&&
    typeof o.coverage.selectedEvents==='boolean'&&typeof o.coverage.workflows==='boolean'&&
    typeof o.coverage.statusMapping==='boolean'&&o.coverage.beforeAfterMatch===true&&hash(o.relationDigest)&&hash(o.eventDigest)&&
    hash(o.workflowDigest)&&hash(o.mappingDigest)
}
// An authorized read can yield a legitimate incomplete source. Its actual
// receipt and safe projection are kept distinct from whether it supports the
// whole current close obligation.
const safeAtom=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:@#-]{0,160}$/.test(x)
function validEnvelope(e,r,a,channel,start,end){
  return plain(e)&&e.channel===channel&&e.provider===a.provider&&equal(e.binding,binding(r))&&
    e.sourceIdentity===a.sourceIdentity&&e.sourceVersion===a.sourceVersion&&
    e.accessReceipt===a.accessReceipt&&e.accessRevision===a.revision&&
    token(e.sourceProof)&&token(e.coverageProof)&&token(e.acquisitionProof)&&
    typeof e.complete==='boolean'&&token(e.authorityRevision)&&instant(e.observedAt)&&
    Date.parse(e.observedAt)>=start&&Date.parse(e.observedAt)<=end&&
    Date.parse(a.validFrom)<=Date.parse(e.observedAt)&&Date.parse(e.observedAt)<Date.parse(a.validUntil)&&
    plain(e.payload)
}
const comparable=e=>{
  const {observedAt,...x}=e
  // A display-only grant or projection change is not a change in professional
  // applicability. It is compared separately, and never emits the private proof.
  if(e.channel==='C')delete x.applicabilityPresentations
  return x
}
const nativeComparable=o=>{const {observedAt,...x}=o;return x}
const coreRequest=r=>Object.fromEntries(simpleKeys.map(k=>[k,r[k]]))
const safeRefKeys=['type','namespace','objectId','version','locator','scope','use','asOf']
function safeSourceRef(e,r,a){
  const s=e.sourceRef
  if(!keys(s,safeRefKeys)||!['type','namespace','objectId','locator','scope'].every(k=>safeAtom(s[k]))||
      !(s.version===null||safeAtom(s.version))||s.scope!==a.sourceScope||
      !['current','historical'].includes(s.use)||(s.use==='current'?s.asOf!==null:!instant(s.asOf)))return null
  // Whitelist explicit display references only. Never copy unrecognized fields
  // or arbitrary provider payload/body/diagnostic strings to the output.
  return Object.fromEntries(safeRefKeys.map(k=>[k,s[k]]))
}
function sourceApplicability(e,r,a){
  const s=safeSourceRef(e,r,a), p=e.applicability
  if(!s||s.version===null||s.version!==e.sourceVersion||s.use!==r.mode||s.asOf!==r.asOf||
      !plain(p)||p.verdict!=='APPLICABLE'||p.scope!==s.scope||p.use!==r.mode||p.asOf!==r.asOf||
      p.sourceIdentity!==e.sourceIdentity||p.sourceVersion!==e.sourceVersion||p.locator!==s.locator||
      !safeAtom(p.decisionRef)||!safeAtom(p.authoritySourceRef)||!instant(p.effectiveFrom)||
      !(p.effectiveUntil===null||instant(p.effectiveUntil)))return false
  const useAt=Date.parse(r.mode==='historical'?r.asOf:e.observedAt)
  return Date.parse(p.effectiveFrom)<=useAt&&(p.effectiveUntil===null||useAt<Date.parse(p.effectiveUntil))
}
// An actual independently read C contract-version reference is distinct from
// the request token, the source document's version and the native body hash.
// It binds the true source to the same professional fixed contract and actual
// applicable authority. It does not add a second authority service.
function actualContractVersion(e,r,a,n){
  if(!e||e.channel!=='C'||!sourceApplicability(e,r,a))return null
  const s=safeSourceRef(e,r,a), c=e.payload.contract, v=e.contractVersionRef, p=e.applicability
  if(s?.scope!==r.scope||!plain(c)||!plain(c.binding)||!token(c.binding.contract)||
      c.binding.work!==r.work||c.binding.scope!==r.scope||c.effective!==true||
      (r.contract!==null&&r.contract!==c.binding.contract)||
      c.nativeIssue!==n.target.issue||c.nativeProject!==n.target.project||!token(c.source)||
      !plain(v)||v.type!=='ContractVersion'||v.version!==c.binding.contract||v.work!==r.work||v.scope!==r.scope||
      v.source!==c.source||v.sourceIdentity!==e.sourceIdentity||v.sourceVersion!==e.sourceVersion||v.locator!==s.locator||
      v.authorityRevision!==e.authorityRevision||v.decisionRef!==p.decisionRef||v.authoritySourceRef!==p.authoritySourceRef||
      v.use!==r.mode||v.asOf!==r.asOf||!token(v.evidence))return null
  return {work:r.work,scope:r.scope,version:c.binding.contract,source:c.source,
    sourceIdentity:e.sourceIdentity,sourceVersion:e.sourceVersion,locator:s.locator,
    authorityRevision:e.authorityRevision,decisionRef:p.decisionRef,authoritySourceRef:p.authoritySourceRef,
    effectiveFrom:p.effectiveFrom,effectiveUntil:p.effectiveUntil,use:r.mode,asOf:r.asOf,evidence:v.evidence}
}
function contractKnownAcross(first,second,r){
  if(!first?.C||!second?.C||!first.native||!second.native||
    !equal(first.access?.C,second.access?.C)||first.native.target.issue!==second.native.target.issue||
    first.native.target.project!==second.native.target.project||
    first.native.issue.bodySha256!==second.native.issue.bodySha256||
    first.native.issue.lastEditedAt!==second.native.issue.lastEditedAt)return false
  const a=actualContractVersion(first.C,r,first.access.C,first.native)
  const b=actualContractVersion(second.C,r,second.access.C,second.native)
  return a!==null&&b!==null&&equal(a,b)
}
const payloadMissing={
  C:{contract:'contract-version-and-expected-result-set',fulfilments:'actual-fulfilments',
    absenceObservations:'independent-absence-coverage',actualVersions:'actual-fixed-representation'},
  D:{evaluations:'independent-criterion-evaluations',evaluationAuthorities:'actual-evaluator-authority',
    evidenceAccess:'legally-obtained-sufficient-evidence'},
  F:{conditions:'necessary-condition-and-successor-coverage',decision:'actual-overall-decision',
    authorization:'actual-specific-action-permission',occupancy:'actual-maintainer-occupancy'}
}
// Diagnostic v2 does not replace the original assessor or create an authority source.
function emptyCoverage(reason='inventory-unconfirmed'){
  return {expectedSetKnown:false,expectedResults:[],evaluationRows:[],unassociatedPartialObservations:[],
    conditionRows:[],unassociatedConditions:[],conditionCoverageComplete:false,
    issues:[{reason}]}
}
const distinct=xs=>new Set(xs).size===xs.length
const nullableSafe=x=>x===null||safeAtom(x)
const factBinding=(x,b)=>plain(x)&&equal(x.binding,b)
const diagnosticKey=(result,criterion,obligation,scope)=>JSON.stringify([result,criterion,obligation,scope])
function issue(c,reason,where={}){
  const x={reason,...Object.fromEntries(Object.entries(where).filter(([k,v])=>
    ['result','criterion','conditionId','observationId'].includes(k)&&safeAtom(v)))}
  if(!c.issues.some(y=>equal(x,y)))c.issues.push(x)
}
function validInventory(round,r){
  const e=round?.C,a=round?.access?.C,n=round?.native
  if(!e||!a||!n||!actualContractVersion(e,r,a,n))return null
  const c=e.payload.contract,b=c.binding
  if(!keys(b,['work','contract','scope'])||c.nativeIssue!==n.target.issue||c.nativeProject!==n.target.project||
    !token(c.acceptance)||!Array.isArray(c.expected)||!c.expected.length||!Array.isArray(c.conditions))return null
  const inventoryKeys=['binding','sourceIdentity','sourceVersion','contractSource','authorityRevision','use','asOf','complete','coverageEvidence']
  const iv=e.inventoryCoverage
  if(Object.hasOwn(e,'inventoryCoverage')&&(!keys(iv,inventoryKeys)||!equal(iv.binding,b)||
    iv.sourceIdentity!==e.sourceIdentity||iv.sourceVersion!==e.sourceVersion||iv.contractSource!==c.source||
    iv.authorityRevision!==e.authorityRevision||iv.use!==r.mode||iv.asOf!==r.asOf||
    iv.complete!==true||!token(iv.coverageEvidence)))return null
  if(e.complete!==true&&!iv)return null
  for(const x of c.expected){
    const base=['id','necessity','scope','type','criteria','obligations']
    if(!plain(x)||!['REQUIRED','CONDITIONAL','OPTIONAL'].includes(x.necessity)||
       !keys(x,x.necessity==='CONDITIONAL'?[...base,'applies','applicabilityEvidence']:base)||
       !token(x.id)||!token(x.scope)||!['Artifact','Outcome'].includes(x.type)||
       !Array.isArray(x.criteria)||!x.criteria.length||!x.criteria.every(token)||!distinct(x.criteria)||
       !Array.isArray(x.obligations)||x.obligations.length!==x.criteria.length||
       !x.obligations.every(o=>keys(o,['criterion','obligation'])&&token(o.criterion)&&token(o.obligation))||
       !distinct(x.obligations.map(o=>o.criterion))||
       !x.criteria.every(k=>x.obligations.some(o=>o.criterion===k)))return null
    if(x.necessity==='CONDITIONAL'&&!((x.applies===null&&x.applicabilityEvidence===null)||
      (typeof x.applies==='boolean'&&token(x.applicabilityEvidence))))return null
  }
  if(!distinct(c.expected.map(x=>x.id))||!c.conditions.every(x=>
    keys(x,['id','kind'])&&token(x.id)&&['prerequisite','successor','exit','relation'].includes(x.kind))||
    !distinct(c.conditions.map(x=>x.id))||
    !['prerequisite','successor','exit','relation'].every(k=>c.conditions.some(x=>x.kind===k)))return null
  return {b,revision:e.authorityRevision,sourceIdentity:e.sourceIdentity,sourceVersion:e.sourceVersion,
    expected:c.expected,conditions:c.conditions,contractSource:c.source}
}
function inventorySafe(i){
  return i.expected.every(x=>safeAtom(x.id)&&safeAtom(x.scope)&&x.criteria.every(safeAtom)&&
    x.obligations.every(o=>safeAtom(o.criterion)&&safeAtom(o.obligation)))&&i.conditions.every(x=>safeAtom(x.id))
}
function applicabilityOf(x){
  if(x.necessity==='REQUIRED')return {required:true,applicable:'APPLICABLE'}
  if(x.necessity==='OPTIONAL')return {required:false,applicable:'UNKNOWN'}
  if(x.applies===true&&token(x.applicabilityEvidence))return {required:true,applicable:'APPLICABLE'}
  if(x.applies===false&&token(x.applicabilityEvidence))return {required:false,applicable:'NOT_APPLICABLE'}
  return {required:null,applicable:'UNKNOWN'}
}
const presentationKeys=['binding','audience','purpose','result','expectedScope','sourceIdentity','sourceVersion',
 'authorityRevision','applicabilityEvidence','projectionEvidence','locator','verdict','permissionSource',
 'permission','permissionRevision','permissionReceipt','validFrom','validUntil']
// Display isolation classifies fields by their role in each actual record
// type, not by the spelling of a field or the shape of its token. An identity
// role is not authorization to display it; the separate current presentation
// proof is still required. "limited" means evidence/receipt for an existing
// purpose, which must not be repurposed as the new display locator. Some such
// references have an independently permitted existing public projection.
const identityRole='identity',limitedRole='limited-token',limitedAtomRole='limited-safe-atom'
const roleRecord=(identity,limited=[],children={})=>({record:{
  ...Object.fromEntries(identity.map(k=>[k,identityRole])),
  ...Object.fromEntries(limited.map(k=>[k,limitedRole])),...children}})
const roleList=element=>({element})
const targetRoles=roleRecord(['number','work','issue','project','item','field'])
const bindingRoles=roleRecord(['requestId','actor','work','contract','scope','mode','asOf'],[],{target:targetRoles})
const actualRoles=roleRecord(['type','id','version','producer'],['provenance'])
const obligationRoles=roleRecord(['criterion','obligation'])
const readAccessRoles=roleRecord(['channel','provider','purpose','action','verdict','effective','sourceIdentity',
  'sourceVersion','sourceScope','capability','validFrom','validUntil'],
  ['source','permission','revision','accessReceipt'],{binding:bindingRoles})
const nativeBasisRoles=roleRecord(['work','issue','project','item','field','issueRevision','lastEditedAt','rowRevision','optionId'],
  ['bodySha256','relationDigest','eventDigest','workflowDigest','mappingDigest'],{target:targetRoles})
const nativeRoles=roleRecord(['complete','readiness','reason','sourceIdentity','sourceVersion','observedAt',
  'automatic','readOnly','nativeMutationAvailable'],['relationDigest','eventDigest','workflowDigest','mappingDigest'],{
  target:targetRoles,
  issue:roleRecord(['updatedAt','lastEditedAt','bodyBytes','state','status','statusId','viewerCanSetStatus','stateReason','closedAt','doneStatusId'],['bodySha256']),
  project:roleRecord(['updatedAt','optionId','status','doneOptionId']),
  coverage:roleRecord(['uniqueActiveRow','relationships','selectedEvents','workflows','statusMapping','beforeAfterMatch',
    'workflowTriggerFiltersVisible','fullBusinessRelationsVerified'],[],{
    relationCounts:roleRecord(['parentPresent','subIssues','blockedBy','blocking','relatesTo'])}),
  automation:roleRecord(['assessment','eventActorFlagConflicts','automaticAbsenceProven'],[],{enabled:roleList(identityRole)})
})
const sourceRefRoles=roleRecord(['type','namespace','objectId','version','locator','scope','use','asOf'])
const applicabilityRoles=roleRecord(['verdict','sourceIdentity','sourceVersion','locator','scope','use','asOf','effectiveFrom','effectiveUntil'],
  [],{decisionRef:limitedAtomRole,authoritySourceRef:limitedAtomRole})
const presentationRoles=roleRecord(['audience','purpose','result','expectedScope','sourceIdentity','sourceVersion','authorityRevision',
  'locator','verdict','validFrom','validUntil'],['applicabilityEvidence','projectionEvidence','permissionSource',
  'permission','permissionRevision','permissionReceipt'],{binding:bindingRoles})
const expectedRoles=roleRecord(['id','necessity','scope','type','applies'],['applicabilityEvidence'],
  {criteria:roleList(identityRole),obligations:roleList(obligationRoles)})
const contractRoles=roleRecord(['effective','acceptance','nativeIssue','nativeProject'],['source'],{
  binding:bindingRoles,expected:roleList(expectedRoles),conditions:roleList(roleRecord(['id','kind']))})
const fulfilmentRoles=roleRecord(['result','state','scope'],['evidence'],{binding:bindingRoles,actual:actualRoles})
const absenceRoles=roleRecord(['result','scope','resultType','state','complete','authorityRevision','observer','accessVerdict','effective'],
  ['evidence','source','accessAuthority','coverageEvidence'],{binding:bindingRoles,obligations:roleList(obligationRoles)})
const versionRoles=roleRecord(['result','scope','representationVersion','kind','authorityRevision'],
  ['source','representationProof'],{binding:bindingRoles,actual:actualRoles})
const contractVersionRoles=roleRecord(['type','work','scope','version','sourceIdentity','sourceVersion','locator','authorityRevision','use','asOf'],
  ['source','evidence'],{decisionRef:limitedAtomRole,authoritySourceRef:limitedAtomRole})
const inventoryRoles=roleRecord(['sourceIdentity','sourceVersion','authorityRevision','use','asOf','complete'],
  ['contractSource','coverageEvidence'],{binding:bindingRoles})
const evaluationRoles=roleRecord(['result','criterion','obligation','scope','reviewer','qualified','independent','judgement'],
  ['id','evidence','expectation','verification'],{binding:bindingRoles,actual:actualRoles})
const evaluationAuthorityRoles=roleRecord(['result','criterion','obligation','scope','reviewer','authorityRevision','action','verdict','effective'],
  ['finding','source','qualificationEvidence','independenceEvidence'],{binding:bindingRoles,actual:actualRoles})
const evidenceAccessRoles=roleRecord(['result','criterion','obligation','scope','reviewer','authorityRevision','action','verdict','effective','complete'],
  ['finding','source','coverageEvidence','acquisitionEvidence'],{binding:bindingRoles,actual:actualRoles,
    observed:roleRecord([],['evidence','expectation','verification'])})
const localRoles=roleRecord(['observationId','authorityRevision','result','criterion','obligation','expectedScope','scopeRelation',
  'sourceReportedJudgement','reviewer'],[],{
    scopeRelationEvidence:limitedAtomRole,sourceEvidenceLocator:limitedAtomRole,
    evaluationAuthorityLocator:limitedAtomRole,evidenceAccessLocator:limitedAtomRole,
    binding:bindingRoles,actualObject:roleRecord(['type','namespace','objectId','version','locator']),
    actualScope:roleRecord(['id','locator'])})
const conditionRoles=roleRecord(['id','kind','state'],['evidence'],{binding:bindingRoles})
const decisionRoles=roleRecord(['kind','acceptance','effective','decider','authorityVerified','verdict'],['source','id'],{
  binding:bindingRoles,findings:roleList(roleRecord(['result','criterion','obligation'],['finding'],{actual:actualRoles}))})
const authorizationRoles=roleRecord(['actor','action','effective','nativeIssue','nativeProject','exclusiveMaintainer','verdict'],
  ['decision','source'],{binding:bindingRoles})
const occupancyRoles=roleRecord(['state','authorityRevision'],['source','observationEvidence'],{binding:bindingRoles})
const payloadRoles={
  C:roleRecord([],[],{contract:contractRoles,fulfilments:roleList(fulfilmentRoles),absenceObservations:roleList(absenceRoles),
    actualVersions:roleList(versionRoles)}),
  D:roleRecord([],[],{evaluations:roleList(evaluationRoles),evaluationAuthorities:roleList(evaluationAuthorityRoles),
    evidenceAccess:roleList(evidenceAccessRoles)}),
  F:roleRecord([],[],{conditions:roleList(conditionRoles),decision:decisionRoles,authorization:authorizationRoles,occupancy:occupancyRoles})
}
const envelopeRoles=Object.fromEntries(['C','D','F'].map(channel=>[channel,roleRecord(
  ['channel','provider','sourceIdentity','sourceVersion','complete','authorityRevision','observedAt'],
  ['accessReceipt','accessRevision','sourceProof','coverageProof','acquisitionProof'],{
    binding:bindingRoles,nativeBasis:nativeBasisRoles,payload:payloadRoles[channel],sourceRef:sourceRefRoles,applicability:applicabilityRoles,
    ...(channel==='C'?{contractVersionRef:contractVersionRoles,inventoryCoverage:inventoryRoles,
      applicabilityPresentations:roleList(presentationRoles)}:channel==='D'?{partialObservations:roleList(localRoles)}:{})
  })]))
// Classify once per pair of legally acquired rounds, with a shared work bound.
// Unclassified extensions, malformed role values or oversized input leave
// this OPTIONAL display unknown. They never change professional decisions.
// No lookups, permission creation, raw payload echo, or external secrecy claim.
function projectionPrivacy(first,second){
  if(!first?.C?.applicabilityPresentations?.length||!second?.C?.applicabilityPresentations?.length)return null
  const limited=new Set()
  let budget=50000
  const walk=(value,role)=>{
    if(--budget<0)return false
    if(value===null||value===undefined)return true
    if(role===identityRole)return ['string','number','boolean'].includes(typeof value)
    if(role===limitedRole||role===limitedAtomRole){
      // The original record contract gives these roles different lexical
      // types. A legitimate SafeAtom may contain #; a private token may not.
      if(!(role===limitedAtomRole?safeAtom(value):token(value)))return false
      limited.add(value);return true
    }
    if(role.element)return Array.isArray(value)&&value.every(v=>walk(v,role.element))
    if(!plain(value))return false
    return Object.keys(value).every(k=>Object.hasOwn(role.record,k)&&walk(value[k],role.record[k]))
  }
  for(const round of [first,second]){
    if(!round?.native||!walk(round.native,nativeRoles))return null
    for(const k of names){
      if(round.access?.[k]&&!walk(round.access[k],readAccessRoles))return null
      if(k!=='native'&&round[k]&&!walk(round[k],envelopeRoles[k]))return null
    }
  }
  return limited
}
function presentation(round,r,x,at,privacy){
  const e=round?.C
  if(!e||!Array.isArray(e.applicabilityPresentations)||x.necessity!=='CONDITIONAL'||
     typeof x.applies!=='boolean'||!token(x.applicabilityEvidence))return null
  // Ambiguity fails closed. The private proof is never the displayed locator.
  const rows=e.applicabilityPresentations.filter(v=>v?.result===x.id)
  const v=rows[0]
  if(rows.length!==1||!keys(v,presentationKeys)||!equal(v.binding,binding(r))||v.audience!==r.actor||
    v.purpose!=='present-applicability-evidence-locator'||v.expectedScope!==x.scope||
    v.sourceIdentity!==e.sourceIdentity||v.sourceVersion!==e.sourceVersion||v.authorityRevision!==e.authorityRevision||
    v.applicabilityEvidence!==x.applicabilityEvidence||!token(v.projectionEvidence)||!safeAtom(v.locator)||
    !privacy||privacy.has(v.locator)||v.verdict!=='ALLOW'||
    !['permissionSource','permission','permissionRevision','permissionReceipt'].every(k=>token(v[k]))||
    !instant(v.validFrom)||!instant(v.validUntil)||
    Date.parse(v.validFrom)>Date.parse(e.observedAt)||Date.parse(e.observedAt)>=Date.parse(v.validUntil)||
    Date.parse(v.validFrom)>at||at>=Date.parse(v.validUntil))return null
  return v
}
function visibleApplicability(first,second,r,x,privacy,now=Date.now()){
  if(!privacy)return null
  const a=presentation(first,r,x,now,privacy),b=presentation(second,r,x,now,privacy)
  return a&&b&&equal(a,b)?b.locator:null
}
function actualResult(e,i,x){
  const none={state:'UNKNOWN',representationKnown:false,actual:null}
  if(!Array.isArray(e?.payload.fulfilments))return none
  const rows=e.payload.fulfilments.filter(f=>f?.result===x.id),f=rows[0]
  if(rows.length!==1||!factBinding(f,i.b)||f.scope!==x.scope||!token(f.evidence))return none
  if(f.state==='MISSING'){
    const os=Array.isArray(e.payload.absenceObservations)?e.payload.absenceObservations.filter(o=>o?.result===x.id):[]
    const o=os[0]
    if(os.length===1&&factBinding(o,i.b)&&o.scope===x.scope&&o.resultType===x.type&&equal(o.obligations,x.obligations)&&
      o.state==='MISSING'&&o.complete===true&&o.evidence===f.evidence&&o.authorityRevision===i.revision&&token(o.observer)&&
      token(o.source)&&token(o.accessAuthority)&&token(o.coverageEvidence)&&o.accessVerdict==='ALLOW'&&o.effective===true)
      return {state:'MISSING',representationKnown:false,actual:null}
    return none
  }
  const a=f.actual
  if(f.state!=='PRESENT'||!plain(a)||a.type!==x.type||!token(a.id)||!token(a.producer)||!token(a.provenance))return none
  const vs=Array.isArray(e.payload.actualVersions)?e.payload.actualVersions.filter(v=>v?.result===x.id):[]
  const v=vs[0], fixed=vs.length===1&&token(a.version)&&factBinding(v,i.b)&&equal(v.actual,a)&&v.scope===x.scope&&
    v.representationVersion===a.version&&v.kind===(a.type==='Outcome'?'fixed-outcome-observation':'fixed-artifact-version')&&
    token(v.source)&&token(v.representationProof)&&v.authorityRevision===i.revision
  return {state:'PRESENT',representationKnown:fixed===true,actual:a}
}
function sourceLocalUsable(round,r,channel,inventory){
  const e=round?.[channel],a=round?.access?.[channel],n=round?.native
  if(!e||!a||!n||!inventory||e.authorityRevision!==inventory.revision||!sourceApplicability(e,r,a))return false
  // The local report must not identify another native issue/project. Full native
  // relation coverage is independently meaningful for whole evaluation, not local binding.
  return plain(e.nativeBasis)&&e.nativeBasis.issue===n.target.issue&&e.nativeBasis.project===n.target.project
}
// The stable D-local obligation/source binding is independent of a complete
// native snapshot. Unknown basis fields are not contradictory identities.
// An explicit different Work or native target must never be associated.
function partialSourceUsable(round,r,inventory){
  const e=round?.D,a=round?.access?.D,n=round?.native
  if(!e||!a||!n||!inventory||e.authorityRevision!==inventory.revision||!sourceApplicability(e,r,a))return false
  const v=e.nativeBasis
  if(v===null||v===undefined)return true
  if(!plain(v))return false
  const agrees=(obj,k,expected)=>!Object.hasOwn(obj,k)||obj[k]===null||obj[k]===expected
  if(!agrees(v,'work',r.work)||!agrees(v,'issue',n.target.issue)||!agrees(v,'project',n.target.project))return false
  if(v.target!==null&&v.target!==undefined){
    if(!plain(v.target)||!agrees(v.target,'work',r.work)||!agrees(v.target,'issue',n.target.issue)||
      !agrees(v.target,'project',n.target.project)||!agrees(v.target,'number',n.target.number))return false
  }
  return true
}
function wholeEvaluation(round,r,i,x,o,a){
  const e=round.D, n=round.native, access=round.access?.D
  const und=(wholeCoverage='UNCONFIRMED',evalOK=false,authorityOK=false,accessOK=false)=>
    ({wholeJudgement:'UNKNOWN',wholeCoverage,evalOK,authorityOK,accessOK})
  if(!a.representationKnown||!sourceLocalUsable(round,r,'D',i)||safeSourceRef(e,r,access)?.scope!==r.scope||
    !equal(e.nativeBasis,nativeBasis(n))||!keys(e.payload,payloadKeys.D))return und()
  const rows=Array.isArray(e.payload.evaluations)?e.payload.evaluations.filter(v=>v?.result===x.id&&v.criterion===o.criterion):[]
  if(rows.length!==1)return und(rows.length>1?'CONFLICT':'MISSING')
  const v=rows[0]
  if(!factBinding(v,i.b)||v.scope!==x.scope||v.obligation!==o.obligation||!equal(v.actual,a.actual)||
    !token(v.id)||!token(v.reviewer)||v.reviewer===a.actual.producer||v.qualified!==true||v.independent!==true||
    !token(v.evidence)||!token(v.expectation)||!token(v.verification))return und()
  const rel=y=>y?.result===x.id&&y.criterion===o.criterion&&y.reviewer===v.reviewer
  const ar=Array.isArray(e.payload.evaluationAuthorities)?e.payload.evaluationAuthorities.filter(rel):[]
  const er=Array.isArray(e.payload.evidenceAccess)?e.payload.evidenceAccess.filter(rel):[]
  const exact=y=>factBinding(y,i.b)&&y.scope===x.scope&&y.obligation===o.obligation&&
    equal(y.actual,a.actual)&&y.finding===v.id&&y.authorityRevision===i.revision
  const q=ar[0],j=er[0]
  const authorityOK=ar.length===1&&exact(q)&&q.action==='evaluate-result'&&q.verdict==='ALLOW'&&
    q.effective===true&&token(q.source)&&token(q.qualificationEvidence)&&token(q.independenceEvidence)
  const accessOK=er.length===1&&exact(j)&&j.action==='obtain-evaluation-evidence'&&j.verdict==='ALLOW'&&
    j.effective===true&&j.complete===true&&token(j.source)&&token(j.coverageEvidence)&&token(j.acquisitionEvidence)&&
    equal(j.observed,{evidence:v.evidence,expectation:v.expectation,verification:v.verification})
  if(!authorityOK||!accessOK)return und(ar.length>1||er.length>1?'CONFLICT':'UNCONFIRMED',true,authorityOK,accessOK)
  return {wholeJudgement:['SATISFIED','FAILED'].includes(v.judgement)?v.judgement:'UNKNOWN',
    wholeCoverage:'MATCHED',evalOK:true,authorityOK:true,accessOK:true}
}
const partialKeys=['observationId','binding','authorityRevision','result','criterion','obligation','expectedScope',
 'actualObject','actualScope','scopeRelation','scopeRelationEvidence','sourceReportedJudgement','sourceEvidenceLocator',
 'reviewer','evaluationAuthorityLocator','evidenceAccessLocator']
function partialShape(v,r,e){
  const b=v?.binding,ob=v?.actualObject,sc=v?.actualScope
  return keys(v,partialKeys)&&keys(b,['work','contract','scope'])&&b.work===r.work&&
    b.scope===r.scope&&token(b.contract)&&(r.contract===null||b.contract===r.contract)&&
    v.authorityRevision===e.authorityRevision&&
    ['observationId','result','criterion','obligation','expectedScope','sourceEvidenceLocator'].every(k=>safeAtom(v[k]))&&
    keys(ob,['type','namespace','objectId','version','locator'])&&['Artifact','Outcome','Evidence'].includes(ob.type)&&
    ['namespace','objectId','locator'].every(k=>safeAtom(ob[k]))&&nullableSafe(ob.version)&&
    keys(sc,['id','locator'])&&nullableSafe(sc.id)&&safeAtom(sc.locator)&&
    ['PARTIAL','UNKNOWN'].includes(v.scopeRelation)&&nullableSafe(v.scopeRelationEvidence)&&
    (v.scopeRelation!=='PARTIAL'||safeAtom(v.scopeRelationEvidence))&&
    ['SATISFIED','FAILED','UNKNOWN'].includes(v.sourceReportedJudgement)&&
    ['reviewer','evaluationAuthorityLocator','evidenceAccessLocator'].every(k=>nullableSafe(v[k]))
}
function partialProjection(v,status){
  const fields=['observationId','actualObject','actualScope','scopeRelation','scopeRelationEvidence','sourceReportedJudgement',
    'sourceEvidenceLocator','reviewer','evaluationAuthorityLocator','evidenceAccessLocator']
  return {...Object.fromEntries(fields.map(k=>[k,v[k]])),bindingStatus:status,
    localEvidenceReferenceStatus:status==='CONFLICT'?'CONFLICT':
      v.evaluationAuthorityLocator!==null&&v.evidenceAccessLocator!==null?'REFERENCED':'UNCONFIRMED'}
}
const partialTarget=v=>JSON.stringify(canon([v.binding,v.result,v.criterion,v.obligation,v.expectedScope,v.actualObject,v.actualScope]))
function collectPartial(round,r,i,c){
  const e=round.D, matched=new Map()
  if(!e||!Object.hasOwn(e,'partialObservations'))return matched
  if(!Array.isArray(e.partialObservations)){issue(c,'invalid-partial-observation');return matched}
  // Only a safe, legally observed D source may carry locatable public reports.
  if(!safeSourceRef(e,r,round.access.D)){issue(c,'unsafe-projection');return matched}
  const rows=[]
  for(const v of e.partialObservations){
    if(!partialShape(v,r,e)){issue(c,'invalid-partial-observation');continue}
    rows.push(v)
  }
  const duplicate=new Set(), conflicts=new Set()
  for(let a=0;a<rows.length;a++)for(let b=a+1;b<rows.length;b++){
    const x=rows[a],y=rows[b]
    const sameId=x.observationId===y.observationId, sameTarget=partialTarget(x)===partialTarget(y)
    const {observationId:ix,...xx}=x,{observationId:iy,...yy}=y
    if((sameId&&equal(x,y))||(sameTarget&&equal(xx,yy))){duplicate.add(b);issue(c,'duplicate-partial-observation',{observationId:y.observationId})}
    else if(sameId||(sameTarget&&x.sourceReportedJudgement!==y.sourceReportedJudgement)){
      conflicts.add(a);conflicts.add(b);issue(c,'conflicting-partial-observation',{observationId:x.observationId})
    }
  }
  for(let a=0;a<rows.length;a++){
    if(duplicate.has(a)&&!conflicts.has(a))continue
    const v=rows[a], x=i?.expected.find(x=>x.id===v.result&&x.scope===v.expectedScope),
      o=x?.obligations.find(o=>o.criterion===v.criterion&&o.obligation===v.obligation)
    const isbound=!!(i&&equal(v.binding,i.b)&&x&&o&&partialSourceUsable(round,r,i))
    const status=conflicts.has(a)?'CONFLICT':isbound?'MATCHED':'UNCONFIRMED'
    const out=partialProjection(v,status)
    if(status==='MATCHED'){
      const key=diagnosticKey(v.result,v.criterion,v.obligation,v.expectedScope)
      if(!matched.has(key))matched.set(key,[])
      matched.get(key).push(out)
    }else{
      c.unassociatedPartialObservations.push({result:v.result,criterion:v.criterion,obligation:v.obligation,
        expectedScope:v.expectedScope,...out})
      if(status!=='CONFLICT')issue(c,'unassociated-partial-observation',{observationId:v.observationId})
    }
  }
  return matched
}
const conditionState=x=>['SATISFIED','FAILED','NOT_APPLICABLE','UNKNOWN'].includes(x)
function collectConditions(round,r,i,c){
  const e=round.F,list=Array.isArray(e?.payload.conditions)?e.payload.conditions:null
  const hasSafeSource=!!(e&&safeSourceRef(e,r,round.access.F))
  const canReport=v=>hasSafeSource&&plain(v)&&plain(v.binding)&&v.binding.work===r.work&&
    v.binding.scope===r.scope&&token(v.binding.contract)&&(r.contract===null||v.binding.contract===r.contract)&&
    safeAtom(v.id)&&['prerequisite','successor','exit','relation'].includes(v.kind)&&conditionState(v.state)
  const report=(v,state)=>({id:v.id,kind:v.kind,sourceReportedState:v.state,structuralCoverage:state,
    evidenceLocator:safeAtom(v.evidence)?v.evidence:null})
  if(!i){
    if(list)for(const v of list)if(canReport(v))
      c.unassociatedConditions.push(report(v,'UNCONFIRMED'))
    return
  }
  const used=new Set()
  for(const x of i.conditions){
    const candidates=list?.filter(v=>v?.id===x.id)??[], v=candidates[0]
    const base={id:x.id,kind:x.kind,sourceReportedState:null,structuralCoverage:'UNCONFIRMED',evidenceLocator:null}
    if(candidates.length===0){
      if(hasSafeSource&&list)base.structuralCoverage='MISSING'
      c.conditionRows.push(base);continue
    }
    if(candidates.length>1){
      base.structuralCoverage='CONFLICT';issue(c,'condition-conflict',{conditionId:x.id})
      for(const q of candidates)if(canReport(q)){used.add(q);c.unassociatedConditions.push(report(q,'CONFLICT'))}
      c.conditionRows.push(base);continue
    }
    if(canReport(v)&&equal(v.binding,i.b)&&v.kind===x.kind){
      used.add(v)
      const matched=sourceLocalUsable(round,r,'F',i)&&equal(e.nativeBasis,nativeBasis(round.native))&&token(v.evidence)&&safeAtom(v.evidence)
      c.conditionRows.push(report(v,matched?'MATCHED':'UNCONFIRMED'))
      if(!safeAtom(v.evidence)&&token(v.evidence))issue(c,'unsafe-projection',{conditionId:x.id})
    }else c.conditionRows.push(base)
  }
  if(list)for(const v of list)if(!used.has(v)&&canReport(v))c.unassociatedConditions.push(report(v,'UNCONFIRMED'))
  c.conditionCoverageComplete=c.conditionRows.length===i.conditions.length&&c.conditionRows.every(x=>x.structuralCoverage==='MATCHED')
  if(!c.conditionCoverageComplete)issue(c,'condition-coverage-incomplete')
}
function diagnoseCoverage(round,r,i,first=null,second=null,privacy=null,reason='inventory-unconfirmed'){
  const c=emptyCoverage(reason)
  let dMissing={evaluations:true,authorities:true,evidence:true}
  if(!round?.native)return {coverage:c,dMissing}
  if(i&&!inventorySafe(i)){i=null;issue(c,'unsafe-projection')}
  if(i){c.expectedSetKnown=true;c.issues=[];dMissing={evaluations:false,authorities:false,evidence:false}}
  const partial=collectPartial(round,r,i,c)
  collectConditions(round,r,i,c)
  if(!i)return {coverage:c,dMissing}
  for(const x of i.expected){
    const applicable=applicabilityOf(x), a=actualResult(round.C,i,x)
    c.expectedResults.push({result:x.id,type:x.type,necessity:x.necessity,expectedScope:x.scope,...applicable,
      applicabilityEvidenceLocator:first&&second?visibleApplicability(first,second,r,x,privacy):null,
      fulfilmentState:a.state,representationKnown:a.representationKnown})
    for(const o of x.obligations){
      let whole
      if(applicable.required===false)whole={wholeJudgement:x.necessity==='OPTIONAL'?null:'NOT_APPLICABLE',
        wholeCoverage:'NOT_REQUIRED',evalOK:true,authorityOK:true,accessOK:true}
      else if(applicable.required===null)whole={wholeJudgement:'UNKNOWN',wholeCoverage:'UNCONFIRMED',evalOK:false,authorityOK:false,accessOK:false}
      else whole=wholeEvaluation(round,r,i,x,o,a)
      dMissing.evaluations||=!whole.evalOK;dMissing.authorities||=!whole.authorityOK;dMissing.evidence||=!whole.accessOK
      c.evaluationRows.push({result:x.id,criterion:o.criterion,obligation:o.obligation,expectedScope:x.scope,
        required:applicable.required,wholeJudgement:whole.wholeJudgement,wholeCoverage:whole.wholeCoverage,
        partialObservations:partial.get(diagnosticKey(x.id,o.criterion,o.obligation,x.scope))??[]})
    }
  }
  return {coverage:c,dMissing}
}
function addCoverageMissing(records,diagnostic){
  const {coverage:c,dMissing:d}=diagnostic
  return records.map(s=>{
    if(!s.observed)return s
    const missing=[...s.missing]
    if(s.channel==='C'&&!c.expectedSetKnown)missing.push('complete-expected-result-set')
    if(s.channel==='D'){
      if(d.evaluations)missing.push('independent-criterion-evaluations')
      if(d.authorities)missing.push('actual-evaluator-authority')
      if(d.evidence)missing.push('legally-obtained-sufficient-evidence')
    }
    if(s.channel==='F'&&!c.conditionCoverageComplete)missing.push('necessary-condition-and-successor-coverage')
    return {...s,missing:[...new Set(missing)],full:missing.length===0}
  })
}
function stableInventory(first,second,r,known){
  if(!known)return null
  const a=validInventory(first,r),b=validInventory(second,r)
  return a&&b&&equal(a,b)?b:null
}
function driftSnapshot(round,r,i,first,second,privacy){
  if(!round?.native)return null
  const d=diagnoseCoverage(round,r,i,first,second,privacy,'observation-drift')
  issue(d.coverage,'observation-drift')
  if(!d.coverage.expectedSetKnown)issue(d.coverage,'inventory-unconfirmed')
  return {native:nativeSummary(round.native),sources:addCoverageMissing(sourceRecords(round,r),d),coverage:d.coverage}
}
function driftCoverage(){
  const c=emptyCoverage('observation-drift');issue(c,'inventory-unconfirmed');return c
}
function sourceDetails(e,r,a,n){
  const s=safeSourceRef(e,r,a), applicable=sourceApplicability(e,r,a)
  const scoped=s?.scope===r.scope, sameNative=equal(e.nativeBasis,nativeBasis(n))
  const missing=Object.entries(payloadMissing[e.channel]).filter(([k])=>e.payload[k]===null||e.payload[k]===undefined)
    .map(([,v])=>v)
  if(e.channel==='C'&&!actualContractVersion(e,r,a,n))missing.push('true-contract-version')
  if(e.channel==='C'&&(!Array.isArray(e.payload.contract?.expected)||!e.payload.contract.expected.length))
    missing.push('complete-expected-result-set')
  if(!applicable)missing.push('source-adoption-applicability')
  if(!scoped)missing.push('whole-work-source-scope')
  if(!sameNative)missing.push('same-native-observation-binding')
  if(!e.complete)missing.push('whole-source-coverage')
  if(!keys(e.payload,payloadKeys[e.channel]))missing.push('professional-payload-shape-or-coverage')
  const contractBound=e.channel!=='C'||(r.contract!==null&&equal(e.payload.contract?.binding,
    {work:r.work,contract:r.contract,scope:r.scope})&&e.payload.contract?.nativeIssue===r.target.issue&&
    e.payload.contract?.nativeProject===r.target.project)
  if(!contractBound)missing.push('current-contract-native-binding')
  return {channel:e.channel,sourceRef:s,provider:safeAtom(e.provider)?e.provider:null,
    observedAt:e.observedAt,observed:true,scope:s?.scope??null,
    evidenceReferences:{source:safeAtom(e.sourceProof)?e.sourceProof:null,
      coverage:safeAtom(e.coverageProof)?e.coverageProof:null,acquisition:safeAtom(e.acquisitionProof)?e.acquisitionProof:null},
    applicability:applicable?{decisionRef:e.applicability.decisionRef,authoritySourceRef:e.applicability.authoritySourceRef,
      effectiveFrom:e.applicability.effectiveFrom,effectiveUntil:e.applicability.effectiveUntil,use:e.applicability.use,asOf:e.applicability.asOf}:null,
    coverage:{sourceComplete:e.complete,wholeScope:scoped,sameNativeBasis:sameNative,applicabilityProven:applicable,
      actualAccessChecked:true},missing:[...new Set(missing)],full:missing.length===0}
}
function sourceRecords(round,r){
  return ['C','D','F'].map(k=>round[k]?sourceDetails(round[k],r,round.access[k],round.native):
    {channel:k,observed:false,sourceRef:null,scope:null,coverage:{actualAccessAuthorized:false},
      missing:[round.missing[k]??'trusted-source-port-unavailable',...Object.values(payloadMissing[k])]})
}
const readyNative=n=>n.issue.state==='OPEN'&&n.issue.status==='In review'&&n.project.status==='In review'&&
  n.issue.closedAt===null&&n.issue.stateReason===null&&n.issue.viewerCanSetStatus===true
const nativeFull=n=>n.coverage.uniqueActiveRow===true&&n.coverage.relationships===true&&
  n.coverage.selectedEvents===true&&n.coverage.workflows===true&&n.coverage.statusMapping===true&&
  n.coverage.beforeAfterMatch===true
const knownStatus=x=>['Draft','Backlog','Todo','In progress','In review','Done','Not planned','Duplicate'].includes(x)?x:'UNKNOWN'
const knownReason=x=>x===null?null:['COMPLETED','NOT_PLANNED','DUPLICATE','REOPENED'].includes(x)?x:'UNKNOWN'
const safeTime=x=>x===null?null:typeof x==='string'&&Number.isFinite(Date.parse(x))?new Date(x).toISOString():null
const pickKnown=(o,names)=>Object.fromEntries(names.filter(k=>typeof o?.[k]==='boolean').map(k=>[k,o[k]]))
function nativeSummary(n) {
  const r=n.coverage.relationCounts
  const relationCounts={}
  if(typeof r?.parentPresent==='boolean')relationCounts.parentPresent=r.parentPresent
  for(const k of ['subIssues','blockedBy','blocking','relatesTo'])
    if(Number.isSafeInteger(r?.[k])&&r[k]>=0)relationCounts[k]=r[k]
  return {target:{number:n.target.number,issue:n.target.issue,project:n.target.project,item:n.target.item,field:n.target.field},
    issue:{updatedAt:n.issue.updatedAt,lastEditedAt:n.issue.lastEditedAt,bodySha256:n.issue.bodySha256,
      bodyBytes:n.issue.bodyBytes,state:n.issue.state,status:knownStatus(n.issue.status),
      stateReason:knownReason(n.issue.stateReason),closedAt:safeTime(n.issue.closedAt),
      viewerCanSetStatus:n.issue.viewerCanSetStatus},
    project:{updatedAt:n.project.updatedAt,status:knownStatus(n.project.status),optionId:n.project.optionId},
    coverage:{...pickKnown(n.coverage,['uniqueActiveRow','relationships','selectedEvents','workflows',
      'statusMapping','beforeAfterMatch','workflowTriggerFiltersVisible','fullBusinessRelationsVerified']),
      relationCounts},automatic:'UNKNOWN'}
}

// The caller supplies only a stable request. No port receives a caller's
// asserted ALLOW or opaque facts. Actual read authorization is revalidated
// before each port call and independently again afterwards.
export function createCloseReadiness({ resolveAccess, ports }){
  if(typeof resolveAccess!=='function'||!plain(ports))throw new TypeError('trusted-readiness-composition-required')
  const configured={}
  for(const channel of names){
    const p=ports[channel]
    if(p!==undefined){
      if(!plain(p)||!token(p.provider)||!token(p.sourceIdentity)||!token(p.sourceVersion)||typeof p.read!=='function')throw new TypeError('invalid-trusted-port')
      configured[channel]={provider:p.provider,sourceIdentity:p.sourceIdentity,sourceVersion:p.sourceVersion,read:p.read}
    }
  }
  const providers=['C','D','F'].filter(k=>configured[k]).map(k=>configured[k].provider)
  if(new Set(providers).size!==providers.length)throw new TypeError('independent-professional-providers-required')
  async function read(r,channel,native){
    const port=configured[channel]
    if(!port)return {unknown:'trusted-source-port-unavailable'}
    const at=Date.now()
    let a
    try {a=copy(await resolveAccess(copy({binding:binding(r),channel,provider:port.provider,
      purpose:'inspect-close-readiness',action:'read-bound-source'})))}
    catch {return {unknown:'source-access-unresolved'}}
    if(!validAccess(a,r,channel,port,at)||!validAccess(a,r,channel,port,Date.now()))
      return {unknown:'source-access-denied-or-unresolved'}
    const start=Date.now()
    let value
    try {value=copy(await port.read(copy({binding:binding(r),access:a})))}
    catch{return {unknown:'source-observation-unavailable'}}
    const end=Date.now()
    let a2
    try {a2=copy(await resolveAccess(copy({binding:binding(r),channel,provider:port.provider,
      purpose:'inspect-close-readiness',action:'read-bound-source'})))}
    catch{return {unknown:'post-read-access-unresolved'}}
    if(!validAccess(a2,r,channel,port,Date.now())||!equal(a,a2))
      return {unknown:'source-access-drift'}
    if(channel==='native'){
      if(!validNative(value,r,a)||!instant(value.observedAt)||Date.parse(value.observedAt)<start||
        Date.parse(value.observedAt)>end)return {unknown:'native-observation-unbound-or-incomplete'}
    }else if(!validEnvelope(value,r,a,channel,start,end)){
      return {unknown:'professional-source-unbound-or-incomplete'}
    }
    return {value,access:a}
  }
  async function round(r){
    const n=await read(r,'native')
    if(n.unknown)return {missing:n.unknown,channel:'native'}
    const got={native:n.value,access:{native:n.access},missing:{}}
    // Stable Work/native identity is known and each independent source has
    // its own actual access check. Unknown contract version or incomplete
    // native relationship coverage does not erase legally observed partials.
    for(const channel of ['C','D','F']){
      const s=await read(r,channel,got.native)
      if(s.unknown)got.missing[channel]=s.unknown
      else {got[channel]=s.value;got.access[channel]=s.access}
    }
    return got
  }
  return Object.freeze({
    async inspect(input){
      if(!validRequest(input))return unknown('invalid-readiness-request')
      const r=copy(input), requestedVersionPresent=r.contract!==null
      if(r.mode==='historical'&&Date.parse(r.asOf)>Date.now())return unknown('future-historical-reference',{requestedVersionPresent})
      const first=await round(r)
      if(!first.native)return unknown(first.missing,{affectedSource:first.channel,requestedVersionPresent})

      const second=await round(r),contractVersionKnown=contractKnownAcross(first,second,r)
      const inventory=stableInventory(first,second,r,contractVersionKnown)
      const privacy=projectionPrivacy(first,second)
      // At response construction recheck current display time, including any
      // independently retained prior/later snapshot. Never revive a hidden
      // locator or modify the already adjudicated professional result here.
      const finalDisplay=out=>{
        const at=Date.now()
        for(const coverage of [out.coverage,out.priorObserved?.coverage,out.laterObserved?.coverage]){
          for(const row of coverage?.expectedResults??[]){
            if(row.applicabilityEvidenceLocator===null)continue
            const x=inventory?.expected.find(v=>v.id===row.result&&v.scope===row.expectedScope)
            row.applicabilityEvidenceLocator=x?visibleApplicability(first,second,r,x,privacy,at):null
          }
        }
        return out
      }
      const decidedUnknown=(reason,extra)=>finalDisplay(unknown(reason,extra))
      const decided=(state,reason,extra)=>finalDisplay(result(state,reason,extra))
      const snapshots=()=>({priorObserved:driftSnapshot(first,r,inventory,first,second,privacy),
        laterObserved:driftSnapshot(second,r,inventory,first,second,privacy)})
      if(!second.native||!equal(nativeComparable(first.native),nativeComparable(second.native))||
          !equal(first.access,second.access)||!equal(first.missing,second.missing))
        return decidedUnknown('authority-or-native-observation-drift',{requestedVersionPresent,contractVersionKnown,
          coverage:driftCoverage(),...snapshots()})
      const n=second.native, diagnostic={native:nativeSummary(n)}
      const rawRecords=sourceRecords(second,r)
      const inspected=diagnoseCoverage(second,r,inventory,first,second,privacy)
      const records=addCoverageMissing(rawRecords,inspected)
      const context={...diagnostic,sources:records,missingSources:second.missing,
        requestedVersionPresent,contractVersionKnown,nativeNecessaryCoverage:nativeFull(n),coverage:inspected.coverage}
      for(const channel of ['C','D','F']){
        if(Boolean(first[channel])!==Boolean(second[channel])||
            first[channel]&&!equal(comparable(first[channel]),comparable(second[channel])))
          return decidedUnknown('professional-authority-observation-drift',{affectedSource:channel,...context,
            coverage:driftCoverage(),...snapshots()})
      }
      const c=second.C,d=second.D,f=second.F
      // Decision uses the original complete-source and independent assessor
      // preconditions, not the diagnostic completeness or display outcome.
      const full=k=>rawRecords.find(v=>v.channel===k)?.full===true
      if(r.mode==='historical'){
        return decidedUnknown('historical-evidence-not-current',{historicalObservation:
          contractVersionKnown&&r.contract!==null&&rawRecords.every(x=>x.full)?'BOUND':'PARTIAL',observedAsOf:r.asOf,...context})
      }
      if(!c&&r.contract!==null)return decidedUnknown('current-contract-provider-unresolved',{...context})
      if(!contractVersionKnown)return decidedUnknown('true-contract-version-unresolved',{...context})
      if(r.contract===null)return decidedUnknown('requested-contract-version-unresolved',{...context})
      if(!c||!full('C'))return decidedUnknown('current-contract-provider-unresolved',{...context})
      if([d,f].some(x=>x&&x.authorityRevision!==c.authorityRevision))
        return decidedUnknown('professional-authority-revision-conflict',{...context})
      if(c.payload.contract?.nativeIssue!==r.target.issue||c.payload.contract?.nativeProject!==r.target.project)
        return decidedUnknown('contract-native-identity-unresolved',{...context})
      // A full verified current C absence may reject even when D/F or native
      // relation coverage remains partial. No invented empty source denotes
      // absence. Only the existing assessor's proven absence verdict qualifies.
      const dc=full('D')?d:null,fc=full('F')?f:null
      const facts={complete:true,binding:{work:r.work,contract:r.contract,scope:r.scope},
        revision:c.authorityRevision,...c.payload,...(dc?.payload??{
          evaluations:[],evaluationAuthorities:[],evidenceAccess:[]}),
        conditions:fc?.payload.conditions??[],decision:fc?.payload.decision??null,
        authorization:fc?.payload.authorization??null}
      const verdict=assessClose(coreRequest(r),facts)
      if(verdict.status==='DENIED'&&verdict.reason==='required-result-known-missing')
        return decided('DENIED',verdict.reason,{...context})
      const fs=c.payload.fulfilments, versions=c.payload.actualVersions
      if(!Array.isArray(fs)||!Array.isArray(versions))return decidedUnknown('actual-version-source-coverage-unresolved',{...context})
      for(let i=0;i<fs.length;i++){
        const x=fs[i];if(x?.state!=='PRESENT')continue
        const v=versions.filter(v=>v?.result===x.result), p=v[0]
        if(v.length!==1||!token(x.actual?.version)||!equal(p.binding,{work:r.work,contract:r.contract,scope:r.scope})||
          !equal(p.actual,x.actual)||p.scope!==x.scope||p.representationVersion!==x.actual.version||
          p.kind!==(x.actual.type==='Outcome'?'fixed-outcome-observation':'fixed-artifact-version')||
          !token(p.source)||!token(p.representationProof)||p.authorityRevision!==c.authorityRevision){
          return decidedUnknown(x.actual?.type==='Outcome'?'outcome-fixed-representation-unresolved':'artifact-fixed-representation-unresolved',
            {affectedResultIndex:i,...context})
        }
      }
      if(!dc||!fc){
        return decidedUnknown('independent-provider-coverage-unresolved',{...context})
      }
      const o=fc.payload.occupancy
      if(!plain(o)||!equal(o.binding,binding(r))||o.authorityRevision!==c.authorityRevision||
         !token(o.source)||!token(o.observationEvidence)||!['CLEAR','BUSY','UNKNOWN'].includes(o.state))
        return decidedUnknown('actual-occupancy-unresolved',{...context})
      if(verdict.status==='DENIED')return decided('DENIED',verdict.reason,{...context})
      if(o.state==='BUSY')return decided('DENIED','known-competing-maintainer-or-attempt',{...context})
      if(o.state!=='CLEAR')return decidedUnknown('actual-occupancy-unresolved',{...context})
      if(verdict.status!=='READY')return decidedUnknown(verdict.reason,{...context})
      if(!nativeFull(n))return decidedUnknown('native-necessary-coverage-unresolved',{...context})
      if(!readyNative(n))return decided('DENIED','native-close-precondition-failed',{...context})
      return decided('READY','same-current-authority-and-native-preconditions-observed',{
        ...context})
    }
  })
}
