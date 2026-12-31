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
  nativeMutationAvailable:false,dependentRelease:false,requestedVersionPresent:false,contractVersionKnown:false,...extra})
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
const comparable=e=>{const {observedAt,...x}=e;return x}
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
      if(!second.native||!equal(nativeComparable(first.native),nativeComparable(second.native))||
          !equal(first.access,second.access)||!equal(first.missing,second.missing))
        return unknown('authority-or-native-observation-drift',{requestedVersionPresent,contractVersionKnown,
          priorObserved:{native:nativeSummary(first.native),sources:sourceRecords(first,r)},
          laterObserved:second.native?{native:nativeSummary(second.native),sources:sourceRecords(second,r)}:null})
      const n=second.native, diagnostic={native:nativeSummary(n)}
      const records=sourceRecords(second,r)
      const context={...diagnostic,sources:records,missingSources:second.missing,
        requestedVersionPresent,contractVersionKnown,nativeNecessaryCoverage:nativeFull(n)}
      for(const channel of ['C','D','F']){
        if(Boolean(first[channel])!==Boolean(second[channel])||
            first[channel]&&!equal(comparable(first[channel]),comparable(second[channel])))
          return unknown('professional-authority-observation-drift',{affectedSource:channel,...context})
      }
      const c=second.C,d=second.D,f=second.F
      const full=k=>records.find(v=>v.channel===k)?.full===true
      if(r.mode==='historical'){
        return unknown('historical-evidence-not-current',{historicalObservation:
          contractVersionKnown&&r.contract!==null&&records.every(x=>x.full)?'BOUND':'PARTIAL',observedAsOf:r.asOf,...context})
      }
      if(!c&&r.contract!==null)return unknown('current-contract-provider-unresolved',{...context})
      if(!contractVersionKnown)return unknown('true-contract-version-unresolved',{...context})
      if(r.contract===null)return unknown('requested-contract-version-unresolved',{...context})
      if(!c||!full('C'))return unknown('current-contract-provider-unresolved',{...context})
      if([d,f].some(x=>x&&x.authorityRevision!==c.authorityRevision))
        return unknown('professional-authority-revision-conflict',{...context})
      if(c.payload.contract?.nativeIssue!==r.target.issue||c.payload.contract?.nativeProject!==r.target.project)
        return unknown('contract-native-identity-unresolved',{...context})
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
        return result('DENIED',verdict.reason,{...context})
      const fs=c.payload.fulfilments, versions=c.payload.actualVersions
      if(!Array.isArray(fs)||!Array.isArray(versions))return unknown('actual-version-source-coverage-unresolved',{...context})
      for(let i=0;i<fs.length;i++){
        const x=fs[i];if(x?.state!=='PRESENT')continue
        const v=versions.filter(v=>v?.result===x.result), p=v[0]
        if(v.length!==1||!token(x.actual?.version)||!equal(p.binding,{work:r.work,contract:r.contract,scope:r.scope})||
          !equal(p.actual,x.actual)||p.scope!==x.scope||p.representationVersion!==x.actual.version||
          p.kind!==(x.actual.type==='Outcome'?'fixed-outcome-observation':'fixed-artifact-version')||
          !token(p.source)||!token(p.representationProof)||p.authorityRevision!==c.authorityRevision){
          return unknown(x.actual?.type==='Outcome'?'outcome-fixed-representation-unresolved':'artifact-fixed-representation-unresolved',
            {affectedResultIndex:i,...context})
        }
      }
      if(!dc||!fc){
        return unknown('independent-provider-coverage-unresolved',{...context})
      }
      const o=fc.payload.occupancy
      if(!plain(o)||!equal(o.binding,binding(r))||o.authorityRevision!==c.authorityRevision||
         !token(o.source)||!token(o.observationEvidence)||!['CLEAR','BUSY','UNKNOWN'].includes(o.state))
        return unknown('actual-occupancy-unresolved',{...context})
      if(verdict.status==='DENIED')return result('DENIED',verdict.reason,{...context})
      if(o.state==='BUSY')return result('DENIED','known-competing-maintainer-or-attempt',{...context})
      if(o.state!=='CLEAR')return unknown('actual-occupancy-unresolved',{...context})
      if(verdict.status!=='READY')return unknown(verdict.reason,{...context})
      if(!nativeFull(n))return unknown('native-necessary-coverage-unresolved',{...context})
      if(!readyNative(n))return result('DENIED','native-close-precondition-failed',{...context})
      return result('READY','same-current-authority-and-native-preconditions-observed',{
        ...context})
    }
  })
}
