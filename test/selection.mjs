// 仅供当版确定工程性质与明确原典关系的校验；不由站点配置反向生成，不参与构建。
// 原流程表中阶段之间另有材料清单，重复出现的原件不另编卡号。
export const stages = [
  { id: 'discovery', title: '发现', phase: 1, lines: Array.from({ length: 21 }, (_, i) => 119 + i) },
  { id: 'definition', title: '定义', phase: 2, lines: Array.from({ length: 34 }, (_, i) => 167 + i) },
  { id: 'design', title: '设计', phase: 3, lines: Array.from({ length: 35 }, (_, i) => 242 + i) },
  { id: 'plan', title: '规划', phase: 4, lines: Array.from({ length: 34 }, (_, i) => 318 + i) },
  { id: 'build', title: '建设', phase: 5, lines: Array.from({ length: 37 }, (_, i) => 392 + i) },
  { id: 'verify', title: '验证', phase: 6, lines: Array.from({ length: 29 }, (_, i) => 472 + i) },
  { id: 'launch', title: '开放', phase: 7, lines: Array.from({ length: 31 }, (_, i) => 536 + i) },
  { id: 'operate', title: '运行', phase: 8, lines: Array.from({ length: 37 }, (_, i) => 604 + i) },
  { id: 'iterate', title: '迭代', phase: 9, lines: Array.from({ length: 28 }, (_, i) => 684 + i) }
]

// 当版路径清单：从被接受的专业范围和独立读者预期固定，不从站点配置生成。
// 当前列的是正处整合的原有阅读路径；新一期合法接收范围调整时，先以独立专业交件核定再修改。
// 标题、正文、图片、页内实际链接与生成物的相符性另由技术检查比较；它们不是专业真义的证据。
export const expected = [
  { source: 'index.md', label: '首页' },
  { source: 'chapters/introduction.md', label: '起读' },
  { source: 'chapters/foundations.md', label: '总纲' },
  { source: 'chapters/delegation.md', label: '托付' },
  { source: 'chapters/organization.md', label: '组织' },
  { source: 'chapters/representation.md', label: '代表' },
  { source: 'chapters/appointments.md', label: '任职' },
  { source: 'chapters/autonomy.md', label: '自主' },
  { source: 'chapters/engineering.md', label: '工程' },
  { source: 'chapters/rules.md', label: '规则' },
  { source: 'chapters/environment.md', label: '环境' },
  { source: 'chapters/work.md', label: '工作' },
  { source: 'chapters/methods.md', label: '方法' },
  { source: 'chapters/behavior.md', label: '行为' },
  { source: 'chapters/formal.md', label: '形式' },
  { source: 'chapters/product.md', label: '产品' },
  { source: 'chapters/investment.md', label: '投入' },
  { source: 'chapters/requirements.md', label: '需求' },
  { source: 'chapters/experience.md', label: '体验' },
  { source: 'chapters/solution.md', label: '方案' },
  { source: 'chapters/implementation.md', label: '实现' },
  { source: 'chapters/acceptance.md', label: '交验' },
  { source: 'chapters/service.md', label: '服务' },
  { source: 'chapters/operation.md', label: '经营' },
  { source: 'chapters/case.md', label: '实录' },
  { source: 'chapters/conclusion.md', label: '结语' },
  { source: 'lookup/index.md', label: '查阅' },
  { source: 'lookup/roles.md', label: '职责' },
  { source: 'lookup/results.md', label: '成果' }
]
// #64 唯一发布变更旁页：可直取，但不属于阅读书目、顺读或检索。
export const auxiliary = ['changelog.md']

// #84/#87 专业交件实际接受的来路；锚和真实对象比旧链接文字重要。
export const signOffSources = {
  'chapters/organization.md': ['role-signoff'],
  'chapters/requirements.md': ['navigation']
}
