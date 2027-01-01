// Citation return control for the locked router. No content acquisition or
// authority production; the installed theme supplies actual rendered facts.
const MARK = '__patCitationEntryV1'
const ordinary = x => x !== null && typeof x === 'object' &&
  (Object.getPrototypeOf(x) === Object.prototype || Object.getPrototypeOf(x) === null)
const same = (a,b) => !!a && !!b && a.key === b.key && a.url === b.url
const MAX = 256

// Match the locked VitePress normalizeHref for the project's ordinary static
// routes; never invent relationships from different encoded paths or queries.
export function citationAddress(href, base, cleanUrls = false) {
  try {
    if(typeof href!=='string'||typeof base!=='string')return null
    const url = new URL(href, base)
    if (url.origin !== new URL(base).origin || url.hash.includes(':~:')) return null
    url.pathname = url.pathname.replace(/(^|\/)index(\.html)?$/, '$1')
    if (cleanUrls) url.pathname = url.pathname.replace(/\.html$/, '')
    else if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) url.pathname += '.html'
    return url.href
  } catch { return null }
}

// activate is called only from the actual trusted citation click observer;
// it is not a general API for claiming arbitrary links, history or authority.
export function installCitationHistory({
  router, history, location, navigation, cleanUrls = false, makeId,
  readVersion, routeMatches, confirmDestination, restoreSource,
  fallback = () => {}, readScroll, schedule
}) {
  const address = href => citationAddress(href, location.href, cleanUrls)
  const mint = () => { const id=makeId();return typeof id==='string'&&id ? id : null }
  const known = new Set(), relations = new Map(), successors = new Map()
  const priorPush = history.pushState, priorReplace = history.replaceState
  let navEpoch = 0, userEpoch = 0, last = null, wave = null, entering = null, activeVersion=null
  const version = () => {
    try {
      const v=readVersion()
      if(typeof v!=='string'||!v)return null
      if(activeVersion&&activeVersion!==v)relations.clear()
      activeVersion=v
      return v
    }catch{return null}
  }
  const routeOK = href => { try { return routeMatches(href) === true } catch { return false } }
  function nativeEntry() {
    try {
      const v = navigation?.currentEntry, url = address(location.href)
      if (!v || typeof v.key !== 'string' || !v.key || !Number.isInteger(v.index) ||
          v.index < 0 || v.sameDocument !== true || !url || address(v.url) !== url) return null
      return {key: 'native:'+v.key, url}
    } catch { return null }
  }
  const native = !!nativeEntry()
  function readEntry() {
    if (native) return nativeEntry()
    try {
      const s=history.state, url=address(location.href)
      return ordinary(s) && known.has(s[MARK]) && url ? {key:'marker:'+s[MARK],url} : null
    } catch { return null }
  }
  function current() {
    const observed=readEntry()
    if(!observed&&last){
      // Actual observed identity loss retires dependencies of the last proven
      // occurrence; the same key returning later cannot revive those edges.
      const lost=last;last=null;retire(lost.key);successors.delete(lost.key);interrupt()
    }
    return observed
  }
  function token() {
    let id
    try { id=mint() } catch { return null }
    if (!id || known.has(id)) return null
    known.add(id)
    if (known.size > MAX * 4) {
      const old=known.values().next().value
      known.delete(old)
      for (const [k,r] of relations) if (r.origin.key==='marker:'+old || r.arrival.key==='marker:'+old) relations.delete(k)
    }
    return id
  }
  if (!native) {
    try {
      const id=ordinary(history.state) ? token() : null
      if (id) priorReplace.call(history,{...history.state,[MARK]:id},'')
    } catch { /* no proved identity for this occurrence */ }
  }
  last=current()
  // A settled locked go cannot produce another after. For actual pop events,
  // which do not return their promise to us, count callbacks without assigning
  // an ambiguous one to a particular traversal. A failed after makes its
  // origin uncertain; use an upper bound for such rejected go calls.
  const unresolvedPops = w => w.popStarted>0 && w.callbacks < w.popStarted+w.confirmedGoAfter+w.possibleFailedGoAfter
  const busy = () => wave && (wave.activeGo > 0 || unresolvedPops(wave))
  function interrupt() { navEpoch++; if (busy()) wave.ambiguous=true }
  function observeUserActivity() { userEpoch++ }
  function start(kind, href, origin, arrival) {
    navEpoch++
    if (busy()) wave.ambiguous=true
    else wave={debt:0,activeGo:0,popStarted:0,callbacks:0,confirmedGoAfter:0,possibleFailedGoAfter:0,afterFailures:0,ambiguous:false,only:null}
    const op={kind,href:address(href),origin,arrival,epoch:navEpoch,userEpoch,version:version(),wave,
      activation:null,pushes:[],beforeSeen:false,accepted:false,afterSeen:false,cancelled:false}
    if (!wave.only) wave.only=op
    wave.debt++
    if (kind==='go') wave.activeGo++
    else wave.popStarted++
    return op
  }
  const solo = op => op.wave===wave && !op.wave.ambiguous && op.wave.only===op && op.epoch===navEpoch
  function cancel(op) {
    if (op&&!op.cancelled) {
      op.cancelled=true
      if (op.wave.debt>0) op.wave.debt--
    }
  }
  function withMarker(state, id) {
    if(!ordinary(state))return state
    const data={...state}
    delete data[MARK]
    if(id)data[MARK]=id
    return data
  }
  // Record only actual observed push adjacency, for expiry (never for direction).
  // A real new push discards the old forward branch from its current entry.
  function retire(key) {
    relations.delete(key)
    for(const [k,r] of relations)if(r.origin.key===key)relations.delete(k)
  }
  function expireForward(before,after) {
    if(!before||!after||before.key===after.key)return
    let old=successors.get(before.key),steps=0
    while(old&&old!==after.key&&steps++<MAX*4){
      retire(old);const next=successors.get(old);successors.delete(old);old=next
    }
    successors.set(before.key,after.key)
    if(successors.size>MAX*4)successors.delete(successors.keys().next().value)
  }
  function push(state,title,url) {
    const before=current(), args=Array.from(arguments)
    if (!native) args[0]=withMarker(state,token())
    const result=priorPush.apply(history,args)
    const after=current()
    expireForward(before,after)
    const op=busy()&&wave.only?.kind==='go'?wave.only:null
    if (op) {
      op.pushes.push({before,after})
      if (!solo(op)||!before||!after||before.key===after.key) op.wave.ambiguous=true
    } else interrupt()
    last=after
    return result
  }
  function replace(state,title,url) {
    const before=current(), wanted=url===undefined||url===null ? address(location.href) : address(url)
    const args=Array.from(arguments)
    if (!native) {
      // The locked router replaces its own state with scrollPosition/{}.
      // Keep ONLY the occurrence token; never resurrect unrelated old state.
      const id=before&&before.url===wanted ? before.key.slice('marker:'.length) : token()
      args[0]=withMarker(state,id)
    }
    const result=priorReplace.apply(history,args)
    const after=current()
    if (!same(before,after)) {
      if(before) {retire(before.key);successors.delete(before.key)}
      interrupt()
    }
    last=after
    return result
  }
  let boundary=false
  try {
    history.pushState=push;history.replaceState=replace
    boundary=history.pushState===push&&history.replaceState===replace
  } catch { /* ordinary routing still available */ }
  if (!boundary) {
    try { if (history.pushState===push) history.pushState=priorPush } catch {}
    try { if (history.replaceState===replace) history.replaceState=priorReplace } catch {}
  }
  const priorGo=router.go, priorBefore=router.onBeforeRouteChange, priorAfter=router.onAfterRouteChange

  router.onBeforeRouteChange=function(href) {
    const op=entering
    if (op) op.beforeSeen=true
    else interrupt()
    let result
    try { result=priorBefore?.call(this,href) }
    catch (error) { if(op) cancel(op); throw error }
    const done=x=>{if(op){if(x===false)cancel(op);else op.accepted=true}return x}
    return result&&typeof result.then==='function' ? result.then(done,error=>{if(op)cancel(op);throw error}) : done(result)
  }
  function remember(op) {
    const dest=current(), v=version(), a=op.activation
    if (!boundary||!solo(op)||!op.accepted||op.cancelled||!op.afterSeen||!a||op.pushes.length!==1||
        !v||v!==op.version||!dest||!routeOK(dest.url)) return
    const edge=op.pushes[0]
    if (!same(edge.before,op.origin)||!same(edge.after,dest)||edge.before.key===dest.key||
        dest.url!==op.href||a.target!==dest.url) return
    try { if (confirmDestination(a,dest.url)!==true) return } catch { return }
    const k=dest.key
    relations.set(k,{origin:op.origin,arrival:dest,source:a,version:v})
    if(relations.size>MAX)relations.delete(relations.keys().next().value)
  }
  router.go=async function(href,options) {
    const op=start('go',href,current(),null), previous=entering
    entering=op
    let task
    try { task=priorGo.call(this,href,options) }
    catch(error){if(!op.afterSeen)cancel(op);op.wave.ambiguous=true;op.wave.activeGo--;throw error}
    finally{entering=previous}
    try {
      const result=await task
      // In the exact locked go, a non-cancelled normal return has awaited its
      // final after hook. This is completion accounting, not attribution of
      // any ambiguous callback to a particular operation.
      if(op.beforeSeen&&op.accepted&&!op.cancelled)op.wave.confirmedGoAfter++
      else if(!op.beforeSeen&&!op.cancelled)op.wave.possibleFailedGoAfter++
      remember(op);return result
    }catch(error){
      // A go that rejected before any actual failed after cannot have reached
      // its final successful after. If a callback failed in this wave and the
      // rejected go may be its source, keep the conservative pop debt. With
      // all go promises settled and no actual outstanding pop, nothing in
      // this wave can issue a later callback and a new independent wave is safe.
      if(!op.cancelled&&op.wave.afterFailures>0)op.wave.possibleFailedGoAfter++
      if(!op.afterSeen&&!op.wave.ambiguous)cancel(op)
      op.wave.ambiguous=true;throw error
    }finally{op.wave.activeGo--;if(!op.beforeSeen&&!op.afterSeen)op.wave.ambiguous=true}
  }
  function activate(source) {
    const op=busy()&&wave.only?.kind==='go'?wave.only:null, origin=current(), v=version()
    if(!boundary||!op||!solo(op)||!op.beforeSeen||!op.accepted||op.cancelled||op.activation||
       !op.origin||!same(origin,op.origin)||!v||v!==op.version||!routeOK(origin.url)||
       !source||source.version!==v||address(source.origin)!==origin.url||address(source.target)!==op.href) return false
    // Snapshot only a lawful static rendered occurrence supplied by the theme.
    try { op.activation=structuredClone({...source,origin:origin.url,target:op.href}) } catch { return false }
    if(op.href===origin.url){
      // The real locked router's same-address go will not add an entry. Do it
      // once for this one proven trusted citation activation before it resumes.
      if(!ordinary(history.state)){op.activation=null;return false}
      try {
        history.replaceState({...history.state,scrollPosition:readScroll()},'')
        if(!same(current(),origin)){op.activation=null;return false}
        history.pushState({},'',op.href)
        if(op.pushes.length!==1||!op.pushes[0].after){op.wave.ambiguous=true;return false}
      }catch {op.wave.ambiguous=true;return false}
    }
    return true
  }
  function onPopState(event) {
    const from=last, to=current()
    if(event?.isTrusted!==true){interrupt();last=to;return}
    last=to
    // VitePress ignores null state; that is not a load that owes after.
    if(event.state===null){interrupt();return}
    const op=start('pop',location.href,from,to)
    if(!native&&(!ordinary(event.state)||!to||'marker:'+event.state[MARK]!==to.key)) op.wave.ambiguous=true
  }
  function onHashChange(event) {
    if(event?.isTrusted!==true)return
    const actual=current()
    if(!same(last,actual)){interrupt();last=actual}
  }
  function beginAfter(href) {
    if(!busy()){interrupt();return null}
    const w=wave,op=w.only,single=!w.ambiguous&&w.debt===1&&solo(op)
    w.callbacks++;if(w.debt>0)w.debt--
    return {w,op,single,href}
  }
  function finishAfter(receipt) {
    if(!receipt)return
    const {w,op,single,href}=receipt
    if(!single||w!==wave||!solo(op))return
    if(address(href)!==op.href){op.wave.ambiguous=true;return}
    op.afterSeen=true
    if(op.kind!=='pop'||!op.arrival||!same(current(),op.arrival)||!op.version||version()!==op.version||!routeOK(op.href))return
    const previous=op.origin, destination=op.arrival
    const candidate=previous&&relations.get(previous.key)
    const relation=candidate&&same(candidate.arrival,previous)&&same(candidate.origin,destination)&&candidate.version===op.version?candidate:null
    // A history callback is only an acknowledgement; all live identities are
    // checked again after native rendering and scroll/focus have settled.
    schedule(()=>{
      if(!solo(op)||op.userEpoch!==userEpoch||!same(current(),destination)||version()!==op.version||!routeOK(op.href))return
      if(relation){
        try { if(restoreSource(relation.source)===true)return }catch{}
      }
      try { fallback() }catch{}
    })
  }
  router.onAfterRouteChange=async function(href) {
    // Preserve the actual callback's wave at entry, before a prior hook may
    // await. A late continuation can never acknowledge a new wave.
    const receipt=beginAfter(href)
    try {
      const previous=priorAfter?.call(this,href)
      if(previous && typeof previous.then==='function')await previous
      finishAfter(receipt)
    }catch(error){if(receipt)receipt.w.afterFailures++;throw error}
  }
  return Object.freeze({activate,onPopState,onHashChange,observeUserActivity})
}
