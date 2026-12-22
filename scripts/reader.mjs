import './contents.mjs'
import { labelTables } from '../docs/.vitepress/table-labels.mjs'
import {readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, renameSync, cpSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createMarkdownRenderer} from 'vitepress'

const file = path => readFileSync(path,'utf8')
const root = 'docs/.vitepress/dist/'
const chapters = JSON.parse(file('docs/.vitepress/chapters.json')).flatMap(topic=>topic.items.flatMap(group=>group.items))
const reader = await createMarkdownRenderer(process.cwd()+'/docs')
labelTables(reader)
const source = ch => 'docs/'+(ch.link.slice(1)||'index')+'.md'
const location = ch => ch.link==='/' ? '/index.html' : ch.link+'.html'
const inSequence = ch => ch && !ch.link.startsWith('/topics/')
const pages = new Map(chapters.map(ch=>[location(ch),file(root+location(ch).slice(1))]))
const url = 'https://book.invalid'
const pdf = '/team-development.pdf'
const pdfFile = readFileSync(root+pdf.slice(1))
const manuscript = file('docs/talks/web.md').replaceAll('\r','')
const digest = createHash('sha256').update(manuscript).digest('hex')
const sheetCount = [...manuscript.matchAll(/^### \d+　/gm)].length
if (!sheetCount || !pdfFile.equals(readFileSync('docs/public'+pdf)) ||
    !pdfFile.includes('source-'+digest+'-pages-'+sheetCount) ||
    !pdfFile.subarray(0,5).equals(Buffer.from('%PDF-'))) throw Error('Rebuild PDF with scripts/talk.py')
const deck = createHash('sha256').update(readFileSync('production/lecture.pptx')).digest('hex')
const imageDigest = createHash('sha256')
for (let n=1; n<=sheetCount; n++) {
  const no = String(n).padStart(2,'0')
  const path = 'lecture/'+no+'.webp'
  const data = readFileSync(root+path)
  if(!data.equals(readFileSync('docs/public/'+path)) ||
     !manuscript.includes('](../public/'+path+')') ||
     !manuscript.includes('{#slide-'+no+'}') ||
     !manuscript.includes('[PDF 第 '+n+' 页]('+pdf+'#page='+n+')')) throw Error(path)
  imageDigest.update(data)
}
if (!pdfFile.includes('deck-'+deck+' assets-'+imageDigest.digest('hex'))) throw Error('Deck or images changed')
let checked = 0
const slides = new Set()
for(const [path, html] of pages){
  for(const [,raw] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)){
    const target = new URL(raw,url+path)
    if(target.origin!==url) continue
    const key = target.pathname==='/'?'/index.html':target.pathname
    if(key===pdf){
      if(target.hash){
        const n=Number(target.hash.slice(6))
        if(target.hash!=='#page='+n || !Number.isInteger(n) || n<1 || n>sheetCount) throw Error(raw)
        slides.add(n)
      }
      continue
    }
    const dest = pages.get(key)
    if(!dest) throw Error(path+' broken destination '+raw)
    const id = decodeURIComponent(target.hash.slice(1))
    if(id && dest.split('id="'+id+'"').length!==2) throw Error(path+' broken anchor '+raw)
    checked++
  }
}
if(slides.size !== sheetCount) throw Error('PDF page references')
const step=(ch,dir)=>inSequence(ch)?'<a href="#'+ch.id+'">'+dir+' · '+ch.text+'</a>':''
const content = chapters.map((ch,i)=>{
  const md = file(source(ch))
  const html = pages.get(location(ch))
  const ids = [...md.matchAll(/\{#([\w-]+)\}/g)].map(m=>m[1])
  if(!ids.includes(ch.id))throw Error(source(ch)+' missing chapter anchor')
  for(const id of ids) if(html.split('id="'+id+'"').length!==2)throw Error('site '+id)
  let body=reader.render(md).replace(/href="\.{1,2}\/[^"#]*#([^"]+)"/g,'href="#$1"')
  body = body.replace(/<img [^>]*>/g, '<span class="book-figure" tabindex="0" role="group" aria-label="关系图，超出宽度时可横向滚动">$&</span>')
  body = body.replaceAll('href="/team-development.pdf', 'href="site/team-development.pdf')
  for (const [,path,name] of body.matchAll(/src="((?:\.\.?\/)+public\/([\w-]+\.svg))"/g)){
    const svg = readFileSync(root+name)
    if(!html.includes('/'+name) || !svg.equals(readFileSync('docs/public/'+name)))throw Error(name)
    if(/<script|<foreignObject|\son\w+=|\shref=/i.test(svg))throw Error('unsafe graphic')
    body = body.replace('src="'+path+'"','src="data:image/svg+xml;base64,'+svg.toString('base64')+'"')
  }
  body = body.replace(/src="(?:\.\.?\/)+public\/lecture\/(\d+)\.webp"/g,'loading="lazy" src="site/lecture/$1.webp"')
  if (!inSequence(ch)) return '<section>'+body+'</section>'
  return '<section>'+body+'<nav>'+step(chapters[i-1],'上一章')+step(chapters[i+1],'下一章')+'</nav></section>'
}).join('\n')
for(const [,dest] of content.matchAll(/href="([^"]+)"/g)){
  if(dest.split('#')[0]==='site'+pdf) continue
  if(dest.startsWith('https://')) continue
  if(!dest.startsWith('#')||content.split('id="'+decodeURIComponent(dest.slice(1))+'"').length!==2)throw Error('offline target '+dest)
}
if(/<img [^>]*src="(?!data:image|site\/lecture\/\d+\.webp")/.test(content))throw Error('inline assets')
console.log(pages.size+' pages, '+checked+' internal links verified')
const title=file('docs/index.md').split('\n')[0].slice(2)
const page = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><style>body{max-width:44rem;margin:auto;padding:1.1rem;color:#182f49;font:1.1rem/1.85 system-ui,sans-serif;overflow-wrap:anywhere}h1,h2,h3,h4{line-height:1.4;color:#133c6b;margin-top:1.7em}h1{font-size:clamp(1.65rem,5vw,2.25rem)}h2{font-size:1.55rem}h3{font-size:1.35rem}h4{font-size:1.15rem}table{border-collapse:collapse;font-size:.95em}th,td{vertical-align:top;padding:.6em;border:1px solid #c6d9ec}th{background:#eaf4fc}th:first-child{width:23%}img{width:100%;height:auto}a{color:#1058a8}.header-anchor{display:none}nav{padding:1rem 0;border-bottom:1px solid #cedee7}nav a{margin-right:1.3em}'+file('docs/.vitepress/theme/reading.css')+'</style><nav><a href="#contents">全书目录</a><a href="#map">总图</a><a href="#collaboration">个人协作</a><a href="#owner">产品责任</a><a href="#team">专业团队</a><a href="#responsibility">职责交接</a><a href="#product">产品与约定</a><a href="#system">工程</a><a href="#routes">九阶段</a><a href="#disciplines">专业</a><a href="#service">运行</a><a href="#autonomy">自主性</a><a href="#terms">术语</a><a href="#scope">来源</a><a href="#talk-web">随书宣讲</a></nav><p><small>离线打开 PDF 时，请将制品中的 site 文件夹和本页放在同一目录。保留 site 目录即可阅读<a href="#talk-web">逐页图解与讲稿</a>。</small></p><main>'+content+'</main></html>'
const figures = chapters.flatMap(ch => [...file(source(ch)).matchAll(/^!\[.*?\]\([^)]*\.svg\)/gm)])
if (!figures.length || page.includes('<script') || page.split('data:image/svg+xml;base64,').length - 1 !== figures.length) throw Error('offline reader')
if (existsSync('review-dist')) renameSync('review-dist','review-dist.previous-'+Date.now())
mkdirSync('review-dist')
cpSync(root,'review-dist/site',{recursive:true})
writeFileSync('review-dist/book.html',page)
// Progressive enhancement. Older viewers retain the continuous reading copy.
const chapterStyle = '@supports selector(section:has(:target)){main>section{display:none}main>section:has(:target),main:not(:has(:target))>section:first-child{display:block}}'
writeFileSync('review-dist/chapters.html',page.replace('</style>',chapterStyle+'</style>'))
const paths=readdirSync('review-dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='SHA256SUMS').map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^review-dist\//,'')).sort()
const manifest = paths.map(p=>{
  const data=readFileSync('review-dist/'+p)
  if((/\.pdf$/i.test(p) && p!=='site'+pdf)||/\.map$|\.zip$|(?:^|\/)\./i.test(p)||/libfile_|libdir_|Sentinel_|\/workspace\/|\/Users\/|[A-Z]:\\Users\\/i.test(data.toString()))throw Error('unexpected content '+p)
  return createHash('sha256').update(data).digest('hex')+'  '+p
}).join('\n')+'\n'
writeFileSync('review-dist/SHA256SUMS',manifest)
console.log(paths.length, 'files checked, including',manifest.split('\n')[0])
