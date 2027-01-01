import {shallowRef,readonly} from 'vue'
import {LOOKUP_SCOPE,SOURCE_REVISION,CHAPTER,HEADING,objects,isStableObjectKey,matchesPublicQuery,publicVia} from '../book-lookup-public.mjs'

// Browser-safe data and professional matching, shared exactly with C01.
export const READER_SCOPE=LOOKUP_SCOPE
const currentVersion=v=>typeof v==='string'&&/^chapter-23@[a-f0-9]{40}$/.test(v)
const fields=(x,keys,optional=[])=>!!x&&typeof x==='object'&&!Array.isArray(x)&&
  [Object.prototype,null].includes(Object.getPrototypeOf(x))&&
  keys.every(k=>Object.hasOwn(x,k))&&Reflect.ownKeys(x).every(k=>typeof k==='string'&&[...keys,...optional].includes(k)&&Object.hasOwn(Object.getOwnPropertyDescriptor(x,k),'value'))
const atom=x=>typeof x==='string'&&x.length>0&&x.length<=512&&x.isWellFormed()&&x.trim()===x&&!/[\u0000-\u001f\u007f]/u.test(x)
export function readerQuery(q){
  if(!q||typeof q!=='object')return null
  let required,optional=[]
  switch(q.kind){
    case 'object':required=['kind','objectKey'];break
    case 'term':required=['kind','name'];break
    case 'practice':required=['kind','practice'];optional=['objectKey'];break
    case 'role-stage':required=['kind','role','stage'];optional=['activity','objectKey'];break
    default:return null
  }
  if(!fields(q,required,optional)||!Object.values(q).every(atom)||
      (Object.hasOwn(q,'objectKey')&&!isStableObjectKey(q.objectKey)))return null
  return Object.fromEntries([...required,...optional].filter(k=>Object.hasOwn(q,k)).map(k=>[k,q[k]]))
}
export function readerRequest(x){
  if(!fields(x,['requestId','scopeVersion','query'])||!Number.isSafeInteger(x.requestId)||x.requestId<=0||!currentVersion(x.scopeVersion))return null
  const query=readerQuery(x.query)
  return query?{requestId:x.requestId,scopeVersion:x.scopeVersion,query}:null
}
export { currentVersion as isReaderScopeVersion }
function targetValue(t){
  if(!fields(t,['path','title','headingId','firstLine','lastLine','href'])||t.path!==CHAPTER||t.title!==HEADING||!atom(t.headingId)||
      !Number.isSafeInteger(t.firstLine)||!Number.isSafeInteger(t.lastLine)||t.firstLine<=0||t.lastLine<=t.firstLine||
      t.href!=='/chapters/chapter-23.html#'+encodeURIComponent(t.headingId))return null
  return {path:t.path,title:t.title,headingId:t.headingId,firstLine:t.firstLine,lastLine:t.lastLine,href:t.href}
}
export function readerDescriptor(x){
  if(!fields(x,['scope','scopeVersion','target'])||x.scope!==READER_SCOPE||!currentVersion(x.scopeVersion))return null
  const target=targetValue(x.target)
  return target?{scope:READER_SCOPE,scopeVersion:x.scopeVersion,target}:null
}
// All displayed professional values derive from the actual C01 public model,
// never from arbitrary response strings. The target is a current independently
// prepared descriptor input, not a self-consistent alleged reply anchor.
function expectedPresentation(query,descriptor){
  const selected=objects.filter(x=>matchesPublicQuery(query,x)).sort((a,b)=>a.key<b.key?-1:1)
  const via=publicVia(query)
  const items=selected.map(o=>({objectKey:o.key,name:o.name,type:o.type,primaryRole:o.primaryRole,stage:o.stage,activity:o.activity,
    practices:[...o.practices],sourceRevision:SOURCE_REVISION,target:{...descriptor.target}}))
  return {status:items.length===0?'NO_MATCH_IN_SCOPE':items.length===1?'FOUND':'AMBIGUOUS',items,
    via:via?{kind:via.kind,label:via.label}:null}
}
function exact(a,b){
  if(a===b)return true
  if(Array.isArray(b))return Array.isArray(a)&&a.length===b.length&&Reflect.ownKeys(a).length===b.length+1&&b.every((v,i)=>Object.hasOwn(a,i)&&exact(a[i],v))
  if(!b||typeof b!=='object'||!fields(a,Object.keys(b)))return false
  return Object.keys(b).every(k=>exact(a[k],b[k]))
}
function acceptedEnvelope(x,r,descriptor){
  if(!fields(x,['requestId','scopeVersion','scope','status','items','via'])||
      x.requestId!==r.requestId||x.scopeVersion!==r.scopeVersion||x.scope!==READER_SCOPE)return null
  if(x.status==='UNKNOWN')return exact(x.items,[])&&x.via===null?{status:'UNKNOWN',items:[],via:null}:null
  const expected=expectedPresentation(r.query,descriptor)
  return x.status===expected.status&&exact(x.items,expected.items)&&exact(x.via,expected.via)?expected:null
}
const empty=(descriptor,status)=>({scopeVersion:descriptor?.scopeVersion??null,status,items:[],via:null})
export function createLookupReaderModel({descriptor,lookup}={}){
  let current=readerDescriptor(descriptor),sequence=0,active=0,lastQuery=null
  const state=shallowRef(empty(current,current?'IDLE':'UNKNOWN'))
  function setDescriptor(v){
    const next=readerDescriptor(v)
    if(exact(current,next))return
    active=++sequence;current=next;lastQuery=null;state.value=empty(current,current?'IDLE':'UNKNOWN')
  }
  async function search(q){
    const query=readerQuery(q),requestId=++sequence;active=requestId;lastQuery=null
    if(!current||!query||typeof lookup!=='function'){state.value=empty(current,'UNKNOWN');return false}
    const binding=current,r={requestId,scopeVersion:binding.scopeVersion,query};state.value=empty(binding,'PENDING')
    let response
    try{response=acceptedEnvelope(await lookup(structuredClone(r)),r,binding)}catch{response=null}
    if(active!==requestId||current!==binding)return false
    state.value=response?{scopeVersion:binding.scopeVersion,...response}:empty(binding,'UNKNOWN')
    if(response?.status==='AMBIGUOUS')lastQuery=query
    return !!response&&response.status!=='UNKNOWN'
  }
  async function choose(objectKey){
    const s=state.value
    if(s.status!=='AMBIGUOUS'||!lastQuery||!['practice','role-stage'].includes(lastQuery.kind)||
        !s.items.some(i=>i.objectKey===objectKey))return false
    return search({...lastQuery,objectKey})
  }
  return Object.freeze({state:readonly(state),setDescriptor,search,choose})
}
