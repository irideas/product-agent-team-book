// The glossary owns the display name and first defining sentence.
// production/models.txt adds only classification, constraints and a chapter reference.
import { readFileSync, writeFileSync } from 'node:fs'
const read = file => readFileSync(file,'utf8').replaceAll('\r\n','\n')
const domains = { product:'产品与工作', organization:'组织与授权', engineering:'工程信息与环境', service:'交付、运行与自主' }
const terms = new Map()
let section
for (const line of read('docs/lookup/terms.md').split('\n')) {
  if (line.startsWith('##')) section = line.match(/\{#([\w-]+)\}/)?.[1]
  const m = line.match(/^- \*\*([^（*]+)（([^）]+)）\*\* (.+?。)/)
  if (!m) continue
  if (terms.has(m[1])) throw Error('Repeated entry: '+m[1])
  terms.set(m[1], {name:m[2], definition:m[3], section})
}
const groups = new Map()
const seen = new Set()
let group
for (const row of read('production/models.txt').trim().split('\n')) {
  if (row.startsWith('@')) {
    const [key,label] = row.slice(1).split('|')
    groups.set(key, group = {label, sections:new Map()})
    continue
  }
  const [domain,term,rule,source] = row.split('|')
  const item = terms.get(term)
  const anchor = 'model-'+term.toLowerCase().replaceAll(' ','-')
  if (!domains[domain] || !item?.section || !source || seen.has(anchor)) throw Error(row)
  seen.add(anchor)
  if (!group.sections.has(domain)) group.sections.set(domain,[])
  group.sections.get(domain).push('#### '+item.name+' · '+term+' {#'+anchor+'}\n\n'+
    item.name.split('，')[0]+item.definition+rule+'　['+item.name.split('，')[0]+'详述](../'+source.replace('#','.md#')+')')
}
const link = (name,id) => '['+name+'](#'+id+')'
const rows = []
for(const [id, {label,sections}] of groups) {
  rows.push('- **'+link(label,'models-'+id)+'**　'+[...sections.keys()].map(d=>link(domains[d],id+'-'+d)).join(' · '))
}
rows.push('')
for (const [id,{label,sections}] of groups) {
  rows.push('## '+label+' {#models-'+id+'}\n')
  for (const [d,items] of sections) {
    rows.push('### '+domains[d]+' {#'+id+'-'+d+'}\n',...items.map(s=>s+'\n'))
  }
}
const file = 'docs/lookup/models.md'
const text = read(file)
const boundary = '<!-- models:start -->'
const header = text.split(boundary)[0]
if(header===text) throw Error('Missing model index boundary')
const result = header+boundary+'\n\n'+rows.join('\n')
if (result!==text) {
  if (!process.argv.includes('--write')) throw Error('Refresh models: node scripts/contents.mjs --write')
  writeFileSync(file,result)
}
