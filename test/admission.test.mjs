import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inspect } from '../scripts/admission.mjs'
import { compare } from '../scripts/work-structure.mjs'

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

// 只用本地对象模拟原生响应。计划独立列明结果和边，不从响应生成。
function structure() {
  const {data, rows} = related()
  const project = {id:args[1], number:1}
  const milestone = {id:'m1', number:1, title:'交验', state:'OPEN'}
  const plan = {
    repository:nameWithOwner, project, version:'v1', mode:'accepted', source:'例案', review:'独立复核记录',
    goals:[{...milestone}], items:[
      {number:123456, parent:1, blockedBy:[2]},
      {number:1, parent:null, blockedBy:[]},
      {number:2, parent:null, blockedBy:[]},
      {number:3, parent:123456, blockedBy:[]},
      {number:4, parent:null, blockedBy:[123456]}
    ].map(i => ({...i, id:'i'+i.number, goal:'交验', labels:['内容','工程']}))
  }
  const board = Object.assign(data.node, {number:1, updatedAt:args[3]})
  const repository = {nameWithOwner, milestones:list({...milestone, issues:{totalCount:5}})}
  const body = fixture().repository.issue.body
  for (const r of rows) {
    r.updatedAt = args[3]
    const i = r.content
    Object.assign(i, {__typename:'Issue', title:'交件', issueType:null, milestone:{...milestone},
      projectItems:list({id:r.id,isArchived:false,project:{id:args[1],closed:false}}),
      assignees:list(), labels:list({id:'a',name:'工程'}, {id:'b',name:'内容'})})
    if (!i.body) i.body = body
  }
  rows[3].content.body = body.replace(empty, '直属父工作项：#123456。直接整项先决：无。')
  rows[4].content.body = body.replace(empty, '直属父工作项：无。直接整项先决：#123456。')
  const fetch = (_, q) => structuredClone(q.includes('query Goals') ? {repository} : {node:board})
  const check = (target = [], read = fetch) => compare(plan, target, read)
  return {plan, board, repository, rows, item:rows[0].content, check, fetch}
}

test('独立顶级、真实组成、跨项先决、多标签和无账号指派；试算不授业务许可', () => {
  const {plan, check, item, repository} = structure()
  assert.equal(check(['2','Done',args[3]]).code, 0)
  const na = {notApplicable:'独立维护，不归本里程碑或标签'}
  Object.assign(plan.items[0], {goal:na, labels:na})
  repository.milestones.nodes[0].issues.totalCount--
  item.labels = list()
  item.milestone = null
  item.stateReason = 'REOPENED'
  plan.mode = 'trial'
  const result = check()
  assert.equal(result.code, 0)
  assert.equal(result.businessPermission, false)
  assert.match(result.reason, /非正式/)
  assert.equal(check(['2','In review',args[3]]).code, 2)
  assert.equal(check(['2','Done','2026-01-02T00:00:00Z']).code, 2)
})

for (const [name, change, error] of [
  ['失去归属', x => { x.item.milestone = null }, '里程碑不符'],
  ['同名旧目标', x => { x.item.milestone.id = 'old' }, '里程碑不符'],
  ['目标混入旧成员', x => { x.repository.milestones.nodes[0].issues.totalCount++ }, '成员数'],
  ['原生目标缺失', x => { x.repository.milestones = list() }, '不存在'],
  ['漏标签', x => { x.item.labels = list() }, '标签'],
  ['等数错标签', x => { x.item.labels.nodes[1].name = '其它' }, '标签'],
  ['误派共享账号', x => { x.item.assignees = list({id:'a',login:'shared'}) }, '账号'],
  ['旧身份误入', x => { x.plan.items.pop() }, '计划外活动行'],
  ['漏父反向', x => { x.rows[1].content.subIssues = list() }, 'subIssues'],
  ['两边同时漏', x => { x.rows[2].content.blocking = x.item.blockedBy = list() }, 'blockedBy'],
  ['组成兼先决', x => { x.plan.items[0].blockedBy = [1] }, '重叠'],
  ['混合循环', x => { x.plan.items[2].blockedBy = [1] }, '成环'],
  ['未同态', x => { x.item.status.name = 'Backlog' }, '原生'],
  ['错闭因', x => { x.rows[2].content.stateReason = 'NOT_PLANNED' }, '关闭原因'],
  ['错项目', x => { x.board.number++ }, '项目身份'],
  ['另有活动板', x => { x.item.projectItems = list(...x.item.projectItems.nodes,
    {id:'other', isArchived:false, project:{id:'old', closed:false}}) }, '反向活动项目'],
  ['错仓', x => { x.item.url = 'https://github.com/other/repo/issues/123456' }, '仓库地址']
]) {
  test('结构差异：' + name, () => {
    const x = structure()
    change(x)
    const result = x.check()
    assert.equal(result.code, 2)
    assert.ok(result.errors.some(s => s.includes(error)))
  })
}

test('项目和标签完整续页；截断、循环游标、读中变化及访问受限不报相符', () => {
  const {item, fetch, check, plan} = structure()
  const tail = item.labels.nodes.pop()
  item.labels.pageInfo = {hasNextPage:true, endCursor:'next'}
  const more = ({after}, q) => {
    if (q.includes('query More')) return {node:{id:item.id, updatedAt:item.updatedAt,
      labels:{...list(tail),totalCount:2}}}
    const part = fetch({}, q)
    if (part.node) {
      const items = part.node.items
      items.nodes = after ? items.nodes.slice(1) : items.nodes.slice(0,1)
      if (!after) items.pageInfo = {hasNextPage:true,endCursor:'more'}
    }
    return part
  }
  assert.equal(check([], more).code, 0)
  assert.equal(check([], (_,q) => more({},q)).code, 3)
  assert.equal(check([], () => { throw Error() }).code, 3)
  item.labels.pageInfo.hasNextPage = false
  assert.equal(check().code, 3)
  item.labels = list(...item.labels.nodes, tail)
  let round = 0
  assert.equal(check([], (v,q) => {
    const part = fetch(v,q)
    if (part.node && ++round === 2) part.node.items.nodes[0].content.title += '新'
    return part
  }).code, 3)
  plan.review = ''
  assert.equal(check().code, 3)
})

// 关前、关后与重读变更仍用同一计划。不能因上一次匹配放过错行或错修订。
test('实质变更与关前关后复核同一项、同一版计划和新修订', () => {
  const {rows, item, plan, check} = structure()
  const change = (name, state, reason, updatedAt) => {
    Object.assign(item, {state, stateReason:reason, updatedAt, status:{name}})
    Object.assign(rows[0].fieldValueByName, {name, optionId:'id-' + name})
    return [String(item.number), name, updatedAt]
  }
  const before = change('In review', 'OPEN', null, args[3])
  const first = check(before)
  assert.equal(first.code, 0)
  const after = change('Done', 'CLOSED', 'COMPLETED', '2026-01-02T00:00:00Z')
  const last = check(after)
  assert.equal(last.code, 0)
  assert.equal(last.planSHA256, first.planSHA256)
  assert.notEqual(last.snapshotSHA256, first.snapshotSHA256)
  assert.equal(check(before).code, 2)
  item.projectItems.nodes[0].id = 'different'
  assert.equal(check(after).code, 2)
  item.projectItems.nodes[0].id = rows[0].id
  plan.items[0].id = 'retired'
  assert.equal(check(after).code, 2)
  plan.items[0].labels = []
  assert.equal(check(after).code, 3)
})

for (const [name, body] of [['空正文', ''], ['纯空白正文', ' \t\r\n ']]) {
  test('结构比较：可见' + name + '是六问合同实差', () => {
    const {item, check} = structure()
    item.body = body
    const result = check()
    assert.equal(result.code, 2)
    assert.deepEqual(result.errors, ['#123456 六问或关系声明不符'])
    assert.equal(result.businessPermission, false)
  })
}

test('结构比较：正文为 null、缺字段或访问受限时仍未证', () => {
  const {item, check} = structure()
  item.body = null
  assert.equal(check().code, 3)
  delete item.body
  assert.equal(check().code, 3)
  const result = structure().check([], () => { throw Error('forbidden') })
  assert.equal(result.code, 3)
  assert.equal(result.businessPermission, false)
})
