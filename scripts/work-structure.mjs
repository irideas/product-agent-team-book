// 计划与当前 GitHub 结构只读比较。输入与结果留在获准私域，执行许可另核。
import { readFileSync } from 'node:fs'
import { hash } from 'node:crypto'
import { read, repo, states, contract, same, aligned, acyclic } from './admission.mjs'

const text = s => typeof s === 'string' && s.trim().length > 0
const positive = n => Number.isSafeInteger(n) && n > 0
const date = s => text(s) && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s) && Number.isFinite(Date.parse(s))
const unique = a => new Set(a).size === a.length
const names = a => Array.isArray(a) && a.every(text) && unique(a)
const na = value => text(value?.notApplicable) && Object.keys(value).length === 1
const digest = data => hash('sha256', JSON.stringify(data))

// 正式预期还须绑定已核节点和独立评议出处。这里不判出处的效力。
function valid(p, target) {
  const formal = p.mode === 'accepted'
  if ((!formal && p.mode !== 'trial') || !text(p.version) || !text(p.source) || (formal && !text(p.review)) ||
      p.repository !== repo || !positive(p.project.number) || !/^PVT_[\w-]+$/.test(p.project.id) ||
      !Array.isArray(p.goals) || !p.goals.length || !Array.isArray(p.items) || !p.items.length) return false
  const goals = p.goals.map(g => g.title), numbers = p.items.map(i => i.number)
  if (!unique(p.items.map(i => i.id).filter(Boolean)) || !unique(p.goals.map(g => g.id).filter(Boolean))) return false
  if (!names(goals) || !unique(numbers) || !p.goals.every(g => ['OPEN', 'CLOSED'].includes(g.state) &&
      ((!formal && g.id === undefined && g.number === undefined) || (text(g.id) && positive(g.number))))) return false
  if (target.length && (target.length !== 3 || !numbers.some(n => String(n) === target[0]) ||
      !states.includes(target[1]) || !date(target[2]))) return false
  return p.items.every(i => positive(i.number) && ((!formal && i.id === undefined) || text(i.id)) &&
    (goals.includes(i.goal) || na(i.goal)) && (na(i.labels) || (names(i.labels) && i.labels.length)) &&
    (i.assignees === undefined || names(i.assignees)) &&
    (i.issueType === undefined || i.issueType === null || text(i.issueType)) &&
    Array.isArray(i.blockedBy) && unique(i.blockedBy) &&
    [...i.blockedBy, ...(i.parent === null ? [] : [i.parent])].every(n => n !== i.number && numbers.includes(n)))
}

const page = 'totalCount pageInfo {hasNextPage endCursor}'
const milestone = 'id number title state'
const fields = {
  subIssues: 'id', blockedBy: 'id', blocking: 'id', labels: 'id name', assignees: 'id login',
  projectItems: 'id isArchived project {id closed}'
}
const connection = (key, selection, after = '') =>
  `${key}(first:50${after}${key === 'projectItems' ? ',includeArchived:true' : ''}) { ${page} nodes { ${selection} } }`
const query = `query Structure($project: ID!, $after: String) {
  node(id:$project) { ... on ProjectV2 {
    id number closed updatedAt owner { ... on User {login} }
    repositories(first:1) {totalCount nodes{nameWithOwner}}
    field(name:"Status"){ ... on ProjectV2SingleSelectField {id options{id name}} }
    items(first:50,after:$after) { ${page} nodes {
      id updatedAt isArchived
      fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue {
        name optionId field{... on ProjectV2SingleSelectField{id}}
      }}
      content { __typename ... on Issue {
        id number url title body updatedAt state stateReason status{name} parent{id}
        milestone{ ${milestone} } issueType{name}
        ${Object.entries(fields).map(([k,v]) => connection(k,v)).join('\n')}
      }}
    }}
  }}
}`
const milestones = `query Goals($after:String) {
  repository(owner:"irideas",name:"product-agent-team-book") {
    nameWithOwner milestones(first:100,after:$after) {
      ${page} nodes { ${milestone} issues(first:1,states:[OPEN,CLOSED]){totalCount} }
    }
  }
}`

// 任何截断、缺页、读中变化、不可见对象均不能证明集合相等。
function ensure(condition) {
  if (!condition) throw Error('incomplete')
}
function collect(fetch) {
  const nodes = [], seen = new Set()
  let after = null, count
  for (;;) {
    const part = fetch(after)
    count ??= part.totalCount
    ensure(count === part.totalCount && Number.isSafeInteger(count) && Array.isArray(part.nodes) &&
      part.nodes.every(n => text(n.id)))
    nodes.push(...part.nodes)
    if (part.pageInfo.hasNextPage === false) {
      ensure(nodes.length === count && unique(nodes.map(n => n.id)))
      return nodes
    }
    after = part.pageInfo.endCursor
    ensure(part.pageInfo.hasNextPage === true && text(after) && !seen.has(after) && part.nodes.length && nodes.length < count)
    seen.add(after)
  }
}

function snapshot(project, fetch) {
  const goals = collect(after => {
    const { repository } = fetch({after}, milestones)
    ensure(repository.nameWithOwner === repo)
    return repository.milestones
  })
  let board
  const rows = collect(after => {
    const { items, ...meta } = fetch({project, after}, query).node
    ensure(!board || digest(meta) === digest(board))
    board = meta
    return items
  })
  ensure(text(board.id) && date(board.updatedAt) && text(board.owner.login) && positive(board.number) &&
    typeof board.closed === 'boolean' && Number.isSafeInteger(board.repositories.totalCount) &&
    board.repositories.nodes.length === Math.min(1, board.repositories.totalCount) &&
    goals.every(g => text(g.title) && positive(g.number) && ['OPEN','CLOSED'].includes(g.state) &&
      Number.isSafeInteger(g.issues.totalCount)))
  for (const row of rows) {
    const i = row.content
    ensure(text(i.__typename) && typeof row.isArchived === 'boolean' && date(row.updatedAt))
    ensure(['Issue','PullRequest','DraftIssue'].includes(i.__typename))
    if (row.isArchived || i.__typename !== 'Issue') continue
    ensure(text(i.id) && positive(i.number) && text(i.url) && date(i.updatedAt) && text(i.title) && typeof i.body === 'string' &&
      ['OPEN','CLOSED'].includes(i.state) && i.stateReason !== undefined &&
      (i.status === null || text(i.status.name)) && (row.fieldValueByName === null ||
        (text(row.fieldValueByName.name) && text(row.fieldValueByName.optionId) && text(row.fieldValueByName.field.id))) &&
      (i.parent === null || text(i.parent.id)) && (i.issueType === null || text(i.issueType.name)) &&
      (i.milestone === null || (text(i.milestone.id) && text(i.milestone.title) && positive(i.milestone.number) && text(i.milestone.state))))
    for (const [key, selection] of Object.entries(fields)) {
      i[key] = collect(after => {
        if (!after) return i[key]
        const { node } = fetch({id:i.id, after}, `query More($id:ID!,$after:String!) {
          node(id:$id){... on Issue{id updatedAt ${connection(key, selection, ',after:$after')}}}
        }`)
        ensure(node.id === i.id && node.updatedAt === i.updatedAt)
        return node[key]
      })
    }
    ensure(i.labels.every(l => text(l.name)) && i.assignees.every(a => text(a.login)) &&
      i.projectItems.every(l => text(l.project.id) && typeof l.project.closed === 'boolean' && typeof l.isArchived === 'boolean'))
  }
  return {board, rows, goals}
}

function differences(p, {board, rows, goals}, target) {
  const errors = [], active = rows.filter(r => !r.isArchived)
  const {field, repositories} = board
  if (board.id !== p.project.id || board.number !== p.project.number || board.closed !== false ||
      board.owner.login !== repo.split('/')[0] || repositories.totalCount !== 1 ||
      repositories.nodes[0].nameWithOwner !== repo) errors.push('仓或当前项目身份不符')
  if (!text(field.id) || !same(states, field.options.map(o => o.name)) ||
      !names(field.options.map(o => o.id))) errors.push('状态字段或选项不符')

  const actual = new Map(active.map(r => [r.content.number, r.content]))
  const planned = new Map(p.items.map(i => [i.number, i]))
  if (active.length !== actual.size || !unique(active.map(r => r.content.id))) errors.push('重复身份')
  for (const row of active) {
    const i = row.content
    if (i.__typename !== 'Issue' || !planned.has(i.number)) errors.push('计划外活动行 ' + row.id)
  }
  const bound = new Map()
  for (const g of p.goals) {
    const matches = goals.filter(m => m.title === g.title && m.state === g.state &&
      (!g.id || (m.id === g.id && m.number === g.number)))
    if (matches.length !== 1) errors.push('里程碑不存在或身份不符：' + g.title)
    else {
      const m = matches[0]
      bound.set(g.title, m)
      // 每个预期成员另核同一里程碑 ID，再对照总数以发现混入的旧项。
      if (m.issues.totalCount !== p.items.filter(i => i.goal === g.title).length)
        errors.push('里程碑成员数不符：' + g.title)
    }
  }

  const children = n => p.items.filter(i => i.parent === n).map(i => i.number)
  const next = n => [...children(n), ...planned.get(n).blockedBy]
  for (const item of p.items) {
    const n = item.number, fail = reason => errors.push('#' + n + ' ' + reason)
    if (!acyclic(n, next)) fail('组成或先决成环')
    if (item.blockedBy.some(d => d === item.parent || children(n).includes(d))) fail('同对组成与先决重叠')
    const row = active.find(r => r.content.number === n && r.content.__typename === 'Issue')
    if (!row) { fail('缺少活动项'); continue }
    const i = row.content
    const links = i.projectItems.filter(l => !l.isArchived && !l.project.closed)
    if ((item.id && i.id !== item.id) || links.length !== 1 || links[0].project.id !== board.id ||
        links[0].id !== row.id || i.projectItems.filter(l => l.project.id === board.id).length !== 1)
      fail('节点或反向活动项目不符')
    if (!aligned(row, field) || (i.state === 'OPEN' && ![null,'REOPENED'].includes(i.stateReason)))
      fail('原生、关闭原因、板行或仓库地址不符')
    if (String(n) === target[0] && (i.status?.name !== target[1] || i.updatedAt !== target[2])) fail('当次状态或修订已变')
    const goal = bound.get(item.goal)
    if (na(item.goal) ? i.milestone !== null : !goal || i.milestone?.id !== goal.id ||
        i.milestone.number !== goal.number || i.milestone.title !== goal.title || i.milestone.state !== goal.state)
      fail('里程碑不符')
    if (!same(na(item.labels) ? [] : item.labels, i.labels.map(l => l.name))) fail('标签不符')
    if (!same(item.assignees ?? [], i.assignees.map(a => a.login))) fail('账号指派不符')
    if ('issueType' in item && item.issueType !== (i.issueType?.name ?? null)) fail('类型不符')
    const parent = item.parent === null ? [] : [item.parent]
    const declared = contract(i.body)
    if (!declared || !same(parent, declared.parent) || !same(item.blockedBy, declared.blockedBy)) fail('六问或关系声明不符')
    const expected = {parent, subIssues: children(n), blockedBy: item.blockedBy,
      blocking: p.items.filter(t => t.blockedBy.includes(n)).map(t => t.number)}
    for (const [key, numbers] of Object.entries(expected)) {
      const nodes = key === 'parent' ? (i.parent ? [i.parent] : []) : i[key]
      if (!same(numbers.map(k => actual.get(k)?.id), nodes.map(x => x.id))) fail(key + ' 不符')
    }
  }
  return errors
}

export function compare(p, target = [], fetch = read) {
  const result = { businessPermission:false, mode:'unverified' }
  try {
    if (!valid(p, target)) throw Error()
    Object.assign(result, {mode:p.mode, version:p.version, planSHA256:digest(p), target})
  } catch {
    return {...result, code:3, reason:'预期或调用不完整，核实原计划、版本、范围及参数'}
  }
  try {
    // 两次完整观察相等也不代表平台加锁。变更前后分别实际调用。
    const data = snapshot(p.project.id, fetch)
    const fingerprint = digest(data)
    if (fingerprint !== digest(snapshot(p.project.id, fetch)))
      return {...result, code:3, reason:'两次读取不同，须重新核实'}
    const errors = differences(p, data, target)
    return {...result, snapshotSHA256:fingerprint, activeRows:data.rows.filter(r => !r.isArchived).length,
      code: errors.length ? 2 : 0, errors,
      reason:(p.mode === 'trial' ? '非正式试算，' : '') + (errors.length ? '结构差异' : '仅结构相符') + '，不授予业务许可'}
  } catch {
    return {...result, code:3, reason:'原生读取不完整、权限不足或读中变化，仅从原处复核'}
  }
}

if (import.meta.main) {
  const [file, ...target] = process.argv.slice(2)
  let plan
  try { plan = JSON.parse(readFileSync(file === '-' ? 0 : file, 'utf8').replace(/^\uFEFF/, '')) } catch {}
  const result = compare(plan, target)
  console.log(JSON.stringify({...result, observedAt:new Date().toISOString()}))
  process.exitCode = result.code
}
