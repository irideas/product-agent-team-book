import './models.mjs'
// Keep the Markdown legible on GitHub as well as in the web and offline editions.
// After editing the tree, run node scripts/contents.mjs --write.
import { readFileSync, writeFileSync } from 'node:fs'
const topics = JSON.parse(readFileSync('docs/.vitepress/chapters.json', 'utf8'))
const auxiliary = new Set(['topic-channel','reference-channel','talk-channel'])
for (const [path, selected] of [
 ['docs/read/index.md', topics.filter(t => !auxiliary.has(t.id))],
 ['docs/topics/index.md', topics.filter(t => t.id === 'topic-channel')],
 ['docs/lookup/index.md', topics.filter(t => t.id === 'reference-channel')]
]) {
const main = path === 'docs/read/index.md'
const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const start = '<!-- chapters:start -->'
const end = '<!-- chapters:end -->'
const links = new Set()
const parts = [start]
for (const topic of selected) {
  if(main)
  parts.push('### '+topic.text+' {#'+topic.id+'}')
  const lead = topic.items[0]?.items.find(ch => ch.lead)
  if (lead) {
    links.add(lead.link)
    parts.push('['+(lead.label || lead.text)+'](..'+lead.link+(lead.link.endsWith('/')?'index':'')+'.md#'+lead.id+')' + (topic.intro ? '　'+topic.intro : ''))
  } else if (topic.intro) parts.push(topic.intro)
  for (const group of topic.items) {
    if (group.id.startsWith('browse-')) continue
    if (!group.items.length) throw Error('Empty section: '+group.text)
    if (main && group.compact) parts.push('<span id="'+group.id+'"></span>')
    else parts.push((main?'#### ':'## ')+group.text+' {#'+group.id+'}')
    const rows = group.items.filter(ch => !ch.lead).map(ch => {
      if (links.has(ch.link)) throw Error('Duplicate chapter: '+ch.link)
      links.add(ch.link)
      const href = ch.id === 'overview' ? '#overview' : '..'+ch.link+'.md#'+ch.id
      return '- ['+(ch.label || ch.text)+']('+href+')'+(ch.note ? '　'+ch.note : '')
    })
    if (group.extra) rows.push(group.extra)
    parts.push(rows.join('\n'))
  }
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
