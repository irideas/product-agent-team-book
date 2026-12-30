import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'

const repo = 'irideas/product-agent-team-book'
const prefix = 'https://github.com/' + repo + '/issues/'
const states = ['Backlog', 'Todo', 'In progress', 'In review', 'Done', 'Not planned', 'Duplicate']
const labels = ['谁需要什么结果', '依据与适用版本', '本次边界', '前件与影响', '承担与接收职责', '验收、退回与退出']
const page = 'totalCount pageInfo { hasNextPage endCursor }'
const edges = `${page} nodes { id }`
const memberships = `${page} nodes { id isArchived project { id } }`
const query = `query Check($number: Int!, $project: ID!, $after: String) {
  repository(owner: "irideas", name: "product-agent-team-book") {
    nameWithOwner
    issue(number: $number) {
      id url title body updatedAt state status { name } viewerCanSetStatus
      projectItems(first: 100, includeArchived: true) { ${memberships} }
    }
  }
  node(id: $project) {
    ... on ProjectV2 {
      id closed viewerCanUpdate owner { ... on User { login } }
      repositories(first: 1) { totalCount nodes { nameWithOwner } }
      field(name: "Status") { ... on ProjectV2SingleSelectField { id options { id name } } }
      items(first: 100, after: $after) {
        totalCount pageInfo { hasNextPage endCursor }
        nodes {
          id isArchived
          content { ... on Issue {
            id url number body updatedAt state stateReason status { name } parent { id }
            issueDependenciesSummary { blockedBy totalBlockedBy totalBlocking }
            subIssues(first: 100) { ${edges} }
            blockedBy(first: 100) { ${edges} }
            blocking(first: 100) { ${edges} }
          } }
          fieldValueByName(name: "Status") {
            ... on ProjectV2ItemFieldSingleSelectValue {
              name optionId field { ... on ProjectV2SingleSelectField { id } }
            }
          }
        }
      }
    }
  }
}`

function read(variables, document = query) {
  const raw = execFileSync('gh', ['api', 'graphql', '--hostname', 'github.com', '--input', '-'], {
    input: JSON.stringify({ query: document, variables }), encoding: 'utf8',
    timeout: 20000, maxBuffer: 4 * 1024 * 1024, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true
  })
  const result = JSON.parse(raw)
  if (result.errors || !result.data) throw Error()
  return result.data
}

function complete(connection) {
  if (connection.nodes.length !== connection.totalCount || connection.nodes.some(n => !n)) throw Error()
  return connection.nodes
}

// 不把首屏、缺失或分页中变化的关系当作完整集合。
function collect(issue, key, fetchPage) {
  const { totalCount } = issue[key]
  let part = issue[key]
  const nodes = [], seen = new Set()
  while (true) {
    if (part.totalCount !== totalCount || part.nodes.some(n => !n?.id)) throw Error()
    nodes.push(...part.nodes)
    const { hasNextPage, endCursor: after } = part.pageInfo
    if (hasNextPage === false) return complete({ totalCount, nodes })
    if (hasNextPage !== true || !after || seen.has(after) || nodes.length >= totalCount || !part.nodes.length) throw Error()
    seen.add(after)
    const projects = key === 'projectItems'
    const { node } = fetchPage({ id: issue.id, after }, `query More($id: ID!, $after: String!) {
      node(id: $id) { ... on Issue { id updatedAt
        ${key}(first: 100, after: $after${projects ? ', includeArchived: true' : ''}) { ${projects ? memberships : edges} }
      } }
    }`)
    if (node.id !== issue.id || node.updatedAt !== issue.updatedAt) throw Error()
    part = node[key]
  }
}

function sections(body) {
  return body.replaceAll('\r\n', '\n').replace(/<!--[\s\S]*?-->/g, '').split(/^### /m)
}

// 解析失败只提供复核线索，不能由正文里的普通引用推导关系。
function mentionsRelation(body, number) {
  for (const part of sections(body).slice(1)) {
    const [heading, ...lines] = part.split('\n')
    if (heading.trim() !== '前件与影响') continue
    let continuation = false
    for (const line of lines) {
      for (const sentence of line.split('。')) {
        const text = sentence.trim()
        const label = text.replace(/^(?:[-+*]|\d+[.)])\s+/, '')
          .replace(/^(\*\*|__)(直属父工作项|直接整项先决)([：:]?)\1/, '$2$3')
        const field = /^(?:直属父工作项|直接整项先决)[：:](.*)$/.exec(label)
        // 空行、句号或普通说明都结束续行；只接紧邻且以编号开头的值。
        const follows = continuation && /^#\d/.test(text)
        continuation = false
        if (!field && !follows) continue
        const value = field ? field[1].trim() : text
        if (value.match(/#\d+/g)?.includes('#' + number)) return true
        continuation = value === '' || /[、，,]$/.test(value)
      }
    }
  }
  return false
}

function contract(body) {
  const [before, ...parts] = sections(body)
  const valid = !before.trim() && parts.length === labels.length && parts.every((part, i) => {
    const [heading, ...lines] = part.split('\n')
    const answer = lines.join('\n').trim()
    return heading.trim() === labels[i] && answer && !/^(?:_?No response_?|待填|待定|TBD|[-.。…]+)$/i.test(answer)
  })
  if (!valid) return
  const answer = parts[3].split('\n').slice(1).join('\n').trim()
  const match = /^直属父工作项：(无|#[1-9]\d*)。直接整项先决：(无|#[1-9]\d*(?:、#[1-9]\d*)*)。([\s\S]+)$/.exec(answer)
  if (!match || !match[3].trim() || /直属父工作项|直接整项先决[：:]/.test(match[3])) return
  const ids = value => value === '无' ? [] : value.split('、').map(s => Number(s.slice(1)))
  return { parent: ids(match[1]), blockedBy: ids(match[2]) }
}

// 逐页反查板端。任一页的依据变化或读不全，不拼成一次成功。
function snapshot(number, project, fetchPage) {
  const rows = new Map(), cursors = new Set()
  let after = null, first, expected
  do {
    const { repository, node: board } = fetchPage({ number, project, after })
    const { items, ...meta } = board
    const fingerprint = JSON.stringify([repository, meta, items.totalCount])
    if (first && expected !== fingerprint) throw Error()
    expected = fingerprint
    first = { repository, board: meta }
    for (const row of items.nodes) {
      if (!row.id || !row.content?.id || rows.has(row.id)) throw Error()
      rows.set(row.id, row)
    }
    if (items.pageInfo.hasNextPage === false) {
      if (rows.size !== items.totalCount) throw Error()
      return { ...first, rows: [...rows.values()] }
    }
    after = items.pageInfo.endCursor
    if (items.pageInfo.hasNextPage !== true || !after || cursors.has(after) ||
        !items.nodes.length || rows.size >= items.totalCount) throw Error()
    cursors.add(after)
  } while (after)
}

const blocked = reason => ({ code: 2, reason })
const unknown = { code: 3, reason: '无法确认完整同源响应或访问权限，仅从原处复核' }

function same(a, b) {
  return a.length === b.length && new Set(a).size === a.length &&
    new Set(b).size === b.length && a.every(value => b.includes(value))
}

const closedReasons = { Done: 'COMPLETED', 'Not planned': 'NOT_PLANNED', Duplicate: 'DUPLICATE' }

function aligned(row, field) {
  const { content, fieldValueByName: value } = row
  return row.isArchived === false && Number.isSafeInteger(content.number) && content.number > 0 &&
    (states.slice(0, 4).includes(value?.name) ? content.state === 'OPEN' :
      content.state === 'CLOSED' && content.stateReason === closedReasons[value?.name]) &&
    content.url === prefix + content.number && value?.field.id === field.id &&
    value.name === content.status?.name && field.options.some(o => o.name === value.name && o.id === value.optionId)
}

const inverse = { parent: 'subIssues', subIssues: 'parent', blockedBy: 'blocking', blocking: 'blockedBy' }

// 整体接收依赖组成结果。只用此顺序查环，不把子项进度用作父项的开工或接收条件。
function acyclic(root, next) {
  const visiting = new Set(), done = new Set()
  function visit(id) {
    if (done.has(id)) return true
    if (visiting.has(id)) return false
    visiting.add(id)
    if (!next(id).every(visit)) return false
    visiting.delete(id)
    done.add(id)
    return true
  }
  return visit(root)
}

function checkRelations(rows, issue, field, expected, fetchPage) {
  const graph = new Map(), urls = new Set()
  for (const row of rows) {
    const item = row.content
    if (item.parent !== null && !item.parent?.id) throw Error()
    if (graph.has(item.id) || urls.has(item.url)) return blocked('存在重复板项')
    urls.add(item.url)
    const ids = key => collect(item, key, fetchPage).map(n => n.id)
    graph.set(item.id, { row, parent: item.parent === null ? [] : [item.parent.id],
      subIssues: ids('subIssues'), blockedBy: ids('blockedBy'), blocking: ids('blocking') })
  }
  const root = graph.get(issue.id)
  const current = root.row.content
  if (current.updatedAt !== issue.updatedAt || current.status?.name !== issue.status?.name ||
      current.state !== issue.state || current.url !== issue.url || current.body !== issue.body || !aligned(root.row, field)) {
    return blocked('原项与板上修订、身份或七态选项不一致')
  }
  // 对端已写明的约定可独立暴露两端原生关系同时漏建。旧项未声明不推作“无”。
  for (const { content } of rows) {
    const declared = contract(content.body)
    if (!declared) {
      const expectedPeer = expected.subIssues.includes(content.number) || expected.blocking.includes(content.number)
      if ((expectedPeer && /直属父工作项[：:]|直接整项先决[：:]/.test(content.body)) ||
          mentionsRelation(content.body, current.number)) return blocked('对端关系声明不完整')
      continue
    }
    if (declared.parent.includes(current.number) !== expected.subIssues.includes(content.number) ||
        declared.blockedBy.includes(current.number) !== expected.blocking.includes(content.number)) {
      return blocked('与对端六问约定不符，请复核工作分解和受影响范围')
    }
  }
  // 从两端分别枚举，不能只沿原项尚存的边找对端。
  for (const [key, reverse] of Object.entries(inverse)) {
    const back = []
    for (const [id, node] of graph) {
      for (const target of node[reverse]) if (target === issue.id) back.push(id)
    }
    if (!same(root[key], back) || root[key].includes(issue.id)) return blocked('原生关系双向不符、重复或自指：' + key)
    const related = root[key].map(id => graph.get(id)?.row)
    if (!related.every(row => row && aligned(row, field)) ||
        !same(expected[key], related.map(row => row.content.number))) {
      return blocked('约定与同仓同板关系或状态不符：' + key)
    }
  }
  const following = id => [...graph.get(id).subIssues, ...graph.get(id).blockedBy]
  const preceding = id => [...graph.get(id).parent, ...graph.get(id).blocking]
  if (!acyclic(issue.id, following) || !acyclic(issue.id, preceding)) return blocked('组成或先决关系成环')

  const pending = []
  for (const id of root.blockedBy) {
    const { state, stateReason, status, number } = graph.get(id).row.content
    if (state === 'CLOSED' && stateReason === 'COMPLETED' && status.name === 'Done') continue
    if (state !== 'OPEN' || !states.slice(0, 4).includes(status.name)) return blocked('先决项非完成关闭或状态矛盾')
    pending.push(number)
  }
  const summary = current.issueDependenciesSummary
  if (summary.totalBlockedBy !== root.blockedBy.length || summary.blockedBy !== pending.length ||
      summary.totalBlocking !== root.blocking.length) return blocked('关系明细与原生汇总不一致')
  return { pending }
}

export function inspect(args, fetchPage = read) {
  const [url, project, stage, updated, deps, parent, children, successors] = args
  const number = Number(url?.slice(prefix.length))
  if (args.length !== 8 || !Number.isSafeInteger(number) || number < 1 || url !== prefix + number ||
      !/^PVT_[A-Za-z0-9_-]+$/.test(project) || !['Backlog', 'Todo', 'In progress'].includes(stage) ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(updated) ||
      ![deps, parent, children, successors].every(v => /^(?:none|[1-9]\d*(?:,[1-9]\d*)*)$/.test(v))) {
    return blocked('核对本仓原址、目标板、预期状态、修订时间、先决、父项、子项和后继')
  }
  const ids = value => value === 'none' ? [] : value.split(',').map(Number)
  const expected = { blockedBy: ids(deps), parent: ids(parent), subIssues: ids(children), blocking: ids(successors) }
  if (expected.parent.length > 1 || Object.values(expected).some(list =>
    !list.every(Number.isSafeInteger) || list.includes(number) || new Set(list).size !== list.length)) return blocked('预期关系编号不合法')
  try {
    const { repository, board, rows } = snapshot(number, project, fetchPage)
    const issue = repository.issue
    if (repository.nameWithOwner !== repo || issue.url !== url || !issue.id || board.id !== project ||
        board.closed !== false || board.owner.login !== repo.split('/')[0] ||
        complete(board.repositories)[0]?.nameWithOwner !== repo) return blocked('仓或现行板不符')
    if (issue.viewerCanSetStatus !== true || board.viewerCanUpdate !== true) return blocked('维护入口权限不足')
    if (issue.state !== 'OPEN' || issue.updatedAt !== updated) return blocked('已结束或修订已变，重核原项')
    const agreed = contract(issue.body)
    if (!issue.title.trim() || !agreed || !same(expected.parent, agreed.parent) ||
        !same(expected.blockedBy, agreed.blockedBy)) return blocked('核实六问及约定的直属父工作项、直接整项先决')
    const links = collect(issue, 'projectItems', fetchPage).filter(link => link.project.id === project)
    const matches = rows.filter(row => row.content.id === issue.id)
    if (links.length !== 1 || matches.length !== 1 || links[0].isArchived !== false ||
        matches[0].isArchived !== false || links[0].id !== matches[0].id) return blocked('缺少唯一、活动、两端一致的板项')
    const { field } = board
    const options = field.options
    const state = issue.status?.name
    if (!field.id || options.length !== states.length || !states.every(s => options.some(o => o.name === s && o.id)) ||
        new Set(options.map(o => o.id)).size !== states.length) return blocked('七态字段不符')
    const result = checkRelations(rows, issue, field, expected, fetchPage)
    if (result.code) return result
    const evidence = { url, updated, state, dependencies: expected.blockedBy.length, relations: expected,
      pending: result.pending, registrationOnly: stage === 'Backlog',
      contractSHA256: hash('sha256', JSON.stringify([issue.title, issue.body])),
      bindingSHA256: hash('sha256', JSON.stringify([issue.id, project, links[0].id, field.id])) }
    if (stage === 'Todo' && state === 'In progress') {
      return { code: 1, reason: '已在执行态，禁止再次派工，查本人首步及授权', ...evidence }
    }
    if (state !== stage) return blocked('与当次预期状态不同')
    if (stage === 'Backlog') return { code: 0, reason: '仅登记结构相符，不可据此开工', ...evidence }
    if (result.pending.length) return { ...blocked('直接整项先决尚未完成'), ...evidence }
    return { code: 0, reason: '仅平台条件相符，须另核当期指令、真实前件、责任和回执', ...evidence }
  } catch {
    return unknown
  }
}

// 结构比较复用同一只读入口与约定，不改变八参数准入。
export { read, repo, states, contract, same, aligned, acyclic }

if (import.meta.main) {
  const result = inspect(process.argv.slice(2))
  console.log(JSON.stringify({ ...result, observedAt: new Date().toISOString() }))
  process.exitCode = result.code
}
