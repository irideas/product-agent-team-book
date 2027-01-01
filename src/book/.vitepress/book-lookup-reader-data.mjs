import {createBookLookupSlice,LOOKUP_SCOPE,SOURCE_REVISION,lookupObjectKeys} from './book-lookup-slice.mjs'
import {readerRequest,readerDescriptor,isReaderScopeVersion,READER_SCOPE} from './theme/book-lookup-reader-model.mjs'

const atom=x=>typeof x==='string'&&x.length>0&&x.length<=512&&x.isWellFormed()&&x.trim()===x&&!/[\u0000-\u001f\u007f]/u.test(x)
const fixedFields=(x,keys)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&
  [Object.prototype,null].includes(Object.getPrototypeOf(x))&&Reflect.ownKeys(x).length===keys.length&&
  keys.every(k=>Object.hasOwn(x,k)&&Object.hasOwn(Object.getOwnPropertyDescriptor(x,k),'value'))
const currentFields=['actorId','bookId','scopeVersion','scope','sourceRevision','presentation']
const proofFields=['state','permissionRef','validFrom','validUntil']
function utcInstant(value){
  const s=value instanceof Date?value.toISOString():value
  if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(s))return NaN
  const t=Date.parse(s)
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,19)===s.slice(0,19)?t:NaN
}
function currentContext(x,r,now){
  if(!fixedFields(x,currentFields)||x.scope!==LOOKUP_SCOPE||x.sourceRevision!==SOURCE_REVISION||
      x.scopeVersion!==r.scopeVersion||![x.actorId,x.bookId].every(atom)||!fixedFields(x.presentation,proofFields))return null
  const p=x.presentation
  const time=utcInstant(now),from=typeof p.validFrom==='string'?utcInstant(p.validFrom):NaN,until=typeof p.validUntil==='string'?utcInstant(p.validUntil):NaN
  if(p.state!=='AUTHORIZED_BOUNDED_READER_PROJECTION'||!atom(p.permissionRef)||
      ![time,from,until].every(Number.isFinite)||!(from<=time&&time<until))return null
  return {actorId:x.actorId,bookId:x.bookId,scopeVersion:x.scopeVersion,scope:x.scope,sourceRevision:x.sourceRevision,
    presentation:{state:p.state,permissionRef:p.permissionRef,validFrom:p.validFrom,validUntil:p.validUntil}}
}
const base=r=>({requestId:r.requestId,scopeVersion:r.scopeVersion,scope:READER_SCOPE})
const unknown=r=>({...base(r),status:'UNKNOWN',items:[],via:null})
function item(x){
  const o=x.object,t=x.target
  return {objectKey:o.key,name:o.name,type:o.type,primaryRole:o.primaryRole,stage:o.stage,activity:o.activity,
    practices:[...o.practices],sourceRevision:o.sourceRevision,target:{path:t.path,title:t.title,headingId:t.headingId,firstLine:t.firstLine,lastLine:t.lastLine,href:t.href}}
}
function projection(r,result){
  if(result?.scope!==READER_SCOPE||result.scopeVersion!==r.scopeVersion||
    result.authorizationVerifiedByTool!==false||result.historyCreated!==false||result.coverage!=='COMPLETE_LOCAL_TWO_OBJECTS')return unknown(r)
  let items
  if(result.status==='FOUND')items=[item(result)]
  else if(result.status==='AMBIGUOUS'&&Array.isArray(result.candidates)&&result.candidates.length===2)items=result.candidates.map(item)
  else if(result.status==='NO_MATCH_IN_SCOPE')items=[]
  else return unknown(r)
  const via=result.via?{kind:result.via.kind,label:result.via.label}:null
  // Only explicit public professional fields from the actual C01 result.
  // Never forward source refs, permission proofs, raw fixed bytes or reasons.
  return {...base(r),status:result.status,items,via}
}
// Trusted Node host. No real authority provider/transport is installed here.
// resolveCurrentScope supplies authorized current actor/book and an independent
// presentation decision; the browser supplies neither actor nor permission.
export function createLookupReaderData({resolveCurrentScope,resolveAccess,readExpected,readObserved,clock=()=>new Date()}={}){
  if([resolveCurrentScope,resolveAccess,readExpected,readObserved,clock].some(x=>typeof x!=='function'))
    throw new TypeError('Trusted reader data ports required.')
  const lookup=createBookLookupSlice({resolveAccess,readExpected,readObserved,clock})
  async function authorizedLookup(r){
    const first=currentContext(await resolveCurrentScope({phase:'BEFORE_LOOKUP',scopeVersion:r.scopeVersion}),r,clock())
    if(!first)return null
    const result=await lookup({actorId:first.actorId,bookId:first.bookId,scopeVersion:first.scopeVersion,scope:first.scope,
      purpose:'read-accepted-knowledge-slice',sourceRevision:first.sourceRevision,query:r.query})
    const last=currentContext(await resolveCurrentScope({phase:'AFTER_LOOKUP',scopeVersion:r.scopeVersion}),r,clock())
    if(!last||JSON.stringify(first)!==JSON.stringify(last))return null
    return result
  }
  // Separate trusted host operation, performed before installing a reader.
  // C01 verifies independent exact expectation, actual fixed bytes and real
  // locked renderer. No descriptor is accepted from a query reply or caller.
  async function prepareDescriptor(scopeVersion){
    if(!isReaderScopeVersion(scopeVersion))return null
    try{
      const result=await authorizedLookup({scopeVersion,query:{kind:'object',objectKey:lookupObjectKeys[0]}})
      if(result?.status!=='FOUND'||result.coverage!=='COMPLETE_LOCAL_TWO_OBJECTS'||result.object?.key!==lookupObjectKeys[0])return null
      return readerDescriptor({scope:result.scope,scopeVersion:result.scopeVersion,target:result.target})
    }catch{return null}
  }
  async function read(input){
    const r=readerRequest(input)
    if(!r)return null
    try{return projection(r,await authorizedLookup(r))}catch{return unknown(r)}
  }
  return Object.freeze({prepareDescriptor,lookup:read})
}
