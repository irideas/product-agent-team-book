import {readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, renameSync, cpSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createMarkdownRenderer} from 'vitepress'

const file = path => readFileSync(path,'utf8')
const root = 'docs/.vitepress/dist/'
const html = file(root+'index.html')
const md = file('docs/index.md')
const reader = await createMarkdownRenderer(process.cwd()+'/docs')
let content = reader.render(md)
for (const id of ['beneficiaries','boundary','agreement','value','effects','stewardship','evidence','discovery','configuration','joint','handoff','correction','overview','posts','product','system','phases','disciplines','service','autonomy','map','owner','team','engineering','competence','continuity','outcomes','scope']) {
  for (const page of [content,html]) if (page.split('id="'+id+'"').length !== 2) throw Error(id)
}
for (const name of ['system.svg','organization.svg','crosswork.svg']) {
  const svg = readFileSync(root+name)
  if (!svg.equals(readFileSync('docs/public/'+name)) || !html.includes(name) || !content.includes(name)) throw Error(name)
  if (/<script|<foreignObject|\son\w+=|\shref=/i.test(svg)) throw Error('unsafe graphic')
  content = content.replaceAll('src="./public/'+name+'"','src="data:image/svg+xml;base64,'+svg.toString('base64')+'"')
}
for (const body of [html,content]) {
  for (const link of body.matchAll(/href="#([^"]+)"/g)) {
    if(!body.includes('id="'+decodeURIComponent(link[1])+'"')) throw Error('broken target '+link[1])
  }
}
if (content.includes('src="./public/')) throw Error('inline assets')
const title = md.split('\n')[0].slice(2)
const page = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><style>body{max-width:44rem;margin:auto;padding:1.1rem;color:#182f49;font:1.1rem/1.85 system-ui,sans-serif;overflow-wrap:anywhere}h1,h2,h3,h4{line-height:1.4;color:#133c6b;margin-top:1.7em}h1{font-size:clamp(1.65rem,5vw,2.25rem)}h2{font-size:1.55rem}h3{font-size:1.35rem}h4{font-size:1.15rem}table{border-collapse:collapse;font-size:.95em}th,td{vertical-align:top;padding:.6em;border:1px solid #c6d9ec}th{background:#eaf4fc}th:first-child{width:23%}img{width:100%;height:auto}a{color:#1058a8}.header-anchor{display:none}nav{padding:1rem 0;border-bottom:1px solid #cedee7}nav a{margin-right:1.3em}</style><nav><a href="#map">总图</a><a href="#owner">产品责任</a><a href="#team">专业团队</a><a href="#product">产品与约定</a><a href="#system">工程</a><a href="#phases">阶段</a><a href="#disciplines">专业</a><a href="#service">运行</a><a href="#autonomy">自主性</a></nav><main>'+content+'</main></html>'
if(page.includes('<script')||page.split('data:image/svg+xml;base64,').length!==4) throw Error('offline reader')
if (existsSync('review-dist')) renameSync('review-dist','review-dist.previous-'+Date.now())
mkdirSync('review-dist')
cpSync(root,'review-dist/site',{recursive:true})
writeFileSync('review-dist/book.html',page)
const paths=readdirSync('review-dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='SHA256SUMS').map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^review-dist\//,'')).sort()
const manifest = paths.map(p=>{
  const data=readFileSync('review-dist/'+p)
  if(/\.map$|\.pdf$|\.zip$|(?:^|\/)\./i.test(p)||/libfile_|libdir_|Sentinel_|\/workspace\/|\/Users\/|[A-Z]:\\Users\\/i.test(data.toString()))throw Error('unexpected content '+p)
  return createHash('sha256').update(data).digest('hex')+'  '+p
}).join('\n')+'\n'
writeFileSync('review-dist/SHA256SUMS',manifest)
console.log(paths.length, 'files checked, including',manifest.split('\n')[0])
