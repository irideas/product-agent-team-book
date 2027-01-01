import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {parseStrictJson,loadProfile,selectedRules,INPUT_LIMIT} from '../packages/product-development-spec-toolkit/index.mjs'
import {projectLintOptions} from './product-development-lint.mjs'

// Project composition, not a professional rule engine. No private resolver,
// native service or arbitrary execution is installed by this module.
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url)))
const configDir='config/product-development-spec-toolkit'
const fileNames=[configDir+'/project-profile-binding.json',configDir+'/profile.json',configDir+'/rules/artifact-authority.json',
  'scripts/product-development-profile.mjs','scripts/product-development-lint.mjs','scripts/authority-references.mjs',
  'packages/product-development-spec-toolkit/index.mjs','packages/product-development-spec-toolkit/cli.mjs']
const actualRule='authority-reference-consumer'
const formalTriggers=['before-formal-handoff','before-formal-authority-use','before-formal-historical-reference-use']
const ordinary='ordinary-independent-research',professional='professional-only'
const declaration={schemaVersion:1,projectKey:'product-agent-team-book',professionalProfileKey:'book-development-profile',
  declaredProfessionalProfileVersion:'3',declaration:'candidate',
  projection:{profilePath:'profile.json',profileId:'book-authority-diagnostics',profileVersion:'1.0.0',domainPath:'rules/artifact-authority.json',
    domainId:'artifact-authority',domainVersion:'1.0.0',ruleId:actualRule,ruleVersion:'1.0.0',scopeId:'declared-artifact-authority-relations',
    checkerId:'authority-reference-v2',checkerVersion:'2.0.0',effect:'diagnostic-only'},
  triggers:[...formalTriggers.map((trigger,i)=>({trigger,mode:i===2?'historical':'current',requiredRuleIds:[actualRule]})),
    {trigger:ordinary,mode:'independent',requiredRuleIds:[]}]}
const sha=b=>createHash('sha256').update(b).digest('hex')
const token=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:@/-]{0,255}$/.test(x)
const ref=x=>typeof x==='string'&&x.length>0&&x.length<=4096&&x.isWellFormed()&&!/[\u0000-\u001f\u007f]/.test(x)
const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)
const instant=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x
const list=s=>s.split(' ')
class Boundary extends Error {constructor(reason){super(reason);this.reason=reason}}
const demand=(ok,reason='use-unconfirmed')=>{if(!ok)throw new Boundary(reason)}
function data(v,depth=0,budget={n:450000,bytes:INPUT_LIMIT}){
  demand(--budget.n>0&&depth<=80,'invalid-input')
  if(typeof v==='string'){demand(v.isWellFormed()&&(budget.bytes-=Buffer.byteLength(v,'utf8'))>=0,'invalid-input');return v}
  if(v===null||typeof v==='boolean'||typeof v==='number'&&Number.isFinite(v))return v
  demand(v&&typeof v==='object','invalid-input')
  if(Array.isArray(v)){
    demand(Object.getPrototypeOf(v)===Array.prototype&&Object.keys(v).length===v.length&&Reflect.ownKeys(v).length===v.length+1,'invalid-input')
    return Array.from({length:v.length},(_,i)=>{const d=Object.getOwnPropertyDescriptor(v,String(i));demand(d&&'value' in d,'invalid-input');return data(d.value,depth+1,budget)})
  }
  demand([Object.prototype,null].includes(Object.getPrototypeOf(v))&&Reflect.ownKeys(v).length===Object.keys(v).length,'invalid-input')
  const o=Object.create(null)
  for(const k of Object.keys(v).sort()){
    const d=Object.getOwnPropertyDescriptor(v,k)
    demand(d&&'value'in d&&!['__proto__','prototype','constructor'].includes(k)&&(budget.bytes-=Buffer.byteLength(k,'utf8'))>=0,'invalid-input')
    o[k]=data(d.value,depth+1,budget)
  }
  return o
}
const canonical=x=>JSON.stringify(data(x)),same=(a,b)=>canonical(a)===canonical(b)
const omit=(x,...ks)=>Object.fromEntries(Object.entries(x).filter(([k])=>!ks.includes(k)))
function shape(x,ks,reason='invalid-input'){
  demand(x&&typeof x==='object'&&!Array.isArray(x)&&ks.every(k=>Object.hasOwn(x,k))&&Object.keys(x).length===ks.length,reason)
  return x
}
const rawData=x=>typeof x==='string'||x instanceof Uint8Array?data(parseStrictJson(x)):data(x)
export function parseProjectProfileBinding(raw){
  // Deliberately support only this actual existing fixed technical projection.
  // A future declaration needs new real authorized engineering acceptance;
  // neither an unknown path nor unknown checker may be loaded.
  let actual;try{actual=rawData(raw)}catch{throw new Boundary('invalid-declaration')}
  demand(same(actual,declaration),'invalid-declaration')
  return actual
}
const nativePath=x=>path.normalize(x).replace(process.platform==='win32'?/^[a-z]:/:/(?!)/,m=>m.toUpperCase())
function chainOf(p){const out=[p];while(path.dirname(out[0])!==out[0])out.unshift(path.dirname(out[0]));return out}
function confirmedStatIdentity(s){
  // Node requests bigint Stats explicitly. Zero or absent device/file IDs
  // are unknown, never an identity that can match an equally unknown sample.
  demand(typeof s.dev==='bigint'&&s.dev>0n&&typeof s.ino==='bigint'&&s.ino>0n,'fixed-public-path-unconfirmed')
  return {dev:String(s.dev),ino:String(s.ino)}
}
function physical(files){
  const table=new Map()
  for(const file of files){
    const chain=chainOf(file)
    for(let i=0;i<chain.length;i++){
      const p=chain[i],leaf=i===chain.length-1
      if(table.has(p)){demand(table.get(p).leaf===leaf,'fixed-public-path-unconfirmed');continue}
      const s=fs.lstatSync(p,{bigint:true})
      demand(!s.isSymbolicLink()&&nativePath(fs.realpathSync.native(p))===nativePath(p)&&
        (leaf?s.isFile()&&s.nlink===1n&&s.size<=1048576n:s.isDirectory()),'fixed-public-path-unconfirmed')
      table.set(p,{leaf,...confirmedStatIdentity(s),...(leaf?{size:String(s.size),mtime:String(s.mtimeNs),ctime:String(s.ctimeNs)}:{})})
    }
  }
  if(process.platform==='win32'){
    const paths=[...table.keys()]
    const script="$ErrorActionPreference='Stop';[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false);$ps=ConvertFrom-Json $env:PROFILE_EXACT_PATHS;$rows=@(foreach($p in $ps){$i=Get-Item -LiteralPath $p -Force;[pscustomobject]@{full=$i.FullName;reparse=[bool]($i.Attributes -band [IO.FileAttributes]::ReparsePoint);directory=[bool]$i.PSIsContainer}});ConvertTo-Json -InputObject $rows -Compress"
    const r=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{
      env:{...process.env,PROFILE_EXACT_PATHS:JSON.stringify(paths)},encoding:'utf8',windowsHide:true})
    demand(!r.error&&r.status===0,'fixed-public-path-unconfirmed')
    let rows;try{rows=JSON.parse(r.stdout)}catch{throw new Boundary('fixed-public-path-unconfirmed')}
    demand(Array.isArray(rows)&&rows.length===paths.length&&rows.every((x,i)=>x.reparse===false&&x.directory===!table.get(paths[i]).leaf&&nativePath(x.full)===nativePath(paths[i])),'fixed-public-path-unconfirmed')
  }
  return table
}
function checkedHead(){
  const r=spawnSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8',windowsHide:true})
  demand(!r.error&&r.status===0&&/^[a-f0-9]{40}$/.test(r.stdout.trim()),'fixed-engineering-unconfirmed')
  return r.stdout.trim()
}
function snapshot(){
  try{
    const head=checkedHead(),files=fileNames.map(x=>path.join(root,x))
    const before=physical(files),bytes=new Map()
    for(let i=0;i<files.length;i++){
      const file=files[i],old=before.get(file),fd=fs.openSync(file,'r')
      try{
        const stat=()=>{const s=fs.fstatSync(fd,{bigint:true});demand(s.isFile()&&s.nlink===1n,'fixed-public-path-unconfirmed');return {leaf:true,...confirmedStatIdentity(s),size:String(s.size),mtime:String(s.mtimeNs),ctime:String(s.ctimeNs)}}
        demand(same(stat(),old),'fixed-public-path-unconfirmed')
        const size=Number(old.size),buffer=Buffer.alloc(size+1);let count=0
        while(count<buffer.length){const n=fs.readSync(fd,buffer,count,buffer.length-count,null);if(!n)break;count+=n}
        demand(count===size&&same(stat(),old),'fixed-public-path-unconfirmed')
        bytes.set(fileNames[i],buffer.subarray(0,size))
      }finally{fs.closeSync(fd)}
    }
    const after=physical(files)
    demand(same([...before],[...after])&&head===checkedHead(),'fixed-engineering-unconfirmed')
    return {head,files:fileNames.map(relative=>({relative,sha256:sha(bytes.get(relative))})),physical:[...after],bytes}
  }catch(e){if(e instanceof Boundary)throw e;throw new Boundary('fixed-public-path-unconfirmed')}
}
const identity=x=>({head:x.head,files:x.files})
const sameSnapshot=(a,b)=>same(identity(a),identity(b))&&same(a.physical,b.physical)
const engineeringBinding=x=>({head:x.head,filesSha256:sha(Buffer.from(canonical(x.files),'utf8')),bindingSha256:x.files[0].sha256})
function inspectActual(s){
  const d=parseProjectProfileBinding(s.bytes.get(fileNames[0]))
  let p,domain
  try{p=parseStrictJson(s.bytes.get(fileNames[1]));domain=parseStrictJson(s.bytes.get(fileNames[2]))}catch{throw new Boundary('technical-configuration-unconfirmed')}
  const q=d.projection
  demand(p.schemaVersion===1&&p.profileId===q.profileId&&p.version===q.profileVersion&&p.projectKey===d.projectKey&&
    same(p.include,[{path:q.domainPath,domainId:q.domainId,version:q.domainVersion}])&&same(p.triggers,d.triggers.map(t=>({id:t.trigger,requiredRuleIds:t.requiredRuleIds})))&&
    domain.schemaVersion===1&&domain.domainId===q.domainId&&domain.version===q.domainVersion&&Array.isArray(domain.rules)&&domain.rules.length===1,
    'technical-configuration-unconfirmed')
  const rawRule=domain.rules[0]
  demand(rawRule.id===q.ruleId&&rawRule.version===q.ruleVersion&&rawRule.scopeId===q.scopeId&&rawRule.effect===q.effect&&same(rawRule.triggers,formalTriggers),'technical-configuration-unconfirmed')
  const options=projectLintOptions()
  let loaded
  try{loaded=loadProfile({...options,profilePath:path.join(root,configDir,q.profilePath)})}catch{throw new Boundary('technical-configuration-unconfirmed')}
  demand(loaded.profileId===q.profileId&&loaded.version===q.profileVersion&&loaded.projectKey===d.projectKey,'technical-configuration-unconfirmed')
  const selections=[]
  for(const t of d.triggers){
    let selected;try{selected=selectedRules(loaded,t.trigger)}catch{throw new Boundary('technical-configuration-unconfirmed')}
    demand(same(selected.map(x=>x.id),t.requiredRuleIds),'technical-configuration-unconfirmed')
    if(selected.length){
      const x=selected[0]
      demand(selected.length===1&&x.id===q.ruleId&&x.version===q.ruleVersion&&x.domainId===q.domainId&&x.scopeId===q.scopeId&&
        x.checker.id===q.checkerId&&x.checker.version===q.checkerVersion,'technical-configuration-unconfirmed')
    }
    selections.push({trigger:t.trigger,rules:selected.map(x=>({ruleId:x.id,ruleVersion:x.version,domainId:x.domainId,scopeId:x.scopeId,checker:x.checker,effect:rawRule.effect}))})
  }
  // The loaded selection must refer to the same actually observed public
  // bytes, not merely the same profile/rule strings at two times.
  const afterLoad=snapshot()
  demand(sameSnapshot(afterLoad,s),'fixed-engineering-unconfirmed')
  return {declaration:d,engineering:identity(s),selections}
}
const noTech=()=>({invocation:'NOT_INVOKED',checkerInvoked:0,mechanical:null,code:null,selection:null})
const outcome=(reason='use-unconfirmed')=>({schemaVersion:1,code:3,reason,bindingStatus:'UNKNOWN',inspection:'NOT_RUN',
  declaration:null,engineering:null,selections:null,inputs:{expected:'NOT_INVOKED',actual:'NOT_INVOKED'},technical:noTech(),businessPermission:false,professionalSemantics:'not-evaluated'})
function withInspection(out,x){out.inspection='OBSERVED';out.declaration=x.declaration;out.engineering=x.engineering;out.selections=x.selections;return out}
const safeReasons=new Set(['invalid-input','invalid-declaration','unsupported-inspection-command','fixed-public-path-unconfirmed','fixed-engineering-unconfirmed','technical-configuration-unconfirmed','use-unconfirmed','profile-use-mismatch','source-access-unconfirmed','source-identity-unconfirmed','input-identity-unconfirmed','input-coverage-unconfirmed','actual-selection-unconfirmed','technical-invocation-unconfirmed','post-use-unconfirmed'])
function reason(e,fallback='use-unconfirmed'){return e instanceof Boundary&&safeReasons.has(e.reason)?e.reason:fallback}
export function inspectProjectProfile(){
  const out=outcome()
  try{return withInspection(out,inspectActual(snapshot()))}catch(e){out.reason=reason(e,'technical-configuration-unconfirmed');return out}
}
function request(raw){
  const x=rawData(raw)
  shape(x,list('requestId actor work contract subject action purpose scope relationScope profileKey profileVersion asOf'))
  demand(['requestId','actor','work','contract','action','scope'].every(k=>token(x[k])),'invalid-input')
  shape(x.subject,list('identity version'));demand(token(x.subject.identity)&&token(x.subject.version),'invalid-input')
  if(formalTriggers.includes(x.purpose)){
    demand(token(x.relationScope)&&x.profileKey===declaration.professionalProfileKey&&x.profileVersion===declaration.declaredProfessionalProfileVersion,'profile-use-mismatch')
    demand(x.purpose===formalTriggers[2]?instant(x.asOf):x.asOf===null,'invalid-input')
  }else{
    demand([ordinary,professional].includes(x.purpose)&&x.relationScope===null&&x.profileKey===null&&x.profileVersion===null&&x.asOf===null,'invalid-input')
  }
  return x
}
const classFor=B=>B.purpose===ordinary?'INDEPENDENT_RESEARCH':B.purpose===professional?'PROFESSIONAL_ONLY':B.purpose===formalTriggers[2]?'HISTORICAL_FORMAL':'CURRENT_FORMAL'
function interval(x,at,from='effectiveFrom',until='effectiveUntil',nullableEnd=true){
  demand(instant(x[from])&&(nullableEnd&&x[until]===null||instant(x[until]))&&x[from]<=at&&(x[until]===null||at<x[until]),'profile-use-mismatch')
}
function sourceId(x){shape(x,list('identity version'),'source-identity-unconfirmed');demand(token(x.identity)&&token(x.version),'source-identity-unconfirmed')}
function accessFact(x,B,action,at){
  shape(x,list('binding source action capability verdict permissionSource permission revision receipt validFrom validUntil'),'source-access-unconfirmed')
  demand(same(x.binding,B)&&x.action===action&&x.capability==='exact-authorized-source'&&x.verdict==='ALLOW'&&ref(x.permissionSource)&&token(x.permission)&&token(x.revision)&&ref(x.receipt),'source-access-unconfirmed')
  sourceId(x.source);interval(x,at,'validFrom','validUntil',false)
}
function useObservation(x,B,begin,at,publicBinding){
  shape(x,list('binding classification classificationEvidence profile profileAccess expectedAccess actualAccess observedAt'),'use-unconfirmed')
  demand(same(x.binding,B)&&instant(x.observedAt)&&begin<=x.observedAt&&x.observedAt<=at&&x.classification===classFor(B),'profile-use-mismatch')
  const c=x.classificationEvidence
  shape(c,list('sourceIdentity sourceVersion scope purpose relationScope evidenceRef effectiveFrom effectiveUntil'),'use-unconfirmed')
  demand(token(c.sourceIdentity)&&token(c.sourceVersion)&&c.scope===B.scope&&c.purpose===B.purpose&&c.relationScope===B.relationScope&&ref(c.evidenceRef),'profile-use-mismatch');interval(c,at)
  if(!formalTriggers.includes(B.purpose)){
    demand(x.profile===null&&x.profileAccess===null&&x.expectedAccess===null&&x.actualAccess===null,'profile-use-mismatch')
    return x
  }
  const p=x.profile
  shape(p,list('identity fixedVersion source acquisitionReceipt fixedSourceEvidence publicKey publicVersion mappingEvidence authorityKey technicalBinding adoption'),'profile-use-mismatch')
  shape(p.source,list('identity version sha256'),'source-identity-unconfirmed')
  demand(token(p.identity)&&token(p.fixedVersion)&&token(p.source.identity)&&token(p.source.version)&&hash(p.source.sha256)&&
    ref(p.acquisitionReceipt)&&ref(p.fixedSourceEvidence)&&p.publicKey===B.profileKey&&p.publicVersion===B.profileVersion&&ref(p.mappingEvidence)&&token(p.authorityKey),'profile-use-mismatch')
  shape(p.technicalBinding,list('head filesSha256 bindingSha256'),'profile-use-mismatch')
  demand(publicBinding&&same(p.technicalBinding,publicBinding),'profile-use-mismatch')
  const a=p.adoption
  shape(a,list('identity version profileIdentity profileVersion sourceIdentity sourceVersion mode scope purpose relationScope asOf effectiveFrom effectiveUntil decision evidenceRef'),'profile-use-mismatch')
  const mode=B.purpose===formalTriggers[2]?'historical':'current'
  demand(['identity','version','sourceIdentity','sourceVersion'].every(k=>token(a[k]))&&a.profileIdentity===p.identity&&a.profileVersion===p.fixedVersion&&a.mode===mode&&a.scope===B.scope&&a.purpose===B.purpose&&a.relationScope===B.relationScope&&a.asOf===B.asOf&&a.decision==='ADOPTED'&&ref(a.evidenceRef),'profile-use-mismatch')
  demand(mode==='current'||B.asOf<=at,'profile-use-mismatch')
  interval(a,mode==='current'?at:B.asOf)
  accessFact(x.profileAccess,B,'read-profile',at);demand(same(x.profileAccess.source,omit(p.source,'sha256')),'source-identity-unconfirmed')
  accessFact(x.expectedAccess,B,'read-expected',at);accessFact(x.actualAccess,B,'read-actual',at)
  demand(x.expectedAccess.source.identity!==x.actualAccess.source.identity,'source-identity-unconfirmed')
  return x
}
function stableUse(x){
  return {...omit(x,'observedAt'),profile:x.profile===null?null:omit(x.profile,'acquisitionReceipt'),
    profileAccess:x.profileAccess===null?null:omit(x.profileAccess,'receipt'),expectedAccess:x.expectedAccess===null?null:omit(x.expectedAccess,'receipt'),
    actualAccess:x.actualAccess===null?null:omit(x.actualAccess,'receipt')}
}
function relationInput(v,B,permit,begin,at){
  shape(v,list('binding source relationScope producer independentEvidence sourceProof accessReceipt observedAt byteSize sha256 contentBase64'),'input-identity-unconfirmed')
  demand(same(v.binding,B)&&same(v.source,permit.source)&&v.relationScope===B.relationScope&&token(v.producer)&&ref(v.independentEvidence)&&ref(v.sourceProof)&&v.accessReceipt===permit.receipt&&instant(v.observedAt)&&v.observedAt>=begin&&v.observedAt<=at&&Number.isSafeInteger(v.byteSize)&&v.byteSize>=0&&v.byteSize<=INPUT_LIMIT&&hash(v.sha256)&&typeof v.contentBase64==='string','input-identity-unconfirmed')
  const raw=Buffer.from(v.contentBase64,'base64')
  demand(raw.length===v.byteSize&&raw.toString('base64')===v.contentBase64&&sha(raw)===v.sha256&&!(raw[0]===239&&raw[1]===187&&raw[2]===191),'input-identity-unconfirmed')
  let doc;try{doc=parseStrictJson(raw)}catch{throw new Boundary('input-identity-unconfirmed')}
  demand(doc&&typeof doc==='object'&&!Array.isArray(doc)&&doc.scope===B.relationScope,'input-coverage-unconfirmed')
  return {producer:v.producer,doc}
}
function engineeringMatch(auth,x){
  shape(auth,list('head files evidenceRef'),'fixed-engineering-unconfirmed')
  demand(ref(auth.evidenceRef)&&same({head:auth.head,files:auth.files},identity(x)),'fixed-engineering-unconfirmed')
}
function actualCommand(B,stdin,projection,selection){
  const env={...process.env,NODE_DISABLE_COMPILE_CACHE:'1'};delete env.NODE_COMPILE_CACHE
  const r=spawnSync(process.execPath,['scripts/product-development-lint.mjs','--profile',configDir+'/profile.json','--trigger',B.purpose,'--stdin'],{
    cwd:root,input:stdin,env,windowsHide:true,maxBuffer:16*1024*1024})
  const result={invocation:'UNKNOWN',checkerInvoked:null,mechanical:null,code:null,selection}
  if(r.error)return result
  if(Number.isInteger(r.status)||r.signal!==null)result.invocation='INVOKED'
  if(r.signal!==null||![0,2,3].includes(r.status))return result
  if((r.stderr??Buffer.alloc(0)).length!==0)return result
  let v;try{v=parseStrictJson(r.stdout)}catch{return result}
  if(!v||typeof v!=='object'||Array.isArray(v))return result
  if(v.code!==r.status||v.schemaVersion!==1||v.businessPermission!==false||v.professionalSemantics!=='not-evaluated'||v.coverage!=='declared-independent-inputs-only')return result
  const mechanic=r.status===0?'matched':r.status===2?'different':'unconfirmed'
  if(v.mechanical!==mechanic)return result
  if(v.projectKey!==declaration.projectKey||v.profileId!==projection.profileId||v.profileVersion!==projection.profileVersion||v.trigger!==B.purpose||!Array.isArray(v.checks)||v.checks.length!==1){
    if(r.status===3){result.mechanical='unconfirmed';result.code=3}
    return result
  }
  const c=v.checks[0],s=selection[0]
  try{if(!c||c.ruleId!==s.ruleId||c.ruleVersion!==s.ruleVersion||c.domainId!==s.domainId||c.scopeId!==s.scopeId||!same(c.checker,s.checker)||c.code!==r.status||c.mechanical!==mechanic)return result}
  catch{return result}
  result.checkerInvoked=1;result.mechanical=mechanic;result.code=r.status
  return result
}

// Trusted static composition. No caller supplies grants or input paths.
// Each actual use obtains fresh independent facts and retains actual old CLI
// invocation fact separately from the final project binding decision.
export function createProjectProfileConsumer({authorizedEngineering,resolveProfileUse,readExpected,readActual,clock}={}){
  let engineering=null
  try{if(authorizedEngineering!==undefined)engineering=data(authorizedEngineering)}catch{}
  async function consume(raw){
    const out=outcome()
    let B
    try{B=request(raw)}catch(e){out.reason=reason(e,'invalid-input');return out}
    if(typeof resolveProfileUse!=='function'||typeof clock?.now!=='function')return out
    let last=null
    const now=()=>{const t=clock.now();demand(instant(t)&&(!last||last<=t),'use-unconfirmed');last=t;return t}
    let publicBinding=null
    const resolve=async()=>{const begin=now(),actual=data(await resolveProfileUse(data(B),publicBinding===null?null:data(publicBinding)));return useObservation(actual,B,begin,now(),publicBinding)}
    let fixed,s=null,observed=null
    try{
      if(formalTriggers.includes(B.purpose)){
        demand(engineering!==null&&typeof readExpected==='function'&&typeof readActual==='function','fixed-engineering-unconfirmed')
        s=snapshot();engineeringMatch(engineering,s);observed=inspectActual(s);withInspection(out,observed)
        publicBinding=engineeringBinding(identity(s))
      }
      fixed=await resolve()
      if(B.purpose===professional){
        out.code=0;out.reason='independent-professional-only';out.bindingStatus='NOT_APPLICABLE';out.inspection='NOT_REQUIRED'
        out.technical={...noTech(),mechanical:'not-applicable',code:0,selection:[]};return out
      }
      if(observed===null){s=snapshot();observed=inspectActual(s);withInspection(out,observed)}
      const q=observed.declaration.projection
      const selection=observed.selections.find(x=>x.trigger===B.purpose)?.rules
      demand(Array.isArray(selection),'actual-selection-unconfirmed')
      if(B.purpose===ordinary){
        demand(selection.length===0,'actual-selection-unconfirmed')
        const after=await resolve();demand(same(stableUse(fixed),stableUse(after)),'profile-use-mismatch')
        out.code=0;out.reason='evidenced-independent-no-rule';out.bindingStatus='NOT_APPLICABLE'
        out.technical={...noTech(),mechanical:'not-applicable',code:0,selection};return out
      }
      demand(selection.length===1,'actual-selection-unconfirmed')
      engineeringMatch(engineering,s)
      const baseline=stableUse(fixed)
      const reobserve=async()=>{const actual=await resolve();demand(same(stableUse(actual),baseline),'profile-use-mismatch');return actual}
      const verifyEngineering=()=>{const current=snapshot();engineeringMatch(engineering,current);demand(sameSnapshot(current,s),'fixed-engineering-unconfirmed')}
      const get=async(fn,permit,action,role)=>{
        verifyEngineering();const begin=now();accessFact(permit,B,action,begin)
        out.inputs[role]='UNKNOWN'
        const r=data(await fn(data(B),data(permit)))
        const observed=relationInput(r,B,permit,begin,now());out.inputs[role]='OBSERVED';return observed
      }
      // Initial real observation acquired before public engineering inspection;
      // refresh before first independent actual input access.
      fixed=await reobserve()
      const e=await get(readExpected,fixed.expectedAccess,'read-expected','expected')
      fixed=await reobserve()
      const a=await get(readActual,fixed.actualAccess,'read-actual','actual')
      fixed=await reobserve()
      const mode=B.purpose===formalTriggers[2]?'historical':'current'
      demand(e.producer!==a.producer&&e.doc.target===B.subject.version&&a.doc.source===B.subject.version&&e.doc.authority===fixed.profile.authorityKey,'input-identity-unconfirmed')
      for(const u of [e.doc.authorityUse,a.doc.authorityUse]){
        demand(u&&u.mode===mode&&u.asOf===B.asOf,'input-coverage-unconfirmed')
      }
      const stdin=Buffer.from(JSON.stringify({expected:e.doc,actual:a.doc}),'utf8')
      demand(stdin.length<=INPUT_LIMIT,'input-coverage-unconfirmed')
      await reobserve();verifyEngineering()
      out.technical={invocation:'UNKNOWN',checkerInvoked:null,mechanical:null,code:null,selection}
      out.technical=actualCommand(B,stdin,q,selection)
      try{
        verifyEngineering();await reobserve()
      }catch{out.reason='post-use-unconfirmed';return out}
      if(out.technical.code===null||out.technical.checkerInvoked!==1){out.reason='technical-invocation-unconfirmed';return out}
      out.bindingStatus='BOUND';out.code=out.technical.code
      out.reason=out.code===0?'scoped-technical-match':out.code===2?'scoped-technical-difference':'scoped-technical-unconfirmed'
      return out
    }catch(e){
      out.reason=reason(e)
      return out
    }
  }
  return {consume}
}
if(import.meta.main){
  const args=process.argv.slice(2)
  const out=args.length===1&&args[0]==='--inspect'?inspectProjectProfile():outcome('unsupported-inspection-command')
  process.stdout.write(JSON.stringify(out)+'\n');process.exitCode=out.code
}
