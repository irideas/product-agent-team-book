import './contents.mjs'
import {posix} from 'node:path'
import { publication, withChanges } from './edition.mjs'
import { labelTables } from '../src/site/.vitepress/table-labels.mjs'
import { captionFigures } from '../src/site/.vitepress/figure-captions.mjs'
import {readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createMarkdownRenderer} from 'vitepress'

const file = path => readFileSync(path,'utf8')
const root = 'build/review/site/'
const catalogue = JSON.parse(file('build/stage/.vitepress/chapters.json'))
// A section can point into an existing page. Include its children but read each page once.
const chapters = []
for (const topic of catalogue) for (const group of topic.items) for (const entry of group.items) {
  if (!entry.anchor) chapters.push({...entry,channel:topic.id})
  if (!entry.pages) continue
  const pages = entry.pages.map(p=>({...p,channel:topic.id}))
  chapters.push(...pages)
}
if (new Set(chapters.map(ch=>ch.link)).size !== chapters.length) throw Error('Duplicate reading page')
const cardData = JSON.parse(file('build/stage/topics/roles/data/primary-owners.json'))
const byID = new Map(chapters.map(ch => [ch.id, ch]))
const profiles = chapters.filter(ch => /^role-path-\d+$/.test(ch.id))
const details = cardData.phases.map(phase => byID.get('roles-'+phase.toLowerCase()))
if (profiles.length !== cardData.roles.length || details.some(p => !p)) throw Error('Check reference routes')
// Keep the generated matrix, role headings and links to the original cards in sync.
const matrixPath = byID.get('role-reference').link
const matrixText = file('build/stage'+matrixPath+'.md')
function relative(from, to) {
  const path = posix.relative(posix.dirname(from), to)
  return path.startsWith('../') ? path : './'+path
}
const {rows,roles,matrix,sourceBase} = cardData
if (new Set(rows.map(r=>r[6])).size!==286 || rows.length!==286 ||
    rows.filter(r=>r[1]==='Artifact').length!==233 || rows.filter(r=>r[1]==='Outcome').length!==53 ||
    rows.filter(r=>r[3]==='All roles').length!==1) throw Error('Unexpected AWS sample scope')
for (const [j,ch] of details.entries()) {
  const parts = file('build/stage'+ch.link+'.md').split(/^## /m).slice(1)
  for (const [i,name] of [...roles,'All roles'].entries()) {
    const id = 'p'+(j+1)+'-r'+(i+1)
    const cards = rows.filter(r=>r[0]===j+1 && r[3]===name)
    const part = parts.find(p=>p.includes('{#'+id+'}'))
    if (i<roles.length && cards.length!==matrix[name][j]) throw Error('Count: '+id)
    if (!cards.length) {
      if (part || matrixText.includes('#'+id+'"')) throw Error('Unexpected entry: '+id)
      continue
    }
    if (!part?.startsWith(name) || !matrixText.includes('href="'+relative(matrixPath,ch.link)+'.html#'+id+'">'+cards.length+'</a>') ||
        part.split(sourceBase+'phases/').length!==cards.length+1) throw Error('Role link: '+id)
    for (const row of cards) if (!part.includes(row[5]+'（'+row[1]+' · ['+row[4]+']('+sourceBase+row[6]+')')) throw Error(row[6])
  }
}
const auxiliary = new Set(['topic-channel','reference-channel','presentation-channel','resources-channel'])
const reader = await createMarkdownRenderer(process.cwd()+'/build/stage')
labelTables(reader)
captionFigures(reader)
const source = ch => 'build/stage/'+ch.link.slice(1)+(ch.link.endsWith('/')?'index':'')+'.md'
const location = ch => ch.link+(ch.link.endsWith('/')?'index':'')+'.html'
const inSequence = ch => ch && !auxiliary.has(ch.channel)
// Use the timestamp embedded in this build's server-rendered publication record.
const stamped = file(root+'lookup/changes.html').match(/class="build-record"><strong>Build <time datetime="([^"]+)"/)
const edition = publication(process.env, stamped?.[1])
const {footer,instant,run,attempt,sha,label} = edition
if (!file(root+'lookup/changes.html').includes(edition.panel)) throw Error('Inconsistent publication record')
if (instant && process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY,
  'Build ' + label + ' (Asia/Shanghai) | UTC ' + instant + ' | Run ' + run + ' | Attempt ' + attempt + ' | Commit ' + sha + '\n', {flag:'a'})
for (const path of readdirSync(root, { recursive:true }).filter(path=>path.endsWith('.html'))) {
  const html = file(root+path)
  if (html.includes(footer+'</body>')) continue
  if (!html.includes('</body>') || html.includes('<footer class="edition-build"')) throw Error('Unexpected page layout: '+path)
  writeFileSync(root+path, html.replace('</body>',footer+'</body>'))
}
const pages = new Map(chapters.map(ch=>[location(ch),file(root+location(ch).slice(1))]))
for (const path of ['lookup/changes.html','presentations/index.html']) pages.set('/'+path,file(root+path))
pages.set('/index.html',file(root+'index.html'))
const url = 'https://book.invalid'
pages.set('/talks/web.html',file(root+'talks/web.html'))
const downloads = new Set(JSON.parse(file('src/resources/catalog.json')).map(x=>'/downloads/'+x.id+'.zip'))
downloads.add('/downloads/lecture.pptx')
for (const path of downloads) {
  if (!readFileSync(root+path.slice(1)).equals(readFileSync('build/stage/public'+path))) throw Error(path)
}
const pdf = '/team-development.pdf'
const pdfFile = readFileSync(root+pdf.slice(1))
const editionRoot = 'artifacts/presentations/team-development/'
const manuscript = file(editionRoot+JSON.parse(file(editionRoot+'current.json')).edition+'/web.md').replaceAll('\r','')
const digest = createHash('sha256').update(manuscript).digest('hex')
const sheetCount = [...manuscript.matchAll(/^### \d+　/gm)].length
if (!sheetCount || !pdfFile.equals(readFileSync('build/stage/public'+pdf)) ||
    !pdfFile.includes('source-'+digest+'-pages-'+sheetCount) ||
    !pdfFile.subarray(0,5).equals(Buffer.from('%PDF-'))) throw Error('Rebuild PDF with scripts/presentation.py')
const deck = createHash('sha256').update(readFileSync('build/stage/public/downloads/lecture.pptx')).digest('hex')
const imageDigest = createHash('sha256')
for (let n=1; n<=sheetCount; n++) {
  const no = String(n).padStart(2,'0')
  const path = 'lecture/'+no+'.webp'
  const data = readFileSync(root+path)
  if(!data.equals(readFileSync('build/stage/public/'+path)) ||
     !manuscript.includes('](../public/'+path+')') ||
     !manuscript.includes('{#slide-'+no+'}') ||
     !manuscript.includes('[PDF 第 '+n+' 页]('+pdf+'#page='+n+')')) throw Error(path)
  imageDigest.update(data)
}
if (!pdfFile.includes('deck-'+deck+' assets-'+imageDigest.digest('hex'))) throw Error('Deck or images changed')
// Stable slide IDs survive reordering. The printed page number follows the current PDF.
const pageForSlide = new Map()
for (const [, no, id] of manuscript.matchAll(/^### (\d+)　.+ \{#(slide-\d+)\}$/gm)) {
  if (pageForSlide.has(id) || Number(no) !== pageForSlide.size + 1) throw Error('Presentation sequence: '+id)
  pageForSlide.set(id, Number(no))
}
if (pageForSlide.size !== sheetCount) throw Error('Lecture headings')
for (const [path, html] of pages) {
  for (const [, id, no] of html.matchAll(/<a\b[^>]*href="[^"]*presentations\/team-development\/(?:index\.html)?#(slide-\d+)"[^>]*>Presentation\s+(\d+)\s*·/g)) {
    if (pageForSlide.get(id) !== Number(no)) throw Error(path+' stale lecture page: '+id)
  }
}
let checked = 0
const slides = new Set()
for(const [path, html] of pages){
  for(const [,raw] of html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)){
    const target = new URL(raw,url+path)
    if(target.origin!==url) continue
    const key = target.pathname.endsWith('/')?target.pathname+'index.html':target.pathname
    if(downloads.has(key) && !target.hash) continue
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
const packages = JSON.parse(file('build/stage/.vitepress/packages.json'))

const content = chapters.map((ch,i)=>{
  const md = withChanges(file(source(ch)), edition)
  const html = pages.get(location(ch))
  const ids = [...md.matchAll(/\{#([\w-]+)\}/g)].map(m=>m[1])
  if(!ids.includes(ch.id))throw Error(source(ch)+' missing chapter anchor')
  for(const id of ids) if(html.split('id="'+id+'"').length!==2)throw Error('site '+id)
  // A legacy URL keeps its local landing point online. In the single-file
  // edition the original fragment already belongs to the relocated section.
  let body=reader.render(md).replace(/<(?:a|span) id="[\w-]+" data-relocated[^>]*><\/(?:a|span)>/g,'')

  if (ch.channel === 'resources-channel' && ch.id.startsWith('skill-')) {
    const item = packages.find(x => 'skill-' + x.id === ch.id)
    const zip = readFileSync(root + 'downloads/' + item.filename)
    if (createHash('sha256').update(zip).digest('hex') !== item.sha) throw Error('Package mismatch: ' + item.id)
    body = body.replace(/<span class="package-access">[^<]+<\/span>/,
      `<a href="/downloads/${item.filename}" download>下载完整技能包（ZIP，${item.size} 字节）</a>`)
    if (!body.includes('href="/downloads/' + item.filename + '"')) throw Error('Missing offline link: ' + item.id)
  }

  if (ch.id === 'talk-web') {
    const sections = JSON.parse(file('build/stage/.vitepress/sections.json'))
    const choices = sections.map(s=>`<li><a href="#${s.id}">${s.title} · ${s.start}–${s.end}</a></li>`)
    body = body.replace('<span id="talk-contents"></span>',
      `<details id="talk-contents"><summary>按主题选读</summary><ul>${choices.join('')}</ul></details>`)
  }
  for (const role of profiles) {
    const dest = relative(ch.link,role.link)
    for (const ext of ['.html','.md']) body = body.replaceAll('href="'+dest+ext+'#aws-', 'href="#'+role.id+'-aws-')
  }
  body=body.replace(/href="\.{1,2}\/[^"#]*#([^"]+)"/g,'href="#$1"')
  // Role pages share phase hashes online. Scope those local headings in the single-file reader.
  if (profiles.includes(ch)) body = body.replace(/(id="|href="#)(aws-\d+-[a-z]+)"/g, '$1'+ch.id+'-$2"')
  body = body.replaceAll('href="#lecture"','href="#talk-web"').replaceAll('href="#presentations"','href="#talk-web"')
  body = body.replace(/<img [^>]*>/g, '<span class="book-figure" tabindex="0" role="group" aria-label="关系图，超出宽度时可横向滚动">$&</span>')
  body = body.replaceAll('href="/downloads/', 'href="site/downloads/')
  body = body.replaceAll('href="/team-development.pdf', 'href="site/team-development.pdf')
  for (const [,path,name] of body.matchAll(/src="((?:\.\.?\/)+public\/([\w-]+\.svg))"/g)){
    const svg = readFileSync(root+name)
    if(!html.includes('/'+name) || !svg.equals(readFileSync('build/stage/public/'+name)))throw Error(name)
    if(/<script|<foreignObject|\son\w+=|\shref=/i.test(svg))throw Error('unsafe graphic')
    body = body.replace('src="'+path+'"','src="data:image/svg+xml;base64,'+svg.toString('base64')+'"')
  }
  body = body.replace(/src="(?:\.\.?\/)+public\/lecture\/(\d+)\.webp"/g,'loading="lazy" src="site/lecture/$1.webp"')
  if (!inSequence(ch)) return '<section>'+body+'</section>'
  return '<section>'+body+'<nav>'+step(chapters[i-1],'上一章')+step(chapters[i+1],'下一章')+'</nav></section>'
}).join('\n')
const idCount = new Map()
for (const [,id] of content.matchAll(/ id="([^"]+)"/g)) idCount.set(id, (idCount.get(id) || 0) + 1)
for(const [,dest] of content.matchAll(/href="([^"]+)"/g)){
  if(dest.startsWith('site/') && downloads.has(dest.slice(4))) continue
  if(dest.split('#')[0]==='site'+pdf) continue
  if(dest.startsWith('https://')) continue
  if(!dest.startsWith('#')||idCount.get(decodeURIComponent(dest.slice(1)))!==1)throw Error('offline target '+dest)
}
if(/<img [^>]*src="(?!data:image|site\/lecture\/\d+\.webp")/.test(content))throw Error('inline assets')
console.log(pages.size+' pages, '+checked+' internal links verified')
const title=file('build/stage/index.md').split('\n')[0].slice(2)
// Native offline disclosures stay operable without JavaScript. Identify the target
// even near the end of a chapter, where it cannot scroll to the top.
const targetCard = 'details.result-card:target>summary{outline:2px solid currentColor;outline-offset:2px;background:#e6f4ff}details.result-card:target{scroll-margin-block-start:1em}'
const page = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><style>'+targetCard+'pre{white-space:pre-wrap;overflow-wrap:anywhere}.skill-tree a{margin-right:1rem}body{max-width:44rem;margin:auto;padding:1.1rem;color:#182f49;font:1.1rem/1.85 system-ui,sans-serif;overflow-wrap:anywhere}h1,h2,h3,h4{line-height:1.4;color:#133c6b;margin-top:1.7em}h1{font-size:clamp(1.65rem,5vw,2.25rem)}h2{font-size:1.55rem}h3{font-size:1.35rem}h4{font-size:1.15rem}table{border-collapse:collapse;font-size:.95em}th,td{vertical-align:top;padding:.6em;border:1px solid #c6d9ec}th{background:#eaf4fc}th:first-child{width:23%}img{width:100%;height:auto}a{color:#1058a8}.header-anchor{display:none}nav{padding:1rem 0;border-bottom:1px solid #cedee7}nav a{margin-right:1.3em}'+file('build/stage/.vitepress/theme/reading.css')+'</style><nav><a href="#introduction">引言</a><a href="#overview">总纲与全书地图</a><a href="#contents">主线</a><a href="#conclusion">结语</a>　│　<a href="#specials">专题</a><a href="#reading-aids">查阅</a><a href="#practice-resources">资源</a><a href="#talk-web">prezi</a><a href="https://github.com/irideas/product-agent-team-book">github</a></nav><main>'+content+'</main>'+footer.replace('/lookup/changes.html','site/lookup/changes.html')+'</html>'
const figures = chapters.flatMap(ch => [...file(source(ch)).matchAll(/^!\[.*?\]\([^)]*\.svg\)/gm)])
if (!figures.length || page.includes('<script') || page.split('data:image/svg+xml;base64,').length - 1 !== figures.length) throw Error('offline reader')
writeFileSync('build/review/book.html',page)
// Progressive enhancement. Older viewers retain the continuous reading copy.
const chapterStyle = '@supports selector(section:has(:target)){main>section{display:none}main>section:has(:target),main:not(:has(:target))>section:first-child{display:block}}'
writeFileSync('build/review/chapters.html',page.replace('</style>',chapterStyle+'</style>'))
const paths=readdirSync('build/review',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='SHA256SUMS').map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^build\/review\//,'')).sort()
const manifest = paths.map(p=>{
  const data=readFileSync('build/review/'+p)
  if((/\.pdf$/i.test(p) && p!=='site'+pdf)||(/\.(zip|pptx)$/i.test(p) && !downloads.has(p.replace(/^site\//,'/')))||/\.map$|(?:^|\/)\./i.test(p)||/libfile_|libdir_|Sentinel_|\/workspace\/|\/Users\/|[A-Z]:\\Users\\/i.test(data.toString()))throw Error('unexpected content '+p)
  return createHash('sha256').update(data).digest('hex')+'  '+p
}).join('\n')+'\n'
writeFileSync('build/review/SHA256SUMS',manifest)
console.log(paths.length, 'files checked, including',manifest.split('\n')[0])
