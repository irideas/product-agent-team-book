import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'

const repo = 'irideas/product-agent-team-book'
const prefix = 'https://github.com/' + repo + '/issues/'
const states = ['Backlog', 'Todo', 'In progress', 'In review', 'Done', 'Not planned', 'Duplicate']
const labels = ['谁需要什么结果', '依据与适用版本', '本次边界', '前件与影响', '承担与接收职责', '验收、退回与退出']
const query = `query Check($number: Int!, $project: ID!, $after: String) {
  repository(owner: "irideas", name: "product-agent-team-book") {
    nameWithOwner
    issue(number: $number) {
      id url title body updatedAt state status { name } viewerCanSetStatus
      issueDependenciesSummary { blockedBy totalBlockedBy }
      blockedBy(first: 100) { totalCount nodes { url state stateReason status { name } } }
      projectItems(first: 100, includeArchived: true) {
        totalCount nodes { id isArchived project { id } }
      }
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
          id isArchived content { ... on Issue { id } }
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

function read(variables) {
  const raw = execFileSync('gh', ['api', 'graphql', '--hostname', 'github.com', '--input', '-'], {
    input: JSON.stringify({ query, variables }), encoding: 'utf8',
    timeout: 20000, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true
  })
  const result = JSON.parse(raw)
  if (result.errors || !result.data) throw Error()
  return result.data
}

function complete(connection) {
  if (connection.nodes.length !== connection.totalCount || connection.nodes.some(n => !n)) throw Error()
  return connection.nodes
}

function contract(body) {
  const [before, ...parts] = body.replaceAll('\r\n', '\n').replace(/<!--[\s\S]*?-->/g, '').split(/^### /m)
  return !before.trim() && parts.length === labels.length && parts.every((part, i) => {
    const [heading, ...lines] = part.split('\n')
    const answer = lines.join('\n').trim()
    return heading.trim() === labels[i] && answer && !/^(?:_?No response_?|待填|待定|TBD|[-.。…]+)$/i.test(answer)
  })
}

// 逐页反查板端。任一页的依据变化或读不全，不拼成一次成功。
function snapshot(number, project, fetchPage) {
  const rows = new Map()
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
    if (!after || !items.nodes.length || rows.size >= items.totalCount) throw Error()
  } while (after)
}

const blocked = reason => ({ code: 2, reason })
const unknown = { code: 3, reason: '无法确认完整同源响应或访问权限，仅从原处复核' }

export function inspect(args, fetchPage = read) {
  const [url, project, stage, updated, deps] = args
  const number = Number(url?.slice(prefix.length))
  if (args.length !== 5 || !Number.isSafeInteger(number) || number < 1 || url !== prefix + number ||
      !/^PVT_[A-Za-z0-9_-]+$/.test(project) || !['Todo', 'In progress'].includes(stage) ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(updated) ||
      !/^(?:none|[1-9]\d*(?:,[1-9]\d*)*)$/.test(deps)) return blocked('核对本仓原址、目标板、预期状态、修订时间和前件')
  try {
    const { repository, board, rows } = snapshot(number, project, fetchPage)
    const issue = repository.issue
    if (repository.nameWithOwner !== repo || issue.url !== url || !issue.id || board.id !== project ||
        board.closed !== false || board.owner.login !== repo.split('/')[0] ||
        complete(board.repositories)[0]?.nameWithOwner !== repo) return blocked('仓或现行板不符')
    if (issue.viewerCanSetStatus !== true || board.viewerCanUpdate !== true) return blocked('维护入口权限不足')
    if (issue.state !== 'OPEN' || issue.updatedAt !== updated) return blocked('已结束或修订已变，重核原项')
    if (!issue.title.trim() || !contract(issue.body)) return blocked('按原表单逐项核实六问')
    const links = complete(issue.projectItems).filter(link => link.project.id === project)
    const matches = rows.filter(row => row.content.id === issue.id)
    if (links.length !== 1 || matches.length !== 1 || links[0].isArchived !== false ||
        matches[0].isArchived !== false || links[0].id !== matches[0].id) return blocked('缺少唯一、活动、两端一致的板项')
    const { field } = board
    const options = field.options
    const value = matches[0].fieldValueByName
    const state = issue.status?.name
    if (!field.id || options.length !== states.length || !states.every(s => options.some(o => o.name === s && o.id)) ||
        new Set(options.map(o => o.id)).size !== states.length || !value || value.field.id !== field.id ||
        value.name !== state || !options.some(o => o.name === state && o.id === value.optionId)) {
      return blocked('七态字段、原生状态或板端值不符，先复读')
    }
    const dependencies = complete(issue.blockedBy)
    const summary = issue.issueDependenciesSummary
    const required = deps === 'none' ? [] : deps.split(',').map(n => prefix + n)
    if (summary.blockedBy !== 0 || summary.totalBlockedBy !== dependencies.length ||
        new Set(required).size !== required.length || required.length !== dependencies.length ||
        !required.every(link => dependencies.some(d => d.url === link && d.state === 'CLOSED' &&
          d.stateReason === 'COMPLETED' && d.status.name === 'Done'))) return blocked('原生前件不全或未完成')
    const evidence = { url, updated, state, dependencies: required.length,
      contractSHA256: hash('sha256', JSON.stringify([issue.title, issue.body])),
      bindingSHA256: hash('sha256', JSON.stringify([issue.id, project, links[0].id, field.id])) }
    if (stage === 'Todo' && state === 'In progress') {
      return { code: 1, reason: '已在执行态，禁止再次派工，查本人首步及授权', ...evidence }
    }
    if (state !== stage) return blocked('与当次预期状态不同')
    return { code: 0, reason: '仅平台条件相符，须另核当期指令、真实前件、责任和回执', ...evidence }
  } catch {
    return unknown
  }
}

if (import.meta.main) {
  const result = inspect(process.argv.slice(2))
  console.log(JSON.stringify({ ...result, observedAt: new Date().toISOString() }))
  process.exitCode = result.code
}
