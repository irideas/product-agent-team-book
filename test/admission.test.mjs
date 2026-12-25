import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inspect } from '../scripts/admission.mjs'

// 纯本地夹具，不读登录、看板或网络。六问直接取自受审的表单。
const labels = [...readFileSync('.github/ISSUE_TEMPLATE/work-item.yml', 'utf8')
  .matchAll(/^ +label: (.+)$/gm)].map(m => m[1])
const nameWithOwner = 'irideas/product-agent-team-book'
const url = 'https://github.com/' + nameWithOwner + '/issues/123456'
const args = [url, 'PVT_fixture', 'Todo', '2026-01-01T00:00:00Z', 'none']
const list = (...nodes) => ({ totalCount: nodes.length, nodes })

function fixture(state = 'Todo') {
  const issue = {
    url, id: 'issue', updatedAt: args[3], title: '交接', state: 'OPEN', status: { name: state },
    viewerCanSetStatus: true, body: labels.map(h => '### ' + h + '\n\n回答').join('\n\n'),
    blockedBy: list(), issueDependenciesSummary: { totalBlockedBy: 0, blockedBy: 0 },
    projectItems: list({ id: 'item', isArchived: false, project: { id: args[1] } })
  }
  const options = ['Backlog', 'Todo', 'In progress', 'In review', 'Done', 'Not planned', 'Duplicate']
    .map(name => ({ id: 'id-' + name, name }))
  const row = { id: 'item', content: { id: issue.id }, isArchived: false,
    fieldValueByName: { field: { id: 'field' }, optionId: 'id-' + state, name: state } }
  return { repository: { nameWithOwner, issue }, node: {
    id: args[1], owner: { login: 'irideas' }, closed: false, viewerCanUpdate: true,
    repositories: list({ nameWithOwner }), field: { id: 'field', options },
    items: { ...list(row), pageInfo: { hasNextPage: false } }
  } }
}

test('六问、原项、派前和首步后两端读回，重复调用不重新派工', () => {
  assert.equal(labels.length, 6)
  const first = inspect(args, () => fixture())
  assert.equal(first.code, 0)
  const started = () => fixture('In progress')
  assert.equal(inspect(args, started).code, 1)
  const next = inspect([url, args[1], 'In progress', args[3], 'none'], started)
  assert.equal(next.code, 0)
  assert.equal(next.bindingSHA256, first.bindingSHA256)
  assert.equal(next.contractSHA256, first.contractSHA256)
})

for (const [name, change] of Object.entries({
  漏挂: i => { i.projectItems = list() },
  板无原项: (_, p) => { p.items = { ...list(), pageInfo: { hasNextPage: false } } },
  错板: i => { i.projectItems.nodes[0].project.id = 'wrong' },
  错仓: i => { i.url += '0' },
  重复: (_, p, row) => { p.items.nodes.push({ ...row, id: 'another' }); p.items.totalCount++ },
  归档: (_, p, row) => { row.isArchived = true },
  旧项目: (_, p) => { p.closed = true },
  空初态: i => { i.status = null },
  空列: (_, p, row) => { row.fieldValueByName = null },
  传播未到: (_, p, row) => { row.fieldValueByName.name = 'Backlog' },
  同名异字段: (_, p, row) => { row.fieldValueByName.field.id = 'other' },
  异选项: (_, p, row) => { row.fieldValueByName.optionId = 'wrong' },
  少一态: (_, p) => { p.field.options.pop() },
  不可维护状态: i => { i.viewerCanSetStatus = false },
  板只读: (_, p) => { p.viewerCanUpdate = false },
  缺问: i => { i.body = i.body.slice(i.body.indexOf('回答')) },
  缺答: i => { i.body = i.body.replace('回答', '<!--提示-->_No response_') },
  修订变化: i => { i.updatedAt = 'later' },
  误关或历史: i => { i.state = 'CLOSED'; i.status.name = 'Done' },
  有阻塞: i => { i.issueDependenciesSummary.blockedBy = 1 }
})) {
  test(name + '时拒绝准入', () => {
    const data = fixture()
    change(data.repository.issue, data.node, data.node.items.nodes[0])
    assert.equal(inspect(args, () => data).code, 2)
  })
}

test('按实际声明对照完整原生前件，不能把关闭当作已完成', () => {
  const data = fixture()
  const issue = data.repository.issue
  const required = [...args.slice(0, 4), '123455']
  assert.equal(inspect(required, () => data).code, 2)
  const dep = { url: url.slice(0, -1) + '5', state: 'CLOSED', stateReason: 'NOT_PLANNED', status: { name: 'Done' } }
  issue.blockedBy = list(dep)
  issue.issueDependenciesSummary.totalBlockedBy++
  assert.equal(inspect(required, () => data).code, 2)
  dep.stateReason = 'COMPLETED'
  assert.equal(inspect(args, () => data).code, 2)
  assert.equal(inspect(required, () => data).code, 0)
})

test('无响应、部分可见、超限与读取途中变化均不能作成功回执', () => {
  assert.equal(inspect(args, () => { throw Error('private') }).code, 3)
  assert.equal(inspect(args, () => ({ node: null })).code, 3)
  const data = fixture()
  data.repository.issue.blockedBy.totalCount = 101
  assert.equal(inspect(args, () => data).code, 3)
  function page({ after }) {
    const result = fixture()
    result.node.items.totalCount = 2
    if (!after) {
      result.node.items.nodes = [{ id: 'other', content: { id: 'different' } }]
      result.node.items.pageInfo = { hasNextPage: true, endCursor: 'next' }
    }
    return result
  }
  assert.equal(inspect(args, page).code, 0)
  assert.equal(inspect(args, variables => {
    const result = page(variables)
    if (variables.after) result.repository.issue.body += 'changed'
    return result
  }).code, 3)
})
