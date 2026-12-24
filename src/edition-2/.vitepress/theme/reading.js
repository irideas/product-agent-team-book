(()=>{
'use strict'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],el=id=>document.getElementById(id)
const D=JSON.parse(el('data').textContent),full=document.body.dataset.mode==='book',chapters=$$('.chapter'),back=el('back'),save=el('save'),finder=el('searchbox'),q=el('query'),matches=el('matches'),zoom=el('zoom'),pop=el('pop'),right=el('right')
const asLink=(id,s,c='')=>{let a=document.createElement('a');a.href='#'+id;a.textContent=s;a.className=c;return a}
const hash=()=>{try{return decodeURIComponent(location.hash.slice(1))||'home'}catch{return 'home'}}
const groupKey=k=>D.groups.find(g=>g[2].includes(k))?.[1]
const channel=k=>groupKey(k)??(k==='home'||D.footerOnly.includes(k)?-1:4)
const stack=[],tabLinks=$$('[data-tab]'),side=$$('.left a[href^="#"]')
let current='',lastHead='',queued=false,activeHeads=[],prevY
function title(k){return D.titles[k]||D.title}
function outline(k){
 if(current===k)return
 current=k;lastHead=''
 document.title=title(k)+' · '+D.title+' · '+D.build
 const g=channel(k)
 for(let det of $$('.left .shelf details')){det.hidden=g>0&&g<5&&+det.dataset.l!==g;det.open=det.querySelector('a[href="#'+k+'"]')!==null||(+det.dataset.l===g&&g>0&&g<4)}
 for(let a of tabLinks)a.classList.toggle('on',+a.dataset.tab===g)
 for(let a of side){
  let on=a.hash==='#'+k;a.classList.toggle('on',on)
  if(on){a.setAttribute('aria-current','page');if(a.closest('details'))a.closest('details').open=true}
  else a.removeAttribute('aria-current')
 }
 let link=$('.left a.on'),aside=$('.left')
 if(link&&aside.offsetHeight){let r=link.getBoundingClientRect(),z=aside.getBoundingClientRect();if(r.top<z.top||r.bottom>z.bottom)aside.scrollTop+=r.top-z.top-z.height/3}
 const historyOnly=D.footerOnly.includes(k)
 el('outline').hidden=historyOnly
 if(historyOnly){
  right.replaceChildren('本版的构建记录按时间倒序排列。')
  activeHeads=[]
  return
 }
 right.replaceChildren(asLink(k,'回到章首'))
 activeHeads=(D.allheads[k]||[]).map(([rank,id,text])=>{
 let a=asLink(id,text,'r'+rank);right.append(a);return [el(id),a]}).filter(([e])=>e)
}
function highlight(){
 queued=false
 let y=$('header').offsetHeight+52
 if(full){let now=chapters.find(e=>e.getBoundingClientRect().bottom>y);if(now)outline(now.id)}
 let last=activeHeads.filter(([e])=>e.getBoundingClientRect().top<=y).at(-1)
 let id=last?.[0].id||current
 if(id===lastHead)return
 lastHead=id
 for(let a of right.children){
 let on=a.hash==='#'+id;a.classList.toggle('on',on)
 if(on){
 a.setAttribute('aria-current','location')
 let r=a.getBoundingClientRect(),toc=$('.toc'),z=toc.getBoundingClientRect()
 if(z.height&&(r.top<z.top||r.bottom>z.bottom))toc.scrollTop+=r.top-z.top-z.height*.25
 }else a.removeAttribute('aria-current')
 }
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(highlight)}},{passive:true})
function showReturn(){
 let p=stack.at(-1)
 back.hidden=!p
 back.textContent=p?'← 返回'+(p.name||title(p.k)):'返回'
 if(p)back.title=back.textContent
}
function go(id,focus=true){
 let t=el(id),sec=t?.closest('.chapter')
 if(!sec){if(id==='main'){el('main').focus();return}sec=t=el('home')}
 if(!full)for(let x of chapters)x.hidden=x!==sec
 document.documentElement.classList.remove('boot');outline(sec.id)
 for(let u=t;u&&u!==sec;u=u.parentElement)if(u.tagName==='DETAILS')u.open=true
 let point=t.matches('details')?t.querySelector('summary'):t
 if(focus){if(!point.matches('a,summary,button,[tabindex]'))point.tabIndex=-1;point.focus({preventScroll:true})}
 showReturn()
 if(t===sec&&!full)scrollTo(0,0)
 else point.scrollIntoView({block:'start'})
 highlight()
}
function snapshot(src,search=false){
 let area=src.closest('.chapter'),k=area?.id||current||'home'
 let d=src.closest('.card'),tr=src.closest('tr[id]')
 let name=search?'搜索结果':d?.id?d.id+' 详卡':tr&&tr.id.startsWith('rr-')?title(k)+' · '+tr.children[0].textContent.slice(0,4):title(k)
 let box=src.closest('.tablebox')
 return {src:search?$('.find'):src,k,y:window.scrollY,hash:hash(),search,name,box,x:box?.scrollLeft,open:[...el(k).querySelectorAll('details[open]')],text:q.value,from:src.hash}
}
function unwind(p){
 let area=el(p.k)
 if(!full)for(let e of chapters)e.hidden=e!==area
 for(let d of area.querySelectorAll('details'))d.open=p.open.includes(d)
 outline(p.k);showReturn()
 if(p.box)p.box.scrollLeft=p.x
 scrollTo(0,p.y)
 if(p.search){q.value=p.text;find();finder.showModal();matches.querySelector('a[href="'+p.from+'"]')?.focus()}
 else if(p.src.isConnected&&p.src.getClientRects().length){
  p.src.focus({preventScroll:true})
  const row=p.src.closest('.case-questions tr')
  if(row){
   const r=p.src.getBoundingClientRect(),top=$('header').getBoundingClientRect().bottom
   if(r.top<top+6||r.bottom>innerHeight-6){
    const target=row.offsetHeight<innerHeight-top-24?row:p.src
    const rect=target.getBoundingClientRect()
    scrollBy(0,rect.top-top-(innerHeight-top-rect.height)/2)
   }
  }
 }
 else area.focus({preventScroll:true})
 highlight()
}
history.scrollRestoration='manual'
back.onclick=()=>{if(stack.length)history.back()}
addEventListener('popstate',()=>{let prev=stack.at(-1);if(prev&&prev.hash===hash()){stack.pop();unwind(prev)}else{stack.length=0;go(hash())}})
document.addEventListener('click',e=>{
 if(e.button||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
 if(!save.contains(e.target))save.open=false
 let link=e.target.closest('a')
 if(!link)return
 if(link.classList.contains('diagram')){
  e.preventDefault();openImage(link);return
 }
 if(!link.getAttribute('href')?.startsWith('#'))return
 let dest=link.hash.slice(1)
 if(!el(dest))return
 e.preventDefault()
 let search=finder.contains(link),popup=pop.contains(link)
 if(search)finder.close()
 if(popup)pop.close()
 save.open=false
 if(dest==='main'){el('main').focus();return}
 let old=snapshot(popup?el('menu'):link,search)
 if(dest!==hash()||search||link.closest('.case-questions')){
 stack.push(old);history.pushState({id:dest},'','#'+dest)
 }
 go(dest)
})
function find(){
 const term=q.value.trim().toLowerCase(), words=term.split(/\s+/)
 const score=([id,t,text])=>(id.toLowerCase()===term||id.toLowerCase()==='method-'+term?8:t.toLowerCase()===term?7:t.toLowerCase().startsWith(term)?6:t.toLowerCase().includes(term)?4:1)
 let items=term?D.search.filter(([i,t,s])=>words.every(w=>(i+' '+t+' '+s).toLowerCase().includes(w))).sort((a,b)=>score(b)-score(a)):D.search.filter(([i])=>['pdlc','core','orgm','engm','L245','casex'].includes(i))
 matches.replaceChildren()
 for(let [id,t,s]of items.slice(0,40)){
 let a=asLink(id,t),tag=document.createElement('span'),ch=el(id)?.closest('.chapter')?.id
 let idx=term?Math.max(0,s.toLowerCase().indexOf(words[0])-14):0
 tag.textContent=(ch&&ch!==id?title(ch)+'　·　':'')+(idx?'…':'')+s.slice(idx,idx+85)+(s.length>idx+85?'…':'')
 a.append(tag);matches.append(a)
 }
 el('count').textContent=term?'找到 '+items.length+' 处'+(items.length>40?'，显示最相关的 40 处':''):'可从阶段、专业知识或具体卡片进入'
 finder.scrollTop=0
}
function openSearch(){find();finder.showModal();q.focus();q.select()}
$('.find').onclick=openSearch;q.oninput=find
finder.addEventListener('keydown',e=>{if(e.target===q&&e.key==='Enter'){e.preventDefault();matches.firstElementChild?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(e.key==='ArrowDown'?(e.target===q?matches.firstElementChild:e.target.nextElementSibling):(e.target.previousElementSibling||q))?.focus()}})
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('dialog[open]')){e.preventDefault();openSearch()}if(e.key==='Escape')save.open=false})
for(let btn of $$('[data-close]'))btn.onclick=()=>btn.closest('dialog').close()
for(let dia of $$('dialog'))dia.addEventListener('click',e=>{if(e.target===dia){let b=dia.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dia.close()}})
const pan=zoom.querySelector('.pan'), picture=pan.querySelector('img')
const sizeButtons=[...zoom.querySelectorAll('[data-size]')]
let size='fit',trigger
function setSize(next,reset=false){
 if(!zoom.open||!picture.naturalWidth)return
 const before=picture.getBoundingClientRect(),box=pan.getBoundingClientRect()
 // Use rendered image coordinates, including centered margins in either axis.
 const x=reset ? 0.5 : (box.left+pan.clientWidth/2-before.left)/before.width
 const y=reset ? 0.5 : (box.top+pan.clientHeight/2-before.top)/before.height
 const fit=Math.min(pan.offsetWidth,pan.offsetHeight*picture.naturalWidth/picture.naturalHeight,1180)
 const width=next==='fit'?Math.floor(fit):next==='mid'?Math.round(Math.sqrt(fit*1800)):1800
 picture.style.width=width+'px'
 const after=picture.getBoundingClientRect()
 pan.scrollBy(after.left-box.left+x*after.width-pan.clientWidth/2,after.top-box.top+y*after.height-pan.clientHeight/2)
 size=next
 for(const btn of sizeButtons)btn.setAttribute('aria-pressed',String(btn.dataset.size===size))
}
function openImage(link){
 const img=link.querySelector('img')
 trigger=link;size='fit'
 picture.alt=img.alt
 picture.src=img.src
 zoom.showModal()
 setSize('fit',true)
}
picture.addEventListener('load',()=>setSize(size,true))
for(const btn of sizeButtons)btn.onclick=()=>setSize(btn.dataset.size)
zoom.addEventListener('close',()=>{trigger?.focus({preventScroll:true});trigger=null})
addEventListener('resize',()=>{if(zoom.open)setSize(size)})
function list(toc){let x=(toc?right:$('.left .shelf')).cloneNode(true);x.removeAttribute('id');x.querySelectorAll('details').forEach(d=>d.hidden=false);el('items').replaceChildren(x);pop.querySelector('strong').textContent=toc?'本章内容':'全书目录';pop.showModal();pop.scrollTop=0}
el('menu').onclick=()=>list(false);el('outline').onclick=()=>list(true)
const fold=el('toggle')
fold.onclick=()=>{
 const root=document.documentElement, key=hash()
 const top=[...document.querySelectorAll('.chapter:not([hidden]) h2,.chapter:not([hidden]) h3')].find(e=>e.getBoundingClientRect().bottom>=$('header').offsetHeight)
 const y=top?.getBoundingClientRect().top
 const hidden=root.classList.toggle('folded')
 fold.setAttribute('aria-expanded',String(!hidden))
 fold.textContent=hidden?'展开目录':'收起目录'
 if(top&&key===hash())window.scrollBy(0,top.getBoundingClientRect().top-y)
 highlight()
}
go(hash(),false)
window.addEventListener('load',()=>{if(!stack.length&&hash()!=='home')go(hash(),false);highlight()},{once:true})
})()
