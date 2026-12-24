import fs from 'node:fs'
import {createMarkdownRenderer} from 'vitepress'
import {createHash} from 'node:crypto'
const get=f=>new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(f)), put=(p,s)=>fs.writeFileSync(p,s,'utf8'),hash=s=>createHash('sha256').update(s).digest('hex')
const md=await createMarkdownRenderer(process.cwd(),{highlight:s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')})
const {srcs,cards,acts,stages,roles,catalog}=JSON.parse(get('prepared.json'))
const revision=JSON.parse(get('public/build.json'))
const {title,groups,order,footerOnly,channels:labels}=catalog
const pending=[],missing=[],build=revision.label
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').trim()
const jump=(id,s,cls='')=>'<a class="'+cls+'" href="#'+id+'">'+esc(s)+'</a>'
const keys=groups.flatMap(g=>g[2]),titles={},group={},links={},stagesId=stages.map((s,i)=>'phase-'+(i+1))
// A footer document has a target and a title, but no chapter or search entry.
const content=[...keys,...footerOnly]
if(new Set(content).size!==content.length||content.length!==Object.keys(srcs).length||content.some(k=>!Object.hasOwn(srcs,k)))throw Error('Invalid edition selection')
for(const k of footerOnly)titles[k]=srcs[k].split('\n')[0].replace(/^#\s+/,'')
for(let [name,l,a] of groups) for(let k of a){titles[k]=srcs[k].split('\n')[0].replace(/^#\s+/,'');group[k]=[name,l]}
titles.home='首页';titles.lookup='成果详卡';titles.practices='三十项实践'
const perm=new Map(Object.values(cards).map(c=>[c.source,c.id]))
const pCode=n=>'P'+String(n).padStart(2,'0')
let iref=0,refcount=0,figcount=0
let allheads={},sections=[],search=[],roleNo=0,cardTally=0
const phaseMatches=[['valuem','help','init'],['init','req','privacy','mand'],['protot','interaction','acc','arch','contract','security','privacy','vendor'],['work','adopt','config16','prof'],['dev14','quality15','config16','contract'],['risk17','accept18','acc'],['launch19','instructions','adopt24','recoverT'],['operateT','incident21','recoverT','support','adopt24','oper'],['oper','adopt24','engm','exit25','feedbackT']]
function row(arr){return '<nav class="row">'+arr.filter(k=>srcs[k]).map(k=>jump(k,titles[k])).join('')+'</nav>'}
function phases(){return srcs.pdlc?'<nav class="steps">'+stages.map((s,i)=>jump(stagesId[i],(i+1)+' '+s)).join('')+'</nav>':''}
function cardLink(n,label){
 if(!cards[n])return esc(label)
 let c=cards[n];refcount++
 return '<a class="cite" href="#L'+n+'" data-line="'+n+'" title="'+esc(c.title)+'" aria-label="'+esc('L'+n+' '+c.title)+'">'+esc(label)+'</a>'
}
function decorateText(s,k){
 return s.replace(/<a\b[^>]*>[\s\S]*?<\/a>|<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|<h[1-6]\b[\s\S]*?<\/h[1-6]>|<[^>]+>|[^<]+/g,t=>{
 if(t.startsWith('<a')){
 let v=t.match(/href="([^"]+)"/)?.[1],n=perm.get(v)||v?.match(/aws-samples\/.*AI-PDLC-linear-flow\.md#L(\d+)$/)?.[1]
 if(n&&cards[n])return cardLink(n,plain(t))
 if(/^#L\d+$/.test(v))return cardLink(+v.slice(2),plain(t))
 return t
 }
 if(t[0]==='<')return t
 return t.replace(/(?:^|(?<=[^a-zA-Z0-9]))(?:L\d{3}|P(?:[012]\d|30))(?![0-9A-Za-z])|《[^《》<>]{1,65}》/g,v=>{
 if(v[0]==='L')return cardLink(+v.slice(1),v)
 if(v[0]==='P'&&acts[+v.slice(1)])return jump('method-'+v,v,'cite')
 let target=keys.find(j=>v==='《'+titles[j]+'》')
 return target&&k!==target?jump(target,v):v
 })
 })
}
const marker=(k,j)=>k+'-h'+j
const render=s=>md.render(s,{path:'book.md',relativePath:'book.md'})
// Keep a single table (and a single tab order) across both presentations.
function caseTable(t){
 const cols=[...t.matchAll(/<th>(.*?)<\/th>/g)].map(m=>m[1])
 if(cols.length!==3)throw Error('Case question table requires three headings')
 let row=0,col=0
 t=t.replace(/<th>(.*?)<\/th>/g,(_,text)=>'<th scope="col" role="columnheader" id="case-col-'+(++col)+'">'+text+'</th>')
    .replace(/<tr>\s*<td>(.*?)<\/td>\s*<td>(.*?)<\/td>\s*<td>(.*?)<\/td>\s*<\/tr>/g,(_,question,example,subject)=>{
     const id='case-q-'+(++row)
     const cell=(i,s)=>'<td role="cell" headers="'+id+' case-col-'+i+'"><span aria-hidden="true" class="case-label">'+cols[i-1]+'</span>'+s+'</td>'
     return '<tr><th role="rowheader" scope="row" id="'+id+'">'+question+'</th>'+cell(2,example)+cell(3,subject)+'</tr>'
    })
    .replace(/<(thead|tbody)>/g,'<$1 role="rowgroup">').replaceAll('<tr>','<tr role="row">')
 if(row!==6)throw Error('Missing case row or changed question table')
 return '<div class="case-questions"><table role="table" aria-labelledby="casex-h2">'+t+'</table></div>'
}
const tables=(s,k)=>s.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/g,(m,t)=>{
 if(k==='casex'&&t.includes('<th>你手上的问题</th>'))return caseTable(t)
 return '<div class="tablebox" tabindex="0" role="region" aria-label="'+esc(titles[k])+'，可横向滚动"><table>'+t+'</table></div>'
})
function make(k){
 let s=srcs[k].trim().replace(/(?<!\x60)<(Person|Agent|Member|Post|Role|Team|Action|Activity|Product|Revision)>/g,'&lt;$1&gt;')
 let n=0,step=0,role=0,h=[]
 let out=render(s).replace(/<a class="header-anchor"[^>]*>.*?<\/a>/g,'').replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g,(m,r,t)=>{
 let label=plain(t),id=marker(k,++n),post=''
 if(k==='changes'&&r==='2'){
  const m=label.match(/\{#([\w-]+)\}$/)
  const issued=label.match(/ · (\d+)\.(\d+)$/)
  id=m?m[1]:issued?'build-'+issued[1]+'-'+issued[2]:revision.anchor
  label=label.replace(/\s*\{#[\w-]+\}$/,'')
 }
 if(k==='pdlc'&&r==='2'&&stages.some(a=>label.includes(a))){
  let j=step++;id=stagesId[j]
  post=row(phaseMatches[j])+'<p class="rel">'+jump('phasecards-'+j,'查'+stages[j]+'阶段的中文详卡')+'　'+jump('rolesT','查专业贡献')+'</p>'
 }
 if(k==='rolesT'&&r==='2'){
  let j=roles.findIndex(([a])=>label.startsWith(a+'（'))
  if(j>=0){role=j+1;id='role-'+role}
 }
 if(k==='cardset'&&r==='3'&&stages.some(a=>label.startsWith(a+'　')))id='phaseindex-'+stages.findIndex(a=>label.startsWith(a+'　'))
 if(r==='2'||r==='3')h.push([r,id,label])
 return '<h'+r+' id="'+id+'" tabindex="-1">'+esc(label)+'</h'+r+'>'+post
 })
 if(k==='pdlc'&&step!==9)throw Error('phase headings: '+step)
 if(k==='rolesT'){
 let last=0
 out=out.replace(/<h2 id="role-(\d+)"[^>]*>|<tr>\s*<td>(发现|定义|设计|规划|建设|验证与确认|开放|运行|改进)<\/td>/g,(m,i,t)=>{
 if(i){last=+i;return m}
 if(!last)return m
 let j=stages.indexOf(t)
 return '<tr id="rr-'+last+'-'+j+'"><td>'+jump(srcs.pdlc?stagesId[j]:'phasecards-'+j,t)+(j===1?'<br>'+cardLink(199,'共同签认条件'):'')+'</td>'
 })
 }
 if(k==='flow'||k==='cardset'||k==='method'||k==='rolesT')out=out.replace(/<td>—<\/td>/g,'<td>未列单项</td>')
 out=decorateText(out,k).replace(/<button [^>]*class="copy"><\/button>/g,'')
 out=out.replace(/<img [^>]*src="(?:\.\/)?((?:assets|slides)\/[A-Za-z0-9._-]+)"[^>]*>/g,(m,f)=>{
 let alt=m.match(/alt="([^"]*)"/)?.[1]||titles[k]
 let id='pic-'+(++figcount)
 return '<a class="diagram" id="'+id+'" href="'+f+'" aria-label="放大图示 · '+alt+'"><img alt="'+alt+'" src="'+f+'"><span>放大查看</span></a>'
 })
 out=tables(out,k)
 if(k==='rolesT')out='<p class="note">按阶段查每个角色的主责和共同承担。表中未列单项时，仍须按实际参与情况查 L199 的共同签认条件。</p>'+out
 if(k==='intro')out=out.replace(/<h3[^>]*>从哪里读起<\/h3>/,m=>m+row(['core','valuem','engm','orgm','pdlc','casex']))
 const nearby={intro:['core','valuem','orgm','engm','pdlc'],valuem:['oper','init','exit25'],oper:['valuem','exit25','adopt24'],init:['req','orgm','adopt'],req:['init','flow','arch','risk17'],arch:['req','contract','acc'],risk17:['req','acc','accept18'],webuse:['acc','interaction','contract'],protot:['req','acc','webuse'],engm:['adopt','orgm','pdlc'],adopt:['engm','info','work'],info:['orgm','work','config16'],orgm:['engm','pdlc','mand'],operateT:['incident21','recoverT','support','exit25'],recoverT:['incident21','support','oper'],exit25:['oper','support','recoverT'],pdlc:['casex','req','flow','adopt'],glossary:['term','rolesT','method','refs'],cardset:['pdlc','rolesT','method'],term:['orgm','rolesT'],rolesT:['cardset','prof'],method:['practices','cardset'],endT:['intro','feedbackT','casex']}
 if(nearby[k])out+='<h3 id="'+k+'-related">沿这个问题继续读</h3>'+row(nearby[k])
 if(k==='req')out+='<p>'+jump('phase-2','定义阶段如何取得可依赖的要求')+'　'+jump('phase-3','设计阶段如何承接')+'</p>'
 let j=order.indexOf(k)
 let nav=j<0?row(['home','pdlc','rolesT','cardset']):'<nav class="pager">'+(j>0?jump(order[j-1],'← '+titles[order[j-1]]):jump('home','← 首页'))+(order[j+1]?jump(order[j+1],titles[order[j+1]]+' →'):jump('home','回首页 →'))+'</nav>'
 let mids=Object.entries(acts).filter(([i,a])=>a.link===k)
 if(mids.length)out+='<div class="rel">查证本章方法　'+mids.map(([i,a])=>jump('method-'+pCode(i),pCode(i)+' '+a.name)).join('　')+'</div>'
 if(k==='formal01'||k==='formalSrc')out+=row(['formal01','formalSrc','arch'])
 if(k==='adopt24'||k==='support')out+=row(['oper','instructions','adopt24'])
 if(k==='interaction'||k==='acc')out+=row(['flow','acc','webuse'])
 if(k==='orgm'||k==='mand'||k==='posts')out+=row(['term','rolesT','prof','casex'])
 if(k==='core')out+='<p>三类专业知识各有主要归属，一项研究可以取用多个领域的知识。换了实际执行的成员，仍要核对原委任的范围和效期，并接续用户尚未得到的服务与补救。</p>'+row(['engm','orgm','valuem','pdlc','casex'])
 if(k==='casex')out+='<p>'+jump('pdlc','参照九阶段读本')+'　'+jump('intro','回到引言')+'</p>'
 if(k==='cardset'||k==='method')out='<p class="rel">'+jump('practices','按三十项实践查详卡')+'　'+jump('lookup','按九阶段查详卡')+'</p>'+out
 if(k==='pdlc'||k==='init'||k==='launch19')out=phases()+out
 if(!footerOnly.includes(k))allheads[k]=h
 sections.push([k,out+nav])
}
let summary='<div class="kicker">PRODUCT AGENT TEAM &nbsp; / &nbsp; 2.0</div><h1 class="cover">'+title+'</h1><p class="lead">从一个人的想法开始，怎样让团队接下专业工作，交到用户手里，并在换人后继续履行承诺？</p>'+row(['intro','core','pdlc'])+'<div class="ways">'
for(let [q,k,t] of [['手上只有一个想法，先查什么？','valuem','找出受益人、替代方案与停止投入的理由。'],['怎样交给一支能接手的团队？','orgm','从职责出发设岗，分清任职、授权与接替。'],['别的团队能用我的方法吗？','engm','交出执行条件与反例，检验方法能否迁移。'],['旧服务发生问题，谁还在等？','operateT','追查已经受理的请求、处理期限与未结义务。']])summary+='<a href="#'+k+'"><b>'+q+'</b><span>'+t+'</span></a>'
summary+='</div><h2 id="cycle">沿一款产品的实践读</h2>'+phases()+'<p>已有团队可以从具体判断直接进入。共同的工程方法和团队能力也能各自独立建设，在产品中按需采用。</p>'+row(['flow','casex','rolesT','practices','lookup'])+'<h2 id="contents">全书目录</h2>'
for(let [n,l,keys]of groups)summary+='<h3>'+n+'</h3>'+row(keys)
sections.push(['home',summary])
allheads.home=[[2,'cycle','九阶段'],[2,'contents','全书目录']]
// Browsing groups and sequential reading are separate projections.
for(let k of [...order,...content.filter(k=>!order.includes(k))])make(k)
let ptext='<h1>从三十项实践查到方法和原卡</h1><p>进入完整专业正文，再沿所需证据查阅对应卡片。同一张卡可被多项实践采用。425 处关系对应 286 张卡。</p>'
allheads.practices=[]
for(let [i,a]of Object.entries(acts)){
 let id='method-'+pCode(i),name=pCode(i)+'　'+a.name
 allheads.practices.push([2,id,name])
 ptext+='<h2 id="'+id+'">'+name+'</h2><p>'+esc(a.text)+'。 '+jump(a.link,'读《'+titles[a.link]+'》')+'</p><div class="cardlinks">'+a.lines.map(n=>cardLink(n,'L'+n+' '+cards[n].title)).join('')+'</div>'
}
sections.push(['practices',ptext])
let ctext='<h1>按阶段查工作成果</h1><p>以下专业分工沿用 AWS 固定样例。卡上列出的是该样例的工作依据和交接条件。采用方另查有效决定、实际任职与本次权限。加速路径适用时也要保护仍生效的义务。</p>'+row(['cardset','rolesT','practices'])
allheads.lookup=[]
for(let [j,name] of stages.entries()){
 let mid='phasecards-'+j
 allheads.lookup.push([2,mid,name])
 ctext+='<h2 id="'+mid+'">'+name+'</h2>'+(srcs.pdlc?jump(stagesId[j],'回到'+name+'的工作与交接'):'')
 for(let [num,c] of Object.entries(cards)){
  if(c.stage!==j)continue
  let bg=c.people.map(([i,n],r)=>jump('rr-'+i+'-'+j,(r?'共同承担 · ':'主责 · ')+n)).join('　')
  if(num==='199')bg='实际执行的各专业角色共同确认。'+jump('rolesT','查每个执行角色的定义阶段分工')
  let body=render(c.text.replace(/结果（Outcome）/g,'过程结果（Outcome）').replaceAll('过程过程结果','过程结果'))
  ctext+='<details class="card" id="L'+num+'"><summary>L'+num+'　'+esc(c.title)+'　<small>'+esc(c.type)+'</small></summary><div class="inner"><p>'+bg+'</p>'+(c.note?'<p class="note">'+esc(c.note)+'</p>':'')+body+(num==='175'?'<p>'+jump('req-h12','查可供专业人员独立判断的规格')+'</p>':num==='245'?'<p>'+jump('mand','查决定权')+'　'+jump('valuem','查投资取舍')+'</p>':'')+'<p>'+c.pr.map(i=>jump('method-'+pCode(i),pCode(i)+' '+acts[i].name)).join('　')+'</p><p>'+jump(srcs.pdlc?stagesId[j]:mid,'回到'+name)+'　'+jump('phaseindex-'+j,'查本阶段关系')+'</p></div></details>'
  cardTally++
 }
}
sections.push(['lookup',ctext])
for(let [k,body] of sections){
 if(footerOnly.includes(k))continue
 let active=k
 search.push([k,titles[k],''])
 for(let x of body.matchAll(/<h[2-3] id="([^"]+)"[^>]*>(.*?)<\/h[23]>|<details class="card" id="(L\d+)">|<(?:p|li|tr|summary)\b[^>]*>([\s\S]*?)<\/(?:p|li|tr|summary)>/g)){
  if(x[1]||x[3]){active=x[1]||x[3];let c=cards[active.slice(1)];search.push([active,x[2]?plain(x[2]):active+' '+c?.title,'']);continue}
  let p=plain(x[4]);if(p.length>3)search.at(-1)[2]+=' '+p
 }
}
let paths={}, refs=0
const article=sections.map(([k,part])=>{
 let label=footerOnly.includes(k)?'版本历史':group[k]?labels[group[k][1]]+'　/　'+group[k][0]:'按需查证'
 let crumb=k==='home'?'':'<div class="kicker">'+(k==='casex'?'本书真实案例　/　独立阅读':label)+'</div>'
 return '<section class="chapter'+(k==='casex'?' realcase':'')+'" tabindex="-1" id="'+k+'">'+crumb+(pending.includes(k)?'<p class="pending">仅限合编校读 · 本章待独立接用</p>':'')+part.replaceAll('./../topics/decisions.html#agent-notes','#notes01').replace(/<a\b([^>]*?)href="#([^"]+)"([^>]*)>/g,(m,a,target,b)=>{
  let id='back-'+(++refs);paths[id]=[k,target];return '<a id="'+id+'"'+a+'href="#'+target+'"'+b+'>'
 })+'</section>'
}).join('')
put('body.html',article)
put('ui-data.json',JSON.stringify({groups,footerOnly,allheads,titles,search,build,title,stages,pending,missing,order,labels}))
put('paths.json',JSON.stringify(paths))
let found=new Set([...article.matchAll(/ id="(.*?)"/g)].map(x=>x[1])),bad=[...new Set(Object.values(paths).map(v=>v[1]).filter(id=>!found.has(id)))]
console.log('articles',sections.length,'cards',cardTally,'cardrefs',refcount,'figures',figcount,'missing',missing,'broken',bad.slice(0,12),bad.length)
console.log('unresolved:',[...article.matchAll(/(?:href|src)="(?!https?:|#|assets\/|slides\/|downloads\/presentation\.pdf|versioned-reading)(.*?)"/g)].map(m=>m[1]).slice(0,6))
if (bad.length || sections.length!==61+Number(!!revision.presentation) || figcount!==45+revision.lecturePages || cardTally!==286)
  throw Error('Incomplete reading surface, see counts above')
if (/\b(?:href|src)="(?!https?:|#|assets\/|slides\/|downloads\/presentation\.pdf|versioned-reading)/.test(article))
  throw Error('Unresolved relative link')
