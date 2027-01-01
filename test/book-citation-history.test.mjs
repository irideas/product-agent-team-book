import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const bookRoot=fileURLToPath(new URL('../',import.meta.url))
const routerPath=new URL('../node_modules/vitepress/dist/client/app/router.js',import.meta.url)
const routerBytes=fs.readFileSync(routerPath),version=JSON.parse(fs.readFileSync(new URL('../node_modules/vitepress/package.json',import.meta.url),'utf8')).version
assert.equal(version,'2.0.0-alpha.21')
assert.equal(createHash('sha256').update(routerBytes).digest('hex'),'12ac4c28cd0df3ac426c728e4bee2c7b4cf45e2bb7a296ed9c946afdce257ede')
const core=fs.readFileSync(new URL('../src/book/.vitepress/theme/citation-history.mjs',import.meta.url),'utf8')

// Real locked router.js (exact bytes) links only to synthetic dependency ports
// inside the VM. No browser, actual product pages, server or network.
const harness = function(start,native,opts) {
  let seq=0,index=0,build='fictional-fixed-build-A',scrollY=23,hold=false,previousBefore,unknownNative=false
  const stack=[{url:start,key:'actual-native-0',state:{hostExisting:'initial'}}], writes=[],focus=[],fallbacks=[],nativeFocus=[],loads=[],scheduled=[],pending=[],goCalls=[],gates=[]
  const location={}
  for(const k of ['href','pathname','search','hash','origin'])Object.defineProperty(location,k,{get:()=>new URL(stack[index].url)[k]})
  const copy=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x))
  const history={
    get state(){return copy(stack[index].state)},
    pushState(state,title,url){const to=new URL(url??location.href,location.href).href;stack.splice(index+1);stack.push({url:to,key:'actual-native-'+(++seq),state:copy(state)});index++;writes.push({kind:'push',url:to,key:stack[index].key,state:copy(state)})},
    replaceState(state,title,url){stack[index].url=new URL(url??location.href,location.href).href;stack[index].state=copy(state);writes.push({kind:'replace',url:stack[index].url,key:stack[index].key,state:copy(state)})}
  }
  const rawReplace=history.replaceState,rawPush=history.pushState
  const navigation=native?{get currentEntry(){const x=stack[index];return unknownNative?null:{key:x.key,url:x.url,sameDocument:true,index}}}:undefined
  const listeners=new Map(),document={
    getElementById(id){return {id,focus(){nativeFocus.push(id);document.activeElement=this},scrollIntoView(){},hasAttribute(){return true}}},
    activeElement:null
  }
  class Element {
    constructor(href){this.href=new URL(href,location.href).href;this.baseURI=location.href}
    closest(s){return s==='a'?this:null} hasAttribute(){return false} getAttribute(n){return n==='href'?this.href:null}
  }
  function dispatch(event){
    for(const row of [...(listeners.get(event.type)||[])].sort((a,b)=>Number(b.capture)-Number(a.capture))){
      const p=row.fn(event);if(p&&typeof p.then==='function')pending.push(p)
    }
    return !event.defaultPrevented
  }
  const window={addEventListener(type,fn,opts){if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push({fn,capture:opts===true||opts?.capture===true})},dispatchEvent:dispatch,scrollTo(_,y){scrollY=y},get scrollY(){return scrollY}}
  function HashChangeEvent(type,opts){return {type,...opts,preventDefault(){this.defaultPrevented=true}}}
  Object.assign(globalThis,{location,history,window,document,Element,SVGAElement:class{},HashChangeEvent,requestAnimationFrame:fn=>queueMicrotask(fn),fetch:()=>{throw Error('unexpected network')},navigation})
  const pageData=p=>({default:{name:p},__pageData:{relativePath:p==='/'?'index.md':p.slice(1).replace(/\.html$/,'.md'),isNotFound:false}})
  const router=createRouter(pathname=>{loads.push(pathname);return hold?new Promise(resolve=>gates.push({pathname,resolve:()=>resolve(pageData(pathname))})):Promise.resolve(pageData(pathname))},{name:'fallback'})
  const addr=x=>citationAddress(x,location.href,false)
  const routeMatches=x=>{const u=new URL(x);return addr(location.href)===x&&addr(router.route.path)===addr(u.pathname)&&router.route.hash===decodeURIComponent(u.hash)&&router.route.query===u.search&&router.route.data.relativePath===pageData(u.pathname).__pageData.relativePath}
  const initialize=async()=>{
    await router.go(location.href,{initialLoad:true})
    if(opts.cancel)router.onBeforeRouteChange=()=>false
    const api=installCitationHistory({
      router,history,location,navigation,makeId:()=>opts.noKey?null:'opaque-local-'+(++seq),
      readVersion:()=>build,routeMatches,confirmDestination:(_s,href)=>!!new URL(href).hash,
      restoreSource(s){if(opts.badSource||s.page!==router.route.data.relativePath)return false;focus.push({section:s.section,ordinal:s.ordinal,url:location.href,key:stack[index].key});return true},
      fallback(){fallbacks.push(location.href)},readScroll:()=>scrollY,schedule:fn=>scheduled.push(fn)
    })
    window.addEventListener('popstate',api.onPopState,{capture:true})
    window.addEventListener('hashchange',api.onHashChange,{capture:true})
    const orig=router.go
    router.go=function(...args){const p=orig.apply(this,args);goCalls.push(p);return p}
    const click=(href,section,ordinal=0,{trusted=true,activate=true}={})=>{
      const link=new Element(href),event={type:'click',target:link,button:0,isTrusted:trusted,defaultPrevented:false,preventDefault(){this.defaultPrevented=true}}
      const origin=location.href,page=router.route.data.relativePath
      const before=goCalls.length;dispatch(event)
      let recorded=false
      if(trusted&&event.defaultPrevented&&activate)recorded=api.activate({version:build,page,origin,target:link.href,section,ordinal,inventory:['synthetic-static-sequence']})
      return {recorded,nativeInvoked:goCalls.length===before+1,done:goCalls.at(-1)}
    }
    function pop(delta){
      const i=index+delta;if(i<0||i>=stack.length)throw Error('test attempted invalid history move')
      index=i;const before=pending.length
      dispatch({type:'popstate',state:history.state,isTrusted:true})
      return Promise.all(pending.slice(before))
    }
    return {router,api,click,pop,focus,writes,loads,fallbacks,wave:scheduled,flush:()=>{while(scheduled.length)scheduled.shift()()},
      state:()=>({index,length:stack.length,key:stack[index].key,url:location.href,data:history.state}),
      hold:()=>{hold=true},release:()=>{if(!gates.length)throw Error('no actual pending load');gates.shift().resolve()},gateCount:()=>gates.length,
      unhold:()=>{hold=false},user:()=>api.observeUserActivity(),setBuild:v=>{build=v},
      observeMarkerLoss:()=>{history.replaceState(null,'')},
      dropArrivalMarker:()=>{stack[index-1].state={unrelated:true}},
      restoreNative:()=>{unknownNative=false},controlledSameReplace:()=>{history.replaceState({scrollPosition:31},'')},
      rawDropMarker:()=>{rawReplace.call(history,{},'')},loseNative:()=>{unknownNative=true},
      rawPush:(state,url)=>rawPush.call(history,state,'',url)}
  }
  return initialize()
}
async function fixture(start='https://book.example/alpha.html#stage-a',native=false,opts={}){
  const ctx=vm.createContext({URL,console,queueMicrotask,structuredClone})
  const rt=new vm.SourceTextModule(routerBytes.toString('utf8'),{context:ctx,identifier:'actual-locked-router',initializeImportMeta:m=>{m.env={PROD:true};m.hot=undefined}})
  const given={
    '../shared.js':{inBrowser:true,notFoundPageData:{isNotFound:true},treatAsHtml:p=>p.endsWith('.html')||p.endsWith('/')},
    './data.js':{siteDataRef:{value:{cleanUrls:false}}},
    './utils.js':{runtimeBase:()=> '/',withBase:x=>x},
    vue:{inject:()=>null,markRaw:x=>x,nextTick:fn=>Promise.resolve().then(fn),reactive:x=>x,readonly:x=>x}
  }
  const synthetic=new Map()
  await rt.link(name=>{
    const exports=given[name];if(!exports)throw Error('unexpected actual router import '+name)
    if(!synthetic.has(name)){const m=new vm.SyntheticModule(Object.keys(exports),function(){for(const k of Object.keys(exports))this.setExport(k,exports[k])},{context:ctx});synthetic.set(name,m)}
    return synthetic.get(name)
  })
  const c=new vm.SourceTextModule(core,{context:ctx,identifier:'actual-citation-history-core'});await c.link(()=>{throw Error('unexpected import')})
  // Real router createRouter does not activate until synthetic environment is installed.
  await c.evaluate();await rt.evaluate()
  ctx.createRouter=rt.namespace.createRouter;ctx.installCitationHistory=c.namespace.installCitationHistory;ctx.citationAddress=c.namespace.citationAddress
  ctx.args={start,native,opts}
  return vm.runInContext('('+harness.toString()+')(args.start,args.native,args.opts)',ctx)
}
const tick=()=>new Promise(resolve=>setImmediate(resolve))
const plain=x=>JSON.parse(JSON.stringify(x))
async function citation(f,href,section,ordinal=0){const x=f.click(href,section,ordinal);assert.equal(x.nativeInvoked,true);assert.equal(x.recorded,true);await x.done;await tick()}
async function traverse(f,delta){await f.pop(delta);await tick();f.flush()}
function focusSections(f){return plain(f.focus).map(x=>[x.section,x.ordinal])}

for(const native of [false,true])test('actual locked router same-address occurrence repeated and forward/back: '+(native?'native Navigation API key':'fallback marker'),async()=>{
  const f=await fixture('https://book.example/signoff.html#shared',native)
  const base=f.state(), pushBefore=f.writes.filter(x=>x.kind==='push').length
  await citation(f,base.url,'occupation-a',0)
  assert.equal(f.state().length,2);assert.notEqual(f.state().key,base.key)
  await citation(f,base.url,'occupation-b',1)
  assert.equal(f.state().length,3);assert.equal(f.writes.filter(x=>x.kind==='push').length-pushBefore,2)
  if(!native)assert.equal(typeof f.state().data.__patCitationEntryV1,'string')
  await traverse(f,-1);assert.deepEqual(focusSections(f),[['occupation-b',1]])
  await traverse(f,-1);assert.deepEqual(focusSections(f),[['occupation-b',1],['occupation-a',0]])
  await traverse(f,1);assert.equal(f.focus.length,2)
  await traverse(f,-1);assert.deepEqual(focusSections(f).at(-1),['occupation-a',0])
  await f.router.go(base.url);assert.equal(f.state().length,3) // ordinary same-site navigation adds no entry
})

test('actual distinct-page same target, middle traversal and new branch do not consume earlier source relationships',async()=>{
  const f=await fixture()
  await citation(f,'/signoff.html#shared','occupation-a')
  await citation(f,'/risk.html#acceptance','signoff-risk')
  await traverse(f,-1);assert.deepEqual(focusSections(f),[['signoff-risk',0]])
  await traverse(f,-1);assert.deepEqual(focusSections(f).at(-1),['occupation-a',0])
  await f.router.go('/other-role.html#stage-b')
  await citation(f,'/signoff.html#shared','occupation-b',2)
  const second=f.state().key
  await traverse(f,-1);assert.deepEqual(focusSections(f).at(-1),['occupation-b',2])
  await traverse(f,1);assert.equal(f.state().key,second)
  await traverse(f,-1);assert.deepEqual(focusSections(f).at(-1),['occupation-b',2])
  assert.equal(f.writes.filter(x=>x.kind==='push').length,4)
})

test('true early after callback race from two same pathname occurrences is ambiguous; later clean independent traversal may restore',async()=>{
  const f=await fixture('https://book.example/signoff.html#shared')
  await citation(f,f.state().url,'first')
  await citation(f,f.state().url,'second')
  f.hold();const one=f.pop(-1);await tick();assert.equal(f.gateCount(),1)
  const two=f.pop(-1);await tick();assert.equal(f.gateCount(),2)
  f.release();await tick();f.flush();assert.equal(f.focus.length,0)
  f.release();await Promise.all([one,two]);await tick();f.flush();assert.equal(f.focus.length,0)
  f.unhold();await traverse(f,1);assert.equal(f.focus.length,0)
  await traverse(f,-1);assert.deepEqual(focusSections(f),[['first',0]])
})

test('an actually scheduled return is cancelled by newer navigation, user focus or changed build, not by a later pathname coincidence',async()=>{
  for(const change of ['user','nav','build']){
    const f=await fixture()
    await citation(f,'/signoff.html#shared','exact-trigger')
    await f.pop(-1);await tick();assert.equal(f.wave.length,1)
    if(change==='user')f.user()
    else if(change==='nav')await f.router.go('/other-role.html#stage-b')
    else f.setBuild('fictional-revision-B')
    f.flush();assert.equal(f.focus.length,0,change)
  }
})

test('legitimate same-address cancellation and unconfirmed identity/version do not create false browser occurrences',async()=>{
  for(const opts of [{cancel:true},{noKey:true}]){
    const f=await fixture('https://book.example/signoff.html#shared',false,opts)
    const b=f.state(),x=f.click(b.url,'bad');assert.equal(x.nativeInvoked,true);assert.equal(x.recorded,false);await x.done;assert.equal(f.state().length,b.length)
  }
  const f=await fixture('https://book.example/signoff.html#shared',true)
  f.setBuild(null);const x=f.click(f.state().url,'no-build');assert.equal(x.recorded,false);await x.done;assert.equal(f.state().length,1)
  f.setBuild('fictional-fixed-build-A');const a=f.click(f.state().url,'untrusted',0,{trusted:false});assert.equal(a.recorded,false);await a.done;assert.equal(f.state().length,1)
  // A direct arrival has no recorded source to restore.
  await f.router.go('/other-role.html#stage-b');await traverse(f,-1);assert.equal(f.focus.length,0)
})

test('actual missing marker/native key and nonunique source observation fail closed without breaking normal traversal',async()=>{
  for(const native of [false,true]){
    const f=await fixture(undefined,native)
    await citation(f,'/signoff.html#shared','old-record')
    if(native)f.loseNative();else f.observeMarkerLoss()
    await traverse(f,-1);assert.equal(f.focus.length,0)
    assert.match(f.state().url,/alpha\.html/)
  }
  const arrival=await fixture()
  await citation(arrival,'/signoff.html#shared','old-arrival')
  arrival.dropArrivalMarker()
  await traverse(arrival,-1);assert.equal(arrival.focus.length,0);assert.match(arrival.state().url,/alpha\.html/)
  const f=await fixture(undefined,false,{badSource:true})
  await citation(f,'/signoff.html#shared','no-longer-unique')
  await traverse(f,-1);assert.equal(f.focus.length,0)
})


test('an observed different fixed build expires prior associations, even if a later candidate exposes the old build label again',async()=>{
  const f=await fixture()
  await citation(f,'/signoff.html#shared','previous-build-source')
  f.setBuild('fictional-fixed-build-B')
  await traverse(f,-1);assert.equal(f.focus.length,0)
  f.setBuild('fictional-fixed-build-A')
  await traverse(f,1);await traverse(f,-1);assert.equal(f.focus.length,0)
})

test('explicit limit: an external raw original replace bypassing installed history adapter is unobservable at departure in fallback',async t=>{
  const f=await fixture()
  await citation(f,'/signoff.html#shared','old-record')
  const key=f.state().key
  f.rawDropMarker()
  assert.equal(f.state().key,key);assert.equal(f.state().data.__patCitationEntryV1,undefined)
  // The browser gives only the arrival popstate. This bypass is deliberately
  // outside the trusted locked-router path; record the actual effect, do not
  // count it as a fail-closed case or a genuine runtime authority proof.
  await traverse(f,-1)
  assert.equal(f.focus.length,1)
  t.diagnostic('Observed one return under unobserved raw departure overwrite: not a supported safety guarantee.')
})


test('actual overlapping held go and rejected beforePageLoad without after settle; later proven independent go and return recover',async()=>{
  const f=await fixture()
  f.hold()
  const held=f.router.go('/held.html#wait')
  await tick();assert.equal(f.gateCount(),1)
  let rejectionCalls=0
  f.router.onBeforePageLoad=href=>{
    if(new URL(href,'https://book.example').pathname==='/failure.html'){
      rejectionCalls++;throw Error('synthetic actual beforePageLoad rejection')
    }
  }
  const beforeActualLoads=f.loads.length
  await assert.rejects(f.router.go('/failure.html#reject'),/synthetic actual beforePageLoad rejection/)
  assert.equal(rejectionCalls,1);assert.equal(f.loads.length,beforeActualLoads)
  f.release();await held;await tick();f.flush();assert.equal(f.focus.length,0)
  f.unhold();await f.router.go('/recovery.html#ready');await tick()
  assert.match(f.state().url,/recovery\.html#ready$/)
  assert.equal(f.router.route.path,'/recovery.html')
  assert.equal(f.router.route.data.relativePath,'recovery.md')
  await citation(f,'/signoff.html#shared','fresh-independent-source',1)
  await traverse(f,-1)
  assert.deepEqual(focusSections(f),[['fresh-independent-source',1]])
  const neighbor=await fixture('https://book.example/recovery.html#ready')
  await citation(neighbor,'/signoff.html#shared','ordinary-neighbor',1)
  await traverse(neighbor,-1);assert.deepEqual(focusSections(neighbor),[['ordinary-neighbor',1]])
})

test('actual observed transient native occurrence loss during controlled replace retires old relationship; same key cannot resurrect it',async()=>{
  for(const recoverBeforeFirstPop of [false,true]){
    const f=await fixture(undefined,true)
    await citation(f,'/signoff.html#shared','old-authorization-independent')
    const before=f.state()
    const writes=f.writes.length
    f.loseNative();f.controlledSameReplace()
    assert.equal(f.writes.length,writes+1);assert.equal(f.writes.at(-1).kind,'replace')
    assert.equal(f.state().key,before.key);assert.equal(f.state().url,before.url)
    if(recoverBeforeFirstPop)f.restoreNative()
    await traverse(f,-1);assert.equal(f.focus.length,0)
    f.restoreNative()
    await traverse(f,1);assert.equal(f.state().key,before.key)
    await traverse(f,-1);assert.equal(f.focus.length,0,'same previously lost key must not revive relation')
    // Another real, newly accepted citation on a now known independent
    // occurrence can still establish a completely new relationship.
    await citation(f,'/risk.html#acceptance','new-actual-source',2)
    await traverse(f,-1);assert.deepEqual(focusSections(f),[['new-actual-source',2]])
  }
  const neighbor=await fixture(undefined,true)
  await citation(neighbor,'/signoff.html#shared','continuous-known')
  neighbor.controlledSameReplace()
  await traverse(neighbor,-1);assert.deepEqual(focusSections(neighbor),[['continuous-known',0]])
})
