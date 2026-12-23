// The glossary owns the display name and first defining sentence.
// src/book/lookup/models.txt adds only classification, constraints and a chapter reference.
import { readFileSync, writeFileSync } from 'node:fs'
const read = file => readFileSync(file,'utf8').replaceAll('\r\n','\n')
const domains = { product:'产品与工作', organization:'组织与授权', engineering:'工程信息与环境', service:'交付、运行与自主' }
const terms = new Map()
let section
for (const line of read('build/stage/lookup/terms.md').split('\n')) {
  if (line.startsWith('##')) section = line.match(/\{#([\w-]+)\}/)?.[1]
  const m = line.match(/^- \*\*([^（*]+)（([^）]+)）\*\* (.+?。)/)
  if (!m) continue
  if (terms.has(m[1])) throw Error('Repeated entry: '+m[1])
  terms.set(m[1], {name:m[2], definition:m[3], section})
}
const records = read('build/stage/topics/team.md').split('\n')
const delivery = read('build/stage/development/delivery.md').split('\n')
const operations = read('build/stage/topics/operations.md').split('\n')
const requirements = read('build/stage/development/requirements.md').split('\n')
// Reuse the chapter rows. Missing or duplicate definitions must be resolved in the chapter.
function fields(source, key) {
  const matches = source.filter(row => row.startsWith('| '+key+' | '))
  if (matches.length !== 1) throw Error('Expected one model row: '+key)
  return matches[0].split(' | ')[1].replace(/ \|$/, '').replaceAll('\\|','|')
}
const catalog = new Map([
  ['Product','Product'], ['Project','Project（产品研发项目）'],
  ['Team','Team（本节的产品团队）'], ['Role','Role'], ['Post','Post'],
  ['holds / heldBy','holds / heldBy'], ['Authorization','Authorization'], ['Mandate','Mandate'],
  ['Product Owner','产品负责关系（本例）'], ['Work Issue','Work Issue'],
  ['Responsibility for Work','当前责任承担'], ['Activity','实际 Activity（事实已知时）']
])
for (const name of ['Person','Agent','Organization','Membership','memberOf','Action']) catalog.set(name,name)
const eventLabels = new Map([['Release','发布'], ['Deployment','部署'], ['Release Authorization','开放']])
// The chapter supplies each type and multiplicity. Long rows are easier to scan by field.
const labels = {
  member:'成员', organization:'组织', memberDuring:'成员关系期间',
  actionName:'动作名称', objectType:'作用对象类型', effect:'业务效果',
  name:'名称', team:'承担团队', scope:'适用范围', responsibility:'职责条款',
  effectiveFrom:'生效时间', effectiveUntil:'终止时间', basis:'依据',
  grantor:'授权方', grantee:'获授权者', conditions:'适用条件',
  principal:'负责人', product:'产品', holder:'任职者', post:'岗位', delegatePost:'代理人岗位',
  role:'专业角色', category:'类别', belongsTo:'归属主体',
  performer:'执行者', definition:'专业依据', work:'工作项', started:'开始时间', ended:'结束时间',
  used:'取用内容', generated:'产出内容', environment:'工作环境', executions:'执行记录',
  responsible:'直接主责方', mainPost:'主责岗位', supportedBy:'支持团队'
}
function fieldList(title, key) {
  const text = fields(records,key)
  const items = text.split(/[、；，](?=[a-zA-Z]+: )/)
  if(items.length < 3) return '**'+title+'**　'+text
  return '**'+title+'**\n\n'+items.map(item => {
    const name = item.split(': ')[0]
    if (!Object.hasOwn(labels,name)) throw Error('Add a field label for '+name)
    return '- **'+labels[name]+'**　'+item
  }).join('\n')+'\n'
}
function detail(term) {
  const key=catalog.get(term)
  if(key) {
    const parts=[fieldList(term==='Product Owner'?'本例的个人负责关系':'本例字段',key)]
    if(term==='Team') parts.push(fieldList('团队承担的范围','团队承担'))
    return '\n\n'+parts.join('\n\n').trimEnd()+'\n\n'
  }
  const event = eventLabels.get(term)
  if (event) return '\n\n**记录范围**　'+fields(delivery,event)
  if (term==='Reservation') return '\n\n**业务标识**　'+fields(operations,'预约')
  if(term==='Requirement') return '\n\n**约束对象**　'+fields(requirements,'要求')
  if(term==='Requirement Expression') return '\n\n**表达与效力**　'+fields(requirements,'可追踪的需求表达')+fields(requirements,'某项表达的效力')
  if(term==='Adoption') return '\n\n**用于实施时**　'+fields(requirements,'已采用的实施设计')
  return ''
}
const groups = new Map()
const seen = new Set()
let group
for (const row of read('src/book/lookup/models.txt').trim().split('\n')) {
  if (row.startsWith('@')) {
    const [key,label] = row.slice(1).split('|')
    groups.set(key, group = {label, sections:new Map()})
    continue
  }
  const [domain,term,rule,source] = row.split('|')
  const item = terms.get(term)
  // Keep the published fragment when a preferred term changes.
  const anchor = term === 'holds / heldBy' ? 'model-post-holding' : 'model-'+term.toLowerCase().replaceAll(' ','-')
  if (!domains[domain] || !item?.section || !source || seen.has(anchor)) throw Error(row)
  seen.add(anchor)
  if (!group.sections.has(domain)) group.sections.set(domain,[])
  group.sections.get(domain).push('#### '+item.name+' · '+term+' {#'+anchor+'}\n\n'+
    item.name.split('，')[0]+item.definition+rule+detail(term)+(catalog.has(term)?'':'　')+'['+item.name.split('，')[0]+'详述](../'+source.replace('#','.md#')+')')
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
const file = 'build/stage/lookup/models.md'
const text = read(file)
const boundary = '<!-- models:start -->'
const header = text.split(boundary)[0]
if(header===text) throw Error('Missing model index boundary')
const result = header+boundary+'\n\n'+rows.join('\n')
if (result!==text) {
  if (!process.argv.includes('--write')) throw Error('Refresh models: node scripts/contents.mjs --write')
  writeFileSync(file,result)
}
