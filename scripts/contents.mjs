import './models.mjs'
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
  const lead = topic.items[0]?.items.find(ch => ch.lead)
  if (main) {
    const heading = lead ? '['+lead.text+'](..'+lead.link+(lead.link.endsWith('/')?'index':'')+'.md#'+lead.id+')' : topic.text
    parts.push('### '+heading+' {#'+topic.id+'}')
    if (lead) links.add(lead.link)
  }
  if (topic.intro) parts.push(topic.intro)
  for (const group of topic.items) {
    if (group.id.startsWith('browse-')) continue
    if (!group.items.length) throw Error('Empty section: '+group.text)
    if (main && group.compact) parts.push('<span id="'+group.id+'"></span>')
    else parts.push((main?'#### ':'## ')+group.text+' {#'+group.id+'}')
    const rows = group.items.filter(ch => !ch.lead).map(ch => {
      if (links.has(ch.link)) throw Error('Duplicate chapter: '+ch.link)
      links.add(ch.link)
      const href = ch.id === 'overview' ? '#overview' : '..'+ch.link+(ch.link.endsWith('/')?'index':'')+'.md#'+ch.id
      return '- ['+(ch.label || ch.text)+']('+href+')'+(ch.note ? '　'+ch.note : '')
    })
    if (group.extra) rows.push(group.extra)
    parts.push(rows.join('\n'))
  }
}
if (main) {
  parts.push('## 专题集 {#topic-map}', '按专业问题选读，或进入[专题集目录](../topics/index.md#specials)查看各篇的内容说明。')
  const groups = topics.find(t => t.id === 'topic-channel').items.filter(g => !g.id.startsWith('browse-'))
  parts.push(groups.map(g => '- **['+g.text+'](../topics/index.md#'+g.id+')**　'+g.mapNote).join('\n'))
  parts.push('[资源](../resources/index.md#practice-resources)提供可采用的技能包。需要辨明概念或查证出处时，请查[术语与模型](../lookup/index.md#reading-aids)或[专业依据](../lookup/references.md#professional-references)。[Presentations](../presentations/index.md#presentations)提供逐页内容、PDF 和 PPTX。')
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
