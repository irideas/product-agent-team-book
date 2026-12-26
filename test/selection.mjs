// 仅供独立交验。依当轮稿图逐项取证，不由站点配置反向生成，也不参与构建。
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

export const expected = [
  {
    source: 'index.md', label: '首页',
    title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
    excerpt: '问题还没发出去',
    anchors: ['subject', 'overview', 'start'],
    references: ['/chapters/introduction.html'],
    images: ['core-1.svg']
  },
  {
    source: 'chapters/introduction.md', label: '起读',
    title: '为什么助手越忙，人仍要反复接手',
    excerpt: '征询意见的材料根本没有发出去',
    anchors: ['intro-products', 'intro-benefits', 'intro-foundation', 'versions', 'continuity',
      'workplace', 'inheritance', 'intro-prototype', 'intro-domains', 'intro-next'],
    references: ['/chapters/foundations.html'],
    images: ['core-2.svg']
  },
  {
    source: 'chapters/foundations.md', label: '总纲',
    title: '怎样把托付变成可判断的产品结果',
    excerpt: '书还在，眼前却是首页',
    anchors: ['purpose', 'models', 'studies', 'engineering', 'organization', 'product',
      'outcomes', 'book-case', 'map', 'handover'],
    references: ['/chapters/introduction.html#intro-next', '/chapters/delegation.html'],
    images: ['core-4.svg']
  },
  {
    source: 'chapters/delegation.md', label: '托付',
    title: '决定做什么，哪些事可以交出去',
    excerpt: '什么选择仍要由你作',
    anchors: ['intent', 'inquiry', 'evidence', 'initiative', 'arrangements', 'fit', 'decisions',
      'practice-26', 'return', 'correction', 'silence', 'handover', 'benefit'],
    references: ['/chapters/introduction.html#continuity']
  },
  {
    source: 'chapters/organization.md', label: '组织',
    title: '如何建立可接任的专业团队', excerpt: '昨天还能查到的原文',
    anchors: ['two-teams', 'post-categories', 'post-and-role', 'responsibility', 'role-signoff', 'succession'],
    images: ['core-3.svg'],
    references: ['./delegation.html#arrangements', './product.html#continuing-duty']
  },
  {
    source: 'chapters/representation.md', label: '代表',
    title: '怎样委任和维护产品负责方的代表', excerpt: '原代表说',
    anchors: ['mandate', 'intent-check', 'discovery', 'definition', 'division', 'services', 'cooperation',
      'authority', 'decisions', 'withdrawal', 'handover', 'continuity', 'stewardship'],
    references: ['./organization.html#two-teams', './appointments.html#term'],
    images: ['team-mandate.svg']
  },
  {
    source: 'chapters/appointments.md', label: '任职',
    title: '选人、任用与替补怎样成立', excerpt: '用户的取件资格已经撤销',
    anchors: ['roles', 'contribution', 'role-fit', 'specialization', 'appointment', 'term', 'profiles',
      'trial', 'counterexample', 'succession', 'takeover', 'independence', 'development'],
    references: ['./organization.html#post-categories', './organization.html#post-and-role',
      './organization.html#role-signoff', './autonomy.html#activity'],
    images: ['organization-posts.svg']
  },
  {
    source: 'chapters/autonomy.md', label: '自主',
    title: '何时可以少监督，何时必须接管', excerpt: '签字的人没换',
    anchors: ['activity', 'regression', 'conditions', 'levels', 'release-advice', 'coverage', 'references',
      'authority', 'takeover', 'window', 'fallback', 'incident', 'evidence', 'missed', 'denominator',
      'evaluation', 'adjustment', 'recovery', 'sources'],
    references: ['./representation.html#decisions', './appointments.html#term'],
    images: ['authority.svg', 'takeover-time.svg', 'autonomy.svg']
  },
  {
    source: 'chapters/engineering.md', label: '工程',
    title: '工程体系如何跨产品复用', excerpt: '旧客户端也可能把出库数量记成入库数量',
    anchors: ['loss', 'capability', 'trial', 'same-request', 'columns', 'receipt', 'judgment', 'adoption',
      'selection', 'controls', 'evidence', 'feedback'],
    references: ['./organization.html#two-teams', './requirements.html#specification', './rules.html#force',
      './rules.html#decisions', './environment.html#handover', './work.html#acceptance'],
    images: ['r3-engineering-adoption.svg', 'topic-rule-evidence.svg']
  },
  {
    source: 'chapters/rules.md', label: '规则',
    title: '一条规范怎样生效', excerpt: '实施人员准备改默认选项',
    anchors: ['versions', 'agreements', 'intent', 'history', 'coordination', 'information', 'expression',
      'learning', 'force', 'decisions', 'agent-notes', 'supersession', 'correction'],
    references: ['./engineering.html#selection', './appointments.html#appointment', '../lookup/results.html#practice-29',
      './environment.html#handover', './engineering.html#controls'],
    images: ['decision-history.svg']
  },
  {
    source: 'chapters/environment.md', label: '环境',
    title: '怎样让下一位接任者能开工', excerpt: '昨天那一批用户取到的是不是约定的报表',
    anchors: ['responsibilities', 'scale', 'personal', 'group', 'continuous', 'records', 'effective-time',
      'baseline', 'handover', 'first-action', 'resources', 'recovery'],
    references: ['./rules.html#decisions', './work.html#work-set', './appointments.html#appointment', './work.html#resume'],
    images: ['topic-record-links.svg', 'topic-report-conditions.svg', 'topic-environment-recovery.svg']
  },
  {
    source: 'chapters/work.md', label: '工作',
    title: '一项工作从提出到真正接收', excerpt: '连该查的工作都没有出现在交班清单上',
    anchors: ['book-handoff', 'work-set', 'scope', 'commission', 'dependencies', 'acceptance', 'execution',
      'claim', 'assignment', 'resume', 'learning'],
    references: ['../lookup/results.html#practice-28', './environment.html#recovery', './engineering.html#adoption'],
    images: ['r6-pickup.svg']
  },
  {
    source: 'chapters/methods.md', label: '方法',
    title: '怎样选择并检验专业方法', excerpt: '设想一位客户想再下载三月的账单',
    anchors: ['purpose', 'writing', 'adoption', 'port', 'tools', 'transfer'],
    references: ['./engineering.html#adoption', './rules.html#versions', './formal.html#evidence', './behavior.html#obligation'],
    images: ['writing01-1.svg']
  },
  {
    source: 'chapters/behavior.md', label: '行为',
    title: '从专业判断到可检验的系统行为', excerpt: '仓库实际加载了另一份导出配置',
    anchors: ['obligation', 'sequence', 'migration', 'candidate', 'lint', 'diagnosis'],
    references: ['../lookup/results.html#practice-16', '../lookup/results.html#practice-17',
      '../lookup/results.html#aws-l177', '../lookup/results.html#aws-l175', './formal.html#race'],
    images: ['design-one-behaviour.svg', 'migration-use.svg', 'submission.svg']
  },
  {
    source: 'chapters/formal.md', label: '形式',
    title: '怎样证明取到的仍是约定版本', excerpt: '读者打开第一章时只有第一版',
    anchors: ['session', 'race', 'protection', 'disclosure', 'evidence', 'sources'],
    references: ['CHANGELOG.md', 'COUNTEREXAMPLES.md', 'DESIGN.md', 'README.md', 'SOURCES.md', '使用条件.md',
      'diagrams/01-structure.mmd', 'diagrams/02-session-state.mmd', 'diagrams/03-reading-activity.mmd',
      'diagrams/04-unsafe-interleaving.mmd', 'diagrams/README.md', 'model/README.md',
      'model/VersionedReading.cfg', 'model/VersionedReading.tla', 'model/VersionedReadingRace.cfg',
      'model/VersionedReadingRace.tla'].map(path => 'https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/' + path),
    images: ['arch-2.svg', 'arch-3.svg', 'arch-5.svg', 'arch-4.svg', 'arch-6.svg']
  },
  {
    source: 'chapters/product.md', label: '产品',
    title: '九阶段怎样交接同一项产品责任', excerpt: '更正申请已收到',
    anchors: ['continuing-duty', 'discover', 'define', 'design', 'plan', 'build', 'verify', 'launch',
      'operate', 'iterate', 'handback'],
    references: ['./foundations.html#studies', './requirements.html#specification', './requirements.html#design-entry',
      './organization.html#post-categories', './experience.html#decision', './requirements.html#context',
      './experience.html#feedback']
  },
  {
    source: 'chapters/investment.md', label: '投入',
    title: '一个机会值得投入多少', excerpt: '书把整理知识的成本转交给了读者',
    anchors: ['opportunity', 'business-analysis', 'reach', 'hypothesis', 'denominator', 'strategy',
      'market', 'economics', 'break-even', 'cash-flow', 'decision'],
    references: ['./introduction.html#intro-prototype', './delegation.html#intent', './requirements.html#reader-task',
      '../lookup/results.html#practice-01', './product.html#discover', '../lookup/results.html#practice-04',
      '../lookup/results.html#aws-l171', '../lookup/results.html#practice-02', '../lookup/results.html#practice-03',
      './delegation.html#decisions', '../lookup/results.html#aws-l128', '../lookup/results.html#aws-l122',
      '../lookup/results.html#aws-l138', '../lookup/results.html#aws-l139', './product.html#define', './requirements.html#context'],
    images: ['valuem.png']
  },
  {
    source: 'chapters/requirements.md', label: '需求',
    title: '如何知道需求已经可以交接', excerpt: '切换频道以后，左边仍要有全书目录',
    anchors: ['context', 'reader-task', 'analysis', 'specification', 'navigation', 'limits', 'baseline',
      'commitments', 'reservations', 'design-entry'],
    references: ['./product.html#continuing-duty', '../lookup/results.html#aws-l175', '../lookup/results.html#aws-l174',
      './organization.html#responsibility', '../lookup/results.html#aws-l200', './experience.html#decision']
  },
  {
    source: 'chapters/experience.md', label: '体验',
    title: '从原型判断人能否完成任务', excerpt: '请他回到刚才那句引文',
    anchors: ['decision', 'technical-trial', 'journey', 'feedback', 'access', 'case-reading', 'evidence'],
    references: ['./requirements.html#navigation', './requirements.html#reservations', './requirements.html#design-entry',
      './organization.html#role-signoff', './product.html#continuing-duty', './foundations.html#book-case']
  },
  {
    source: 'chapters/solution.md', label: '方案',
    title: '怎样为同一个承诺选择方案', excerpt: '甲所依赖的那段历史还在吗',
    anchors: ['alternatives', 'reading-choice', 'exchange', 'models', 'development', 'contract', 'revision',
      'compatibility', 'disclosure', 'privacy', 'supplier', 'deadline', 'sourcing', 'handoff'],
    references: ['./requirements.html#navigation', './experience.html#decision', '../lookup/results.html#practice-09',
      './product.html#design', './behavior.html#sequence', '../lookup/results.html#practice-10',
      './behavior.html#obligation', '../lookup/results.html#practice-11', './formal.html#disclosure',
      '../lookup/results.html#practice-12', '../lookup/results.html#practice-13', '../lookup/results.html#aws-l245',
      '../lookup/results.html#aws-l265', '../lookup/results.html#aws-l266', './product.html#plan'],
    images: ['arch-1.svg', 'init-1.svg', 'contract-1.svg', 'security-1.svg', 'privacy-1.svg', 'vendor-1.svg']
  },
  {
    source: 'chapters/implementation.md', label: '实现',
    title: '怎样从获选方案交出可检查的增量', excerpt: '两次查到的是同一张卡',
    anchors: ['planning', 'ready', 'deviation', 'combination', 'trace', 'compatibility', 'integration',
      'retry', 'cooperate', 'review', 'peer', 'revision', 'increment', 'reproduce', 'evidence'],
    references: ['./requirements.html#reservations', './requirements.html#design-entry', './solution.html#handoff',
      './product.html#plan', './work.html#work-set', '../lookup/results.html#aws-l321', '../lookup/results.html#aws-l326',
      '../lookup/results.html#practice-28', './behavior.html#obligation', './product.html#build',
      '../lookup/results.html#practice-14', '../lookup/results.html#practice-15', './behavior.html#lint',
      '../lookup/results.html#practice-16', './acceptance.html#risk'],
    images: ['config16-1.svg', 'config16-2.svg']
  },
  {
    source: 'chapters/acceptance.md', label: '交验',
    title: '谁能证明产品可以交付和开放', excerpt: '重试又产生了一笔有效请求',
    anchors: ['risk', 'expectation', 'case-reading', 'evidence', 'coverage', 'limits', 'diagnosis', 'trial',
      'task', 'decision', 'readiness', 'fallback', 'authority', 'opening', 'exposure', 'rollback', 'backlog'],
    references: ['./implementation.html#retry', '../lookup/results.html#practice-17', './implementation.html#reproduce',
      './requirements.html#reservations', '../lookup/roles.html#role-8', '../lookup/results.html#practice-18',
      './product.html#verify', '../lookup/results.html#practice-19', './product.html#launch', './product.html#operate'],
    images: ['risk17-1.svg', 'risk17-2.svg', 'launch19-1.svg']
  },
  {
    source: 'chapters/service.md', label: '服务',
    title: '服务恢复后还欠用户什么', excerpt: '昨天窗口凭旧件拒绝了我',
    anchors: ['takeover', 'objective', 'coverage', 'unknown', 'incident', 'inflight', 'recovery', 'notice', 'support', 'remedy'],
    references: ['./acceptance.html#backlog', '../lookup/results.html#practice-20', '../lookup/results.html#practice-29',
      '../lookup/results.html#practice-22', '../lookup/results.html#practice-21', './operation.html#adoption'],
    images: ['operateT-1.svg', 'support-1.svg']
  },
  {
    source: 'chapters/operation.md', label: '经营',
    title: '怎样据实决定继续、改变或退出', excerpt: '值得把这套办法推广到所有窗口吗',
    anchors: ['adoption', 'denominators', 'pricing', 'promise', 'retention', 'economics', 'payback', 'decision',
      'cause', 'authority', 'exit', 'transition'],
    references: ['./investment.html#opportunity', '../lookup/results.html#practice-23', '../lookup/results.html#practice-04',
      '../lookup/results.html#practice-01', '../lookup/results.html#practice-24', './investment.html#market',
      '../lookup/results.html#practice-25', '../lookup/results.html#practice-03', './investment.html#decision',
      '../lookup/results.html#practice-02', './service.html#inflight', '../lookup/results.html#practice-30', './service.html#remedy'],
    images: ['oper.png']
  },
  {
    source: 'chapters/case.md', label: '实录',
    title: '本书实录 - 从零开发这本电子书', excerpt: '离部署成功还不到二十分钟',
    anchors: ['case-origin', 'reader-obstacle', 'rebuilds', 'case-handover', 'what-changed'],
    references: ['./organization.html#post-categories', './introduction.html#inheritance',
      './environment.html#first-action', './work.html#book-handoff', '/#overview', './introduction.html#intro-next',
      './foundations.html#map', './foundations.html#outcomes', './requirements.html#reservations',
      './organization.html#role-signoff', './acceptance.html#case-reading'],
    images: ['book-release-evidence.svg']
  },
  {
    source: 'chapters/conclusion.md', label: '结语',
    title: '结语 - 下一次托付，哪些条件已经改变', excerpt: '谁会先发现我根本没见过它',
    anchors: ['waiting', 'adoption', 'evidence', 'feedback', 'next'],
    references: ['./introduction.html#intro-foundation', './case.html#rebuilds', './foundations.html#studies',
      '/#overview', './organization.html#post-categories', './product.html#handback', './foundations.html#outcomes',
      './introduction.html#intro-next', './operation.html#exit', './foundations.html#map', './work.html#book-handoff',
      './service.html#remedy', '../lookup/results.html#practice-30', './autonomy.html#coverage'],
    images: ['core-5.svg']
  },
  {
    source: 'lookup/index.md', label: '查阅',
    title: '查阅', excerpt: '先看自己准备依据这句话做什么',
    anchors: ['decide'],
    references: ['./roles.html', './results.html#discovery', './results.html#aws-l138', './results.html#aws-l139', './results.html#practices', './results.html#aws-l175', './results.html#aws-l174', './results.html#aws-l199',
      './results.html#aws-l200', './results.html#definition', './results.html#design', './results.html#plan', './results.html#build', './results.html#verify', './results.html#launch',
      './results.html#operate', './results.html#iterate', './results.html#aws-l704', './results.html#aws-l709', './results.html#aws-l684',
      './results.html#aws-l609', './results.html#aws-l605', './results.html#aws-l627',
      './results.html#aws-l546', './results.html#aws-l547', './results.html#aws-l551', './results.html#aws-l245',
      '../chapters/requirements.html#commitments',
      '../chapters/organization.html#responsibility']
  },
  {
    source: 'lookup/roles.md', label: '职责',
    title: '角色和贡献', excerpt: '谁能批准，谁要兑现',
    anchors: ['definition', ...Array.from({ length: 14 }, (_, i) => 'role-' + (i + 1))],
    references: ['./results.html#aws-l199', './results.html#practices', '../chapters/appointments.html#appointment']
  },
  {
    source: 'lookup/results.md', label: '成果',
    title: '实践和阶段成果', excerpt: '即使各方全签，出口仍可暂缓',
    anchors: ['practices', 'discovery', 'definition', 'design', 'plan', 'build', 'verify', 'launch', 'operate', 'iterate', ...stages.flatMap(stage => stage.lines.map(n => 'aws-l' + n))],
    references: ['../chapters/foundations.html#outcomes', '../chapters/service.html#notice',
      '../chapters/service.html#recovery', '../chapters/service.html#remedy', '../chapters/operation.html#decision']
  }
]

// 相同的链接文字和地址不能区分同篇的两次引证。按交稿所在节独立比对。
export const signOffSources = {
  'chapters/organization.md': ['role-signoff'],
  'chapters/requirements.md': ['reservations', 'design-entry']
}
