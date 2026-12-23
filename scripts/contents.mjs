import './models.mjs'
import {createMarkdownRenderer} from 'vitepress'
import {posix} from 'node:path'
// Generated directories are projected only into build/stage.
import { readFileSync, writeFileSync } from 'node:fs'
const topics = JSON.parse(readFileSync('build/stage/.vitepress/chapters.json', 'utf8'))
const auxiliary = new Set(['topic-channel','reference-channel','presentation-channel','resources-channel'])
for (const [path, selected] of [
 ['build/stage/read/index.md', topics.filter(t => !auxiliary.has(t.id))],
 ['build/stage/topics/index.md', topics.filter(t => t.id === 'topic-channel')],
 ['build/stage/lookup/index.md', topics.filter(t => t.id === 'reference-channel')]
]) {
const main = path === 'build/stage/read/index.md'
const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const start = '<!-- chapters:start -->'
const end = '<!-- chapters:end -->'
const links = new Set()
const parts = [start]
for (const topic of selected) {
  const lead = topic.items.flatMap(group => group.items).find(ch => ch.lead)
  if (main) {
    const heading = lead ? '['+topic.text+'](..'+lead.link+(lead.link.endsWith('/')?'index':'')+'.md#'+lead.id+')' : topic.text
    parts.push('### '+heading+' {#'+topic.id+'}')
    if (lead) links.add(lead.link)
  }
  if (topic.intro) parts.push(topic.intro)
  for (const group of topic.items) {
    if (group.id.startsWith('browse-')) continue
    if (!group.items.length) throw Error('Empty section: '+group.text)
    const hub = group.items.find(ch => ch.hub)
    if (hub) parts.push('## ['+group.text+'](..'+hub.link+'.md#'+hub.id+') {#'+group.id+'}')
    else if (main && group.compact) parts.push('<span id="'+group.id+'"></span>')
    else parts.push((main?'#### ':'## ')+group.text+' {#'+group.id+'}')
    if (group.purpose) parts.push(group.purpose)
    const rows = group.items.filter(ch => !ch.lead && !ch.hub).map(ch => {
      const href = ch.id === 'overview' ? '#overview' : '..'+ch.link+(ch.link.endsWith('/')?'index':'')+'.md#'+ch.id
      const key = ch.anchor ? href : ch.link
      if (links.has(key)) throw Error('Duplicate chapter: '+key)
      links.add(key)
      return (ch.kind === 'case' ? '- **综合案例**　' : '- ')+'['+(ch.label || ch.text)+']('+href+')'+(ch.note ? '　'+ch.note : '')
    })
    if (group.extra) rows.push(group.extra)
    if (rows.length) parts.push(rows.join('\n'))
  }
}
if (main) {
  parts.push('## 专题集 {#topic-map}', '按专业问题选读，或进入[专题集目录](../topics/index.md#specials)查看各篇的内容说明。')
  const groups = topics.find(t => t.id === 'topic-channel').items.filter(g => !g.id.startsWith('browse-'))
  parts.push(groups.map(g => {
    const hub = g.items.find(ch => ch.hub)
    return '- **['+g.text+'](..'+hub.link+'.md#'+hub.id+')**　'+g.mapNote
  }).join('\n'))
  const reference = topics.find(t=>t.id==='reference-channel')
  const directory = reference.items[0].items[0]
  const routes = reference.items.map(group=>{
    const main = group.items.find(ch=>ch.hub)
    const target = main ? main.link+'.md#'+main.id : directory.link+'index.md#'+(group.items.includes(directory)?directory.id:group.id)
    return '['+group.text+'](..'+target+')'
  })
  parts.push('## 查阅与资源 {#book-reference-map}',routes.join('　·　'),'[资源](../resources/index.md#practice-resources)提供两个 ChatGPT Dots 协作技能。[Presentation](../presentations/team-development/index.md#talk-web)提供逐页内容、PDF 和 PPTX。')
}
parts.push(end)
const a = source.indexOf(start), b = source.indexOf(end)
if (a < 0 || b < a) throw Error('Missing contents boundaries')
const result = source.slice(0,a)+parts.join('\n\n')+source.slice(b+end.length)
if (result !== source) {
  if (!process.argv.includes('--write')) throw Error('Refresh contents: node scripts/contents.mjs --write')
  writeFileSync(path, result)
}

}


// Project only reviewed package members. The reader keeps ordinary Markdown
// links and the offline volume never depends on the client component.
if (process.argv.includes('--write')) {
  const base = 'build/stage/.vitepress/'
  const packages = JSON.parse(readFileSync(base+'packages.json','utf8'))
  const md = await createMarkdownRenderer(process.cwd()+'/build/stage')
  md.set({html:false})
  for (const item of packages) {
    const entries = Object.entries(item.originals)
    item.documents = entries.map(([path,raw],i)=>{
      const id = item.id+'-file-'+i
      const text = raw.replace(/^---\n[\s\S]*?\n---\n/,'').replace(/\]\((?!https?:)([^)]+)\)/g,(_,target)=>{
        const to=posix.join(posix.dirname(path),target)
        const j=entries.findIndex(([name])=>name===to)
        if (j<0) throw Error('Unknown member '+item.id+'/'+to)
        return '](#'+item.id+'-file-'+j+')'
      })
      const html=md.render(text).replace(/<a class="header-anchor"[^>]*>.*?<\/a>/g,'')
        .replace(/(<h[1-6]) id="[^"]+"/g,'$1')
      const metadata = raw.match(/^---\n([\s\S]*?)\n---\n/)?.[1]
      return {id,path,raw,html,metadata}
    })
    delete item.originals
  }
  writeFileSync(base+'resource-view.json', JSON.stringify(packages))
}
