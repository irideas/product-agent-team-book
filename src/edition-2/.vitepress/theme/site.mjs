import fs from 'node:fs'
import {createHash} from 'node:crypto'
import './render.mjs'
const get=f=>new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(f)), put=(p,s)=>fs.writeFileSync('.vitepress/dist/'+p,s,'utf8'), sha=s=>createHash('sha256').update(s).digest('hex')
const d=JSON.parse(get('ui-data.json')), info=JSON.parse(get('public/build.json'))
const theme='.vitepress/theme/'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const css=get(theme+'style.css'),js=get(theme+'reading.js'),body=get('body.html')
if(d.missing.length)throw Error(d.missing)
const stamp=info.label
const link=(k,t=d.titles[k])=>'<a href="#'+k+'">'+esc(t)+'</a>'
let shelf='<nav aria-label="全书目录" class="shelf">'+link('home','全书概览')+link('intro','引言')+link('pdlc','九阶段工作与交接')+link('casex','本书真实案例')
for(let [name,l,keys]of d.groups){
 if(l===4&&keys.includes("cardset"))keys.splice(2,0,'lookup','practices')
 shelf+='<details data-l="'+l+'"><summary>'+esc(name)+'</summary>'+keys.map(k=>link(k)).join('')+'</details>'
}
shelf+='</nav>'
const tabs=[['valuem','开发与经营'],['orgm','组建团队'],['engm','建设工程体系'],['lookup','查证']].map(([k,n],i)=>'<a data-tab="'+(i+1)+'" href="#'+k+'">'+n+'</a>').join('')
const gh='<a href="https://github.com/irideas/product-agent-team-book" rel="noopener" target="_blank">GitHub ↗</a>'
let extraFiles={}
const images=new Map()
const src=(p)=>{let b=fs.readFileSync('public/'+p);images.set(p,sha(b));return 'data:image/'+(p.endsWith('svg')?'svg+xml':p.endsWith('.webp')?'webp':'png')+';base64,'+b.toString('base64')}
let embedded=body.replace(/<a class="diagram" id="(pic-\d+)" href="([^"]+)"([^>]*)><img alt="([^"]*)" src="([^"]+)">/g,(m,i,f,x,alt,w)=>{
 if(f!==w)throw Error(i)
 return '<a class="diagram" id="'+i+'" href="#'+i+'"'+x+'><img alt="'+alt+'" src="'+src(f)+'">'
})
let downloadURL='data:application/zip;base64,'+fs.readFileSync('public/versioned-reading.zip').toString('base64')
if(info.presentation)embedded=embedded.replace('href="downloads/presentation.pdf"','href="presentation.pdf"')
embedded=embedded.replace('href="versioned-reading.zip"','download="versioned-reading.zip" href="'+downloadURL+'"')
for(const mode of ['web','book','chapters']){
 const online=mode==='web',continuous=mode==='book', file=online?'index.html':mode+'.html'
 const edition=online?'网页':continuous?'连续读本':'分章读本'
 const files=online?'<a download href="downloads/reading.zip">保存两种读本</a><a download href="book.html">连续 HTML</a><a download href="chapters.html">分章 HTML</a><a download href="versioned-reading.zip">版本化阅读资料</a><a href="../1.0/index.html">1.0 冻结版</a>':'<a href="'+(continuous?'chapters':'book')+'.html">同包'+(continuous?'分章':'连续')+'读本</a>'
 const html='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+(info.production?'':'<meta name="robots" content="noindex,nofollow">')+'<meta name="referrer" content="no-referrer"><title>'+d.title+' · '+stamp+'</title><link rel="icon" href="data:,"><style>'+css+'</style><script>document.documentElement.className="boot"</script><noscript><style>.script,.find,.toc{display:none!important}.diagram:target img{width:1150px;max-width:none}.diagram:target{overflow:auto}.shelf details{display:block}.left{display:block;max-height:340px;position:static}.chapter{display:block!important}</style></noscript></head><body data-mode="'+mode+'"><a class="skip" href="#main">跳到正文</a>'+
 '<header><div class="head"><div class="identity"><button type="button" class="script" id="toggle" aria-controls="directory" aria-expanded="true">收起目录</button><a class="brand" href="#home">Product Agent Team <span>2.0</span></a></div><button type="button" class="find" aria-haspopup="dialog">搜索全书 <kbd>Ctrl K</kbd></button><div class="utilities"><details id="save"><summary>'+ (online?'离线阅读':edition)+'</summary><div>'+files+gh+'</div></details><span class="repo">'+gh+'</span></div></div>'+
 '<nav class="tabs" aria-label="阅读入口">'+tabs+(info.presentation?link('presentation','宣讲'):'')+'</nav><div class="tools"><button id="menu" class="script">☰ 目录</button><button id="back" class="return" hidden>返回</button><a id="mobileTop" href="#home">全书概览</a><button id="outline" class="script">本章 ›</button></div></header>'+
 '<div class="shell"><aside class="left" id="directory">'+shelf+'<div class="meta">'+esc(stamp)+'<br>'+edition+(info.production?'':'　·　未发行')+'</div></aside><main id="main" tabindex="-1"><noscript>脚本已关闭。以下按章连续排印。可通过页面查找定位文字，展开卡片查看详情，使用浏览器后退回到原处。</noscript>'+
 (online?body:embedded)+'</main><aside class="toc"><strong>本章内容</strong><nav id="right" aria-label="本章标题"></nav><div class="meta">'+esc(stamp)+'</div></aside></div>'+
 '<footer>'+link('home','全书目录')+'　'+link('changes','本版变更说明')+'　'+link(info.anchor,stamp)+'　'+gh+'</footer>'+
 '<dialog id="searchbox" aria-labelledby="searchtitle"><div class="rail"><label id="searchtitle" for="query">搜索全书</label><button data-close>关闭</button></div><input type="search" id="query" placeholder="输入术语、章节、角色或 L245" autocomplete="off"><p id="count" role="status"></p><div id="matches"></div></dialog>'+
 '<dialog id="pop" aria-label="阅读目录"><div class="rail"><strong>目录</strong><button data-close>关闭</button></div><div id="items"></div></dialog><dialog id="zoom" aria-label="查看原图"><div class="rail"><div role="group" aria-label="图示尺寸"><button data-size="fit" aria-pressed="true">适合窗口</button><button data-size="mid" aria-pressed="false">中档</button><button data-size="wide" id="enlarge" aria-pressed="false">放大</button></div><button data-close>关闭</button></div><div class="pan" role="region" aria-label="图示，可用方向键平移" tabindex="0"><img alt=""></div></dialog><script id="data" type="application/json">'+JSON.stringify(d).replaceAll('<','\\u003c')+'</script><script>'+js+'</script></body></html>'
 if(/chatgpt\.com\/space\/|library-file:|Sentinel_|page_[a-f0-9]{32}|C:\\Users\\|\.git\/worktrees|yamlsources|<script src=/i.test(html))throw Error('private or executable dependency')
 put(file,html);extraFiles[file]={bytes:Buffer.byteLength(html),sha256:sha(html)}
}
console.log(stamp,images.size,'illustrations',Object.keys(extraFiles).join(', '))
