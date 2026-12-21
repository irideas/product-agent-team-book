import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import MiniSearch from 'minisearch'
import config from '../docs/.vitepress/config.mjs'

const dir = new URL('../docs/.vitepress/dist/', import.meta.url)
const origin = 'http://127.0.0.1:4724'
const routes = (await readdir(dir,{recursive:true})).filter(f=>f.endsWith('.html') && f!=='404.html').map(f=>f==='index.html'?'/':'/'+f.replaceAll('\\','/'))
assert.equal(routes.length,37)
const pdfs = ['/talk-main.pdf','/talk-room.pdf']
const pages = new Map()
const ids = new Map()
let count = 0
async function check(path) {
  const res = await fetch(origin + path, {redirect: 'error'})
  assert.equal(res.status, 200, path)
  const bytes = Buffer.from(await res.arrayBuffer())
  assert(bytes.equals(await readFile(new URL(path==='/'?'index.html':path.slice(1),dir))), path)
  return bytes.toString('utf8')
}
for (const route of routes) {
  const html = await check(route)
  const article = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? html
  assert(!article.includes('�'))
  const names = [...article.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(names.length, new Set(names).size,route)
  pages.set(route,html)
  ids.set(route,new Set(names))
}
for(const [route,html] of pages){
  for (const [,href] of html.matchAll(/<a\b[^>]*? href="([^"]*)"/g)) {
    const u=new URL(href,origin+route)
    if((pdfs.includes(u.pathname)||u.pathname==='/NOTICE.txt') && u.origin===origin) continue
    if(u.origin!==origin || u.hash==='#VPContent') continue
    assert(pages.has(u.pathname),route+' → '+href)
    if(u.hash) assert(ids.get(u.pathname).has(decodeURIComponent(u.hash.slice(1))),route+' → '+href)
    count++
  }
}
for(const asset of ['/mark.svg','/folio.svg'])assert((await check(asset)).includes('<svg'))
const notice=await check('/NOTICE.txt')
for(const credit of ['Algolia','Feather','Lucide','VitePress'.toLowerCase(),'Ongaro','Adobe','SIL OPEN FONT LICENSE','MIT No Attribution'])assert(notice.includes(credit),credit)
for(const [route,anchor] of [['value','reach'],['value','switching'],['models','qualities']])assert(ids.get('/read/'+route+'.html').has(anchor))
const chunks=new URL('assets/chunks/',dir)
const index=(await readdir(chunks)).filter(f=>f.startsWith('@localSearchIndexroot.'))
assert.equal(index.length,1)
await check('/assets/chunks/'+index[0])
const opts=config.themeConfig.search.options.miniSearch
const raw=(await import(new URL(index[0],chunks))).default
const db=MiniSearch.loadJSON(raw,{
  fields:['title','titles','text'],storeFields:['title','titles'],
  searchOptions:{boost:{title:4,text:2,titles:1},...opts.searchOptions},
  ...opts.options
})
for(const [query,expected] of [
  ['哪个版本有效','/read/handover.html#effective-version'],
  ['换人','/read/handover.html'],
  ['接手后的首次正确处置','/read/handover.html#takeover'],
  ['正确首行动','/read/handover.html#takeover'],
  ['本人正确有效','/read/mandate.html#mandate'],
  ['实际取用','/read/mandate.html#mandate'],
  ['Post','/read/handover.html#post'],
  ['通用工程体系','/read/system.html'],
  ['异常接管', '/read/autonomy.html'],
  ['机会规模','/read/value.html#reach'],
  ['可达范围','/read/value.html#reach'],
  ['转换值','/read/value.html#switching'],
  ['处理者','/read/privacy.html#processing-roles'],
  ['影响评估','/read/privacy.html#impact-assessment'],
  ['海底种植园',null]
]){
  const results=db.search(query).map(x=>x.id)
  console.log(encodeURIComponent(query),results.map(x=>encodeURI(x)).slice(0,3))
  if(expected==null) assert.equal(results.length,0)
  else {
    assert(results[0]?.startsWith(expected),query)
    const [path,id]=results[0].split('#')
    assert(ids.get(path).has(decodeURIComponent(id)))
    assert(pages.get(path).includes(query))
  }
}
assert(pages.get('/read/handover.html').includes('id="three-times"'))
assert(pages.get('/read/evidence.html').includes('id="timing"'))
assert(pages.get('/read/team.html').includes('id="binding"'))
assert(pages.get('/read/system.html').includes('id="reuse"'))

for (const path of pdfs) {
  assert(pages.get('/talks.html').includes('href="'+path+'"'))
  const res=await fetch(origin+path,{redirect:'error'})
  assert.equal(res.status,200)
  assert.equal(res.headers.get('content-type'),'application/pdf')
  assert(!/attachment/i.test(res.headers.get('content-disposition')||''))
  const b=Buffer.from(await res.arrayBuffer())
  assert.equal(b.subarray(0,5).toString(),'%PDF-')
  assert(b.equals(await readFile(new URL('../docs/public'+path,import.meta.url))))
}
const cards = [...ids].filter(([r])=>r.startsWith('/reference/')).flatMap(([,keys])=>[...keys].filter(k=>/^l\d+$/.test(k)))
assert.equal(cards.length,286)
assert.equal(new Set(cards).size,286)
assert.equal([...ids.get('/reference/practices.html')].filter(k=>/^p\d+$/.test(k)).length,30)
assert(ids.get('/read/evidence.html').has('resume'))
assert(ids.get('/read/phases.html').has('transition-evidence'))
for(const [route,anchor] of [['/talk/guide','workshop'],['/read/privacy','processing-scope'],['/read/release','recovery'],['/read/web','web-local-ai'],['/read/models','proposals'],['/reference/sources','rights']])assert(ids.get(route+'.html').has(anchor))
for(const [id,n] of [['main',23],['room',20]])for(let i=1;i<=n;i++)assert(ids.get('/talk/'+id+'.html').has('p'+String(i).padStart(2,'0')))
const figures=[...pages.values()].reduce((n,h)=>n+(h.match(/<figure\b/g)||[]).length,0)
console.log({routes:pages.size,internalLinks:count,svg:2,figures,search:15,pdfs:pdfs.length,cards:cards.length})
