# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

## 总纲　产品责任与专业研发 {#overview}

你把想法交给 Agent（智能体），很快就有了方案。等到团队动手，大家却又来问你，哪些要求不能改，出了问题谁来接手。怎样才能把日常协调交出去，又保留真正需要自己作的决定？

![从引言的两轮返工出发，沿九阶段看专业工作怎样接续，再从实际使用回看最初的选择。](./public/book-route.svg)

沿[研发九阶段](#routes)顺读，看看团队怎样把一个想法变成用户能用的产品。想弄清谁来接手、凭什么做决定，可以转到[组织与工程章节](#by-question)。[结语](./conclusion.md#conclusion)再回到开头的两轮返工，追问哪些做法能改变结果。

**开始阅读　[引言：能一起开头，怎样一起做完？](./introduction.md#introduction)**

## 价值选择与实现条件 {#purpose}

软件产品开发要持续回答两类问题。一类关乎价值。产品要改善谁的处境，哪些利益值得投入，哪些承诺必须守住。另一类关乎实现。团队怎样辨明问题的成因，选择可行的设计，把它交到用户手里，并在条件改变后继续提供可靠的服务。

这两类判断会相互改变。一个看似值得投入的目标，可能建立在对用户的误解上。专业团队查明原因，负责这项选择的人就有理由重新评估方向。反过来，产品一旦向特定人群作出承诺，设计、验证和运行就都要能说明这群人实际得到什么。功能做完了，承诺仍可能落空。

起点可以只是一个想法。究竟谁遇到了困难，困难值不值得解决，是否需要开发产品，都可以是调查的结果。此时需要说清的是**本轮要弄清哪个疑点、获准查什么、能接触哪些人和资料、能花多少资源、风险到哪里必须停止，以及哪些决定仍由谁保留**。调查权限不清的部分先不行动。最终产品目标可以在研究中逐渐形成。

本书探讨的自主产品开发，指团队能够在获准的工作范围内自行组织专业判断，检验问题是否成立，形成和修正方案，实施已获准的改变，发现偏差时及时处置或请求有权者介入。团队能独立安排工作，其中一项活动仍可以[完全不用 Agent](./evolution/autonomy.md#activity-levels)。**自主是否有价值，取决于产品选择是否更合适、交付是否可靠，以及人能否减少日常协调而仍然掌握应由自己决定的事。**

### 产品责任与专业研发的分工 {#participants}

**Product Owner（产品负责人）** 承担一项持续的责任。要判断产品应当为谁改善什么，为此值得付出什么代价，还要看使用者最终有没有受益。**Human Owner（人类负责人）** 可以直接履行这项责任、组织团队，也可以请 **Personal Agent（个人智能体）** 只协助查证和分析。

本书重点探索双方怎样共同履责。**Delegate（受托代表）是 Product Owner 一侧的岗位（Post）。** Personal Agent 受任后，可以在授权内澄清意图、比较选择、组织团队并跟进使用结果。Human Owner 提供关键背景，作出保留给本人的决定。多名成员也可以组成 Delegate 小组共同履责，分别约定谁对外代表、谁能决定什么、谁负责跟进。

**Agent Team（智能体团队）** 围绕共同结果分工。一名成员可以兼任多个岗位。反过来，即使开了多个会话，若没人承担相互依赖的职责，工作仍然组织不起来。

**Product Agent Team（产品智能体团队）** 持续承担一款产品的专业研发。**Chief（团队负责人）** 决定如何组织求证和执行，对各项成果能否共同使用负责。**Worker（专业工作承担者）** 对具体交件及其专业依据负责。团队可以依据事实推翻投入建议，是否改变产品承诺则要看谁有权作决定。[十四种专业角色](./organization/team.md#aws-roles)共同支撑九阶段的主要专业工作。团队按需设岗，每个阶段只调动所需专业力量。Delegate 不计入这十四种角色。[跨阶段的职责与交接](./organization/responsibility.md#responsibility)可以查明同一项发现如何改变两侧的工作。

想查具体分工，可以对照[全书关系图](#map)看双方交换哪些依据，或查[组织与岗位术语](./lookup/terms.md#terms-team)。

也可以[按专业问题横读](#by-question)，追查同一项判断由哪些人接手。

## 研发主线　从 Discover 到 Iterate {#routes}

**Product Development Life Cycle（产品开发生命周期，简称 PDLC）** 描述从发现机会到持续改进的研发工作。本书借用 [Amazon Web Services（AWS）产品团队样例的九阶段](./lookup/sources.md#sources-phases)。阶段把有共同目的的工作放在一起。顺读可以看出一个决定怎样为下一个决定提供依据。工作在日历上可以重叠，已有成果仍适用时可以沿用，任何一处反证都可能使团队回到上游。读到一半也可以从[生命周期目录](#part-development)选章，或查[阶段与成果的用语](./lookup/terms.md#terms-product)。

![实线标出各阶段使用的依据。教学示例中，取错版本可能需要改 Build，辨认不清可回 Design，默认应读哪一版还说不清则回 Define。](./public/pdlc-returns.svg)

**怎样读这张图？** 按编号读，Design 选定的方案交给 Plan 落实条件，Verify 提出的开放建议交给有权者决定，Launch 再按授权执行。反过来，创作者说“接不上昨天的工作”，单凭这句话还不知道该改哪里。虚线举出三种查明原因后的去向。若证据还不足，团队应保留不同解释，先查能分辨它们的事实。

**[Discover　机会与投入](./development/discover.md#phase-discover)**　结合用户处境、市场环境、已有选择和战略目标，判断问题是否值得解决。带着机会大小、风险、替代办法和[投入建议](./organization/owner.md#recommendation)，决定继续定义、暂缓或停止。

**[Define　要求与承诺](./development/define.md#phase-define)**　把选定的机会变成有范围、有代价、可以判断是否兑现的要求。明确商业安排、监管约束、成功尺度与[有效授权](./development/lifecycle.md#commitments)，使方案有取舍依据。

**[Design　方案与可建设性](./development/design.md#phase-design)**　把体验、业务规则、架构、数据、接口与防护设计放在一起检验。留下被采用的方案、放弃其他办法的理由和仍需解决的依赖，供工程团队安排建设。

**[Plan　工作与资源就绪](./development/plan.md#phase-plan)**　落实人、资金、环境、交付通路和测试条件，把设计分解成[有人能够承办](./organization/team.md#accepting-work)的改变。明确哪些工作可以开始，哪些还须补条件。

**[Build　可用的增量](./development/build.md#phase-build)**　实现、集成、评议和持续测试，让新旧能力共同工作。交出可辨认、能运行、能观察的候选，以及足以说明它实现了什么的依据。

**[Verify　开放准备与风险](./development/verify.md#phase-verify)**　在有代表性的条件下核实要求、用户任务、迁移、运行支持、合规与说明。把能支持的范围、缺陷和剩余风险交给有权决定开放的人。

**[Launch　实际开放与初期运行](./development/launch.md#phase-launch)**　执行[放行决定](./development/lifecycle.md#decision)，让目标用户取得服务，让支持与业务人员接住真实工作。团队根据现场表现提出继续、限制或回退的建议，在已有授权内执行，超出授权时交有权者决定。转入常态运行时要移交基线和未结责任。

**[Operate　服务与持续价值](./development/operate.md#phase-operate)**　维持可靠、安全、合规的服务，处理用户困难与[未结事项](./evolution/service.md#outstanding)。把使用、留存、实际收益、成本和风险放在一起，为下一项投入提供证据。

**[Iterate　方向与下一轮机会](./development/iterate.md#phase-iterate)**　对照投入理由，解释实际结果与预期为何有差距。决定继续改进、转向、增加投入或有序停止，把已经学到的限制与仍待查明的问题交给下一轮发现。

## 按专业问题横读 {#by-question}

可以从产品选择、责任交接、变更和实际使用四个角度查找相关章节。想按研发顺序读，可回到[九阶段的目的与结果](#routes)，也可以在[全书目录](#contents)按篇选章。

- **值得另做一款产品吗？** 先[比较投入和替代办法](./development/discover.md#investment-choice)，再查[产品、团队与临时项目各自的成立条件](./development/product.md#initiation)，把[预期成效](./development/define.md#first-target)与[现场结果](./development/operate.md#service-evidence)对照。
- **谁能接下这项工作？** 从[一条产品承诺](./development/engineering.md#first-adoption)确定[专业分工](./organization/team.md#staffing)。遇到分歧，沿[专业之间的依赖](./development/fields.md#discipline-routes)查到[有权作决定的人](./organization/responsibility.md#define-responsibility)。
- **条件变了，旧结果还能用吗？** 从[规格变化](./development/requirements.md#spec-delta)追到[新旧版本并存](./development/delivery.md#compatibility-window)。若已出现[多扣费用](./evolution/service.md#correction)，先限制影响，再查[哪次转达出了错](./organization/responsibility.md#advice-transfer)和[何时可以恢复](./evolution/autonomy.md#adjustment)。
- **用户仍然受阻，该改哪里？** 从[一次输入](./development/fields.md#web-input)追到[完整任务](./development/fields.md#web-claim)。对照[运行中的服务](./development/operate.md#phase-operate)，判断要[修复偏差还是重议方向](./development/iterate.md#next-choice)。

## 全书关系图 {#map}

**图解**　上方蓝框列出三种分工。Human Owner 直接组织或仅请 Personal Agent 辅助时，由本人把工作交给团队。采用委任安排时，Delegate 岗位可由一名成员或小组承担。下方绿色框内的 Chief 和 Worker 是团队的岗位安排，十四种专业角色说明各阶段需要哪些专业贡献。三种安排都保留团队独立提出异议的责任。图中实线表示工作依赖，虚线带回专业意见和现场结果。在探索中，Product Owner 提出想要了解的处境与可以调查的范围，专业团队带回不同解释及其依据。形成承诺后，双方还要查明哪些利益必须保护，哪些实现办法可以改变。团队能交付什么，同时受工程条件、专业能力和实际分工约束。权力来自具体任职和授权，箭头只标明彼此需要什么。

通用工程体系画在团队之外，表示建设与维护可以独立设置，服务多支团队。即使本团队也参与维护，提供一种办法、决定在本产品采用、在当前环境用出效果，仍然是三项判断。团队有责任把适用差异反馈给维护者。

沿底部黄框引出的两条虚线，从用户的实际处境往回看。用户仍受阻时，Product Owner 要问原来的产品选择是否有价值，Chief 要组织团队查明工程上是否兑现了承诺。产品一侧可能需要重议目标和投入。Chief 可以调整职责范围内的方法和分工，涉及运行服务的变更则由获授权者决定和执行。两种纠正可以同时发生。

![Human Owner 可直接履责、接受有限辅助或委任 Delegate 共同履责。Delegate 可以由小组承担。团队内部的 Chief 和 Worker 按需组织十四种专业角色的贡献。独立维护的工程体系可供团队选用，团队反馈差异，用户所得反馈给两侧。](./public/system.svg)

### 各主题之间的联系 {#connections}

假设换人后，团队再也查不清用户是否拿到了结果。沿[产品开发生命周期](#part-development)定位哪一步没有留下依据，从[产品责任与专业组织](#part-organization)查谁应当接手，再到[产品定义与开发体系](#part-engineering)查工程方法能否保留必要的信息。[持续履行与自主性](#part-service)接着讨论服务恢复以后，先前受阻的人是否还在等。补好其中一处，其他问题仍可能存在。

## 全书目录 {#contents}

[从两轮返工出发](./introduction.md#intro-foundation)，看清为什么能接着聊，还要让团队接着做。顺读时，沿产品开发生命周期从 Discover 读到 Iterate。查具体问题时，可以从组织、工程或持续履行进入，按小标题选章。另见[专题集](#specials)，可查阅后续专题的范围。

<!-- chapters:start -->

### 导读 {#part-opening}

#### 全书结构与协作起点 {#opening}

- [总纲与全书地图](#overview)
- [引言：能一起开头，怎样一起做完？](./introduction.md#introduction)

### 产品开发生命周期 {#part-development}

先看每个阶段要解决什么问题，结果交给谁。遇到反证，沿着依据去找[哪项工作需要重做](./development/verify.md#return-paths)，有时要越过好几个阶段。　[查术语 · 产品与阶段](./lookup/terms.md#terms-product)

[查看各阶段的目的与结果](#routes)。各章的“应用边界”用不同情形说明判断何时会改变。折叠的“应用示例”可跳过，也可从 [Discover 的会议室预订](./development/discover.md#booking-discover) 展开，沿“下一例”读到 Iterate。章末的 AWS 索引供查原始出处。

#### 从机会到方案 {#opportunity}

- [Discover　判断机会价值](./development/discover.md#phase-discover)
- [Define　明确产品承诺](./development/define.md#phase-define)
- [Design　形成可实施的方案](./development/design.md#phase-design)

#### 从计划到可交付结果 {#implementation}

- [Plan　落实执行与服务条件](./development/plan.md#phase-plan)
- [Build　交付可用增量](./development/build.md#phase-build)
- [Verify　核实开放条件](./development/verify.md#phase-verify)

#### 从开放到持续改进 {#improvement}

- [Launch　开放服务与初期稳定](./development/launch.md#phase-launch)
- [Operate　维持服务与价值](./development/operate.md#phase-operate)
- [Iterate　依据成效重议方向](./development/iterate.md#phase-iterate)

### 产品责任与专业组织 {#part-organization}

[概览：角色、岗位、任职与权限](./organization/team.md#posts-overview)　·　[详述：任职依据与兼岗限制](./organization/team.md#posts)　·　[产品责任与委任条件](./organization/owner.md#fit)

同一项承诺，谁可以改变它，谁要独立判断能否兑现？从个人与团队的分工，读到换人后谁接下未完的责任。　[查术语 · 组织与任职](./lookup/terms.md#terms-team)

#### 个人协作与产品决策 {#product-decisions}

- [Personal Agent 的协作设计](./organization/collaboration.md#collaboration)
- [共同履责与主动提问](./organization/owner.md#owner)

#### 团队分工与职责交接 {#team-roles}

- [团队组织与专业角色](./organization/team.md#team)
- [跨阶段的职责与交接](./organization/responsibility.md#responsibility)

### 产品定义与开发体系 {#part-engineering}

把承诺落实到有效要求、设计与可运行的产品。沿工程交接查明哪些做法能跨产品沿用，哪些证据必须重新取得。　[查术语 · 工程与运行](./lookup/terms.md#terms-practice)　[区分产品、团队与项目](./development/product.md#initiation)

#### 产品约定与工程基础 {#toc-engineering-basis}

- [产品模型与有效约定](./development/product.md#product)
- [通用工程体系与项目采用](./development/engineering.md#system)

#### 从需求到运行 {#engineering-practice}

- [需求与规格](./development/requirements.md#requirements)
- [架构与设计](./development/architecture.md#architecture)
- [交付与运行](./development/delivery.md#delivery)

#### 跨专业协同 {#joint-work}

- [生命周期与联合成果](./development/lifecycle.md#outcomes)
- [跨阶段的专业判断](./development/fields.md#disciplines)

### 持续履行与自主性 {#part-service}

当真实结果偏离预期，先看谁能保护用户，再看哪些工作可以继续委托，哪些需要人及时接管。　[查术语 · 自主与监督](./lookup/terms.md#terms-control)　[按具体活动判断自主程度](./evolution/autonomy.md#activity-levels)

#### 运行中的责任 {#service-obligations}

- [现场判断、纠偏与恢复](./evolution/service.md#service)

#### 自主工作的条件与边界 {#delegated-work}

- [自主范围与能力保持](./evolution/autonomy.md#autonomy)
- [回归判断、发布建议与运行接管](./evolution/professional-autonomy.md#professional-autonomy)

### 结语与查阅 {#reading-aids}

#### 协作成效回顾 {#closing}

- [把工作托付出去以后](./conclusion.md#conclusion)　回到最初的愿望，看看哪些选择让工作得以继续。

#### 术语与出处 {#references-guide}

- [按领域查术语](./lookup/terms.md#terms)　查英文名称、书中含义和容易混淆的概念。
- [来源与取舍](./lookup/sources.md#scope)　查原始依据、本书采用的部分和适用限制。

#### 随书宣讲 {#lecture}

- [从想法到实际使用](./talks/web.md#talk-web)　从两轮返工谈起，用创作工作台推演九阶段。逐页看投影与讲解，也可查十四种专业角色。
- [PDF 投影版](/team-development.pdf)　按页展示图示和要点，可用书签切换章节。

### 专题集 {#specials}

专题可独立选读。以下列出拟讨论的问题，正文尚未开放。

#### 工程基础 {#special-engineering}

- [通用工程体系与项目采用](./topics/engineering.md#topic-engineering)　区分通用方法、项目裁剪和业务授权，让团队知道什么可以沿用，什么要重新决定。
- [持久工作空间与证据治理](./topics/workspace.md#topic-workspace)　划分代码、工作项、决定、制品和经验的归属，使人员、环境或版本变化后仍能接续。

#### 团队建设 {#special-team}

- [Product Owner 与 Delegate](./topics/owner.md#topic-owner)　说明怎样从模糊意图形成产品判断，明确主动提问、代理责任和授权边界。
- [Product Agent Team 的组织与能力建设](./topics/team.md#topic-team)　说明怎样设置 Chief、Worker 等岗位，配置专业能力并保护独立判断。
- [PDLC 流程覆盖的 14 个专业角色](./topics/roles.md#topic-roles)　逐一解释专业角色的活动、成果及跨阶段交接，说明为何不必设置十四个岗位。

#### 开发实践 {#special-practice}

- [从产品约定、原型到实现](./topics/prototype.md#topic-prototype)　说明原型如何支持取舍、规格如何指导建设，避免体验选对却实现走样。
- [Web 软件产品的专业实践](./topics/web.md#topic-web)　从用户任务出发，说明交互、可访问性、兼容性、性能和运行条件如何影响产品承诺。
- [持续研发、运行接管与渐进自主](./topics/operations.md#topic-operations)　从服务表现决定改进方向，说明何时扩大委托、接管或收回责任。

<!-- chapters:end -->
