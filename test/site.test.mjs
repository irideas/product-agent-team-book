import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { expected, signOffSources, stages } from './selection.mjs'

const root = 'src/book/.vitepress/dist/'
const files = readdirSync(root, { recursive: true }).map(s => s.replaceAll('\\', '/'))
const pages = new Map(files.filter(file => file.endsWith('.html'))
  .map(file => [file, readFileSync(root + file, 'utf8')]))
const routes = expected.map(page => page.source.replace(/\.md$/, '.html'))
const links = html => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)]
const origin = 'https://book.invalid'

const chapters = expected.filter(page => !page.source.startsWith('lookup/'))
const addresses = chapters.map(page => '/' + page.source.replace(/^index\.md$/, '').replace(/\.md$/, '.html'))
const resultPath = 'lookup/results.html'
const references = name => JSON.parse(readFileSync('src/references/' + name + '.json', 'utf8'))
const owners = references('primary-owners')
const selectedRows = owners.rows.filter(row => stages.some(stage => stage.phase === row[0]))
const shared = references('shared-work').responsible
const practices = references('practice-links')
const names = new Map([
  [119, '机会说明'], [120, '产品愿景'],
  [121, '预期结果假设'], [122, '商业论证'],
  [123, '利益相关者分布'], [124, '可行性初评'],
  [125, '市场分析报告'], [126, '有证据的问题陈述'],
  [127, '机会规模估算'], [128, '投资回报模型'],
  [129, '用户画像'], [130, '竞争格局报告'],
  [131, '定价基准报告'], [132, '投资回报的技术成本依据'],
  [133, '初步监管风险提示'], [134, '数据敏感性初判'],
  [135, '初始项目说明'], [136, '领导层对问题与目标的共识'],
  [137, '战略契合说明'], [138, '获批预算与投入承诺'],
  [139, '发现阶段的去留决定'],
  [167, '获批的投入理由'],
  [168, '签署生效的产品章程'], [169, '商业模式决定'],
  [170, '产品路线图'], [171, '关键绩效指标定义'],
  [172, '最小可行产品范围'], [173, '需求文档'],
  [174, '获准采用的需求'], [175, '可测试的接受条件'],
  [176, '数据清单与分级'], [177, '需求追溯矩阵'],
  [178, '解决方案建议'], [179, '业务流程模型'],
  [180, '系统与流程映射'], [181, '变更影响分析'],
  [182, '能力差距分析'], [183, '技术可行性结论'],
  [184, '非功能需求文档'], [185, '依赖清单'],
  [186, '适用法规清单'], [187, '安全控制要求'],
  [188, '控制与测试覆盖关系'], [189, '隐私影响评估'],
  [190, '确认数据分类'], [191, '工作量估算'],
  [192, '测试与需求覆盖关系'], [193, '支持流程模型'],
  [194, '受影响群体清单'], [195, '章程草案'],
  [196, '相关方研讨结果'], [197, '项目日程草案'],
  [198, '市场进入计划草案'], [199, '跨专业需求确认'],
  [200, '定义阶段出口决定'],
  [242, '自研、采购、合作或复用决定'],
  [243, '设计与商业价值的一致性复核'],
  [244, '管理层对架构的批准'],
  [245, '范围与预算确认或变更请求'],
  [246, '风险处置决定获核准'],
  [247, '供应商合作协议'],
  [248, '指导委员会阶段决定'],
  [249, '技术选项评估'],
  [250, '架构文档'],
  [251, '架构决策日志'],
  [252, '系统集成关系图'],
  [253, '数据模型'],
  [254, '接口规格'],
  [255, '威胁模型'],
  [256, '获准采用的安全模式'],
  [257, '设计安全与合规批准'],
  [258, '用户旅程图与服务蓝图'],
  [259, '信息架构规格'],
  [260, '交互与界面设计规格'],
  [261, '视觉设计稿'],
  [262, '交互原型'],
  [263, '可用性研究发现'],
  [264, '无障碍设计报告'],
  [265, '获准的体验设计成果'],
  [266, '供实施使用的设计资料'],
  [267, '设计对需求的覆盖核对'],
  [268, '更新后的需求追溯矩阵'],
  [269, '供应商评估表'],
  [270, '业务规则目录'],
  [271, '更新后的投资回报模型'],
  [272, '与设计对应的测试设计'],
  [273, '供应商风险评估'],
  [274, '设计阶段计划'],
  [275, '供应商选型过程记录'],
  [276, '设计评议决策日志'],
  [318, '资源承诺获批'],
  [319, '技术技能需求'],
  [320, '项目组合优先次序决定'],
  [321, '进度与预算基线承诺'],
  [322, '技术里程碑计划'],
  [323, '升级处理规则'],
  [324, '内部启动公告'],
  [325, '已排序待办事项'],
  [326, '可承接的交付工作项'],
  [327, '技术支撑待办事项'],
  [328, '遥测计划'],
  [329, '功能开关计划'],
  [330, '已配置可用的环境'],
  [331, '可运行的持续集成与交付流水线'],
  [332, '服务水平目标'],
  [333, '成员完成入组准备'],
  [334, '迭代计划'],
  [335, '工作项分派与每日状态'],
  [336, '功能与大型需求进度报告'],
  [337, '资源投入时间表'],
  [338, '风险登记册'],
  [339, '测试计划'],
  [340, '安全测试计划'],
  [341, '流水线安全控制'],
  [342, '合规证据采集计划'],
  [343, '安全事件响应计划与手册'],
  [344, '部署操作手册'],
  [345, '收益实现计划'],
  [346, '收益计划获批'],
  [347, '相关方沟通计划'],
  [348, '按计划开展的沟通记录'],
  [349, '风险、假设、问题与依赖日志'],
  [350, '治理日程'],
  [351, '变更记录评议办法'],
  [392, '管理层进展简报'], [393, '外部依赖得到疏通'],
  [394, '范围变更决定'], [395, '商业论证复核或重估'],
  [396, '设计合作方承诺'], [397, '治理决策简报'],
  [398, '增量接受决定'], [399, '过程改进行动'],
  [400, '漏洞扫描报告'], [401, '漏洞处置清单'],
  [402, '最小可行产品'], [403, '已实现工作项'],
  [404, '功能代码'], [405, '已评议代码'],
  [406, '已合入主干的代码'], [407, '代码规范与静态分析报告'],
  [408, '已接入观测的代码'], [409, '自动生成的接口参考文档'],
  [410, '自动化测试套件'], [411, '集成测试结果'],
  [412, '澄清后的需求'], [413, '变更影响报告'],
  [414, '假设与收益跟踪记录'], [415, '需求问题记录'],
  [416, '架构进展报告'], [417, '技术阻碍得到解决'],
  [418, '技术影响分析'], [419, '设计指导讨论记录'],
  [420, '架构符合性发现'], [421, '已更新的架构决定记录'],
  [422, '项目周报或双周报'], [423, '变更决策材料'],
  [424, '更新后的风险、假设、问题与依赖日志'], [425, '跨团队协调纪要'],
  [426, '预算消耗报告'], [427, '供应商交付管理记录'],
  [428, '经过评议的变更记录'],
  [472, '面向开放的综合就绪评估'], [473, '首批开放人群获批'],
  [474, '开放日期承诺'], [475, '已知问题与风险接受决定'],
  [476, '面向市场和分析师的预先说明'], [477, '界面视觉质量报告'],
  [478, '安全测试报告'], [479, '韧性测试结果'],
  [480, '迁移手册演练结果'], [481, '生产就绪评议签认'],
  [482, '功能就绪评估'], [483, '合规放行或暂缓决定'],
  [484, '用户验收或试用签认'], [485, '性能测试报告'],
  [486, '无障碍审查报告'], [487, '回归测试结果'],
  [488, '经确认的预发布环境'], [489, '稳定的构建部署流水线'],
  [490, '实测核对过的文档'], [491, '用户验收组织与结果'],
  [492, '已招募的用户验收群体'], [493, '已分类处置的用户验收缺陷'],
  [494, '收益衡量就绪报告'], [495, '经验证的关键指标遥测'],
  [496, '架构验证报告'], [497, '架构风险报告'],
  [498, '验证执行计划'], [499, '开放准备进展材料'],
  [500, '缺陷状态与分类处置安排'], [536, '董事会与投资人发布说明'],
  [537, '内部发布通告'], [538, '发布当天的实时状态'],
  [539, '继续或回退决定'], [540, '分析师意见与媒体报道'],
  [541, '团队贡献与有效做法'], [542, '回退安全性确认'],
  [543, '发布期间的架构信号'], [544, '发布现场执行安排'],
  [545, '发布沟通执行记录'], [546, '开放决策材料'],
  [547, '是否开放的决定'], [548, '法律许可'],
  [549, '发布前指标基线'], [550, '版本说明'],
  [551, '生产部署记录'], [552, '生产环境验证'],
  [553, '发布窗口趋于稳定'], [554, '功能说明'],
  [555, '用户指南'], [556, '市场推广材料'],
  [557, '对外发布公告'], [558, '定价与套餐方案'],
  [559, '销售及支持人员的培训结果'], [560, '发布邮件与通知'],
  [561, '演示环境与样例'], [562, '发布关键指标实时看板'],
  [563, '关键指标数据管道'], [564, '业务流程切换'],
  [565, '正式运行的客户支持流程'], [566, '正式运行的销售流程'],
  [604, '运行表现评审'], [605, '事件通报的批准与送达'],
  [606, '收入报告'], [607, '毛利、获客成本与客户终身价值'],
  [608, '监控看板与告警'], [609, '事件调查报告'],
  [610, '根因分析报告'], [611, '事件复盘'],
  [612, '灾难恢复测试结果'], [613, '成本与容量报告'],
  [614, '生产问题优先清单'], [615, '审计证据'],
  [616, '依赖项补丁落实情况'], [617, '安全监控告警'],
  [618, '安全事件复盘'], [619, '审计报告或鉴证意见'],
  [620, '访问权限复核结果'], [621, '客户启用记录'],
  [622, '客户健康评分与风险名单'], [623, '续约与增购商机'],
  [624, '续约与增购签约结果'], [625, '成交与失单分析'],
  [626, '已分诊的工单队列'], [627, '客户问题解决记录'],
  [628, '已知问题清单'], [629, '升级处理工单'],
  [630, '客户自助知识库'], [631, '业务表现报告'],
  [632, '业务评审决定'], [633, '持续收益跟踪'],
  [634, '客户支持与反馈趋势'], [635, '带分类标签的工单数据集'],
  [636, '架构健康报告'], [637, '扩展准备评估'],
  [638, '架构调整记录'], [639, '常态运行交接'],
  [640, '运行评审例会'],
  [684, '产品组合投资决定'], [685, '与商业论证对照的盈利评估'],
  [686, '收益兑现报告'], [687, '修订后的产品路线图'],
  [688, '修订后的架构路线图'], [689, '技术更新与迁移计划'],
  [690, '安全状况报告'], [691, '法规变化影响分析'],
  [692, '经验教训库'], [693, '项目结束与归档'],
  [694, '收益评审安排'], [695, '关键指标表现报告'],
  [696, '功能采用指标'], [697, '实验结果'],
  [698, '反馈分析报告'], [699, '持续用户研究记录'],
  [700, '下周期机会清单'], [701, '缺陷优先清单'],
  [702, '技术债优先清单'], [703, '弃用与退出计划'],
  [704, '已发布的应用补丁版本'], [705, '缺陷报告'],
  [706, '用户反馈记录'], [707, '净推荐值与客户健康评分'],
  [708, '迭代复盘报告'], [709, '收益缺口分析'],
  [710, '修订后的商业论证'], [711, '重估预测的决定']
])
const stageOf = new Map(stages.flatMap(({ id, lines }) => lines.map(n => [n, id])))

function checkScope(lines, counts, sharing, usage) {
  const selected = new Set(lines)
  const groups = lists => {
    const included = Object.values(lists).map(ns => ns.filter(n => selected.has(n))).filter(ns => ns.length)
    return [included.length, included.flat().length, new Set(included.flat()).size]
  }
  const rows = selectedRows.filter(r => selected.has(r[7]))
  assert.deepEqual(['Artifact', 'Outcome'].map(kind => rows.filter(r => r[1] === kind).length), counts)
  assert.deepEqual(groups(shared), sharing)
  assert.deepEqual(groups(practices), usage)
}

// 从交验对象取实际关系，用原专业记录按阶段过滤，不能从导航或选稿反推期望。
function relations(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
  return new Map(main.split(/(?=<h[1-3]\b)/).filter(s => s.startsWith('<h3 '))
    .map(s => [s.match(/\sid="([^"]+)"/)[1], s]))
}

function cardRefs(section, path) {
  return [...section.matchAll(/<a href="([^"]*#aws-l(\d+))"[^>]*>([^<]+)<\/a>/g)]
    .filter(m => !m[0].includes('class="header-anchor"'))
    .map(([, href, n, label]) => {
      assert.equal(href, path + '#aws-l' + n, '成果去向 ' + n)
      assert.equal(label, names.get(Number(n)), '引用名实 ' + n)
      return Number(n)
    })
}

function checkAssignments(results, roles) {
  const items = relations(results)
  const contributions = relations(roles)
  for (const section of [...contributions.values(), ...[...items].filter(([id]) => id.startsWith('practice-')).map(([, s]) => s)]) {
    for (const [, paragraph] of section.matchAll(/<p>(.*?)<\/p>/gs)) {
      const numbers = [...paragraph.matchAll(/href="[^"]*#aws-l(\d+)"/g)].map(m => Number(m[1]))
      if (!numbers.length) continue
      const label = paragraph.match(/^(?:<strong>(?:主责|共同承担)<\/strong>　|<strong>)(发现|定义|设计|规划|建设|验证|开放|运行|迭代)/)?.[1]
      const phase = stages.find(stage => stage.title === label)
      assert.ok(phase, '缺阶段标识')
      for (const n of numbers) assert.equal(stageOf.get(n), phase.id, '引用错阶段 L' + n)
    }
  }
  const inPhase = list => list.filter(n => stageOf.has(n)).sort((a, b) => a - b)
  assert.deepEqual([...names.keys()], [...stageOf.keys()])
  for (const { phase, lines } of stages) {
    assert.deepEqual(selectedRows.filter(r => r[0] === phase).map(r => r[7]).sort((a, b) => a - b), lines)
  }
  checkScope(stages[0].lines, [18, 3], [4, 7, 6], [10, 26, 21])
  checkScope(stages[1].lines, [28, 6], [6, 16, 15], [20, 54, 34])
  checkScope(stages[2].lines, [24, 11], [7, 17, 13], [17, 48, 35])
  checkScope(stages[3].lines, [28, 6], [8, 10, 10], [18, 46, 34])
  checkScope(stages[4].lines, [31, 6], [7, 9, 9], [20, 54, 37])
  checkScope(stages.slice(0, 5).flatMap(s => s.lines), [129, 32], [11, 59, 53], [30, 228, 161])
  checkScope(stages[5].lines, [22, 7], [9, 20, 17], [17, 49, 29])
  checkScope(stages.slice(0, 6).flatMap(s => s.lines), [151, 39], [12, 79, 70], [30, 277, 190])
  checkScope(stages[6].lines, [22, 9], [7, 12, 10], [16, 55, 31])
  checkScope(stages.slice(0, 7).flatMap(s => s.lines), [173, 48], [13, 91, 80], [30, 332, 221])
  checkScope(stages[7].lines, [34, 3], [6, 11, 8], [19, 53, 37])
  checkScope(stages.slice(0, 8).flatMap(s => s.lines), [207, 51], [13, 102, 88], [30, 385, 258])
  checkScope(stages[8].lines, [26, 2], [7, 16, 15], [17, 40, 28])
  checkScope([...stageOf.keys()], [233, 53], [13, 118, 103], [30, 425, 286])
  const iterate = selectedRows.filter(r => r[0] === 9)
  assert.equal(new Set(iterate.map(r => r[3])).size, 9)
  assert.deepEqual(iterate.filter(r => r[1] === 'Outcome').map(r => [r[7], r[3]]).sort(),
    [[684, 'Product Sponsor'], [711, 'Product Sponsor']])
  assert.equal(iterate.find(r => r[7] === 704)[3], 'Developer')
  assert.ok(Object.values(shared).every(ns => !ns.includes(704)))
  assert.deepEqual(Object.keys(practices).filter(k => practices[k].includes(704)).sort(), ['14', '16', '19'])
  const operate = selectedRows.filter(r => r[0] === 8)
  assert.equal(new Set(operate.map(r => r[3])).size, 9)
  assert.deepEqual(operate.filter(r => r[1] === 'Outcome').map(r => r[7]).sort(), [605, 632, 639])
  assert.deepEqual([605, 632, 639].map(n => operate.find(r => r[7] === n)[3]),
    ['Product Sponsor', 'Product Sponsor', 'Project Manager'])
  assert.deepEqual(owners.roles.filter(r => shared[r].includes(632)), ['Product Owner'])
  const launch = selectedRows.filter(r => r[0] === 7)
  assert.equal(new Set(launch.map(r => r[3])).size, 13)
  assert.deepEqual(launch.filter(r => r[1] === 'Outcome').map(r => r[7]).sort(),
    [538, 539, 541, 542, 546, 547, 548, 553, 562])
  assert.deepEqual([546, 547, 551].map(n => launch.find(r => r[7] === n)[3]),
    ['Project Manager', 'Product Owner', 'Release Manager'])
  assert.deepEqual(owners.roles.filter(r => shared[r].includes(547)), ['Product Sponsor', 'Release Manager'])
  const verify = selectedRows.filter(r => r[0] === 6)
  assert.equal(new Set(verify.map(r => r[3])).size, 12)
  assert.deepEqual(verify.filter(r => r[1] === 'Outcome').map(r => r[7]).sort(), [473, 474, 475, 476, 481, 483, 484])
  assert.equal(verify.find(r => r[7] === 490)[3], 'Technical Writer')
  assert.deepEqual(owners.roles.filter(r => shared[r].includes(490)), ['QA / Tester'])
  assert.equal(selectedRows.find(r => r[7] === 409)[3], 'Developer')
  assert.deepEqual(practices['23'].filter(n => stageOf.has(n)), [409, 490, 550, 554, 555, 561, 630])
  assert.deepEqual(selectedRows.filter(r => r[0] === 5 && r[1] === 'Outcome').map(r => r[7]).sort(),
    [393, 394, 395, 396, 398, 417])
  assert.equal(selectedRows.find(r => r[7] === 402)[3], 'Developer')
  assert.ok(Object.values(shared).every(lines => !lines.includes(402)))
  assert.deepEqual(selectedRows.filter(r => r[0] === 4 && r[1] === 'Outcome').map(r => r[7]).sort(),
    [318, 320, 321, 323, 324, 346])
  assert.deepEqual(selectedRows.filter(r => r[0] === 1 && r[1] === 'Outcome').map(r => r[7]).sort(), [136, 138, 139])
  assert.equal(selectedRows.find(r => r[7] === 199)[3], 'All roles')
  const expectedPractices = Object.entries(practices).filter(([, list]) => inPhase(list).length)
  assert.deepEqual([...items.keys()].filter(k => k.startsWith('practice-')).sort(),
    expectedPractices.map(([id]) => 'practice-' + id).sort())
  for (const [id, list] of expectedPractices) {
    const section = items.get('practice-' + id)
    assert.ok(section.includes('（P' + id + '）'))
    assert.deepEqual(cardRefs(section, ''), inPhase(list), '实践错配 P' + id)
  }
  for (const [i, role] of owners.roles.entries()) {
    const section = contributions.get('role-' + (i + 1))
    assert.ok(section.includes('>' + role.replaceAll('&', '&amp;') + '</a>'), '角色身份 ' + role)
    const assignments = [...section.matchAll(/<p><strong>(主责|共同承担)<\/strong>(.*?)<\/p>/gs)]
    const get = kind => assignments.filter(m => m[1] === kind).flatMap(m => cardRefs(m[2], './results.html'))
    const primary = selectedRows.filter(row => row[3] === role).map(row => row[7]).sort((a, b) => a - b)
    assert.deepEqual(get('主责'), primary, '主责错配 ' + role)
    assert.deepEqual(get('共同承担'), inPhase(shared[role]), '共同承担错配 ' + role)
    assert.deepEqual(cardRefs(section, './results.html'), [...primary, ...inPhase(shared[role])], '多余分派 ' + role)
  }
  for (const [, kind, , owner, , , path, n] of selectedRows) {
    const card = items.get('aws-l' + n)
    assert.ok(card?.includes('（' + kind + '）') && card.includes('href="' + owners.sourceBase + path + '"'),
      '类别或原典错配 L' + n)
    const duty = card.match(/<p>(.*?)<\/p>/s)[1]
    if (n === 199) {
      assert.ok(duty.includes('实际执行') && duty.includes('All roles 指这些执行角色共同承担') && !duty.includes('主责，'))
    } else if ([174, 175, 200].includes(n)) {
      const existing = { 174: '业务分析师主责', 175: '业务分析师（Business Analyst）主责', 200: '产品发起人（Product Sponsor）主责' }
      assert.ok(duty.includes(existing[n]), '原主责 L' + n)
      if (n === 175) assert.ok(duty.includes('质量与测试人员（QA/Tester）共同承担'))
      if (n === 200) assert.ok(duty.includes('与架构师共同判断'))
    } else {
      const assigned = [owner, ...owners.roles.filter(role => shared[role].includes(n))]
      assert.deepEqual(links(duty).map(m => m[1]), assigned.map(role =>
        './roles.html#role-' + (owners.roles.indexOf(role) + 1)), '卡片职责 L' + n)
      assert.ok(duty.includes('</a>主责') && duty.includes('共同承担') === (assigned.length > 1))
    }
  }
}

function checkLookup(body, path, source) {
  const sections = body.split(/(?=<h[1-6]\b)/)
  const sources = []
  let stage
  for (const section of sections) {
    const id = section.match(/^<h[1-6]\b[^>]*\sid="([^"]+)"/)?.[1]
    if (section.startsWith('<h2 ')) {
      stage = id
      const selected = stages.find(item => item.id === stage)
      if (path === resultPath && selected) {
        assert.equal(section.match(/^<h2[^>]*>([^<]+)/)?.[1].trim(), selected.title, '阶段标题')
      }
    }
    if (path === resultPath && id?.startsWith('practice-')) assert.equal(stage, 'practices')
    if (id?.startsWith('aws-l')) {
      assert.equal(path, resultPath, '成果不在唯一主稿')
      const n = Number(id.slice(5))
      assert.ok(names.has(n) && id === 'aws-l' + n &&
        section.match(/^<h3\b[^>]*>([^<]+)/)?.[1].trim() === names.get(n) + '（L' + n + '）',
        '卡名与原行不符 ' + id)
      assert.equal(stage, stageOf.get(n), '成果错阶段 ' + id)
      if (id === 'aws-l199') {
        const uses = links(section).map(([, href]) => new URL(href, origin + '/' + path))
          .filter(url => url.origin === origin && url.pathname.startsWith('/chapters/'))
        assert.deepEqual(uses.map(url => url.pathname + url.hash).sort(),
          ['/chapters/organization.html#role-signoff', '/chapters/requirements.html#design-entry', '/chapters/requirements.html#reservations'],
          '具名用例应指向相应专业判断')
      }
    }
    if (!signOffSources[source]) continue
    for (const [, href, label] of section.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>([^<]+)<\/a>/g)) {
      const url = new URL(href, origin + '/' + path)
      if (label !== '跨专业需求确认' && url.hash !== '#aws-l199') continue
      assert.equal(label, '跨专业需求确认')
      assert.equal(url.href, origin + '/lookup/results.html#aws-l199', '确认引证错指')
      sources.push(id)
    }
  }
  if (signOffSources[source]) assert.deepEqual(sources, signOffSources[source], '引证缺失、重复或不在原节')
}

function checkPages(output) {
  assert.deepEqual([...output.keys()].sort(), ['404.html', ...routes].sort(), '选稿范围不符')
  const headings = new Map()
  for (const [path, html] of output) {
    const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
    headings.set(path, new Set(anchors))
  }
  for (const [i, path] of routes.entries()) {
    const { title, excerpt, anchors, references = [], images = [] } = expected[i]
    const html = output.get(path)
    // 路由换页时使用的焦点占位必须能和读者可操作的跳转链接区分。
    assert.match(html, /<span\b[^>]*\stabindex="-1"[^>]*><\/span>\s*<a\b[^>]*\bclass="[^"]*\bVPSkipLink\b/, '缺跨页焦点占位 ' + path)
    const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
    assert.ok(body?.match(/<h1\b[^>]*>([^<]+)/)?.[1].trim() === title && body.includes(excerpt), '错页或缺正文 ' + path)
    const ids = [...body.matchAll(/<h[1-6]\b[^>]*\sid="([^"]+)"/g)].map(m => m[1])
    assert.equal(new Set(ids).size, ids.length, '重复节锚 ' + path)
    for (const id of anchors) assert.ok(ids.includes(id), '缺节锚 ' + path + '#' + id)
    checkLookup(body, path, expected[i].source)
    const base = origin + '/' + path
    const citations = links(body).map(([, href]) => new URL(href, base).href)
    for (const ref of references) {
      assert.ok(citations.includes(new URL(ref, base).href), '缺正文引用 ' + path + ' → ' + ref)
    }
    const pictures = [...body.matchAll(/<img\b[^>]*\ssrc="([^"]+)"[^>]*>/g)]
    assert.equal(pictures.length, images.length, '缺图或多图 ' + path)
    const openers = body.match(/<button\b[^>]*class="figure-open"[^>]*aria-haspopup="dialog"[^>]*>\s*<img\b[^>]*>\s*<\/button>/g)
    assert.equal(openers?.length ?? 0, images.length, '图示缺键盘入口 ' + path)
    for (const [position, [tag, src]] of pictures.entries()) {
      const asset = new URL(src, base)
      const name = decodeURIComponent(asset.pathname.slice(1))
      const inline = /^data:image\/svg\+xml;base64,([A-Za-z0-9+/]+=*)$/.exec(src)
      if (!inline) assert.ok(asset.origin === origin && files.includes(name), '图不可取 ' + path)
      assert.ok(tag.match(/\salt="([^"]*)"/)?.[1].trim(), '缺图示说明 ' + src)
      const original = readFileSync('src/book/chapters/assets/' + images[position])
      const actual = inline ? Buffer.from(inline[1], 'base64') : readFileSync(root + name)
      assert.ok(actual.equals(original), '图稿与正文错配 ' + path)
    }
    const sidebar = html.match(/<nav [^>]*id="VPSidebarNav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
    assert.ok(sidebar, '缺书目 ' + path)
    const names = [...sidebar.matchAll(/<a\b[^>]*>[\s\S]*?<bdi\b[^>]*>([^<]+)<\/bdi>/g)].map(m => m[1])
    assert.deepEqual(names, chapters.map(page => page.label), '书目短名 ' + path)
    const entries = links(sidebar)
    assert.deepEqual(entries.map(m => m[1]), [...addresses, '/lookup/'], '全书次序或查阅入口 ' + path)
    assert.match(sidebar, /<a [^>]*href="\/lookup\/"[^>]*>查阅<\/a>/)
    const lookup = path.startsWith('lookup/')
    assert.deepEqual(entries.filter(m => m[0].includes('aria-current=')).map(m => m[1]),
      [lookup ? '/lookup/' : addresses[i]], '当前篇 ' + path)
    const pager = links(html).filter(([tag]) => tag.includes('pager-link')).map(m => m[1])
    assert.deepEqual(pager, lookup ? [] : [addresses[i - 1], addresses[i + 1]].filter(Boolean),
      '顺读不得混入查阅或虚假返回 ' + path)

    for (const [, href] of links(html)) {
      const url = new URL(href, base)
      if (url.origin !== origin) continue
      const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
      assert.ok(routes.includes(target), '非本轮页面 ' + href)
      if (url.hash) assert.ok(headings.get(target).has(decodeURIComponent(url.hash.slice(1))),
        '断锚 ' + path + ' → ' + href)
    }
  }
}

test('当轮独立页、完整书目、当前篇、文章与节链接逐一可取', () => checkPages(pages))

test('真实输出缺页、双删、混入旧稿、错页及断锚均可检出', () => {
  const path = 'lookup/index.html'
  const missing = new Map(pages)
  missing.delete(path)
  for (const [key, html] of missing) {
    missing.set(key, html.replaceAll('href="/lookup/"', ''))
  }
  assert.throws(() => checkPages(missing), /选稿范围/)
  assert.throws(() => checkPages(new Map(pages).set('chapters/refs.html', pages.get(path))), /选稿范围/)
  assert.throws(() => checkPages(new Map(pages).set(path, pages.get('index.html'))), /错页/)
  const noPlaceholder = pages.get(path).replace(/<span\b[^>]*\stabindex="-1"[^>]*><\/span>(?=\s*<a\b[^>]*VPSkipLink)/, '')
  assert.throws(() => checkPages(new Map(pages).set(path, noPlaceholder)), /缺跨页焦点占位/)
  const noLink = pages.get('index.html').replace(/<main\b[\s\S]*?<\/main>/, body =>
    body.replace(/href="(?!#)[^"]+"/g, ''))
  assert.throws(() => checkPages(new Map(pages).set('index.html', noLink)), /缺正文引用/)
  const broken = pages.get(path).replace('class="header-anchor" href="#',
    'class="header-anchor" href="#invalid-section-')
  assert.throws(() => checkPages(new Map(pages).set(path, broken)), /断锚/)
})

test('同数错图、短名错置和指向存在但错误的节都拒收', () => {
  const home = pages.get('index.html')
  const other = pages.get('chapters/introduction.html').match(/<img [^>]*src="([^"]+)"/)[1]
  const swapped = home.replace(/(<img [^>]*src=")[^"]+/, '$1' + other)
  assert.throws(() => checkPages(new Map(pages).set('index.html', swapped)), /图稿与正文错配/)
  const mislabeled = home.replace('>起读</bdi>', '>托付</bdi>')
  assert.throws(() => checkPages(new Map(pages).set('index.html', mislabeled)), /书目短名/)
  const path = 'chapters/delegation.html'
  const misleading = pages.get(path).replace('introduction.html#continuity', 'introduction.html#intro-next')
  assert.throws(() => checkPages(new Map(pages).set(path, misleading)), /缺正文引用/)
})

test('同名同址引证少一处、错指相邻卡、重复卡、错用例和查阅回首页均拒收', () => {
  const req = 'chapters/requirements.html'
  const change = (path, before, after, reason) => {
    const original = pages.get(path)
    const html = original.replace(before, after)
    assert.notEqual(html, original, '反例未改变目标')
    assert.throws(() => checkPages(new Map(pages).set(path, html)), reason)
  }
  const citation = /<a href="[^"]*results.html#aws-l199">跨专业需求确认<\/a>/
  change(resultPath, 'id="discovery" tabindex="-1">发现 ', 'id="discovery" tabindex="-1">定义 ', /阶段标题/)
  change(resultPath, 'id="discovery"', 'id="definition-other"', /断锚/)
  change(resultPath, '<h3 id="aws-l139"', '<h2 id="wrong-phase">定义</h2><h3 id="aws-l139"', /成果错阶段/)
  change(resultPath, '发现阶段的去留决定（L139）', '定义阶段出口决定（L200）', /卡名与原行/)
  change(resultPath, 'id="aws-l139"', 'id="aws-l140"', /断锚/)
  change(resultPath, 'id="aws-l167"', 'id="aws-l166"', /断锚/)
  change(resultPath, 'id="aws-l242"', 'id="aws-l241"', /断锚/)
  change('chapters/formal.html', 'class="figure-open"', 'class="no-trigger"', /图示缺键盘入口/)
  change('chapters/formal.html', '/model/VersionedReadingRace.cfg"', '/model/VersionedReading.cfg"', /缺正文引用/)
  change(resultPath, 'id="practice-07"', 'id="practice-01"', /重复节锚/)
  change(resultPath, 'id="aws-l318"', 'id="aws-l317"', /断锚/)
  change('chapters/solution.html', 'results.html#aws-l266', 'results.html#aws-l265', /缺正文引用/)
  change(resultPath, 'id="aws-l392"', 'id="aws-l391"', /断锚/)
  change(resultPath, 'id="aws-l472"', 'id="aws-l471"', /断锚/)
  change('chapters/service.html', 'operation.html#adoption', 'operation.html#pricing', /缺正文引用/)
  change('chapters/operation.html', 'service.html#inflight', 'service.html#support', /缺正文引用/)
  change('chapters/implementation.html', 'acceptance.html#risk', 'acceptance.html#evidence', /缺正文引用/)
  change(req, citation, '', /引证缺失/)
  change(req, /(<h3 id="reservations"[\s\S]*?)(<a href="[^"]*results.html#aws-l199">跨专业需求确认<\/a>)([\s\S]*?<h2 id="design-entry"[^>]*>.*?<\/h2>)/,
    '$1$3$2', /不在原节/)
  change(req, 'results.html#aws-l199', 'results.html#aws-l200', /确认引证错指/)
  change(resultPath, /<h3 id="aws-l199"[^>]*>.*?<\/h3>/, '$&$&', /重复节锚/)
  change(resultPath, 'requirements.html#reservations', 'requirements.html#commitments', /具名用例/)
  change(resultPath, '定义阶段出口决定（L200）', '跨专业需求确认（L199）', /卡名与原行/)
  change(req, 'href="/lookup/"', 'href="/"', /查阅入口/)
  change(resultPath, '</main>', '</main><a class="pager-link next" href="/">下一篇</a>', /虚假返回/)
})

test('新站输出不含离线包、未选宣讲、私有原件和开发稿', () => {
  assert.deepEqual(files.filter(file => /\.(zip|pptx?|pdf|mmd|md|bak)$/i.test(file)), [])
  for (const [path, html] of pages) {
    assert.doesNotMatch(html, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}/i, path)
  }
})

test('发现至迭代原典、主责、共同承担和实践逐项对照，拒绝存在的错误近邻', () => {
  const results = pages.get(resultPath)
  const roles = pages.get('lookup/roles.html')
  checkAssignments(results, roles)
  function reject(page, before, after, reason) {
    const changed = page.replace(before, after)
    assert.notEqual(changed, page)
    assert.throws(() => page === results ? checkAssignments(changed, roles) : checkAssignments(results, changed), reason)
  }
  reject(results, 'href="#aws-l704">已发布的应用补丁版本', 'href="#aws-l705">缺陷报告', /实践错配 P14/)
  reject(results, /(<h3 id="aws-l704".*?主责)。/s,
    '$1，<a href="./roles.html#role-14">客户支持与客户成功专业</a>共同承担。', /卡片职责 L704/)
  reject(results, /(<h3 id="aws-l711"[^>]*>.*?<\/h3>\s*<p>)实际结果（Outcome）/s,
    '$1工作产物（Artifact）', /类别或原典错配 L711/)
  reject(results, 'outcomes/approved-incident-comms.md', 'artifacts/incident-investigation-report.md', /原典错配 L605/)
  reject(results, /(<h3 id="aws-l605"[^>]*>.*?<\/h3>\s*<p>)实际结果（Outcome）/s,
    '$1工作产物（Artifact）', /类别或原典错配 L605/)
  reject(roles, /(<h3 id="role-2"[\s\S]*?)href="\.\/results.html#aws-l632">业务评审决定/,
    '$1href="./results.html#aws-l631">业务表现报告', /共同承担错配 Product Owner/)
  reject(results, 'href="#aws-l605">事件通报的批准与送达', 'href="#aws-l609">事件调查报告', /实践错配 P21/)
  reject(results, 'outcomes/go-no-go-decision-package.md', 'outcomes/go-no-go-decision.md', /原典错配 L546/)
  reject(results, /(<h3 id="aws-l551"[^>]*>.*?<\/h3>\s*<p>)工作产物（Artifact）/s,
    '$1实际结果（Outcome）', /类别或原典错配 L551/)
  reject(roles, /(<h3 id="role-11"[\s\S]*?)href="\.\/results.html#aws-l547">是否开放的决定/,
    '$1href="./results.html#aws-l548">法律许可', /共同承担错配 Release Manager/)
  reject(results, 'href="#aws-l550">版本说明', 'href="#aws-l551">生产部署记录', /实践错配 P23/)
  reject(results, 'href="#aws-l490">实测核对过的文档', 'href="#aws-l491">用户验收组织与结果', /实践错配 P23/)
  reject(roles, 'href="./results.html#aws-l490">实测核对过的文档', 'href="./results.html#aws-l491">用户验收组织与结果',
    /共同承担错配 QA/)
  reject(results, '6-verify/artifacts/verified-docs.md', '5-build/artifacts/generated-api-docs.md', /原典错配 L490/)
  reject(results, 'href="./roles.html#role-12">技术写作者</a>主责', 'href="./roles.html#role-9">开发人员</a>主责', /卡片职责 L490/)
  reject(results, 'href="#aws-l409">自动生成的接口参考文档', 'href="#aws-l399">过程改进行动', /实践错配 P23/)
  reject(results, 'href="#aws-l410">自动化测试套件', 'href="#aws-l406">已合入主干的代码', /实践错配 P17/)
  reject(results, 'artifacts/change-control-package.md', 'outcomes/scope-change-decisions.md', /原典错配 L423/)
  reject(roles, 'href="./results.html#aws-l405">已评议代码', 'href="./results.html#aws-l406">已合入主干的代码',
    /共同承担错配 Security/)
  reject(results, /(<h3 id="aws-l402"[\s\S]*?主责)。/, '$1，<a href="./roles.html#role-2">产品负责人</a>共同承担。', /卡片职责 L402/)
  reject(results, 'href="#aws-l331">可运行的持续集成与交付流水线', 'href="#aws-l330">已配置可用的环境', /实践错配 P14/)
  reject(results, 'href="./roles.html#role-1">产品发起人</a>主责，<a href="./roles.html#role-8">项目经理</a>共同承担',
    'href="./roles.html#role-8">项目经理</a>主责，<a href="./roles.html#role-1">产品发起人</a>共同承担', /卡片职责 L321/)
  reject(results, 'approved-benefits-plan.md', 'benefits-plan.md', /原典错配 L346/)
  reject(results, 'href="#aws-l245">范围与预算确认或变更请求', 'href="#aws-l244">管理层对架构的批准', /实践错配/)
  reject(results, '<strong>设计</strong>', '<strong>定义</strong>', /引用错阶段/)
  reject(roles, /<a href="\.\/results.html#aws-l245">范围与预算确认或变更请求<\/a>(?=。<\/p>)/, '', /共同承担错配/)
  reject(results, 'href="#aws-l264">无障碍设计报告', 'href="#aws-l486">无障碍审查报告', /引用错阶段/)
  reject(results, 'href="#aws-l138">获批预算与投入承诺', 'href="#aws-l139">发现阶段的去留决定', /实践错配/)
  reject(results, 'href="./roles.html#role-2">产品负责人</a>主责，<a href="./roles.html#role-1">产品发起人</a>、<a href="./roles.html#role-5">架构师</a>',
    'href="./roles.html#role-5">架构师</a>主责，<a href="./roles.html#role-1">产品发起人</a>、<a href="./roles.html#role-2">产品负责人</a>', /卡片职责/)
  reject(roles, /<a href="\.\/results.html#aws-l124">可行性初评<\/a>(?=、<a href="\.\/results.html#aws-l137")/, '', /共同承担错配/)
  reject(results, '<strong>发现</strong>', '<strong>定义</strong>', /引用错阶段/)
  reject(results, '实际结果（Outcome）', '工作产物（Artifact）', /类别或原典/)
  reject(results, 'data-inventory-classification.md', 'testable-acceptance-criteria.md', /原典错配/)
  reject(results, 'href="#aws-l188">控制与测试覆盖关系', 'href="#aws-l192">测试与需求覆盖关系', /实践错配/)
  reject(roles, 'href="./results.html#aws-l167">获批的投入理由', 'href="./results.html#aws-l168">签署生效的产品章程', /主责错配/)
  reject(roles, /<a href="\.\/results.html#aws-l169">商业模式决定<\/a>(?=。<\/p>)/, '', /共同承担错配/)
  reject(results, 'href="./roles.html#role-2">产品负责人</a>、', '', /卡片职责/)
})
