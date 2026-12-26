import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inspect } from '../scripts/admission.mjs'

// 纯本地夹具，不读登录、看板或网络。六问直接取自受审的表单。
const labels = [...readFileSync('.github/ISSUE_TEMPLATE/work-item.yml', 'utf8')
  .matchAll(/^ +label: (.+)$/gm)].map(m => m[1])
const nameWithOwner = 'irideas/product-agent-team-book'
const url = 'https://github.com/' + nameWithOwner + '/issues/123456'
const args = [url, 'PVT_fixture', 'Todo', '2026-01-01T00:00:00Z', 'none', 'none', 'none', 'none']
const list = (...nodes) => ({ totalCount: nodes.length, nodes, pageInfo: { hasNextPage: false } })
const empty = '直属父工作项：无。直接整项先决：无。'
function row(number, name) {
  const closed = ['Done', 'Not planned', 'Duplicate'].includes(name)
  const content = {
    number, body: '', id: 'i' + number, url: url.replace(/123456$/, String(number)), status: { name }, updatedAt: args[3],
    state: closed ? 'CLOSED' : 'OPEN', stateReason: closed ? 'COMPLETED' : null,
    parent: null, subIssues: list(), blockedBy: list(), blocking: list(),
    issueDependenciesSummary: { totalBlockedBy: 0, blockedBy: 0, totalBlocking: 0 }
  }
  return { id: 'row' + number, content, isArchived: false,
    fieldValueByName: { field: { id: 'field' }, optionId: 'id-' + name, name } }
}

function fixture(state = 'Todo') {
  const item = row(123456, state)
  const issue = {
    url, id: item.content.id, updatedAt: args[3], title: '交接', state: 'OPEN', status: { name: state },
    viewerCanSetStatus: true, body: labels.map(h => '### ' + h + '\n\n' +
      (h === '前件与影响' ? empty + '可并行核对。' : '回答')).join('\n\n'),
    projectItems: list({ id: item.id, isArchived: false, project: { id: args[1] } })
  }
  item.content.body = issue.body
  const options = ['Backlog', 'Todo', 'In progress', 'In review', 'Done', 'Not planned', 'Duplicate']
    .map(name => ({ id: 'id-' + name, name }))
  return { repository: { nameWithOwner, issue }, node: {
    id: args[1], owner: { login: 'irideas' }, closed: false, viewerCanUpdate: true,
    repositories: list({ nameWithOwner }), field: { id: 'field', options }, items: list(item)
  } }
}

test('六问、原项、派前和首步后两端读回，重复调用不重新派工', () => {
  assert.equal(labels.length, 6)
  const first = inspect(args, () => fixture())
  assert.equal(first.code, 0)
  const started = () => fixture('In progress')
  assert.equal(inspect(args, started).code, 1)
  const next = inspect([url, args[1], 'In progress', args[3], ...args.slice(4)], started)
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
  有阻塞: (_, p, row) => { row.content.issueDependenciesSummary.blockedBy = 1 }
})) {
  test(name + '时拒绝准入', () => {
    const data = fixture()
    change(data.repository.issue, data.node, data.node.items.nodes[0])
    assert.equal(inspect(args, () => data).code, 2)
  })
}

function link(before, after) {
  before.blocking = list(...before.blocking.nodes, { id: after.id })
  before.issueDependenciesSummary.totalBlocking++
  after.blockedBy = list(...after.blockedBy.nodes, { id: before.id })
  after.issueDependenciesSummary.totalBlockedBy++
  if (before.state === 'OPEN') after.issueDependenciesSummary.blockedBy++
}

function related(stage = 'Todo', prior = 'Done') {
  const data = fixture(stage)
  data.repository.issue.body = data.repository.issue.body.replace(empty, '直属父工作项：#1。直接整项先决：#2。')
  const [item] = data.node.items.nodes
  item.content.body = data.repository.issue.body
  const rows = [item, row(1, 'In progress'), row(2, prior), row(3, 'Backlog'), row(4, 'Backlog')]
  data.node.items = list(...rows)
  const [self, parent, dep, child, next] = rows.map(r => r.content)
  self.parent = { id: parent.id }
  parent.subIssues = list({ id: self.id })
  self.subIssues = list({ id: child.id })
  child.parent = { id: self.id }
  link(dep, self)
  link(self, next)
  const input = [url, args[1], stage, args[3], '2', '1', '3', '4']
  return { data, self, parent, dep, child, next, rows, input, check: () => inspect(input, () => data) }
}

test('登记可有未完先决，执行须完成，子项未完不等于父项不能组织工作', () => {
  const registered = related('Backlog', 'In progress').check()
  assert.equal(registered.code, 0)
  assert.equal(registered.registrationOnly, true)
  assert.deepEqual(registered.pending, [2])
  assert.equal(related('Backlog').check().code, 0)
  for (const stage of ['Todo', 'In progress']) {
    assert.equal(related(stage, 'In review').check().code, 2)
    const ready = related(stage).check()
    assert.equal(ready.code, 0)
    assert.equal(ready.registrationOnly, false)
    assert.deepEqual(ready.pending, [])
  }
})

for (const [name, change] of Object.entries({
  旧调用未给预期: ({ input }) => input.splice(5),
  照抄空关系: ({ input, data }) => { input.fill('none', 4); data.node = fixture().node },
  先决重复: ({ input }) => { input[4] = '2,2' },
  自身作父: ({ input }) => { input[5] = '123456' },
  多父: ({ input }) => { input[5] = '1,4' },
  反向声明互换: ({ input }) => { [input[6], input[7]] = [input[7], input[6]] },
  未声明的额外子项: ({ input }) => { input[6] = 'none' },
  未声明的额外后继: ({ input }) => { input[7] = 'none' },
  漏父: ({ self, parent }) => { self.parent = null; parent.subIssues = list() },
  父缺子: ({ parent }) => { parent.subIssues = list() },
  错误父: ({ self }) => { self.parent.id = 'i4' },
  子未回指: ({ child }) => { child.parent = null },
  对端单方声称组成: ({ next, self }) => { next.parent = { id: self.id } },
  父重复列子: ({ parent, self }) => { parent.subIssues = list({ id: self.id }, { id: self.id }) },
  缺先决和反向: ({ self, dep }) => { self.blockedBy = list(); dep.blocking = list(); self.issueDependenciesSummary.totalBlockedBy = 0 },
  先决反向缺失: ({ dep }) => { dep.blocking = list() },
  后继反向缺失: ({ next }) => { next.blockedBy = list() },
  方向颠倒: ({ self, dep }) => { self.blockedBy = list(); dep.blocking = list(); link(self, dep) },
  前件关闭非完成: ({ dep }) => { dep.stateReason = 'NOT_PLANNED' },
  关闭为重复: ({ dep }) => { dep.stateReason = 'DUPLICATE' },
  状态未同步: ({ rows }) => { rows[2].fieldValueByName.name = 'In review' },
  归档前件: ({ rows }) => { rows[2].isArchived = true },
  异仓同号: ({ dep }) => { dep.url = dep.url.replace('irideas', 'other') },
  自阻塞: ({ self }) => link(self, self),
  先决形成间接环: ({ next, dep }) => link(next, dep),
  父子成环: ({ parent, child }) => { parent.parent = { id: child.id }; child.subIssues = list({ id: parent.id }) },
  子等待祖先整体完成: ({ child, parent }) => link(parent, child)
})) {
  test(name + '时不予通过', () => {
    const context = related()
    change(context)
    assert.equal(context.check().code, 2)
  })
}

test('六问独立说明预期，含糊、空缺或重复不推定无关系', () => {
  for (const answer of ['', '无', empty + empty, '直属父工作项：无。直接整项先决：无，#2。']) {
    const data = fixture()
    data.repository.issue.body = data.repository.issue.body.replace(empty, answer)
    assert.equal(inspect(args, () => data).code, 2)
  }
  const data = fixture('Backlog')
  assert.equal(inspect(args, () => data).code, 2)
  assert.equal(inspect([url, args[1], 'Backlog', ...args.slice(3)], () => data).code, 0)
  assert.equal(related('Backlog', 'Not planned').check().code, 2)
})

test('多个先决按集合比较，读齐第二页并核修订，合法共享前件不误报环', () => {
  const { data, input, self, dep, next } = related()
  const other = row(5, 'Done')
  data.node.items = list(...data.node.items.nodes, other)
  link(other.content, self)
  link(dep, next)
  input[4] = '5,2'
  data.repository.issue.body = data.repository.issue.body.replace('#2。', '#2、#5，均已交付。')
  self.body = data.repository.issue.body
  const tail = list(self.blockedBy.nodes.pop())
  tail.totalCount = 2
  self.blockedBy.pageInfo = { hasNextPage: true, endCursor: 'more' }
  const more = { id: self.id, updatedAt: self.updatedAt, blockedBy: tail }
  const check = () => inspect(input, ({ after }) => after === 'more' ? { node: more } : data)
  assert.equal(check().code, 2)
  self.body = data.repository.issue.body = self.body.replace('#5，', '#5。')
  assert.equal(check().code, 0)
  more.updatedAt = 'changed'
  assert.equal(check().code, 3)
})

test('无响应、部分可见、超限与读取途中变化均不能作成功回执', () => {
  assert.equal(inspect(args, () => { throw Error('private') }).code, 3)
  assert.equal(inspect(args, () => ({ node: null })).code, 3)
  const data = fixture()
  data.node.items.nodes[0].content.blockedBy.totalCount = 101
  assert.equal(inspect(args, () => data).code, 3)
  function page({ after }) {
    const result = fixture()
    result.node.items.totalCount = 2
    if (!after) {
      result.node.items.nodes = [row(10, 'Done')]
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

test('同时漏建两端且传入空子项或后继时，仍能从对端合同发现缺边', () => {
  for (const heading of ['直属父工作项：#123456。直接整项先决：无。', '直属父工作项：无。直接整项先决：#123456。']) {
    const data = fixture()
    const other = row(7, 'Backlog')
    other.content.body = data.repository.issue.body.replace(empty, heading)
    data.node.items = list(...data.node.items.nodes, other)
    assert.equal(inspect(args, () => data).code, 2)
  }
})

test('两端都漏建时仅凭前件段内有具体指向的异常声明拦截', () => {
  const data = fixture()
  const other = row(7, 'Backlog')
  data.node.items = list(...data.node.items.nodes, other)
  const check = text => {
    other.content.body = data.repository.issue.body.replace(empty, text)
    return inspect(args, () => data).code
  }
  assert.equal(check('直属父工作项：无。直接整项先决：#123456（待核）。'), 2)
  assert.equal(check('直属父工作项：#123456（待核）。直接整项先决：无。'), 2)
  assert.equal(check('直属父工作项：无。直接整项先决：#2、#123456，待确认。'), 2)
  assert.equal(check('直属父工作项：无。直接整项先决：#2（待核）、#123456。'), 2)
  assert.equal(check('直属父工作项：无。直接整项先决：#1234567（待核）。'), 0)
  assert.equal(check('直属父工作项：待核。直接整项先决：无。局部交接见 #123456。'), 0)
  assert.equal(check('旧项查阅 #123456，另有交件。'), 0)
  other.content.body = '### 依据与适用版本\n直接整项先决：#123456（引用示例）。'
  assert.equal(inspect(args, () => data).code, 0)
})

test('异常对端只在前件段内追读显式关系字段和紧邻的编号续行', () => {
  const data = fixture()
  const other = row(7, 'Backlog')
  data.node.items = list(...data.node.items.nodes, other)
  function check(answer, code) {
    other.content.body = data.repository.issue.body.replace(empty, answer + '\n')
    assert.equal(inspect(args, () => data).code, code, answer)
  }
  for (const answer of [
    '直属父工作项：无。直接整项先决：\n  #123456。',
    '直属父工作项：\r\n#123456。直接整项先决：无。',
    '- 直接整项先决：#123456。',
    '**直属父工作项**：#123456。',
    '说明。**直接整项先决：** #123456。',
    '* **直接整项先决**：\n#123456。',
    '1. __直属父工作项：__ #123456。',
    '直接整项先决：#2、\n#123456。'
  ]) check(answer, 2)
  for (const answer of [
    '直接整项先决：\n#1234567。',
    '直接整项先决：#2。\n#123456 仅作交接参考。',
    '直属父工作项：\n局部交接见 #123456。',
    '直接整项先决：\n\n#123456。',
    '直接整项先决：#2\n#123456。',
    '直属父工作项：待核。局部交接引用 #123456。',
    '例如 **直接整项先决：** #123456。',
    '旧说明中提及直接整项先决：#123456。',
    '直属父工作项：无。<!-- 直接整项先决：#123456。 -->',
    '**直属父工作项：#123456。',
    '### 前件与影响示例\n- 直接整项先决：#123456。'
  ]) check(answer, 0)
})

test('无先决也要以句号结束声明，并在其后说明影响', () => {
  const data = fixture()
  const body = data.repository.issue.body
  for (const [text, code] of [['无，确无其他要求。', 2], ['无。', 2], ['无。确无其他要求。', 0]]) {
    data.node.items.nodes[0].content.body = data.repository.issue.body =
      body.replace('无。可并行核对。', text)
    assert.equal(inspect(args, () => data).code, code)
  }
})

test('关联子项关闭原因与终态一致，开放项可重新打开', () => {
  const { child, rows, check } = related()
  child.stateReason = 'REOPENED'
  assert.equal(check().code, 0)
  child.state = 'CLOSED'
  for (const [name, reason] of [['Done', 'COMPLETED'], ['Not planned', 'NOT_PLANNED'], ['Duplicate', 'DUPLICATE']]) {
    child.status.name = name
    rows[3].fieldValueByName = row(3, name).fieldValueByName
    child.stateReason = name === 'Done' ? 'NOT_PLANNED' : 'COMPLETED'
    assert.equal(check().code, 2)
    child.stateReason = reason
    assert.equal(check().code, 0)
  }
})

test('对端已明确承接、旧项未写明以及无关的其它父项', () => {
  const { child, next, check } = related()
  child.body = fixture().repository.issue.body.replace(empty, '直属父工作项：#123456。直接整项先决：无。')
  next.body = fixture().repository.issue.body.replace(empty, '直属父工作项：#1。直接整项先决：#123456。')
  assert.equal(check().code, 0)
  next.body = fixture().repository.issue.body
  assert.equal(check().code, 2)
  next.body = '直接整项先决：待核'
  assert.equal(check().code, 2)
  next.body = '旧式工作说明'
  assert.equal(check().code, 0)
})

test('原项跨项目分页不漏当前板，不掩盖第二次挂板或未读完的关系', () => {
  const data = fixture()
  const issue = data.repository.issue
  const [target] = issue.projectItems.nodes
  issue.projectItems = { totalCount: 2, nodes: [{ id: 'old', project: { id: 'other' } }],
    pageInfo: { hasNextPage: true, endCursor: 'page2' } }
  const tail = { ...list(target), totalCount: 2 }
  const check = () => inspect(args, ({ after }) => after === 'page2' ?
    { node: { id: issue.id, updatedAt: issue.updatedAt, projectItems: tail } } : data)
  assert.equal(check().code, 0)
  issue.projectItems.nodes[0].project.id = args[1]
  assert.equal(check().code, 2)
  tail.pageInfo = { hasNextPage: true, endCursor: 'page2' }
  assert.equal(check().code, 3)
  const other = related()
  other.dep.blocking.totalCount++
  assert.equal(other.check().code, 3)
})
