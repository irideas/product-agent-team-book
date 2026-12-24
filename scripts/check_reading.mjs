import {createRequire} from 'node:module'
import fs from 'node:fs'
import http from 'node:http'
import {pathToFileURL} from 'node:url'
import {resolve,extname,sep} from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const {chromium}=createRequire(import.meta.url)(process.argv[2])
const hash=x=>createHash('sha256').update(x).digest('hex')
const get=x=>fs.readFileSync(x,'utf8')
const candidate=JSON.parse(get('site/2.0/build.json')),ref=JSON.parse(get('../edition-2/prepared.json'))
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1')
 let f=resolve('site','.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''))
 if(!f.startsWith(resolve('site')+sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.woff2':'font/woff2','.zip':'application/zip'})[extname(f)]||'application/octet-stream')
 res.end(fs.readFileSync(f))
})
await new Promise(done=>server.listen(0,'127.0.0.1',done))
const site='http://127.0.0.1:'+server.address().port+'/'
let b
const evidence={build:candidate.label,sourceDigest:candidate.sourceDigest,views:[],console:[],checks:[],remote:[]}
fs.mkdirSync('evidence',{recursive:true})
try{
 b=await chromium.launch({headless:false,channel:'chrome',args:['--disable-background-networking','--no-default-browser-check']})
 evidence.browser=b.version()
 let scenarios=[[1363,936,'web',true],[390,844,'web',true],[760,960,'web',true],[1019,900,'web',true],[1363,936,'chapters',true],[390,844,'book',true],[760,960,'chapters',false],[390,844,'web',false]]
 if(process.argv.includes('smoke'))scenarios=scenarios.slice(0,1)
 for(let [width,height,mode,js]of scenarios){
 let ctx=await b.newContext({viewport:{width,height},offline:mode!=='web',javaScriptEnabled:js}),p=await ctx.newPage()
 p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(45000)
 p.on('pageerror',e=>{console.log('pageerror',e.message.slice(0,155));evidence.console.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(site))evidence.remote.push(r.url())})
 let base=mode==='web'?site+'2.0/':pathToFileURL(resolve(mode+'.html')).href
 let view={width,height,mode,js};evidence.views.push(view)
 const tag=width+'-'+mode+(js?'':'-none')
 const shot=async k=>p.screenshot({path:'evidence/'+tag+'-'+k+'.png'})
 const goto=async id=>{if(p.url()==='about:blank')await p.goto(base+'#'+id);else {await p.evaluate(id=>{history.replaceState(null,'','#'+id);window.dispatchEvent(new PopStateEvent('popstate'))},id);if(id==='L402')await p.reload();}await p.waitForTimeout(160)}
 await goto('intro')
 let x=await p.evaluate(()=>{
 let find=document.querySelector('.find'),main=document.querySelector('main'),ids=Array.from(document.querySelectorAll('[id]'),x=>x.id)
 let r=find.getBoundingClientRect(),articles=[...document.querySelectorAll('main .chapter')]
 return {body:main.offsetWidth,size:getComputedStyle(main).fontSize,leading:getComputedStyle(main).lineHeight,excess:document.documentElement.scrollWidth-document.documentElement.clientWidth,center:(r.left+r.right-document.documentElement.clientWidth)/2,noReturn:getComputedStyle(document.querySelector('#back')).display==='none',save:document.querySelector('#save summary').getBoundingClientRect().width,dup:ids.length-new Set(ids).size,
 broken:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash).slice(0,12),
 missing:[...document.images].filter(i=>!i.closest('dialog')&&(!i.complete||!i.naturalWidth||!i.alt)).map(i=>i.alt.slice(0,40)),
 cards:document.querySelectorAll('details.card').length,roles:document.querySelectorAll('tr[id^="rr-"]').length,
 img:document.querySelectorAll('main img').length,core:document.querySelectorAll('#core img').length,chapters:articles.length,
 pdlc:document.querySelectorAll('#pdlc h2').length,practices:document.querySelectorAll('#practices .cardlinks a').length,
 sample:document.querySelector('#L245').querySelector('summary').textContent}
 })
 Object.assign(view,x);console.log(tag,JSON.stringify(x).slice(0,430))
 await shot('intro')
 assert.equal(x.dup,0);assert.deepEqual(x.broken,[]);assert.deepEqual(x.missing,[]);assert.equal(x.excess,0);assert(x.noReturn&&x.save>0);assert.equal(x.cards,286);assert.equal(x.roles,126);assert.equal(x.practices,425);assert.equal(x.core,5);assert.equal(x.pdlc,9)
 if(width===1363){assert(x.body>=779&&parseFloat(x.size)>=18);assert(await p.locator('.toc').isVisible())}
 let actual=await p.evaluate(()=>{let body=document.querySelector('main');return {
 raw:body.textContent,
 pairs:[...body.querySelectorAll('.card')].map(c=>[c.id,[...c.querySelectorAll('a[href^="#rr-"]')].map(x=>x.hash),[...c.querySelectorAll('a[href^="#method-P"]')].map(x=>x.hash),['用途','工作依据与内容','完成条件','使用与交接','加速路径'].filter(t=>!c.textContent.includes(t))]),
 links:[...body.querySelectorAll('#practices .cardlinks')].map(x=>[...x.querySelectorAll('a')].map(i=>i.hash.slice(2))),
 ids:[...body.querySelectorAll('img')].map(i=>i.getAttribute('src').slice(0,18))}})
 view.textSHA=hash(actual.raw)
 let incomplete=[]
 for(let [id,people,pr,gaps]of actual.pairs){
 let c=ref.cards[id.slice(1)]
 assert.deepEqual(people,c.people.map(([j])=>'#rr-'+j+'-'+c.stage),id)
 assert.deepEqual(pr,c.pr.map(j=>'#method-P'+String(j).padStart(2,'0')))
 if(gaps.length)incomplete.push([id,gaps])
 }
 assert.equal(incomplete.length,0)
 if(incomplete.length){console.log('card fields',incomplete.length,incomplete.slice(0,3));view.exceptions=incomplete}
 actual.links.forEach((a,i)=>assert.deepEqual(a,ref.acts[i+1].lines.map(String)))
 if(mode!=='web')assert(actual.ids.every(x=>x.startsWith('data:image')))
 if(!js){
  await p.locator('#method-P26').scrollIntoViewIfNeeded()
  await p.locator('#practices a[href="#L245"]').last().click()
  await p.locator('#L245 summary').click()
  assert(await p.locator('#L245 .inner').isVisible())
  await shot('native')
  await ctx.close();continue
 }
 assert(Math.abs(x.center)<1)
 const to=async(selector,name)=>{
 let r=p.locator(selector).first()
 await r.scrollIntoViewIfNeeded()
 await r.focus()
 await r.press('Enter')
 await p.waitForFunction(s=>location.hash==='#'+s,name)
 await p.waitForTimeout(80)
 assert(await p.locator('#'+name).isVisible())
 }
 if(width===1363){
  const fold=p.locator('#toggle'), left=p.locator('#directory')
  await fold.press('Enter')
  assert(!await left.isVisible())
  assert.equal(await fold.getAttribute('aria-expanded'),'false')
  assert(await p.locator('main').evaluate(e=>e.offsetWidth>=779))
  await shot('fold')
  await fold.press('Enter')
  assert(await left.isVisible())
  assert.equal(await fold.getAttribute('aria-expanded'),'true')
  view.fold=true
 }
 if(width===1363||width===390){
  await p.locator('#intro .diagram').first().click()
  if(await p.locator('#zoom').isVisible()){await p.keyboard.press('Escape')}
 }
 await goto('core')
 await p.locator('#core .diagram').first().click()
 assert(await p.locator('#zoom').isVisible());await shot('core')
 await p.locator('#enlarge').click();assert(await p.locator('.wide').isVisible())
 const pan=p.locator('.pan')
 view.widths=await pan.evaluate(e=>[e.clientWidth,e.scrollWidth,e.querySelector('img').naturalWidth])
 assert(view.widths[1]>view.widths[0])
 await pan.evaluate(e=>e.scrollTo((e.scrollWidth-e.clientWidth)/2,280))
 await shot('zoom')
 await p.keyboard.press('Escape')
 await goto('method-P26')
 let link=p.locator('#method-P26 + p + .cardlinks a[href="#L245"]').first()
 await link.evaluate(a=>{a.scrollIntoView({block:'center'});a.focus({preventScroll:true})})
 let initY=await p.evaluate(()=>scrollY),lid=await link.getAttribute('id')
 await link.press('Enter')
 assert(await p.locator('#L245 .inner').isVisible());await shot('card')
 await to('#L245 a[href="#rr-1-2"]','rr-1-2')
 await p.locator('#back').click();await p.waitForFunction(()=>location.hash==='#L245')
 assert(await p.locator('#L245 .inner').isVisible())
 await p.locator('#back').click();await p.waitForFunction(()=>location.hash==='#method-P26')
 await p.waitForTimeout(100)
 view.restore=await p.evaluate(()=>[document.activeElement.id,window.scrollY])
 assert.equal(view.restore[0],lid);assert(Math.abs(view.restore[1]-initY)<5,JSON.stringify([view.restore,initY]))
 await p.keyboard.press('Control+k');await p.fill('#query','L605')
 await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#L605')
 assert(await p.locator('#L605 .inner').isVisible());await p.locator('#back').click()
 await p.waitForSelector('#searchbox[open]');await p.keyboard.press('Escape')
 await goto('L402')
 assert(await p.locator('#L402 .inner').isVisible());assert(!await p.locator('#back').isVisible())
 await goto('phase-3')
 if(width===1363){assert.equal(await p.locator('#right .on').getAttribute('href'),'#phase-3');await shot('phases')}
 if(width<=1019){await p.click('#outline');assert(await p.locator('#pop a[href="#phase-3"]').count());await p.keyboard.press('Escape');await p.click('#menu');assert(await p.locator('#pop a[href="#orgm"]').count());await p.keyboard.press('Escape')}
 await p.click('#save summary')
 assert(await p.locator('#save a').first().isVisible())
 await shot('save')
 await p.keyboard.press('Escape')
 if(width===1363&&mode==='web'||width===390&&mode==='book'){
  view.readerRoutes=[]
  for(let [start,targets]of [['home',['engm','adopt','info','orgm','mand']],['home',['orgm','prof']],['home',['operateT','recoverT','support','oper','exit25']],['home',['pdlc','phase-2','req','flow','acc']],['home',['casex','pdlc']]]){
   await goto(start);let k=start
   for(let v of targets){let sel='#'+k+' a[href="#'+v+'"]'
    if(k.startsWith('phase-'))sel='#'+k+' + .row a[href="#'+v+'"]'
    await to(sel,v);k=v}
   view.readerRoutes.push([start,...targets])
  }
  for(let j=1;j<=9;j++){
   await goto('pdlc')
   await to('#pdlc .steps a[href="#phase-'+j+'"]','phase-'+j)
   let link=p.locator('#phase-'+j+' + .row + .rel a').first()
   await link.focus();await link.press('Enter')
   await p.waitForFunction(j=>location.hash==='#phasecards-'+(j-1),j)
   let detail=p.locator('#phasecards-'+(j-1)+' ~ details.card').first()
   await detail.locator('summary').click()
   assert(await detail.locator('.inner').isVisible())
   await p.locator('#back').click();await p.waitForFunction(j=>location.hash==='#phase-'+j,j)
   assert.equal(await p.evaluate(()=>document.activeElement.id),await link.getAttribute('id'))
  }
  view.phaseReturns=9
  await goto('rr-3-1')
  await to('#rr-3-1 a[href="#L175"]','L175')
  await to('#L175 a[href="#req-h12"]','req-h12')
  if(width===1363)assert.equal(await p.locator('#right .on').getAttribute('href'),'#req-h12')
  await shot('requirements')
  await goto('casex-h2');await shot('case')
  const rows=p.locator('#casex table tbody tr')
  assert.equal(await rows.count(),6)
  for(let j=0;j<6;j++){
    for(const c of [1,2]){
     let route=rows.nth(j).locator('td').nth(c).locator('a')
     const count=await route.count()
     assert(count>0)
     for(let i=0;i<count;i++){
       const a=route.nth(i), dest=await a.getAttribute('href')
       await a.focus();await a.press('Enter')
       await p.waitForFunction(d=>location.hash===d,dest)
       assert(await p.locator(dest).isVisible())
       await p.locator('#back').click()
       await p.waitForFunction(d=>location.hash==='#casex-h2'&&document.activeElement.id===d,await a.getAttribute('id'))
     }
    }
  }
  view.caseLinks=await p.locator('#casex table a').count()
  for(let line of [199,484,551]){
    await goto('pdlc')
    await to('#pdlc a[href="#L'+line+'"]','L'+line)
    assert(await p.locator('#L'+line+' .inner').isVisible())
  }
  view.stageLinks=[199,484,551]
  await goto('home');await shot('home')
 }
 if(width===1363&&mode==='web'){
  await p.goto(site+'1.0/introduction.html'); await p.waitForTimeout(420)
  let id=await p.locator('h2[id]').first().getAttribute('id')
  assert(id);await p.goto(site+'1.0/introduction.html#'+encodeURIComponent(id))
  view.oldAnchor=id;view.oldBody=await p.locator('.vp-doc').first().evaluate(el=>el.offsetWidth)
  await shot('legacy')
 }
 await ctx.close()
 }
 assert(!evidence.console.length)
 assert(!evidence.remote.length,JSON.stringify(evidence.remote.slice(0,4)))
 assert.equal(new Set(evidence.views.map(x=>x.textSHA)).size,1)
 evidence.pass=true
}finally{
 fs.writeFileSync('evidence/tests.json',JSON.stringify(evidence,null,2))
 if(b)await b.close();server.close()
}
