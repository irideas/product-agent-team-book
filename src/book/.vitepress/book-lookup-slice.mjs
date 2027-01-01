import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import vitepressPackage from 'vitepress/package.json' with { type: 'json' }

// Project-specific, limited public professional projection. No private
// authority IDs, fixed manuscript bytes or access decisions are stored here.
export const LOOKUP_SCOPE='CHAPTER_23_1_LAUNCH_DECISIONS'
export const SOURCE_FAMILY='github:aws-samples/sample-claude-code-agents-for-product-teams'
export const SOURCE_REVISION='55797ac5ec31797af12d50e199377c4d7e00d060'
const PURPOSE='read-accepted-knowledge-slice'
const CHAPTER='chapters/chapter-23.md', HEADING='23.1 什么证据足以作决定'
const keyOf=(family,type,canonicalPath)=>[family,type,canonicalPath].join('|')
const objects=[
  {type:'Outcome',canonicalPath:'phases/7-launch/outcomes/go-no-go-decision-package.md',name:'开放判断准备已充分',
    primaryRole:'Project Manager',stage:'Launch',activity:'coordinate-launch-review',practices:['P19']},
  {type:'Outcome',canonicalPath:'phases/7-launch/outcomes/go-no-go-decision.md',name:'是否开放的决定',
    primaryRole:'Product Owner',stage:'Launch',activity:'review-go-no-go',practices:['P19','P26','P29']}
].map(x=>Object.freeze({...x,family:SOURCE_FAMILY,key:keyOf(SOURCE_FAMILY,x.type,x.canonicalPath),practices:Object.freeze(x.practices)}))
const publicByKey=new Map(objects.map(x=>[x.key,x]))
export const lookupObjectKeys=Object.freeze(objects.map(x=>x.key))
class Unconfirmed extends Error { constructor(reason){super(reason);this.reason=reason} }
const ensure=(x,reason='INVALID_INPUT')=>{if(!x)throw new Unconfirmed(reason)}
const own=(x,k)=>Object.hasOwn(x,k)
const record=(x,fields,optional=[])=>{
  ensure(x&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x)))
  const keys=Reflect.ownKeys(x),allowed=new Set([...fields,...optional])
  ensure(fields.every(k=>own(x,k))&&keys.every(k=>typeof k==='string'&&allowed.has(k)&&Object.getOwnPropertyDescriptor(x,k)?.enumerable&&own(Object.getOwnPropertyDescriptor(x,k),'value')))
}
function atom(x,max=512){ensure(typeof x==='string'&&x.length>0&&x.length<=max&&x.isWellFormed()&&x.trim()===x&&!/[\u0000-\u001f\u007f]/u.test(x));return x}
function int(x){ensure(Number.isSafeInteger(x)&&x>0);return x}
function digest(x){ensure(typeof x==='string'&&/^[a-f0-9]{64}$/.test(x));return x}
const sha=b=>createHash('sha256').update(b).digest('hex')
function bytes(x,max){ensure(x instanceof Uint8Array&&x.byteLength>0&&x.byteLength<=max,'INVALID_FIXED_BYTES');return Buffer.from(x)}
function canonical(x){return Array.isArray(x)?'['+x.map(canonical).join(',')+']':x!==null&&typeof x==='object'?'{' + Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}':JSON.stringify(x)}
const same=(a,b)=>canonical(a)===canonical(b)
// This is a syntactic identity check, not an inventory membership or authority
// check. A well-formed key outside our complete local inventory may not match.
function objectKey(value){
  const key=atom(value),parts=key.split('|')
  ensure(parts.length===3,'INVALID_OBJECT_KEY')
  const [family,type,canonicalPath]=parts
  ensure(/^[A-Za-z][A-Za-z0-9_.-]*(?::[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*)?$/.test(family)
    && !family.split(/[:/]/u).some(x=>x==='.'||x==='..')
    && /^[A-Za-z][A-Za-z0-9_-]*$/.test(type),'INVALID_OBJECT_KEY')
  // Literal relative canonical path; never normalize, decode or dereference.
  const segments=canonicalPath.split('/')
  ensure(segments.every(x=>x&&x.trim()===x&&x!=='.'&&x!=='..'&&!/[\\:?#%]/u.test(x)),'INVALID_OBJECT_KEY')
  return key
}
function parseQuery(q){
  ensure(q&&typeof q==='object'&&own(q,'kind')&&own(Object.getOwnPropertyDescriptor(q,'kind'),'value'))
  if(q.kind==='object'){record(q,['kind','objectKey']);return {kind:q.kind,objectKey:objectKey(q.objectKey)}}
  if(q.kind==='term'){record(q,['kind','name']);return {kind:q.kind,name:atom(q.name)}}
  if(q.kind==='practice'){record(q,['kind','practice'],['objectKey']);return {kind:q.kind,practice:atom(q.practice),...(own(q,'objectKey')?{objectKey:objectKey(q.objectKey)}:{})}}
  if(q.kind==='role-stage'){
    record(q,['kind','role','stage'],['activity','objectKey'])
    return {kind:q.kind,role:atom(q.role),stage:atom(q.stage),...(own(q,'activity')?{activity:atom(q.activity)}:{}),...(own(q,'objectKey')?{objectKey:objectKey(q.objectKey)}:{})}
  }
  throw new Unconfirmed('UNSUPPORTED_QUERY')
}
function request(q){
  record(q,['actorId','bookId','scopeVersion','scope','purpose','sourceRevision','query'])
  ensure(q.scope===LOOKUP_SCOPE&&q.purpose===PURPOSE&&q.sourceRevision===SOURCE_REVISION,'SCOPE_OR_REVISION_UNCONFIRMED')
  return {actorId:atom(q.actorId),bookId:atom(q.bookId),scopeVersion:atom(q.scopeVersion),scope:q.scope,purpose:q.purpose,sourceRevision:q.sourceRevision,query:parseQuery(q.query)}
}
const reqFields=['actorId','bookId','scopeVersion','scope','purpose','sourceRevision']
const bound=(x,r,fields)=>fields.every(k=>x[k]===r[k])
function instant(value){const s=value instanceof Date?value.toISOString():value;ensure(typeof s==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(s),'TIME_UNKNOWN');const t=Date.parse(s);ensure(Number.isFinite(t)&&new Date(t).toISOString().slice(0,19)===s.slice(0,19),'TIME_UNKNOWN');return {s,t}}
function readGrant(x,r,now){
  record(x,[...reqFields,'validFrom','validUntil','authority','observation'])
  ensure(bound(x,r,reqFields),'ACCESS_SCOPE_MISMATCH')
  const from=instant(x.validFrom),until=instant(x.validUntil),time=instant(now)
  ensure(from.t<=time.t&&time.t<until.t,'ACCESS_NOT_CURRENT')
  const permit=p=>{record(p,['sourceRef','sourceVersion','permissionRef','state']);ensure(p.state==='AUTHORIZED_EXACT_READ','READ_UNCONFIRMED');return {sourceRef:atom(p.sourceRef),sourceVersion:atom(p.sourceVersion),permissionRef:atom(p.permissionRef),state:p.state}}
  const a=permit(x.authority),b=permit(x.observation)
  ensure(a.sourceRef!==b.sourceRef&&a.permissionRef!==b.permissionRef,'INDEPENDENT_SOURCE_UNCONFIRMED')
  return {...Object.fromEntries(reqFields.map(k=>[k,r[k]])),validFrom:from.s,validUntil:until.s,authority:a,observation:b}
}
const versionFields=['bookId','scopeVersion','scope','sourceRevision']
const identityFields=['key','family','type','canonicalPath','name','primaryRole','stage','activity','practices']
function inventory(rows){
  ensure(Array.isArray(rows)&&rows.length===objects.length,'INCOMPLETE_LOCAL_INVENTORY')
  const out=[],seen=new Set()
  for(const row of rows){
    record(row,[...identityFields,'byteSize','sha256'])
    ensure(typeof row.key==='string'&&row.key===keyOf(row.family,row.type,row.canonicalPath)&&!seen.has(row.key),'WRONG_OR_DUPLICATE_OBJECT')
    const known=publicByKey.get(row.key)
    ensure(known&&identityFields.every(k=>k==='practices'||known[k]===row[k]),'PROFESSIONAL_RELATION_MISMATCH')
    ensure(Array.isArray(row.practices)&&row.practices.every(x=>typeof x==='string')&&same([...row.practices].sort(),[...known.practices].sort()),'PROFESSIONAL_RELATION_MISMATCH')
    seen.add(row.key);out.push({...known,practices:[...known.practices],byteSize:int(row.byteSize),sha256:digest(row.sha256)})
  }
  ensure(seen.size===objects.length,'INCOMPLETE_LOCAL_INVENTORY')
  return out.sort((a,b)=>a.key<b.key?-1:1)
}
function verifyHeader(x,r,grant,expected){
  record(x,[...versionFields,'sourceRef','sourceVersion','state','records','chapter',...(expected?[]:['sources'])])
  ensure(bound(x,r,versionFields)&&x.sourceRef===grant.sourceRef&&x.sourceVersion===grant.sourceVersion,'FIXED_SCOPE_MISMATCH')
  ensure(x.state===(expected?'ACCEPTED_COMPLETE_SLICE':'COMPLETE_LOCAL_OBSERVATION'),'INCOMPLETE_LOCAL_INVENTORY')
  return inventory(x.records)
}
function expectedChapter(x){
  record(x,['path','byteSize','sha256','title','headingId','firstLine','lastLine'])
  ensure(x.path===CHAPTER&&x.title===HEADING,'WRONG_CHAPTER_TARGET')
  const firstLine=int(x.firstLine),lastLine=int(x.lastLine)
  ensure(firstLine<lastLine,'WRONG_CHAPTER_TARGET')
  return {path:x.path,byteSize:int(x.byteSize),sha256:digest(x.sha256),title:x.title,headingId:atom(x.headingId),firstLine,lastLine}
}
let rendererPromise,ownedRenderer
async function sectionFromBytes(b){
  ensure(vitepressPackage.version==='2.0.0-alpha.21','PARSER_UNCONFIRMED')
  // The native renderer is a process singleton. Claim a fresh dedicated
  // renderer through its own config callback; never dispose or silently
  // consume a previously configured site renderer.
  if(!rendererPromise){
    const src=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
    rendererPromise=createMarkdownRenderer(src,{html:false,attrs:false,include:false,snippet:false,
      highlight:()=>'',config(md){ownedRenderer=md}},'/',console,path.join(src,'public'))
  }
  const md=await rendererPromise
  ensure(md===ownedRenderer&&md?.options?.html===false&&md.options.attrs===false&&md.options.include===false&&md.options.snippet===false,'PARSER_UNCONFIRMED')
  const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b)
  ensure(!text.startsWith('\uFEFF')&&!text.includes('\r')&&text.endsWith('\n'),'INVALID_FIXED_BYTES')
  const src=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
  const tokens=md.parse(text,{relativePath:CHAPTER,path:path.join(src,CHAPTER)})
  const heads=[]
  for(let i=0;i<tokens.length;i++)if(tokens[i].type==='heading_open'){
    const t=tokens[i],n=tokens[i+1],tag=t.tag,id=t.attrGet('id')
    ensure(/^h[1-6]$/.test(tag)&&typeof id==='string'&&id&&Array.isArray(t.map)&&n?.type==='inline','PARSER_UNCONFIRMED')
    heads.push({level:Number(tag[1]),id,title:n.content,line:t.map[0]+1})
  }
  ensure(new Set(heads.map(x=>x.id)).size===heads.length,'AMBIGUOUS_CHAPTER_TARGET')
  const match=heads.filter(x=>x.title===HEADING)
  ensure(match.length===1&&match[0].level===2,'AMBIGUOUS_CHAPTER_TARGET')
  const h=match[0],next=heads.find(x=>x.line>h.line&&x.level<=h.level)
  return {title:h.title,headingId:h.id,firstLine:h.line,lastLine:next?next.line-1:text.split('\n').length-1}
}
function targetBytes(known,observed){
  record(observed,['path','bytes'])
  ensure(observed.path===known.path,'WRONG_CHAPTER_TARGET')
  const b=bytes(observed.bytes,16*1024*1024)
  ensure(b.length===known.byteSize&&sha(b)===known.sha256,'FIXED_CHAPTER_MISMATCH')
  return b
}
function publicSourceBytes(records,sources){
  ensure(Array.isArray(sources)&&sources.length===records.length,'INCOMPLETE_LOCAL_INVENTORY')
  const seen=new Set()
  for(const source of sources){
    record(source,['key','sourceRevision','bytes'])
    const row=records.find(x=>x.key===source.key)
    ensure(row&&!seen.has(source.key)&&source.sourceRevision===SOURCE_REVISION,'FIXED_PUBLIC_SOURCE_MISMATCH')
    const b=bytes(source.bytes,1024*1024)
    ensure(b.length===row.byteSize&&sha(b)===row.sha256,'FIXED_PUBLIC_SOURCE_MISMATCH')
    // Strict UTF-8 verifies the supplied public Markdown representation.
    new TextDecoder('utf-8',{fatal:true}).decode(b)
    seen.add(source.key)
  }
}
const roleLabel={'Project Manager':'项目经理','Product Owner':'产品负责人'}
const activityLabel={'coordinate-launch-review':'协调开放评议并核准备情况','review-go-no-go':'评议是否开放'}
function select(q,rows,chapter,r){
  const eligible=rows.filter(x=>{
    if(q.objectKey!==undefined&&q.objectKey!==x.key)return false
    if(q.kind==='object')return true
    if(q.kind==='term')return x.name===q.name
    if(q.kind==='practice')return x.practices.includes(q.practice)
    if(q.kind==='role-stage')return x.primaryRole===q.role&&x.stage===q.stage&&(q.activity===undefined||q.activity===x.activity)
    return false
  })
  const target={path:chapter.path,title:chapter.title,headingId:chapter.headingId,firstLine:chapter.firstLine,lastLine:chapter.lastLine,
    href:'/chapters/chapter-23.html#'+encodeURIComponent(chapter.headingId)}
  const matched=eligible.map(x=>({object:{...Object.fromEntries(identityFields.map(k=>[k,x[k]])),sourceRevision:SOURCE_REVISION},target:{...target}}))
  const common={scope:LOOKUP_SCOPE,scopeVersion:r.scopeVersion,coverage:'COMPLETE_LOCAL_TWO_OBJECTS',authorizationVerifiedByTool:false,historyCreated:false}
  const via=q.kind==='practice'&&['P19','P26','P29'].includes(q.practice)?{kind:'practice',practice:q.practice,label:q.practice==='P19'?'P19 发布准备与受控开放':q.practice}:q.kind==='role-stage'&&own(roleLabel,q.role)&&q.stage==='Launch'&&(!q.activity||own(activityLabel,q.activity))?{kind:'role-stage',role:q.role,stage:q.stage,activity:q.activity??null,label:[roleLabel[q.role],'发布阶段',q.activity?activityLabel[q.activity]:null].filter(Boolean).join(' / ')}:null
  if(matched.length===0)return {...common,status:'NO_MATCH_IN_SCOPE',via}
  if(matched.length>1)return {...common,status:'AMBIGUOUS',candidates:matched,via}
  return {...common,status:'FOUND',...matched[0],via}
}
const unknown=reason=>({status:'UNKNOWN',scope:LOOKUP_SCOPE,reason,authorizationVerifiedByTool:false,historyCreated:false})

// No installed real business authority or content transport. These explicit
// privileged ports must actually be composed with authorized independent
// sources. The pure contract checks evidence; it grants no permission.
export function createBookLookupSlice({resolveAccess,readExpected,readObserved,clock=()=>new Date()}={}){
  ensure([resolveAccess,readExpected,readObserved,clock].every(x=>typeof x==='function'),'TRUSTED_PORTS_UNCONFIRMED')
  return async input=>{
    try{
      const r=request(input)
      const getGrant=async phase=>readGrant(await resolveAccess({request:structuredClone(r),phase}),r,clock())
      const first=await getGrant('BEFORE_EXPECTED')
      const expected=await readExpected({request:structuredClone(r),sourceRef:first.authority.sourceRef,sourceVersion:first.authority.sourceVersion})
      const er=verifyHeader(expected,r,first.authority,true),chapter=expectedChapter(expected.chapter)
      const second=await getGrant('BEFORE_OBSERVED')
      ensure(same(first,second),'ACCESS_CHANGED')
      const obs=await readObserved({request:structuredClone(r),sourceRef:second.observation.sourceRef,sourceVersion:second.observation.sourceVersion})
      const records=verifyHeader(obs,r,second.observation,false)
      ensure(same(er,records),'INDEPENDENT_EXPECTATION_MISMATCH')
      publicSourceBytes(records,obs.sources)
      const b=targetBytes(chapter,obs.chapter),actual=await sectionFromBytes(b)
      ensure(same(actual,{title:chapter.title,headingId:chapter.headingId,firstLine:chapter.firstLine,lastLine:chapter.lastLine}),'WRONG_CHAPTER_TARGET')
      const final=await getGrant('AFTER_OBSERVED')
      ensure(same(first,final),'ACCESS_CHANGED')
      return select(r.query,records,chapter,r)
    }catch(error){return unknown(error instanceof Unconfirmed?error.reason:'OBSERVATION_UNCONFIRMED')}
  }
}
