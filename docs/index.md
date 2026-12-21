# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

## 总纲　产品责任与专业研发 {#overview}

[全书目录](#contents)　·　[按阶段选章](#routes)　·　[按专业问题选读](#by-question)　·　[查专业术语](./lookup/terms.md#terms)　·　[辨明来源与用法](./lookup/sources.md#scope)　·　[逐页讲解](./talks/web.md#talk-web)　·　[打开完整 PDF](/team-development.pdf)

**初读请从[引言](./introduction.md#introduction)开始。** 回应很快，工作也分了出去，为什么还要反复协调、返工？先看共同的工作依据和专业分工怎样让合作持续下去，再试着判断一项建议值不值得做。第一篇从 [Discover](./development/discover.md#phase-discover) 开始。

已有产品的读者也可以直接从[Operate　排查服务偏差](./development/operate.md#phase-operate)读起，查清该修服务、补工作条件，还是[Iterate　重议产品方向](./development/iterate.md#basis-work-iterate)。

**按分工查阅。** 先看[全书关系图](#map)，再沿[专业之间的依赖](./development/fields.md#discipline-routes)看一项用户需要怎样影响设计、实现和运行。本书把能在给定范围内判断和行动的智能体称为 Agent。Agent Team（智能体团队）围绕共同结果分工，由成员实际承担相互依赖的职责。一个成员可以兼岗，多个会话也未必构成团队。

## 价值选择与实现条件 {#purpose}

软件产品开发要持续回答两类问题。一类关乎价值。产品要改善谁的处境，哪些利益值得投入，哪些承诺必须守住。另一类关乎实现。团队怎样辨明问题的成因，选择可行的设计，把它交到用户手里，并在条件改变后继续提供可靠的服务。

这两类判断会相互改变。一个看似值得投入的目标，可能建立在对用户的误解上。专业团队查明原因，负责这项选择的人就有理由重新评估方向。反过来，产品一旦向特定人群作出承诺，设计、验证和运行就都要能说明这群人实际得到什么。功能做完了，承诺仍可能落空。

起点可以只是一个想法。究竟谁遇到了困难，困难值不值得解决，是否需要开发产品，都可以是调查的结果。此时需要说清的是**本轮要弄清哪个疑点、获准查什么、能接触哪些人和资料、能花多少资源、风险到哪里必须停止，以及哪些决定仍由谁保留**。调查权限不清的部分先不行动。最终产品目标可以在研究中逐渐形成。

本书探讨的自主产品开发，指团队能够在获准的工作范围内自行组织专业判断，检验问题是否成立，形成和修正方案，实施已获准的改变，发现偏差时及时处置或请求有权者介入。团队能独立安排工作，其中一项活动仍可以[完全不用 Agent](./evolution/autonomy.md#activity-levels)。**自主是否有价值，取决于产品选择是否更合适、交付是否可靠，以及人能否减少日常协调而仍然掌握应由自己决定的事。**

### 产品责任与专业研发的分工 {#participants}

**Product Owner（产品负责人）** 承担一项持续的责任。要判断产品应当为谁改善什么，为此值得付出什么代价，还要看使用者最终有没有受益。**Human Owner（人类负责人）** 可以直接履行这项责任、组织团队，也可以请 **Personal Agent（个人智能体）** 只协助查证和分析。

本书重点探索双方怎样共同履责。Personal Agent 受任为 **Delegate（受托代表）** 时，可以在授权内澄清意图、比较选择、组织团队并跟进使用结果。Human Owner 提供关键背景，作出保留给本人的决定。具体事项由谁决定、谁答责，要看有效授权和实际分工。

**Product Agent Team（产品智能体团队）** 持续承担一款产品的专业研发。**Chief（团队负责人）** 决定如何组织求证和执行，对各项成果能否共同使用负责。**Worker（专业工作承担者）** 对具体交件及其专业依据负责。团队可以依据事实推翻投入建议，是否改变产品承诺则要看谁有权作决定。沿[十四种专业角色](./organization/team.md#aws-roles)可按贡献反查阶段工作。[跨阶段的职责与交接](./organization/responsibility.md#responsibility)可以查明同一项发现如何改变两侧的工作。

## 研发主线　从 Discover 到 Iterate {#routes}

**Product Development Life Cycle（产品开发生命周期，简称 PDLC）** 描述从发现机会到持续改进的研发工作。本书借用 [Amazon Web Services（AWS）产品团队样例的九阶段](./lookup/sources.md#sources-phases)。阶段把有共同目的的工作放在一起。顺读可以看出一个决定怎样为下一个决定提供依据。工作在日历上可以重叠，已有成果仍适用时可以沿用，任何一处反证都可能使团队回到上游。读者从中间进入，可先辨明手里已有的成果能支持什么。

**[Discover　机会与投入](./development/discover.md#phase-discover)**　结合用户处境、市场环境、已有选择和战略目标，判断问题是否值得解决。带着机会大小、风险、替代办法和[投入建议](./organization/owner.md#recommendation)，决定继续定义、暂缓或停止。

**[Define　要求与承诺](./development/define.md#phase-define)**　把选定的机会变成有范围、有代价、可以判断是否兑现的要求。明确商业安排、监管约束、成功尺度与[有效授权](./development/lifecycle.md#commitments)，使方案有取舍依据。

**[Design　方案与可建设性](./development/design.md#phase-design)**　把体验、业务规则、架构、数据、接口与防护设计放在一起检验。留下被采用的方案、放弃其他办法的理由和仍需解决的依赖，供工程团队安排建设。

**[Plan　工作与资源就绪](./development/plan.md#phase-plan)**　落实人、资金、环境、交付通路和测试条件，把设计分解成[有人能够承办](./organization/team.md#accepting-work)的改变。明确哪些工作可以开始，哪些还须补条件。

**[Build　可用的增量](./development/build.md#phase-build)**　实现、集成、评议和持续测试，让新旧能力共同工作。交出可辨认、能运行、能观察的候选，以及足以说明它实现了什么的依据。

**[Verify　开放准备与风险](./development/verify.md#phase-verify)**　在有代表性的条件下核实要求、用户任务、迁移、运行支持、合规与说明。把能支持的范围、缺陷和剩余风险交给有权决定开放的人。

**[Launch　实际开放与初期运行](./development/launch.md#phase-launch)**　执行[放行决定](./development/lifecycle.md#decision)，让目标用户取得服务，让支持与业务人员接住真实工作。用现场表现决定继续、限制或回退，向常态运行移交基线和遗留责任。

**[Operate　服务与持续价值](./development/operate.md#phase-operate)**　维持可靠、安全、合规的服务，处理用户困难与[未结事项](./evolution/service.md#outstanding)。把使用、留存、实际收益、成本和风险放在一起，为下一项投入提供证据。

**[Iterate　方向与下一轮机会](./development/iterate.md#phase-iterate)**　对照投入理由，解释实际结果与预期为何有差距。决定继续改进、转向、增加投入或有序停止，把已经学到的限制与仍待查明的问题交给下一轮发现。

### 按专业问题横读 {#by-question}

**准备开发一款新 Web 产品。** 先在 [Discover 比较投入与收益](./development/discover.md#investment-choice)，再在 [Define 说清怎样才算达到目标](./development/define.md#first-target)。选定方案后，从[一条承诺选用工程方法](./development/engineering.md#first-adoption)，看 [Chief 怎样分配专业判断](./organization/team.md#staffing)。产品开放后，沿[现场结果](./development/operate.md#service-evidence)回到[下一笔投入](./development/iterate.md#next-choice)。这样可以分别看清，工程方法能否用于新产品，团队能否用好它，用户最终得到了什么。

**沿专业关系读。** 一项[产品约定](./development/product.md#agreement)可以同时约束多个阶段。可以从[专业判断](./development/fields.md#disciplines)追到[岗位和权限](./organization/team.md#professional-posts)，再从现场反查[工程方法和岗位能力](./evolution/service.md#learning)。立项是一组与投入和授权有关的治理决定，可沿[产品、团队和临时项目](./development/product.md#initiation)追查效力。

**沿工程交接读。** 先按[专业问题选择实践](./development/engineering.md#practice-families)，再从[一项业务规则](./development/requirements.md#requirements-handoff)看架构和质量人员为何要改变工作，再看[同一项设计怎样交给建设与运行](./development/architecture.md#design-handoff)。如果用户仍然受阻，可从[运行后果](./development/delivery.md#engineering-feedback)反查应改要求、专业能力还是共用办法。

**从专业依据找答案。** 先看一个判断怎样从[输入错误](./development/fields.md#web-input)追到[完整任务](./development/fields.md#web-claim)，或从[规格改动](./development/requirements.md#spec-delta)追到[旧版兼容](./development/delivery.md#compatibility-window)。需要查原义时，再按[标准、方法、工具与示例](./lookup/sources.md#scope)选择资料。

**应用示例。** 想看同一件事在不同阶段怎样判断，可以从 [Discover 的会议室预订](./development/discover.md#booking-discover) 开始，展开示例，沿“下一例”读到 Iterate。也可以跳过这些教学推演，顺读各章。

**随书宣讲。** 打开[九阶段宣讲](./talks/web.md#talk-web)，从[开场](./talks/web.md#slide-01)、[九阶段关系](./talks/web.md#slide-03)和[两侧分工图](./talks/web.md#slide-05)出发，追问同一份依据在前后两项工作中能支持什么决定，发现解释不通的地方可以直接回到对应章节。

**从错误后果往回查。** 从[多扣的一笔订阅费](./evolution/service.md#correction)回到[专业意见怎样传递](./organization/responsibility.md#advice-transfer)，再看[自动操作何时需要暂停](./evolution/autonomy.md#adjustment)。这条读路可用来区分事实有误、传达失真和越权行动。

## 全书关系图 {#map}

**图解**　上方蓝框列出三种分工。Human Owner 直接组织或仅请 Personal Agent 辅助时，由本人把工作交给团队。采用委任安排时，Delegate 可以承担约定的组织工作。三种安排都保留团队独立提出异议的责任。图中实线表示工作依赖，虚线表示现场反馈。在探索中，Product Owner 提出想要了解的处境与可以调查的范围，专业团队带回不同解释及其依据。形成承诺后，双方还要查明哪些利益必须保护，哪些实现办法可以改变。团队能交付什么，同时受工程条件、专业能力和实际分工约束。权力来自具体任职和授权，箭头只标明彼此需要什么。

通用工程体系画在团队之外，表示建设与维护可以独立设置，服务多支团队。即使本团队也参与维护，提供一种办法、决定在本产品采用、在当前环境用出效果，仍然是三项判断。团队有责任把适用差异反馈给维护者。

沿右侧虚线逆向看，用户仍受阻时，既要问原来的产品选择是否有价值，也要查工程上是否兑现了承诺。前者可能改变目标和投入，后者可能改变方法、分工或正在运行的服务。两种纠正可以同时发生。

![Human Owner 可直接履责、接受有限辅助或委任 Delegate 共同履责。Product Owner 给出探索方向与边界，专业团队提出选项和反证。独立维护的工程体系可供团队选用，团队反馈差异，用户所得反馈给两侧。](./public/system.svg)

**从组织和工程关系回到主线。** 从[个人协作](./organization/collaboration.md#collaboration)辨认[最初的愿望](./organization/collaboration.md#intent)，看[产品责任](./organization/owner.md#owner)与[团队职责](./organization/team.md#team)怎样分开。再以[谁受益](./development/product.md#beneficiaries)和[旧承诺](./development/product.md#change)选择[适用方法](./development/engineering.md#practice)。到现场后可倒查[用户所得](./evolution/service.md#effects)与[三类证据](./organization/team.md#evidence)，判断是[换任](./organization/team.md#succession)、[跨产品复用](./development/engineering.md#transfer)还是[自主范围](./evolution/autonomy.md#autonomy)出现了问题。

## 目录与选读 {#contents}

- **导读**　[总纲与全书地图](#overview) · [引言　从一个想法到一次可靠的合作](./introduction.md#introduction)

- **第一篇　产品开发九阶段**　[Discover　发现值得投入的机会](./development/discover.md#phase-discover) · [Define　确定要兑现的产品承诺](./development/define.md#phase-define) · [Design　形成能够建设的方案](./development/design.md#phase-design) · [Plan　落实执行与服务条件](./development/plan.md#phase-plan) · [Build　交出能共同工作的增量](./development/build.md#phase-build) · [Verify　判断准备开放的范围](./development/verify.md#phase-verify) · [Launch　使用户取得服务并稳定初期运行](./development/launch.md#phase-launch) · [Operate　维持服务与持续价值](./development/operate.md#phase-operate) · [Iterate　用真实结果重议方向](./development/iterate.md#phase-iterate)
- **第二篇　产品责任与专业组织**　[Personal Agent 的协作设计](./organization/collaboration.md#collaboration) · [共同履责与主动提问](./organization/owner.md#owner) · [团队组织、十四种角色与独立判断](./organization/team.md#team) · [跨阶段的职责与交接](./organization/responsibility.md#responsibility)
- **第三篇　产品定义与开发体系**　[产品模型与有效约定](./development/product.md#product) · [通用工程体系与项目采用](./development/engineering.md#system) · [需求与规格](./development/requirements.md#requirements) · [架构与设计](./development/architecture.md#architecture) · [交付与运行](./development/delivery.md#delivery) · [生命周期与联合成果](./development/lifecycle.md#outcomes) · [跨阶段的专业判断](./development/fields.md#disciplines)
- **第四篇　持续履行与自主性**　[现场判断、纠偏与恢复](./evolution/service.md#service) · [自主范围与能力保持](./evolution/autonomy.md#autonomy) · [回归判断、发布建议与运行接管](./evolution/professional-autonomy.md#professional-autonomy)
- **结语**　[把工作托付出去以后](./conclusion.md#conclusion)
- **术语与出处**　[按领域查术语](./lookup/terms.md#terms) · [来源与取舍](./lookup/sources.md#scope)
- **宣讲附录**　[随书宣讲 · 从愿望到可用的 Web 产品](./talks/web.md#talk-web)

### 各篇之间的联系 {#connections}

**第一篇　产品开发九阶段**　从 [Discover](./development/discover.md#phase-discover) 开始顺读，或在[九阶段主线](./index.md#routes)中选择任一章。后面三篇分别沿组织、工程与持续履行的关系展开，解释同一项专业工作赖以成立的条件。

**第二篇　产品责任与专业组织**　[Personal Agent 的协作设计](./organization/collaboration.md#collaboration)按产品负责工作的实际需要说明直接组织、限定辅助与委任 Delegate 各自的条件。[共同履责与主动提问](./organization/owner.md#owner)解释怎样形成产品选择、保留异议并从使用需要确定交付形态。[团队组织与独立判断](./organization/team.md#team)说明专业责任怎样落实，为什么要分别研究工程体系、团队建设和持续研发。[跨阶段的职责与交接](./organization/responsibility.md#responsibility)沿一项判断追到有权决定的人、实际执行的岗位和换任后的未完责任。

**第三篇　产品定义与开发体系**　同一项承诺要经受多种专业检验。从[产品模型](./development/product.md#product)辨认受益人和有效要求，在[通用工程体系](./development/engineering.md#system)中区分哪些方法可以跨产品复用、本项目采用了什么、团队实际怎样履行。沿[需求与规格](./development/requirements.md#requirements)查应保护的对象，从[架构与设计](./development/architecture.md#architecture)辨认谁能提供保证，再到[交付与运行](./development/delivery.md#delivery)判断用户手里的组合和遗留责任。按[生命周期](./development/lifecycle.md#outcomes)看何时可以推进，按[专业领域](./development/fields.md#disciplines)看哪些早期假设会在实现和使用中被推翻。

**第四篇　持续履行与自主性**　实际开通以后，团队仍须确认哪些人得到了什么。[现场判断与恢复](./evolution/service.md#service)追到未完成的义务，[自主范围与能力保持](./evolution/autonomy.md#autonomy)据此判断何时可以放手、何时必须收回一部分工作。沿[回归判断、发布建议与运行接管](./evolution/professional-autonomy.md#professional-autonomy)回看同一岗位，分清哪些专业选择能交出，哪些现场后果还须人及时控制。

**结语**　[把工作托付出去以后](./conclusion.md#conclusion)回到引言中的困难，分辨哪一处需要重做设计，哪一处需要补足职责，哪一处要回到使用现场。

**查阅与讲解**　[领域术语](./lookup/terms.md#terms)连接不同章节对同一对象的解释。[来源与取舍](./lookup/sources.md#scope)区分规范、行业样例和本书设计。[随书宣讲](./talks/web.md#talk-web)提供逐页讲解、正文对照和[完整 PDF](/team-development.pdf)。
