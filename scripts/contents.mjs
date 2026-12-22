// Keep the Markdown legible on GitHub as well as in the web and offline editions.
// After editing the tree, run node scripts/contents.mjs --write.
import { readFileSync, writeFileSync } from 'node:fs'
const path = 'docs/index.md'
const source = readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const topics = JSON.parse(readFileSync('docs/.vitepress/chapters.json', 'utf8'))
const start = '<!-- chapters:start -->'
const end = '<!-- chapters:end -->'
const links = new Set()
const parts = [start]
for (const topic of topics) {
  parts.push('### '+topic.text+' {#'+topic.id+'}')
  if (topic.intro) parts.push(topic.intro)
  for (const group of topic.items) {
    if (!group.items.length) throw Error('Empty section: '+group.text)
    parts.push('#### '+group.text+' {#'+group.id+'}')
    const rows = group.items.map(ch => {
      if (links.has(ch.link)) throw Error('Duplicate chapter: '+ch.link)
      links.add(ch.link)
      const href = ch.link === '/' ? '#'+ch.id : '.'+ch.link+'.md#'+ch.id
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
