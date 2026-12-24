// Optional author tool. Fixed SVG artwork is the publication input.
// Only the explicitly supported flow shapes may pass. Other diagrams have dedicated layouts.
const fs=require('node:fs'), crypto=require('node:crypto')
const root='src/edition-2/figures'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const labels=new Map()
const q=s=>{const m=s.split('\n').map(t=>{
 let n=0,key
 do {
   key='W'.repeat(Math.max(2,Math.ceil(Array.from(t).reduce((a,c)=>a+(c.charCodeAt(0)>127?1.10:.66),0))))+'i'.repeat(n++)
 }while(labels.has(key)&&labels.get(key)!==t)
 labels.set(key,t)
 return key
});return JSON.stringify(m.join('\n'))}
const br=(s,k=12)=>s.split('<br/>').flatMap(v=>{
  if(/[A-Za-z]{3}/.test(v)||v.length<=k)return [v]
  let step=Math.ceil(v.length/Math.ceil(v.length/k)), lines=[]
  while(v.length>step) {
    const better=Math.max(...Array.from(v.slice(0,step+2)).map((t,i)=>'、，或与和'.includes(t)&&i>step-4?i+1:-1))
    let n=better>0&&v.length-better>=5?better:step
    if(v.length-n<4)n=v.length-4
    lines.push(v.slice(0,n));v=v.slice(n)
  }
  return [...lines,v]
}).join('\n')

async function draw() {
 const viz=await require('@viz-js/viz').instance()
 if(viz.graphvizVersion!=='14.1.3')throw Error('Check changed layout engine before regenerating')
 for(let name of fs.readdirSync(root+'/sources').sort()){
   labels.clear()
   let source=fs.readFileSync(root+'/sources/'+name,'utf8').replaceAll('\r\n','\n')
   if(!source.startsWith('flowchart')||name.startsWith('core-'))continue
   const hash=crypto.createHash('sha256').update(source).digest('hex')
   let title=source.match(/accTitle: (.+)/)?.[1],desc=source.match(/accDescr: (.+)/)?.[1]
   const lines=source.trim().split('\n'), dir=lines.shift().endsWith('LR')?'LR':'TB'
   let out=['digraph G {','graph [rankdir='+dir+',pad=0.18, nodesep=0.38, ranksep=0.5, margin=0, bgcolor="white", fontname="Arial", fontcolor="#73558c",fontsize=17];',
     'node [fontsize=19, fontname="Arial",shape=box,style="filled,rounded",fillcolor="#eef4ff",color="#5378ac",fontcolor="#173a68",penwidth=1.6,margin="0.2,0.16"];',
     'edge [fontsize=17,fontname="Arial",color="#3e6086",fontcolor="#2d465d",penwidth=1.8,arrowsize=0.85];']
   let nodes=new Map(),edges=[]
   function parse(t) {
     let m=t.trim().match(/^(\w+)(?:([\[{])"?(.+?)"?[\]}])?$/)
     if(!m)throw Error('Unrecognized expression '+t)
     let [,id,shape,text]=m
     if(shape){
       if(nodes.has(id))throw Error('Duplicate '+id)
       nodes.set(id,text)
       const choice=shape==='{'
       out.push(id+' [id="node-'+id+'",label='+q(br(text,choice?9:13))+(choice?',shape=diamond,style=filled,fillcolor="#fff3df",color="#b68037",fontcolor="#894708"':'')+'];')
     }
     return id
   }
   for(let t of lines.map(l=>l.trim())){
     if(!t||t.startsWith('acc'))continue
     if(t.startsWith('subgraph ')){
       let [,id,s]=t.match(/^subgraph (\w+)\["(.+)"\]$/)
       out.push('subgraph cluster_'+id+' { label='+q(s)+'; style="rounded";color="#8a70a6";margin=14;')
     }else if(t==='end'){out.push('}')}
     else{
       let m=t.match(/^(.+?)\s+(-->|-\.->|-\.(.+?)\.->)(?:\|([^|]+)\|)?\s+(.+)$/)
       if(!m){parse(t);continue}
       let [,a,op,txt,lab,b]=m
       edges.push([parse(a),parse(b),op!=='-->',lab||txt||''])
     }
   }
   for(let [j,[a,b,dotted,label]] of edges.entries()){
     if(!nodes.has(a)||!nodes.has(b))throw Error('Missing endpoint '+name+' '+a+b)
     let attrs=dotted?',style=dashed,color="#147567",fontcolor="#146357",constraint=false':''
     out.push(a+' -> '+b+' [id="link-'+a+'-'+b+'-'+j+'",label='+q(br(label,10))+attrs+'];')
   }
   out.push('}')
   let svg=viz.renderString(out.join('\n'),{format:'svg',engine:'dot'})
   svg=svg.slice(svg.indexOf('<svg')).replaceAll('font-family="Arial"','font-family="Microsoft YaHei, PingFang SC, sans-serif"')
    .replace(/<!--[\s\S]*?-->/g,'').replace(/<title>G<\/title>/,'')
    .replace(/<svg ([\s\S]*?)>/,(_,attrs)=>'<svg '+attrs+' role="img" aria-labelledby="title desc"><title id="title">'+esc(title||[...nodes.values()][0].replaceAll('<br/>',' '))+'</title><desc id="desc">'+esc(desc||edges.map(([a,b,d,l])=>nodes.get(a)+' → '+l+' → '+nodes.get(b)).join('。').replaceAll('<br/>',' '))+'</desc><metadata>sha256:'+hash+'</metadata>')
   svg=svg.replace(/(<text [^>]+>)([Wi]+)<\/text>/g,(_,tag,v)=>{
     if(!labels.has(v)) throw Error(v)
     return tag.replace('font-size="19.00"','font-size="17.00"').replace('font-size="17.00"','font-size="16.00"').replace('>',' style="paint-order:stroke;stroke:white;stroke-width:2.5px;stroke-linejoin:round">')+esc(labels.get(v))+'</text>'
   })
   if((svg.match(/class="node"/g)||[]).length!==nodes.size||(svg.match(/class="edge"/g)||[]).length!==edges.length)throw Error('Layout lost relations '+name)
   fs.writeFileSync(root+'/'+name.replace('.mmd','.svg'),svg)
 }
}
draw().catch(e=>{console.error(e);process.exitCode=1})
