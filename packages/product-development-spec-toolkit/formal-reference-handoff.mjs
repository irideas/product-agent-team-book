import { randomUUID, createHash } from 'node:crypto'
import { parseStrictJson, INPUT_LIMIT } from './index.mjs'

// Only a trusted composition root may install ports and the independent
// ledger. No platform write endpoint, permission service or generic shell
// is installed here. All output other than identifiers is a closed vocabulary.
const keys = s => s.split(' ')
const token = x => typeof x === 'string' && /^[A-Za-z0-9][A-Za-z0-9_.:@/-]{0,255}$/.test(x)
const ref = x => typeof x === 'string' && x.length > 0 && x.length <= 4096 && x.isWellFormed() && !/[\u0000-\u001f\u007f]/.test(x)
const hash = x => typeof x === 'string' && /^[a-f0-9]{64}$/.test(x)
const seq = x => Number.isSafeInteger(x) && x >= 0
const time = x => typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString() === x
const nullable = (x, fn) => x === null || fn(x)
const one = (x, ...xs) => xs.includes(x)
const purpose = x => one(x, 'before-formal-handoff','before-formal-authority-use')
const sha = b => createHash('sha256').update(b).digest('hex')
const no = (reason='scope-source-or-identity-unconfirmed', status='UNKNOWN') => { throw new Stop(reason,status) }
class Stop extends Error { constructor(reason,status) { super(reason); this.reason=reason;this.status=status } }
function clean(v, depth=0, budget={n:500000,bytes:INPUT_LIMIT}) {
  if (--budget.n<0 || depth>80) no()
  if(typeof v==='string'&&(budget.bytes-=Buffer.byteLength(v,'utf8'))<0)no()
  if (v===null || typeof v==='boolean' || typeof v==='string' && v.isWellFormed() || typeof v==='number'&&Number.isFinite(v)) return v
  if (typeof v!=='object'||!v) no()
  if (Array.isArray(v)) {
    if (Object.getPrototypeOf(v)!==Array.prototype || Object.keys(v).length!==v.length || Reflect.ownKeys(v).length!==v.length+1) no()
    return Array.from({length:v.length},(_,i)=> { const d=Object.getOwnPropertyDescriptor(v,String(i));if(!d||!('value' in d))no();return clean(d.value,depth+1,budget) })
  }
  if (![Object.prototype,null].includes(Object.getPrototypeOf(v))) no()
  const out=Object.create(null)
  if (Reflect.ownKeys(v).some(k=>typeof k!=='string')) no()
  for(const k of Object.keys(v).sort()){
    const d=Object.getOwnPropertyDescriptor(v,k)
    if((budget.bytes-=Buffer.byteLength(k,'utf8'))<0)no()
    if(!d||!('value' in d)||one(k,'__proto__','prototype','constructor')) no()
    out[k]=clean(d.value,depth+1,budget)
  }
  if (Reflect.ownKeys(v).length!==Object.keys(v).length) no()
  return out
}
const canonical = x => JSON.stringify(clean(x))
const digest = x => sha(Buffer.from(canonical(x),'utf8'))
const same = (a,b) => canonical(a)===canonical(b)
function shape(x, required, optional=[]) {
  if (!x||typeof x!=='object'||Array.isArray(x)||
    !required.every(k=>Object.hasOwn(x,k))||!Object.keys(x).every(k=>required.includes(k)||optional.includes(k))) no()
  return x
}
const require = (ok,reason,status) => {if(!ok) no(reason,status)}
const sourceRef = x => {shape(x,keys('pageId reference'));return ref(x.pageId)&&ref(x.reference)}
const candidate = x => {shape(x,keys('sourceRef version bytes sha256'));return sourceRef(x.sourceRef)&&token(x.version)&&seq(x.bytes)&&hash(x.sha256)}
const target = x => {shape(x,keys('pageId streamKind blockId expectedHash throughSequence'));return ref(x.pageId)&&x.streamKind==='content'&&ref(x.blockId)&&ref(x.expectedHash)&&nullable(x.throughSequence,seq)}
const block = x => ({pageId:x.pageId,streamKind:x.streamKind,blockId:x.blockId})
const base = x => {shape(x,keys('pageId streamKind blockId'));return ref(x.pageId)&&x.streamKind==='content'&&ref(x.blockId)}
function request(x) {
  x = typeof x==='string'||x instanceof Uint8Array ? parseStrictJson(x) : clean(x)
  shape(x,keys('requestId actor work contract scope purpose candidate target'))
  require(['requestId','actor','work','contract','scope'].every(k=>token(x[k]))&&purpose(x.purpose)&&candidate(x.candidate)&&target(x.target),'invalid-or-conflicting-request','DENIED')
  return x
}
const result = (B,status,reason,{attempted=false,attribution='NONE',observed=false,scope=null}={}) => ({
  requestId:B?.requestId??null,status,reason,attempted,operationAttribution:attribution,
  observationComplete:observed,dependentRelease:false,actionAuthorized:false,
  professionalAcceptance:false,workClosed:false,authorityAdopted:false,scopeId:scope,safeReceiptRef:null
})
function lintBinding(x){shape(x,keys('head profileIdentity projectKey profileId profileVersion ruleId ruleVersion domainId scopeId checker'));shape(x.checker,keys('id version'));require(Object.entries(x).filter(([k])=>k!=='checker').every(([,v])=>token(v))&&token(x.checker.id)&&token(x.checker.version),'diagnostic-unconfirmed');return x}
const sourceFields=keys('binding sourceRef version byteSize sha256 contentBase64 representation complete observedAt acquisitionReceipt sourceProof')
const extraExpected=keys('basis formedBy independentEvidence coverageEvidence authorityKey scope purpose effectiveFrom effectiveUntil')
const extraCandidate=keys('producer fixedIdentityEvidence coverageEvidence')
const accessFields=keys('binding resource action verdict permissionSource permission revision receipt validFrom validUntil capability')
const authorityFields=keys('binding sourceRef version authorityKey authorityUse scope effectiveFrom effectiveUntil decisionRef authorityEvidence complete observedAt')
const decisionFields=keys('binding sourceRef version decisionId decider evaluator evaluationRef evaluationAuthorityEvidence evidenceAccessProof decisionAuthorityEvidence decision evaluatedCandidate acceptedTarget authorityKey scope purpose actualIndependentEvaluationEvidence independentBlockScopeEvidence dependency effectiveFrom effectiveUntil observedAt')
const displayFields=keys('binding sourceRef sourceVersion authorityKey candidate targetPageId streamKind blockId audience permissionAudience purpose routeKind reference version sha256 scope trigger fixedRepresentationEvidence displayEvidence effectiveFrom effectiveUntil observedAt')
const targetFields=keys('binding pageId streamKind blockId kind hash markdown throughSequence selectionComplete completeBlock blockIndex pageBlockCount previousBlockId nextBlockId neighborCoverage metadataProof observedAt')
const sortedFacts=x=>[...x].sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0)
const without=(x,...omit)=>Object.fromEntries(Object.entries(x).filter(([k])=>!omit.includes(k)))
function sourceStable(x) {return digest(without(x,'observedAt','acquisitionReceipt'))}
function accessStable(x) {return digest(without(x,'receipt'))}
function strictBase64(s) {
  require(typeof s==='string'&&s.length<=Math.ceil(INPUT_LIMIT/3)*4+4)
  const b=Buffer.from(s,'base64');require(b.length<=INPUT_LIMIT&&b.toString('base64')===s,'candidate-mismatch','DENIED');return b
}
function sourceBytes(x, extra) {
  shape(x,[...sourceFields,...extra])
  require(sourceRef(x.sourceRef)&&token(x.version)&&seq(x.byteSize)&&hash(x.sha256)&&x.representation==='source'&&x.complete===true&&ref(x.acquisitionReceipt)&&ref(x.sourceProof))
  const bytes=strictBase64(x.contentBase64);require(bytes.length===x.byteSize&&sha(bytes)===x.sha256,'candidate-mismatch','DENIED')
  require(!(bytes.length>=3&&bytes[0]===239&&bytes[1]===187&&bytes[2]===191),'candidate-mismatch','DENIED')
  try {return parseStrictJson(bytes)} catch {no('candidate-mismatch','DENIED')}
}
function displayMarkdown(x) {
  const r=x.reference
  require(typeof r==='string'&&/^[\x21-\x7e]+$/.test(r)&&!/[\"'\x60<>()\[\]\\]/.test(r),'display-representation-unconfirmed')
  if(x.routeKind==='confirmed-existing-attachment') require(/^library-file:[A-Za-z0-9_.:-]+$/.test(r),'display-representation-unconfirmed')
  else require(x.routeKind==='confirmed-fixed-page-anchor'&&/^https:\/\/chatgpt\.com\/space\/[A-Za-z0-9_.:/~-]+(?:#[A-Za-z0-9_.:/~-]+)?$/.test(r),'display-representation-unconfirmed')
  return '正式引用：[固定原件]('+r+')；版本：'+String.fromCharCode(96)+x.version+String.fromCharCode(96)+'；SHA-256：'+String.fromCharCode(96)+x.sha256+String.fromCharCode(96)+'；作用域：'+String.fromCharCode(96)+x.scope+String.fromCharCode(96)+'；用途：'+String.fromCharCode(96)+x.trigger+String.fromCharCode(96)+'。'
}
function acceptedOld(s,B) {
  // Exact existing one-segment reference representation, containing the
  // same declared role/scope. A different fixed version/reference is normal.
  const tick=String.fromCharCode(96)
  const parts=s.split('；')
  if(parts.length!==5||!parts[0].startsWith('正式引用：[固定原件](')||!parts[0].endsWith(')'))return false
  const r=parts[0].slice('正式引用：[固定原件]('.length,-1)
  const v=parts[1].slice(('版本：'+tick).length,-1)
  const h=parts[2].slice(('SHA-256：'+tick).length,-1)
  if(!token(v)||!hash(h))return false
  try{return displayMarkdown({routeKind:r.startsWith('library-file:')?'confirmed-existing-attachment':'confirmed-fixed-page-anchor',reference:r,version:v,sha256:h,scope:B.scope,trigger:B.purpose})===s}
  catch{return false}
}
function validateTarget(x,B,now) {
  shape(x,targetFields)
  require(same(x.binding,B)&&same(block(x),block(B.target))&&x.kind==='markdown'&&ref(x.hash)&&typeof x.markdown==='string'&&x.markdown.length<=INPUT_LIMIT&&x.markdown.isWellFormed()&&x.selectionComplete===true&&x.completeBlock===true&&nullable(x.throughSequence,seq)&&nullable(x.blockIndex,seq)&&nullable(x.pageBlockCount,seq)&&nullable(x.previousBlockId,ref)&&nullable(x.nextBlockId,ref)&&one(x.neighborCoverage,'authorized-observed','not-required')&&nullable(x.metadataProof,ref)&&time(x.observedAt)&&x.observedAt<=now,'target-guard-mismatch')
  require(x.blockIndex===null||x.pageBlockCount===null||x.blockIndex<x.pageBlockCount,'target-guard-mismatch')
  return x
}
function stableTarget(a,b) {return same(without(a,'observedAt'),without(b,'observedAt'))}
function sameBlockGuard(a,b){return same(without(a,'observedAt','throughSequence'),without(b,'observedAt','throughSequence'))}
function freezeData(x){if(x&&typeof x==='object'){for(const v of Object.values(x))freezeData(v);Object.freeze(x)}return x}
function lintMatched(r,B,stdin,identity,now) {
  shape(r,keys('binding invocationId head profileIdentity inputSha256 exit signal processError stdoutBase64 stderrBase64 startedAt observedAt'))
  const config=lintBinding(identity)
  require(same(r.binding,B)&&token(r.invocationId)&&r.head===identity.head&&r.profileIdentity===identity.profileIdentity&&r.inputSha256===sha(stdin)&&time(r.startedAt)&&time(r.observedAt)&&r.startedAt<=r.observedAt&&r.observedAt<=now&&r.signal===null&&r.processError===null,'diagnostic-unconfirmed')
  require(strictBase64(r.stderrBase64).length===0,'diagnostic-unconfirmed')
  let out; try{out=parseStrictJson(strictBase64(r.stdoutBase64))}catch{no('diagnostic-unconfirmed')}
  require(out.code===r.exit&&out.businessPermission===false&&out.professionalSemantics==='not-evaluated'&&out.coverage==='declared-independent-inputs-only'&&out.schemaVersion===1&&out.projectKey===config.projectKey&&out.profileId===config.profileId&&out.profileVersion===config.profileVersion&&out.trigger===B.purpose,'diagnostic-unconfirmed')
  const c=out.checks
  require(Array.isArray(c)&&c.length===1,'diagnostic-unconfirmed')
  const row=c[0]
  require(row.ruleId===config.ruleId&&row.ruleVersion===config.ruleVersion&&row.domainId===config.domainId&&row.scopeId===config.scopeId&&same(row.checker,config.checker)&&row.code===r.exit&&Array.isArray(row.findings),'diagnostic-unconfirmed')
  if(r.exit===2&&out.mechanical==='different'&&row.mechanical==='different'&&row.findings.some(f=>f.code===2))no('relation-difference','DENIED')
  require(r.exit===0&&out.mechanical==='matched'&&row.mechanical==='matched'&&row.findings.every(f=>f.code===0),'diagnostic-unconfirmed')
}
const terminal = new Set(['DENIED','NO_CHANGE','OBSERVED'])
// Only native dispatch evidence, independent observed effects and current
// readback can establish terminal. A valid request alone cannot.
export function createFormalReferenceHandoff({routes,resolveAccess,ports,ledger,clock}) {
  const completed=new Map()
  const fixedLintIdentity=ports.lintIdentity?clean(ports.lintIdentity):null
  const calls=new Map()
  const holds=new Map()
  function localKey(t){return canonical(block(t))}
  const call = async (name,...args) => {
    require(typeof ports[name]==='function')
    return clean(await ports[name](...args))
  }
  async function handoff(input) {
    let B
    try{B=request(input); require(routes.work===B.work&&routes.contract===B.contract&&routes.scope===B.scope&&['expectedSource','authoritySource','decisionSource','displaySource'].every(k=>sourceRef(routes[k]))&&token(routes.observerRoute)&&token(routes.resultStoreRoute)&&!same(routes.expectedSource,B.candidate.sourceRef),'invalid-or-conflicting-request','DENIED')}
    catch{return result(null,'DENIED','invalid-or-conflicting-request')}
    const rd=digest(B),tk=localKey(B.target)
    if(calls.has(B.requestId)&&calls.get(B.requestId)!==rd)return result(B,'DENIED','invalid-or-conflicting-request')
    if(holds.has(tk))return result(B,'UNKNOWN','overlap-held')
    let reservation
    try {reservation=clean(ledger.reserve({requestId:B.requestId,requestDigest:rd,targetKey:block(B.target)}))}
    catch {return result(B,'UNKNOWN','overlap-held')}
    try{shape(reservation,keys('state reservationId priorRecordId priorReceiptRef'));require(reservation.priorReceiptRef===null)}catch{return result(B,'UNKNOWN','overlap-held')}
    if(reservation.state==='CONFLICT')return result(B,'DENIED','invalid-or-conflicting-request')
    let lastTime=null
    const now=()=>{const v=clock.now();require(time(v)&&(!lastTime||v>=lastTime));lastTime=v;return v}
    let facts=new Map(), first=new Map(), windowEvidence=[], effectEvidence=[]
    const expiryByFact=new Map()
    const observedWindowIds=new Set()
    let started=null
    function fact(kind,key,stable,fields) {
      const value={key,kind,bindingSha256:rd,stableFactSha256:stable,...fields}
      const prior=facts.get(key)
      require(!prior||same(prior,value),'authority-or-decision-unconfirmed')
      if(!first.has(key))first.set(key,now())
      facts.set(key,value)
    }
    const access=async(resource,action,capability)=> {
      const p=clean(await resolveAccess({binding:B,resource,action}))
      shape(p,accessFields);require(same(p.binding,B)&&same(p.resource,resource)&&p.action===action,'scope-source-or-identity-unconfirmed')
      if(p.verdict==='DENY')no('permission-denied','DENIED')
      const current=now()
      require(p.verdict==='ALLOW'&&ref(p.permissionSource)&&token(p.permission)&&token(p.revision)&&ref(p.receipt)&&time(p.validFrom)&&time(p.validUntil)&&p.validFrom<=current&&current<p.validUntil&&p.capability===capability,'scope-source-or-identity-unconfirmed')
      const key='access/'+resource.kind+'/'+action+'/'+digest(resource)
      fact('access',key,accessStable(p),{sourceRef:null,resource,action})
      expiryByFact.set(key,p.validUntil)
      return p
    }
    const ev=(kind,attemptId=null,evidenceRef=null,at=now())=>ledger.writeObservation({reservationId:reservation.reservationId,requestId:B.requestId,attemptId,kind,at,evidenceRef})
    const storeResource=id=>({kind:'control-evidence',route:routes.resultStoreRoute,requestDigest:rd,recordId:id})
    const storeAccess=(id,action)=>access(storeResource(id),action,'authorized-control-evidence')
    const verifiedRead=async(info,save)=> {
      const p=await storeAccess(info.recordId,'read-control-result')
      const read=await call('readControlResult',B,p,info.recordId)
      shape(read,keys('storeRoute recordId recordRef version recordSha256 readbackEvidence observedAt record'))
      require(read.storeRoute===info.storeRoute&&read.recordId===info.recordId&&read.recordRef===save.recordRef&&read.version===save.version&&hash(read.recordSha256)&&read.recordSha256===save.recordSha256&&digest(read.record)===read.recordSha256&&same(read.record,save.record)&&ref(read.readbackEvidence)&&time(read.observedAt)&&read.observedAt>=save.savedAt&&read.observedAt<=now(),'control-result-unconfirmed')
      await storeAccess(info.recordId,'read-control-result')
      return read
    }
    if(reservation.state==='REPLAY'){
      const old=completed.get(B.requestId)
      try{
        require(old&&old.rd===rd&&reservation.priorRecordId===old.slot.recordId,'control-result-unconfirmed')
        await verifiedRead(old.slot,old.save)
        return result(B,'REPLAY','prior-result-reference')
      }catch{return result(B,'UNKNOWN','control-result-unconfirmed')}
    }
    if(reservation.state!=='RESERVED'||!token(reservation.reservationId)||reservation.priorRecordId!==null)return result(B,'UNKNOWN','overlap-held')
    calls.set(B.requestId,rd)
    const affected=new Map([[tk,block(B.target)]])
    const actualTargets=new Map()
    let attempted=false,attribution='NONE',observed=false,actualEffect='NO_EFFECT',scope=null,attemptId=null,dispatchEvidence=null,nativeInvocationRef=null,dispatchState='NOT_INVOKED',status='UNKNOWN',reason='scope-source-or-identity-unconfirmed',routePermit=null,slot=null,slotAllocationAttempted=false,postThrough=null,noChangeProbe=null,noChangeCoverage=null
    function hold(){for(const [k,v] of affected)holds.set(k,v);try{ledger.hold(reservation.reservationId,[...affected.values()]);ev('hold',attemptId)}catch{/* cannot clear local hold */}}
    const snapshotSource=async(name,route,port,fields,check)=>{
      const r={kind:name,sourceRef:route}
      const pre=await access(r,'read-bound-source','exact-source')
      const x=await call(port,B,pre)
      require(same(x.binding,B)&&same(x.sourceRef,route)&&time(x.observedAt)&&x.observedAt<=now())
      const v=check(x,fields)
      const key='source/'+name
      fact('source',key,sourceStable(x),{sourceRef:route,resource:null,action:null})
      if(Object.hasOwn(x,'effectiveUntil'))expiryByFact.set(key,x.effectiveUntil)
      await access(r,'read-bound-source','exact-source')
      return [x,v]
    }
    const validInterval=x=>require(time(x.effectiveFrom)&&nullable(x.effectiveUntil,time)&&x.effectiveFrom<=now()&&(x.effectiveUntil===null||now()<x.effectiveUntil),'authority-or-decision-unconfirmed')
    const readAuthority=()=>snapshotSource('authority',routes.authoritySource,'currentAuthority',authorityFields,x=> {
      shape(x,authorityFields);require(token(x.version)&&token(x.authorityKey)&&x.authorityUse==='current'&&x.scope===B.scope&&ref(x.decisionRef)&&ref(x.authorityEvidence)&&x.complete===true,'authority-or-decision-unconfirmed');validInterval(x)
    })
    const readExpected=()=>snapshotSource('expected',routes.expectedSource,'readExpected',extraExpected,x=>{
      const doc=sourceBytes(x,extraExpected);require(ref(x.basis)&&token(x.formedBy)&&ref(x.independentEvidence)&&ref(x.coverageEvidence)&&token(x.authorityKey)&&x.scope===B.scope&&x.purpose===B.purpose);validInterval(x);return doc
    })
    const readCandidate=()=>snapshotSource('candidate',B.candidate.sourceRef,'readCandidate',extraCandidate,x=>{
      const doc=sourceBytes(x,extraCandidate);require(x.version===B.candidate.version&&x.byteSize===B.candidate.bytes&&x.sha256===B.candidate.sha256&&token(x.producer)&&ref(x.fixedIdentityEvidence)&&ref(x.coverageEvidence),'candidate-mismatch','DENIED');return doc
    })
    const readDecision=()=>snapshotSource('decision',routes.decisionSource,'readDecision',decisionFields,x=>{
      shape(x,decisionFields);require(['version','decisionId','decider','evaluator','authorityKey'].every(k=>token(x[k]))&&['evaluationRef','evaluationAuthorityEvidence','evidenceAccessProof','decisionAuthorityEvidence','actualIndependentEvaluationEvidence','independentBlockScopeEvidence'].every(k=>ref(x[k]))&&same(x.evaluatedCandidate,B.candidate)&&same(x.acceptedTarget,B.target)&&x.scope===B.scope&&x.purpose===B.purpose,'authority-or-decision-unconfirmed')
      if(x.decision==='REFUSE')no('authority-or-decision-unconfirmed','DENIED')
      require(x.decision==='ACCEPT_REFERENCE_HANDOFF','authority-or-decision-unconfirmed');require(x.dependency==='independent-reference-block','independent-block-scope-unconfirmed');validInterval(x)
    })
    const readDisplay=()=>snapshotSource('display-source',routes.displaySource,'readDisplay',displayFields,x=>{
      shape(x,displayFields);require(token(x.sourceVersion)&&token(x.authorityKey)&&same(x.candidate,B.candidate)&&x.targetPageId===B.target.pageId&&x.streamKind==='content'&&x.blockId===B.target.blockId&&x.audience===B.actor&&token(x.permissionAudience)&&x.purpose==='present-fixed-reference'&&x.version===B.candidate.version&&x.sha256===B.candidate.sha256&&x.scope===B.scope&&x.trigger===B.purpose&&ref(x.fixedRepresentationEvidence)&&ref(x.displayEvidence),'display-representation-unconfirmed');validInterval(x)
    })
    const targetAccess=()=>access({kind:'target',...block(B.target)},'read-bound-block','exact-block-with-authorized-envelope')
    const readTarget=async()=>{const p=await targetAccess();const v=validateTarget(await call('readTarget',B,p),B,now());await targetAccess();return v}
    const observerAccess=()=>access({kind:'observer',...block(B.target),route:routes.observerRoute},'observe-bound-effect','authorized-effect-observation')
    const factSet=()=>sortedFacts(facts.values())
    function checkWindow(w,required,phase,aid,from,through,preGate=false) {
      shape(w,keys('binding observationId phase attemptId from through requiredFactsSha256 items coverage observedAt'))
      require(same(w.binding,B)&&token(w.observationId)&&!observedWindowIds.has(w.observationId)&&w.phase===phase&&w.attemptId===aid&&time(w.from)&&time(w.through)&&time(w.observedAt)&&w.from===from&&w.through===through&&from<=through&&through<=w.observedAt&&w.observedAt<=now()&&w.coverage==='COMPLETE'&&w.requiredFactsSha256===digest(sortedFacts(required))&&Array.isArray(w.items)&&w.items.length===required.length,'authority-or-decision-unconfirmed')
      const by=new Map(required.map(x=>[x.key,x]))
      for(const i of w.items){
        shape(i,keys('key stableFactSha256 stableFrom stableThrough acquisitionReceipt accessReceipt observationRef evidenceRef'))
        const f=by.get(i.key)
        require(f&&i.stableFactSha256===f.stableFactSha256&&time(i.stableFrom)&&time(i.stableThrough)&&i.stableFrom<=((first.get(i.key)??from)>from?(first.get(i.key)??from):from)&&i.stableThrough>=through&&ref(i.observationRef)&&ref(i.evidenceRef),'authority-or-decision-unconfirmed')
        require(f.kind==='access' ? ref(i.accessReceipt)&&i.acquisitionReceipt===null :
          i.accessReceipt===null&&(['source/expected','source/candidate'].includes(f.key)?ref(i.acquisitionReceipt):i.acquisitionReceipt===null),'authority-or-decision-unconfirmed')
        by.delete(i.key)
      }
      require(by.size===0,'authority-or-decision-unconfirmed')
      observedWindowIds.add(w.observationId)
      windowEvidence.push(...w.items.map(i=>i.evidenceRef))
      return w
    }
    async function window(phase,aid,from,through=now()){
      const requiredFacts=factSet()
      const observation=checkWindow(await call('confirmWindow',B,{phase,attemptId:aid,from,through,requiredFacts}),requiredFacts,phase,aid,from,through)
      return {requiredFacts,observation}
    }
    async function prepareSlot(){
      routePermit=await storeAccess(null,'record-control-result')
      if(slot===null){require(!slotAllocationAttempted,'control-result-unconfirmed');slotAllocationAttempted=true;slot=await call('prepareControlResult',B,routePermit,{requestDigest:rd})}
      shape(slot,keys('binding requestDigest storeRoute recordId allocationEvidence allocatedAt'))
      require(same(slot.binding,B)&&slot.requestDigest===rd&&slot.storeRoute===routes.resultStoreRoute&&token(slot.recordId)&&ref(slot.allocationEvidence)&&time(slot.allocatedAt)&&slot.allocatedAt<=now(),'control-result-unconfirmed')
      const permit=await storeAccess(slot.recordId,'record-control-result')
      await storeAccess(slot.recordId,'read-control-result')
      return permit
    }
    function currentNoChangeCoverage(proof,at){
      require(proof&&proof.observation.items.every(i=>i.stableThrough>=at)&&[...expiryByFact.values()].every(expiry=>expiry===null||at<expiry),'authority-or-decision-unconfirmed')
      return at
    }
    function noChangeUnknown(e){status='UNKNOWN';reason=e instanceof Stop?e.reason:'authority-or-decision-unconfirmed'}
    async function persist(){
      let permit=await prepareSlot()
      if(noChangeProbe&&status==='NO_CHANGE'){
        try{noChangeCoverage=await noChangeProbe(started)}catch(e){noChangeUnknown(e)}
        // The read-only branch may take time confirming its current facts.
        // Never reuse the earlier result-write permit if it is now revoked.
        permit=await storeAccess(slot.recordId,'record-control-result')
      }
      const recordedAt=now()
      if(status==='NO_CHANGE')try{currentNoChangeCoverage(noChangeCoverage,recordedAt)}catch(e){noChangeUnknown(e)}
      const record={binding:B,requestDigest:rd,reservationId:reservation.reservationId,attemptId,dispatchState,dispatchEvidence,nativeInvocationRef,nativeResponseEvidence:null,
        observationComplete:observed,actualEffect,attribution,affectedTargetKeys:[...actualTargets.values()],
        state:terminal.has(status)?'TERMINAL_CANDIDATE':'HOLD',status,reason,windowEvidence:[...new Set(windowEvidence)],effectEvidence:[...new Set(effectEvidence)],observedAt:recordedAt}
      const save=await call('saveControlResult',B,permit,slot,record)
      shape(save,keys('storeRoute recordId recordRef version recordSha256 saveEvidence savedAt record'))
      require(save.storeRoute===slot.storeRoute&&save.recordId===slot.recordId&&ref(save.recordRef)&&token(save.version)&&save.recordSha256===digest(record)&&same(save.record,record)&&ref(save.saveEvidence)&&time(save.savedAt)&&save.savedAt>=record.observedAt&&save.savedAt<=now(),'control-result-unconfirmed')
      ev('result_saved',attemptId,save.saveEvidence)
      await storeAccess(slot.recordId,'record-control-result')
      const read=await verifiedRead(slot,save)
      if(record.state==='HOLD'){hold();return}
      if(attempted===true){require(postThrough!==null,'control-result-unconfirmed');await window('POST_DISPATCH',attemptId,postThrough)}
      let noChangeConfirmation=null
      if(record.status==='NO_CHANGE'){
        // A saved terminal candidate is not a confirmed result. Re-observe
        // the legal target and actual current sources AFTER independent readback.
        noChangeCoverage=await noChangeProbe(noChangeCoverage.through)
        const confirmedAt=currentNoChangeCoverage(noChangeCoverage,now())
        ev('terminal_confirmed',null,read.readbackEvidence,confirmedAt)
        noChangeConfirmation={confirmedAt,recordSha256:save.recordSha256,readbackEvidence:read.readbackEvidence,window:noChangeCoverage}
      }else ev('terminal_confirmed',attemptId,read.readbackEvidence)
      completed.set(B.requestId,{rd,slot,save,...(noChangeConfirmation===null?{}:{noChangeConfirmation})})
      ledger.release(reservation.reservationId)
      ev('release',attemptId,read.readbackEvidence)
    }
    try{
      started=now();ev('reserved')
      const [a0]=await readAuthority(),[e,expected]=await readExpected(),[c,document]=await readCandidate()
      const before=await readTarget()
      require(before.hash===B.target.expectedHash&&before.throughSequence===B.target.throughSequence&&acceptedOld(before.markdown,B),'target-guard-mismatch','DENIED')
      const [a1]=await readAuthority(),[d]=await readDecision()
      require(e.formedBy!==c.producer&&d.evaluator!==c.producer&&e.authorityKey===a0.authorityKey&&d.authorityKey===a0.authorityKey&&expected.basis===e.basis&&expected.scope===B.scope&&expected.target===B.candidate.version&&expected.authority===a0.authorityKey,'authority-or-decision-unconfirmed')
      const actual={scope:B.scope,complete:true,source:c.version,before:a0.authorityKey,after:a1.authorityKey,document,authorityUse:{mode:'current',authorityKey:a0.authorityKey,asOf:null,currentAccessConfirmed:true,authorityUseConfirmed:true}}
      const stdin=Buffer.from(JSON.stringify({expected,actual}),'utf8')
      require(stdin.length<=INPUT_LIMIT,'diagnostic-unconfirmed')
      const lr=await call('runLint',B,{trigger:B.purpose,stdinBytes:stdin})
      lintMatched(lr,B,stdin,fixedLintIdentity,now());scope=fixedLintIdentity.scopeId
      const [display]=await readDisplay();require(display.authorityKey===a0.authorityKey,'authority-or-decision-unconfirmed')
      const markdown=displayMarkdown(display)
      const fields={...block(B.target),candidate:B.candidate,markdownSha256:sha(Buffer.from(markdown,'utf8')),audience:display.permissionAudience}
      const present=()=>access({kind:'display',...fields},'present-fixed-reference','display-only')
      const write=()=>access({kind:'write',...fields},'replace-bound-reference-block','single-guarded-block-replacement')
      await present();await write()
      const last=await readTarget()
      require(sameBlockGuard(before,last),'target-guard-mismatch','DENIED')
      require(before.throughSequence===null||before.throughSequence===last.throughSequence,'target-guard-mismatch')
      if(last.markdown===markdown){
        let priorTarget=last
        // No native attempt, gate or repeat diagnostic. This is a candidate
        // for a zero-write current result, not proof of present applicability.
        const fresh=async fn=>{const t=now(),v=await fn(),x=Array.isArray(v)?v[0]:v;require(time(x.observedAt)&&x.observedAt>=t,'authority-or-decision-unconfirmed');return v}
        noChangeProbe=async from=>{
          const current=await fresh(readTarget)
          require(sameBlockGuard(priorTarget,current)&&current.markdown===markdown&&
            (priorTarget.throughSequence===null||priorTarget.throughSequence===current.throughSequence),'target-guard-mismatch')
          priorTarget=current
          // Actual current sources are acquired AFTER the target observation;
          // a legal read of matching text cannot renew old authority.
          await fresh(readAuthority);await fresh(readDecision);await fresh(readExpected);await fresh(readCandidate)
          const [currentDisplay]=await fresh(readDisplay)
          require(displayMarkdown(currentDisplay)===markdown,'display-representation-unconfirmed')
          await present();await write();await targetAccess()
          await storeAccess(null,'record-control-result');await storeAccess(slot.recordId,'record-control-result');await storeAccess(slot.recordId,'read-control-result')
          // Extend the existing non-dispatch phase, with null attempt. The
          // fresh evidence must cover the gap through the real final time.
          const proof=await window('PRE_DISPATCH',null,from)
          return {...proof,through:currentNoChangeCoverage(proof,now())}
        }
        status='NO_CHANGE';reason='already-same'
      }
      else {
        await observerAccess();await prepareSlot()
        const permit=await write(),pre=await window('PRE_DISPATCH',null,started)
        attemptId=randomUUID();ev('attempt_started',attemptId)
        const operation=freezeData({page_id:last.pageId,stream_kind:'content',...(last.throughSequence===null?{}:{base_sequence:last.throughSequence}),operations:[{op:'replace_block_markdown',block_id:last.blockId,expected_hash:last.hash,block_units:[{kind:'markdown',markdown}]}]})
        const operationSha256=digest(operation)
        let gateOpen=true,gateCalled=false,gateInvalid=false,gateConsumed=false,actualGate=null,finalWritePermit=null
        // One trusted internal gate. No input request can install callbacks.
        const checkDispatchGate=async()=>{
          if(!gateOpen||gateCalled){gateInvalid=true;no('authority-or-decision-unconfirmed')}
          gateCalled=true
          try{
            finalWritePermit=await write()
            const g=await window('DISPATCH_GATE',attemptId,pre.observation.through)
            require(same(g.requiredFacts,pre.requiredFacts),'authority-or-decision-unconfirmed')
            actualGate={...g,operationSha256,consumedAt:null}
          }catch(e){gateInvalid=true;throw e}
          return Object.freeze({
            get gate(){return clean(actualGate)},
            consume(actualOperation,invokeTrustedNative){
              try{
                require(gateOpen&&!gateConsumed&&!gateInvalid&&same(actualOperation,operation)&&typeof invokeTrustedNative==='function','authority-or-decision-unconfirmed')
                const t=now(),o=actualGate.observation
                require(o.observedAt<=t&&o.items.every(i=>i.stableThrough>=t)&&finalWritePermit.validFrom<=t&&t<finalWritePermit.validUntil,'authority-or-decision-unconfirmed')
                gateConsumed=true;actualGate.consumedAt=t
              }catch(e){gateInvalid=true;throw e}
              // One immediate entry to trusted transport. No conclusion
              // about actual native dispatch without its independent evidence.
              return invokeTrustedNative(operation,freezeData(clean(finalWritePermit)))
            }
          })
        }
        let r=null,gate=null,gateOK=false
        // Entering a wrapper is not proof of actual dispatch. Any exception
        // at this boundary is genuinely unknown, not known zero.
        dispatchState='UNKNOWN';attempted=null;attribution='UNKNOWN';actualEffect='UNKNOWN'
        try {
          r=await call('apply',B,permit,{attemptId,operation,preDispatchWindow:pre,checkDispatchGate})
          require(same(r.binding,B)&&r.attemptId===attemptId&&time(r.observedAt)&&r.observedAt<=now())
          if(r.dispatchState==='INVOKED'&&ref(r.dispatchEvidence)&&one(r.outcome,'RETURNED','UNKNOWN')&&nullable(r.invokedAt,time)&&nullable(r.nativeInvocationRef,token)){
            dispatchState='INVOKED';attempted=true;dispatchEvidence=r.dispatchEvidence;nativeInvocationRef=r.nativeInvocationRef
          }else if(r.dispatchState==='NOT_INVOKED'&&ref(r.dispatchEvidence)&&r.outcome==='NOT_SENT'&&r.invokedAt===null&&r.nativeInvocationRef===null&&r.nativeResponse===null){
            dispatchState='NOT_INVOKED';attempted=false;dispatchEvidence=r.dispatchEvidence;attribution='NONE';actualEffect='NO_EFFECT'
          }
          shape(r,keys('binding attemptId gate dispatchState dispatchEvidence nativeInvocationRef invokedAt outcome observedAt nativeResponse'))
          if(r.gate!==null){
            shape(r.gate,keys('requiredFacts observation operationSha256 consumedAt'))
            require(actualGate!==null&&same(actualGate,r.gate),'authority-or-decision-unconfirmed')
            gate=actualGate.observation
            gateOK=gateConsumed&&!gateInvalid&&time(actualGate.consumedAt)&&time(r.invokedAt)&&gate.through<=gate.observedAt&&gate.observedAt<=actualGate.consumedAt&&actualGate.consumedAt<=r.invokedAt&&r.invokedAt<=r.observedAt&&gate.items.every(i=>i.stableThrough>=r.invokedAt)&&finalWritePermit.validFrom<=r.invokedAt&&r.invokedAt<finalWritePermit.validUntil
          }
        }catch{/* preserve independently valid dispatch facts, still observe */}finally{gateOpen=false}
        ev(dispatchState==='INVOKED'?'dispatch_invoked':dispatchState==='NOT_INVOKED'?'dispatch_not_invoked':'dispatch_unknown',attemptId,dispatchEvidence)
        if(attempted===false){status='UNKNOWN';reason='authority-or-decision-unconfirmed'}
        else {
          // Observe independently even if original gate/receipt failed.
          let o=null,after=null,effectOK=false
          try{
            const p=await observerAccess();await targetAccess()
            o=await call('observe',B,p,{attemptId,nativeInvocationRef,before:last,expectedMarkdownSha256:fields.markdownSha256})
            shape(o,keys('binding attemptId observedBefore observedAfter actualEffect attribution coverage coveredOnlyIndependentBlock events observationEvidence observedAt'))
            require(same(o.binding,B)&&o.attemptId===attemptId&&one(o.actualEffect,'EXACT_SINGLE_REPLACEMENT','NO_EFFECT','OTHER_EFFECT','UNKNOWN')&&one(o.attribution,'THIS_ATTEMPT','OTHER','UNKNOWN')&&Array.isArray(o.events)&&time(o.observedAt)&&o.observedAt<=now())
            const ids=new Set();let matched=0,wrong=false
            for(const x of o.events){
              shape(x,keys('eventId nativeInvocationRef pageId streamKind affectedBlockIds deletedBlockIds sequence attribution effectAt observedAt observationRef'))
              require(token(x.eventId)&&!ids.has(x.eventId)&&nullable(x.nativeInvocationRef,token)&&ref(x.pageId)&&x.streamKind==='content'&&Array.isArray(x.affectedBlockIds)&&Array.isArray(x.deletedBlockIds)&&[...x.affectedBlockIds,...x.deletedBlockIds].every(ref)&&nullable(x.sequence,seq)&&one(x.attribution,'THIS_ATTEMPT','OTHER','UNKNOWN')&&nullable(x.effectAt,time)&&time(x.observedAt)&&ref(x.observationRef))
              ids.add(x.eventId);effectEvidence.push(x.observationRef)
              const related=x.attribution!=='OTHER'||(nativeInvocationRef!==null&&x.nativeInvocationRef===nativeInvocationRef)
              if(related){
                for(const id of [...x.affectedBlockIds,...x.deletedBlockIds]){const k={pageId:x.pageId,streamKind:x.streamKind,blockId:id};affected.set(localKey(k),k);actualTargets.set(localKey(k),k)}
                const exact=x.pageId===B.target.pageId&&x.affectedBlockIds.length===1&&x.affectedBlockIds[0]===B.target.blockId&&x.deletedBlockIds.length===0&&x.attribution==='THIS_ATTEMPT'&&nativeInvocationRef!==null&&x.nativeInvocationRef===nativeInvocationRef&&x.effectAt!==null&&r?.invokedAt!==null&&r?.invokedAt<=x.effectAt&&x.effectAt<=x.observedAt&&x.observedAt<=o.observedAt
                if(exact)matched++;else wrong=true
              }
            }
            actualEffect=wrong?'OTHER_EFFECT':o.actualEffect;attribution=wrong?'UNKNOWN':o.attribution
            if(ref(o.observationEvidence))effectEvidence.push(o.observationEvidence)
            observed=o.coverage==='COMPLETE'&&ref(o.observationEvidence)&&!wrong
            if(o.observedAfter!==null)after=validateTarget(o.observedAfter,B,now())
            const ob=o.observedBefore===null?null:validateTarget(o.observedBefore,B,now())
            const readback=await readTarget()
            await observerAccess()
            effectOK=observed&&actualEffect==='EXACT_SINGLE_REPLACEMENT'&&attribution==='THIS_ATTEMPT'&&o.coveredOnlyIndependentBlock===true&&matched===1&&ob&&stableTarget(ob,last)&&after&&stableTarget(readback,after)&&after.markdown===markdown&&after.hash!==last.hash&&same(block(after),block(last))&&
              ['blockIndex','pageBlockCount','previousBlockId','nextBlockId','neighborCoverage','metadataProof'].every(k=>same(last[k],after[k]))
          }catch{/* keep actual independently observed evidence and effects */}
          ev(observed?'actual_effect_observed':'actual_effect_unknown',attemptId,effectEvidence[0]??null)
          let nativeOK=false
          try {
            const n=r?.nativeResponse?.structuredContent??r?.nativeResponse
            const a=n?.operation_results
            const row=Array.isArray(a)&&a.length===1?a[0]:null
            if(row?.ignored_reason==='block_deleted')reason='native-no-op-block-deleted'
            if((row?.ignored_reason==='block_deleted'||n?.commit_status==='not_committed')&&attempted===true&&observed&&actualEffect==='NO_EFFECT'&&o?.coverage==='COMPLETE'&&affected.size===1){status='DENIED';reason=row?.ignored_reason==='block_deleted'?'native-no-op-block-deleted':'native-rejected-no-effect'}
            const entries=row?.affected_blocks
            nativeOK=attempted===true&&r.outcome==='RETURNED'&&r.nativeResponse?.isError!==true&&n?.commit_status!=='unknown'&&n?.commit_status!=='not_committed'&&!n?.error&&row?.operation_index===0&&(row.status===undefined||row.status==='applied')&&(row.ignored_reason==null)&&Array.isArray(entries)&&entries.length===1&&entries[0].block_id===B.target.blockId&&after&&entries[0].hash===after.hash&&Array.isArray(row.created_block_ids)&&row.created_block_ids.length===0&&
              ['new_sequence','through_sequence'].every(k=>n[k]===undefined||(seq(n[k])&&n[k]===after.throughSequence))
          }catch{/* native unknown */}
          if(status!=='DENIED')require(gateOK&&nativeOK&&effectOK,reason==='native-no-op-block-deleted'?reason:'effect-mismatch-or-unattributed')
          await readAuthority();await readDecision();await readExpected();await readCandidate();await readDisplay();await present();await write();await targetAccess()
          require(gateOK,'authority-or-decision-unconfirmed');const post=await window('POST_DISPATCH',attemptId,gate.through);postThrough=post.observation.through
          if(status!=='DENIED'){status='OBSERVED';reason='this-attempt-effect-observed'}
        }
      }
    }catch(e){
      status=attempted===false&&e instanceof Stop?e.status:'UNKNOWN'
      reason=e instanceof Stop?e.reason:'native-outcome-unconfirmed'
      if(attemptId===null)try{ev('precondition_refused')}catch{}
    }
    try{await persist()}catch(e){hold();status='UNKNOWN';reason=noChangeProbe&&e instanceof Stop?e.reason:'control-result-unconfirmed'}
    return result(B,status,reason,{attempted,attribution,observed,scope})
  }
  return {handoff}
}

// External trusted-purpose routing is independent of the current Request.
// A caller's "draft"/"history" string cannot bypass a current formal action.
export async function classifyFormalReferenceUse({routes,scopeBinding,clock,classifyPurpose}) {
  try {
    const x=clean(scopeBinding);shape(x,keys('actor work contract scope'))
    require(Object.values(x).every(token)&&x.work===routes.work&&x.contract===routes.contract&&x.scope===routes.scope)
    const t=clock.now();require(time(t))
    const c=clean(await classifyPurpose(x))
    shape(c,keys('kind actor work contract scope authoritySource authorityVersion applicabilityEvidence effectiveFrom effectiveUntil observedAt'))
    require(['actor','work','contract','scope'].every(k=>c[k]===x[k])&&same(c.authoritySource,routes.authoritySource)&&token(c.authorityVersion)&&ref(c.applicabilityEvidence)&&time(c.effectiveFrom)&&nullable(c.effectiveUntil,time)&&c.effectiveFrom<=t&&(c.effectiveUntil===null||t<c.effectiveUntil)&&time(c.observedAt)&&c.observedAt<=clock.now()&&c.effectiveFrom<=clock.now()&&(c.effectiveUntil===null||clock.now()<c.effectiveUntil))
    if(one(c.kind,'INDEPENDENT_DRAFT','LEGAL_HISTORY'))return result(null,'NOT_APPLICABLE','independent-work-not-applicable')
    if(c.kind==='CURRENT_FORMAL')return {status:'CURRENT_FORMAL'}
  } catch {}
  return result(null,'UNKNOWN','scope-source-or-identity-unconfirmed')
}
