# 来源与取舍 {#scope}

> **本章要点**　标准说明适用要求，方法帮助组织判断，工具提供手段，样例展示一种安排。用到具体产品时，还要查哪些条件成立、谁有权采纳。

[标准与规范](#source-standards)解释哪些条件可以据以判断。[方法与实践](#source-practices)说明怎样形成意见。[技能包与工具](#source-tools)给出可检验的做法。[示例与行业应用](#source-examples)保留来源自己的分工和背景。按名称或资料类型查[专业资料索引](./references.md#professional-references)，按概念查[术语表](./terms.md#terms)。

例如，要查输入错误提示是否合格，先到[正文](../development/fields.md#access)分清用户遇到的障碍，再对照[无障碍条款](#source-standards)和[具体实现预期](#web-guidance)。要查一份就绪意见能不能用来放行，则从[使用和生产两种签认](../development/verify.md#basis-work-verify)读到[决定的实际作用](../development/launch.md#basis-work-launch)，需要时再找[原活动和原卡](#discipline-sources)。

这里的共同履责和团队分工是本书提出的设计。它不预设所有组织采用相同的岗位，也不预设采用后效果一定更好。

## 标准与规范　哪些条件有明确依据 {#source-standards}

查标准时先分清它规范的是词义、技术行为、符合性还是组织实践。标准有明确的适用范围，项目还要说明采用了什么。下列条目同时列出帮助理解原义的对照例。

[Web Content Accessibility Guidelines（WCAG）2.2 完整流程要求](https://www.w3.org/TR/WCAG22/#cc3) 规定，若页面属于完成一项任务所必经的流程，流程中的所有页面都须达到所声明的符合等级。实际使用者能否顺利办成此事，仍要另查。

[WCAG 2.2 的错误识别](https://www.w3.org/TR/WCAG22/#error-identification)和[状态消息](https://www.w3.org/TR/WCAG22/#status-messages)在[体验与质量](../development/fields.md#access)分别用于判断错误内容和技术可感知性。[WAI 表单提示教程](https://www.w3.org/WAI/tutorials/forms/notifications/)提供错误清单等实现思路，具体办法还要在目标环境验证。

[GOV.UK Service Standard 第 10 项](https://www.gov.uk/service-manual/service-standard/point-10-define-success-publish-performance-data)要求从线上和线下各渠道取得表现数据，用来判断服务是否解决问题。这里采用跨渠道核对的思路。该标准关于政府服务公开数据的要求不会据此成为所有产品的义务。

### 成员、岗位与可作的决定 {#responsibility-sources}

[W3C《The Organization Ontology》（组织本体，ORG）§2.2，2014 年推荐标准](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships)解释了为什么人离开后，岗位可以继续存在。按 [§5.3 的成员关系](https://www.w3.org/TR/vocab-org/#class-membership)，仅说明属于某组织可用 memberOf。若还要说明以何种角色、在什么期间参与，可以用 Membership 联系成员、组织和 [Role](https://www.w3.org/TR/vocab-org/#class-role)，其中 memberDuring 可选。成员在这里指参与者，原词表的 member 是从成员关系指向行动者的属性。读到 Agent 时也不能据此推定它指今天的软件智能体。

[Post 及其关系](https://www.w3.org/TR/vocab-org/#class-post)允许多位行动者担任同一岗位。holds 和 heldBy 分别从行动者和岗位指向对方。岗位通过 postIn 联系所在组织，通过 role 说明任职者所起的作用。成员关系的期间与某项特许的期间各有依据。本书将这一表达用于[专业分工](../organization/team.md#posts)，在[具体岗位的活动](../organization/responsibility.md#post-work)中另查任职依据、工作环境、独立性、权限和胜任证据，解释[为什么换任后有些责任接续，有些行动还不能做](../organization/responsibility.md#continuing-responsibility)。

[W3C《PROV-DM: The PROV Data Model》（来源数据模型）§5.3.4](https://www.w3.org/TR/prov-dm/#term-delegation)描述在特定活动中代表另一方行事，并保留委托方在结果上的部分责任。它有助于追问谁代表谁做了什么。哪项选择由人保留、哪些由 Delegate 承担，须查实际安排。本书提出一种分工。Personal Agent 受任为 Delegate 时，在 Product Owner 一侧组织协作。Chief 组织专业工作，Worker 承担具体判断和交件。

**同名角色的适用范围。** [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html#product-owner)要求一位 Product Owner 答责。AWS 样例的 [Product Owner](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md)负责待办顺序和下一步建设选择，[Product Sponsor](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-sponsor.md)掌握战略及资金方面的职责。把人的判断与智能体的工作结合起来，可以改善形成建议的过程，却不能自行合并这些权力。见[谁应当澄清，谁能决定](../organization/responsibility.md#discover-responsibility)。

对照 [AWS 示例角色的成果与签认](#sample-roles)，可以查到 AWS 样例把哪些成果交给 Product Owner。原卡的主责标记只能说明分工，谁有权批准还须查适用规则。

### 要求、代码评议与交付证据 {#sources-review}

[ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) 讨论需求工程的过程与信息内容。[ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) 给出产品质量模型，帮助说明和度量产品哪些性质。本书仅据两份公开摘要区分要求的表达与产品质量的评价，未据全文判定符合性。哪些旧行为仍须保护，要从[实际需要和产品承诺](../development/fields.md#review-requirements)判断。

GitHub 的 [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) 说明如何在合入前评论、批准或要求修改代码。[受保护分支的评议设置](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-pull-request-reviews-before-merging)区分差异变化后取消过时批准、要求最近一次可评议的推送由其他有权者批准等选项。判断具体 PR 能否合入，还要查该分支实际启用的规则。[预约服务中的 A、B 和 F17](../development/fields.md#change-evidence)都是教学假设。GitHub 的评议状态不能证明测试用了哪份制品，也不赋予生产环境的开放权限。

[W3C PROV-DM §5.2.2](https://www.w3.org/TR/prov-dm/#term-revision)把修订看作一种派生关系。来源关系不能确定谁有权读写。选读中[两次邀请各有期限](../development/fields.md#review-conflict)是该机构的业务约定。[WCAG 2.2 的焦点顺序](https://www.w3.org/TR/WCAG22/#focus-order)保护顺序导航中的意义与可操作性，不能替代端到端的纠错观察。

[RFC 9110 §13.1.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) 的 If-Match 用强比较核对目标资源的实体标签。它能帮助避免覆盖变化，不能替代[跨资源业务判断](../development/fields.md#review-implementation)。[RFC 9111 §5.2.2.5](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2.5) 对 no-store 的要求针对 HTTP 缓存，不能用它保证隐私或撤回已经分发的材料。[SFIA 9 的功能测试技能](https://sfia-online.org/en/sfia-9/skills/functional-testing)用于辨认从设计测试到解释结果的专业工作，不产生实际岗位或放行权。

## 方法与实践　怎样组织专业判断 {#source-practices}

研究论文解释现象或提出模型，手册和框架提供组织工作的办法。下面按正文中的决定放在一起对照。遇到重名，回到各自的原始对象和权限。

### 立项、责任和投入的不同依据 {#sources-initiation}

**需要和举措。** IIBA [The Business Analysis Standard §2.2](https://www.iiba.org/knowledgehub/the-business-analysis-standard/2-understanding-business-analysis/2-2-a-model-for-effective-analysis-baccm/) 中的 Business Analysis Core Concept Model（业务分析核心概念模型，BACCM）区分 Need（需要）与 Solution（解决办法）。同一项需要在不同情境下可以有不同解法。[BABOK 术语表的 Initiative](https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/glossary/) 可以指项目、项目群或一项行动。[立项判断](../development/product.md#initiative-project)据此保留日常改进的可能。是否临时组织独立工作，是本书结合责任、投入和结束条件所作的设计判断。

**专业活动。** SFIA 9 的 [Product management](https://sfia-online.org/en/sfia-9/skills/product-management)、[Business situation analysis](https://sfia-online.org/en/sfia-9/skills/business-situation-analysis) 和 [Requirements definition and management](https://sfia-online.org/en/sfia-9/skills/requirements-definition-and-management) 分别涉及产品持续发展、调查业务处境形成改进建议、管理贯穿交付与运行的要求。它们帮助拆解[立项前的专业能力](../organization/owner.md#professional-activity)。技能等级不会授予预算决定权。[ISO 9241-210:2019](https://www.iso.org/standard/77520.html) 的公开摘要说明以人为中心的设计贯穿交互系统生命周期。这里据此保留使用者的实际工作情境，未据全文作符合性判断。

**产品价值与项目授权。** [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html#product-owner) 规定，Product Owner 对产品价值最大化和有效管理 Product Backlog（产品待办列表）答责，包括制定并明确传达产品目标。工作可以委派，答责仍归一人。本书讨论人与 Personal Agent 如何共同完成这些工作。采用 Scrum 时，仍须能指出具体的答责者。

[PMI Lexicon of Project Management Terms 5.0](https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95#page=24) 第 21 页 Project Charter 条目（核到该条公开检索原文）用于区分谁签发、谁获权调动项目资源。不能由此反推任何名为章程的材料都有相同效力。

本书把初步调查与正式投入分开。[GOV.UK Service Manual 的发现阶段说明](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works)强调先理解用户处境、现有办法和现实限制，再决定是否继续。这里借鉴调查方法，未把英国政府服务的阶段安排当成产品开发通则。

[GOV.UK 的用户需要研究说明](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)将未经使用者研究支持的意见视为待验证的假设。[从发现到定义](../development/product.md#definition)据此把人的意图与现场需要分开。本书的 Delegate 分工和小组复核办法是设计建议。

[Scrum Guide 2020 的 Increment](https://scrumguides.org/scrum-guide.html#increment) 强调增量可用且与既有增量共同工作。一个 Sprint（固定长度的迭代）可以产生多个增量，评审前也可以交付。这里借其区分可用改变与时间安排。[NASA Product Transition §5.5](https://www.nasa.gov/reference/5-5-product-transition/) 讨论接收环境、支持条件及人员准备。软件服务中技术接收与支持接续的区分是本书的应用。

[AWS 的投入条件](#aws-choice)说明精简可省去哪些材料，[两个现场案例](#practice-examples)说明何时应重议方向。

### Personal Agent 的协作设计依据 {#sources-cooperation}

**主动介入。** Eric Horvitz 的 [Principles of Mixed-Initiative User Interfaces](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf)（CHI 1999，原则 2–8）把目标不确定性、打扰成本、行动后果和停止服务的能力放在一起讨论。[介入时机](../organization/collaboration.md#initiative)据此区别先少做一步和及时询问。论文中的界面研究不能证明长期代表岗位已经有效。

**长期纠正。** Saleema Amershi 等的 [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/)（CHI 2019，G1、G2、G9、G10、G17、G18）涉及说明能力和局限、纠错、疑义时收窄服务、整体控制与变化告知。[单次纠正和长期约定](../organization/collaboration.md#control)把这些交互原则用于产品协作。更改默认设置与取得代表权需要不同的依据。

**职责与监督。** [NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) 的 GOVERN 2.1、3.2 分别讨论 AI 风险工作的责任和沟通路径，以及人机分工和监督职责的区别。本书据此要求能说明谁可以介入、什么工作仍有人负责。[Delegate 与 Chief 的边界](../organization/owner.md#fit)是本书的岗位设计。

**简单办法的价值。** Anthropic [Building effective agents](https://www.anthropic.com/research/building-effective-agents) 中关于何时采用智能体的讨论，比较了明确任务下工作流的可预测性与灵活安排的成本。本书借用这种比较来考察[限定辅助是否已经足够](../organization/collaboration.md#arrangements)。技术实现分类不能直接决定由谁代表人。

**协作效果的证据限度。** Michelle Vaccaro、Abdullah Almaatouq 和 Thomas W. Malone 的 [When combinations of humans and AI are useful](https://www.nature.com/articles/s41562-024-02024-1)（2024，依据[作者摘要](https://pubmed.ncbi.nlm.nih.gov/39468277/)）综合比较人单独、AI 单独和组合的表现。在所纳入实验中，组合的平均表现低于两者中表现较好的一方，任务类型之间也有差异。这项结果提醒我们，增加智能体不会自然带来[协作收益](../organization/collaboration.md#benefit)。研究没有直接评估本书的长期组织模式，不能据此给三种职责安排排序。

### 原型与设计选择 {#prototype-source}

本书在 [Design](../development/design.md#prototype-handoff) 采用 [AWS 交互原型卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md) 的专业分工、试验内容与成果用途。其精简路径允许工程人员能更快用代码模拟界面时省去单独的交互原型。是否另作一份交件，与关键交互风险是否得到解释，仍要分别判断。

英国政府服务手册的 [Making prototypes](https://www.gov.uk/service-manual/design/making-prototypes) 说明草图和交互式代码都能用于探索设计，原型代码也有不同于生产服务的使用条件。[Design](../development/design.md#prototype-purpose) 借此说明怎样按要解决的疑问选择表现方式。改期情境为本书假设，手册针对政府服务的阶段要求不作为所有团队的统一规定。

### 工程体系与专业判断的依据 {#engineering-basis}

[引言](../introduction.md#intro-cooperation)用 [DORA 2025 年研究](https://dora.dev/research/2025/dora-report/)讨论组织条件对 AI 辅助研发的影响，并借 [Google SRE 的事故复盘方法](https://sre.google/sre-book/postmortem-culture/)区分影响与促成条件。另可参看[复盘实践](https://sre.google/workbook/postmortem-culture/)。运行事故与新产品开发的困难各有成因，组织层面的研究也无法确定某一项决定为何出错。

**从共用做法到项目采用**

本书采用了 NASA《系统工程手册》中四节有关技术管理的方法。

- **[§6.1 技术策划](https://www.nasa.gov/reference/6-1-technical-planning/)** 讨论结合项目条件裁剪工程工作。
- **[§6.2 需求管理](https://www.nasa.gov/reference/6-2-requirements-management/)** 强调双向追溯与基线变更。
- **[§6.3 接口管理](https://www.nasa.gov/reference/6-3-interface-management/)** 讨论分工后仍须保持的接口兼容。
- **[§6.5 配置管理](https://www.nasa.gov/reference/6-5-configuration-management/)** 区分标识、变化控制、状态记录与核实。

本书借这些关系说明[为什么工程能力需要持续维护](../development/engineering.md#engineering-layers)。共用体系、项目采用与一次实践的分层是本书的组织办法，不引入该机构的项目审批程序。

**需求工程。** [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) 与 [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) 分别作为需求过程与信息、产品质量模型的范围参照。这里只作公开摘要层面的说明。[四类规格](../development/requirements.md#specification-views)用业务、相关方、系统与软件四个对象说明分工。临时责任、业务例外与验收条件均为本书举例，不把表格当成标准规定的交件清单。AWS 样例的[可测试接受条件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md)和[追溯矩阵](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md)给出了 Define 的实际工作内容，[设计阶段更新的对应关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md)说明这些联系为何要随方案维护。追溯可以发现遗漏，不能自行证明某个判断正确。

**用 arc42 表达架构**

- **[§3 上下文](https://docs.arc42.org/section-3/)** 区分业务交换与技术通道。
- **[§6 运行视图](https://docs.arc42.org/section-6/)** 通过具体过程解释协作和失败。
- **[§9 决策](https://docs.arc42.org/section-9/)** 保留可回查的选择。
- **[§10 质量场景](https://docs.arc42.org/section-10/)** 使质量要求可判断。

本书把这些方法用于[设计到建设的交接](../development/architecture.md#design-handoff)。AWS 样例另列了[架构说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md)与[根据设计调整的测试方案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md)。arc42 提供表达方法，AWS 样例展示专业活动与产出。外部决定何时生效要依靠业务依据，架构图不能规定外方权力。

### 工程交接与效果归因 {#sources-practice}

**团队判断。** Anthropic 的 [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) 区分执行评测的设施和让智能体实际工作的环境。评测观察到的是模型与工作环境共同产生的表现。本书进一步区分[首次交件、他人帮助和最后结果](../organization/team.md#performance)，用来判断哪些工作还需支持。这种判断不自行产生岗位授权。

**运行交接。** AWS 固定样例的 [Steady-state operating handoff](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md) 把各领域有负责人、日常安排已运行及项目收尾等列为完成条件。Google 的 [Managing Incidents](https://sre.google/sre-book/managing-incidents/) 另强调事件指挥交接双方明确确认并告知参与者。前者关乎常态责任，后者关乎异常期间谁在指挥。[换任判断](../organization/team.md#succession)借鉴两者，另查接手方有无实际处置能力。两种安排没有相互替代。

**发布与复用。** Google 的 [Canarying Releases](https://sre.google/workbook/canarying-releases/) 指出基础设施差异和共同故障都可能干扰观察。[受控开放](../development/fields.md#canary)把它用于说明何时不能从两组数据推断因果。AWS 的 [Lessons learned repository](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) 强调保留情境、建议和可检索的经验。本书再以[另一产品的实际采用](../topics/engineering/assets.md#independent-adoption)检验方法的迁移价值。

### 自主承担与人的职责 {#autonomy-sources}

**任务由谁完成。** [SAE J3016_202609](https://doi.org/10.4271/J3016_202609) 的[出版方登记摘要](https://api.crossref.org/works/10.4271/J3016_202609)针对道路车辆，按实际启用的功能和各方对动态驾驶任务及后备处置的预期分工讨论自动化。摘要区分持续监督、在限定条件下接到提醒后需人干预、无需人即时介入即可减轻风险等情形，并说明简述不能替代正文定义。这里只读公开摘要，借用对功能、运行条件和后备处置的追问。软件的错误结果会被复制到别处，停掉原程序也可能来不及。因此本书要在[下游取用处核实影响](../evolution/professional-autonomy.md#takeover-window)。[五种分工](../evolution/autonomy.md#activity-levels)由本书提出，L 编号与驾驶等级无换算关系。

**判断与操作分开。** Parasuraman、Sheridan 与 Wickens（2000）在 [A Model for Types and Levels of Human Interaction with Automation](https://pubmed.ncbi.nlm.nih.gov/11760769/) 的摘要里区分信息获取、信息分析、决定与行动选择、行动实施，指出同一系统对各项功能可采取不同程度的自动化，人的协调负担也可能改变。[相同操作权限下的两种发布建议](../evolution/professional-autonomy.md#release-advice)据此拆开判断与执行。监督、事故责任和具体档位是本书另行处理的问题。

**采用与工作表现。** [AWS 样例的成熟度模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-model.md)将单项工作的人机分配与生命周期覆盖分开。其 L0 至 L3 依次关注不用 AI、起草与人定稿、成品由人复核、常规流程自主和例外升级。本书另问人是否仍须主动发现偏差、出了问题能否及时限制后果。同名数字不能互换。Anthropic 的 [Measuring AI Agent Autonomy in Practice](https://www.anthropic.com/research/measuring-agent-autonomy) 观察到有经验的 Claude Code 用户更常使用自动批准，也更常中断。该观察提醒我们分辨批准与监督，不能据它推定本产品的分工或因果效果。

**责任与退出。** [SFIA 9 职责层级](https://sfia-online.org/en/sfia-9/responsibilities)用于描述专业工作的责任要求。这里仅借它辨认岗位要求与具体能力，未把职业等级移植给 Agent。[NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) 的 GOVERN 2.1 涉及风险职责和沟通路径，MANAGE 2.4 涉及替代、脱离或停用不符合预期的系统，MANAGE 4.1 涉及部署后监测、干预、事件响应与恢复。本书把这些问题落实到[退出和恢复](../evolution/professional-autonomy.md#incident-duty)，具体人员、时间和允许的后果仍要在产品环境中确定。

### 共同理解、访谈与决策分析 {#communication-and-choice}

[Clark 与 Brennan 的研究](https://web.stanford.edu/~clark/1990s/Clark%2C%20H.H.%20_%20Brennan%2C%20S.E.%20_Grounding%20in%20communication_%201991.pdf)讨论人际沟通中建立共同理解的条件。本书用来解释[协作双方付出的共同成本](../topics/personal-agent.md#shared-understanding)，没有据此推断智能体具备人的心智。[IREB 的需求获取手册](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf)与[GOV.UK 的深度访谈指南](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews)帮助区分何时开放追问、何时确认明确范围。访谈能提供经历，改变服务范围仍需有效决定。

[Design Council 的双钻方法](https://www.designcouncil.org.uk/resources/framework-for-innovation/)说明研究中可以重定问题。[NASA 决策分析](https://www.nasa.gov/reference/6-8-decision-analysis/)提供比较准则、方案和不确定性的方法。本书将两者用于[产品选择](../topics/owner.md#decision-analysis)，保留本书的生命周期和具体产品的权责安排。

## 技能包与工具　哪些做法可以复用 {#source-tools}

一项实践可以有多种实现。选用某个工具时，先查它对什么输入产生什么结果，再看哪种错误仍会漏过。

### 方法、工具和决定记录 {#engineering-methods}

- OMG [Essence 1.2](https://www.omg.org/spec/Essence/1.2/PDF)：共同内核及专业实践的组合目的、关联和充分性；用于专业方法的设计，不声称全书采用其形式模型或阶段定义。
- OMG [SPEM 2.0](https://www.omg.org/spec/SPEM/2.0/PDF/) §14.2：从方法知识库选择具体使用范围以及独立导出所需依赖；用于理解工程知识及可采用资产的组织，具体产品的采用授权仍需另有依据。

下列材料各支持一种较窄的判断。共用工程体系要说明采用哪种保障、容许怎样替代、哪些结果另需证明。取用一种方法，并不要求团队采用它原来的宿主或工具。

- [OpenSpec 的规格同步说明](https://github.com/Fission-AI/OpenSpec/blob/288182470c89874d098609396b98ce129ff4d4ab/docs/commands.md#L456-L475)说明差异可以合入主规格，归档与同步可以分开。本书据此分辨[提案、规格修订和实际效力](../development/requirements.md#spec-delta)。工具完成同步不会改变一笔已受理事项的适用规则。
- [Cursor 原版 PSTACK 中的验证原则](https://github.com/cursor/plugins/blob/d457567332aa6989e753ea289f30ea2bfbc80bc0/pstack/skills/poteto-mode/SKILL.md#L64-L68)要求检查实际交付的制品，用观察到的结果说明它是否符合预期。书中把这个要求延伸到[受检组合和实际入口](../development/engineering.md#practice-proof)，具体采用什么证据由本地要求决定。
- [Superpowers 的完成前验证](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md)强调以当下取得的实际结果支撑完成声明。执行者能证明自己做过什么，与[独立判断及独立来源](../organization/team.md#evidence)是不同要求。
- DeepSeek Harness 的 [Agent Notes 说明](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/README.zh.md)与[维护要求](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/AGENTS.md)给出[工程决定与取舍理由](../topics/decisions.md#agent-notes)的组织实例。

- [DeepSeek Harness（DSH）的一次 Agent Notes 修订](https://github.com/deepseek-ai/deepseek-harness/commit/ba452cf919061c5869deb6ab7e8816928e9dace5)把提案、接受条件和风险的叙述改为实际决定、验证和影响。这里引用一次具体变动，说明[怎样保留工程选择的来由](../development/engineering.md#records)。原件不能证明其他项目采用了这套写法，记录本身也不能让一项决定生效。

- [DSH 固定版记录规则](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/README.zh.md)及[三项选择与一项否决的原件](../topics/decisions.md#dsh-evidence)说明何时保留取舍、如何记录后继决定。项目选择是否采用相同办法时，可对照[AWS 的 ADR 指南](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html)。
- [Superpowers 的分工示例](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)适用于可分解的实现计划，区分符合规格、代码质量与整体复核。本书从[复核者用了哪一版要求](../development/engineering.md#practice-proof)判断这些意见能否合用。没有据此指定团队规模。
- DSH 的[活跃记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/AGENTS.md)区分部分与完全替代，[已实现记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/AGENTS.md)把更新实现事实与反转决定分开。本书据此讨论[当前依据与历史决定](../development/engineering.md#decision-maintenance)。档案保留规则由采用者按实际义务决定。

### Web 的具体做法与适用边界 {#web-guidance}

Google Chrome 的 [Modern Web Guidance 作者库](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md)把技术建议与可观察的预期分开。在[固定修订的指南目录](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd/guides)里，作者用 `guide.md` 说明做法，用 `demo.html` 演示一种实现，再用 `expectations.md` 写明应当观察到的行为。上游评估人员在样例应用中对照修改前后的表现，[校准评估程序](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/docs/CONTEXT.md#L63-L111)，看它能否识别这些差异。

**Agent 读到什么，团队还要决定什么？** 按[作者库的分发说明](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/AGENTS.md#L1-L5)，编程 Agent 在运行时检索某一条指导，只取得 `guide.md`。演示、预期清单和评估用的目标工程不会随同返回。即使上游评估通过，项目团队仍要根据目标用户的任务、支持的浏览器和产品承诺，决定采用哪些做法。

例如，聊天框约定按回车发送，用户用输入法按回车确认选字时，只确认选字，不应发送消息。多行意见框也要防止误发，但选字结束后，用户可能还要按回车换行。团队可以保留选字保护，把提交交给按钮，再用[实际输入法和目标浏览器](../development/fields.md#web-input)核对选字、换行和提交各自的结果。

下表从同一修订中选取六类使用风险，另以对话框比较修订前后的差异。每一项预期只能说明相应做法应当怎样表现，不能据此断定整个产品合格或整套技能有效。

| 指南与对应预期 | 借鉴内容与限度 |
|---|---|
| [交互反馈](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/user-experience/natural-interactions/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/user-experience/natural-interactions/expectations.md) | 区分悬停、按下、焦点与减少动态效果。操作提示不证明业务完成。[看正文](../development/fields.md#web-interaction) |
| [页面布局](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/css/css-layout/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/css/css-layout/expectations.md) | 依据一维或二维关系安排信息。页面能放下内容仍可能使动作指错对象。[看正文](../development/fields.md#web-interaction) |
| [拆分长任务](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/performance/break-up-long-tasks/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/performance/break-up-long-tasks/expectations.md) | 区分阻塞主线程与等待服务。把长计算分段仍要保护结果归属。[看正文](../development/fields.md#web-response) |
| [输入法与回车](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/expectations.md) | 区分选字、换行和提交，依任务选择快捷键。[看正文](../development/fields.md#web-input) |
| [错误提示](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/accessibility/accessible-error-announcement/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/accessibility/accessible-error-announcement/expectations.md) | 关注字段状态、纠正后再次出错和焦点。对照 WCAG 另判适用要求。[看正文](../development/fields.md#web-input) |
| [设备内摘要](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/built-in-ai/summarizer/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/built-in-ai/summarizer/expectations.md) | 关注可用状态、下载和替代路径。另查内容适用性与资料权限。[看正文](../development/fields.md#web-response) |
| [对话框](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-components/dialog/guide.md) · [预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-components/dialog/expectations.md) | 比较滚动、退出和焦点归还。回到真实工作看关闭后能否继续。[看正文](../development/fields.md#web-claim) |

**版本差异。** 对话框的[较早预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/2dec81681c6730166f45a76ed27c0b202c148cf1/guides/ui-components/dialog/expectations.md)直接检查模态框打开后背景是否随滚动移动。上表修订对这项检查附加浏览器支持条件，特指不可滚动容器上的滚动传递控制。项目能否接受背景移动仍取决于操作后要保住什么。原始指导、分发给工具的版本和产品真正采用的做法要分别辨认。

**兼容性。** [WebDX 社区的 Baseline](https://web-platform-dx.github.io/baseline/)按核心浏览器说明一项特性的可用程度。这里用它选择[需要替代路径的行为](../development/fields.md#web-work)。机构锁定的旧版本、键盘、输入法和辅助技术组合都需要补充实际证据。

## 示例与行业应用　如何读原始分工 {#source-examples}

样例有自己的商业假设、角色命名与精简条件。读者可以先沿本书的专业解释作出判断，再按下面的固定版本核对。

### 研发主线与专业分工 {#sources-phases}

AWS Samples 的 [AI-PDLC 九阶段总表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)和各阶段说明给出了研发目的、工作分配与上下游。本书固定[源树 55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)，采用它组织[生命周期](../development/lifecycle.md#phases)。它以商业软件为重要背景。内部服务可改用持续成本、覆盖及真实收益来检验投入。组织实际授予谁资金使用权或发布权须查本地依据。

[发现机会](../development/discover.md#basis-work-discover) → [定义承诺](../development/define.md#basis-work-define) → [选择设计](../development/design.md#basis-work-design) → [安排资源](../development/plan.md#basis-work-plan) → [建设增量](../development/build.md#basis-work-build) → [核查就绪](../development/verify.md#basis-work-verify) → [开放服务](../development/launch.md#basis-work-launch) → [维持运行](../development/operate.md#basis-work-operate) → [修订投入](../development/iterate.md#basis-work-iterate)。各章末的[成果与活动](../development/lifecycle.md#result-relations)从专业判断回到原始阶段说明、活动总表和单项卡片。

**从投入到可建设性。** [发现阶段的出口决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md)要说明是否值得进入详细定义。[可测试的接受条件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md)让业务分析人员把目标化成可分辨的结果。架构人员的[架构说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md)、[数据模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md)要和设计人员的[可访问性设计报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md)共同支撑实现。谁能签署章程、何时需要它，另沿[投入与授权](./sources.md#sources-initiation)查证。

**从可实施到实际服务。** QA/Tester 在[测试计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md)中安排观察条件，在[回归结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)中说明哪些行为得以保持。其间 Build 仍可能需要业务分析人员[澄清要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md)。开放后的[现场支持](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md)和[事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)能使支持与可靠性岗位发现此前未知的依赖。[架构路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md)把这些发现用于后续选择。这些是专业贡献的例子，组织内如何[设置岗位与任职](../organization/team.md#professional-posts)另有依据。

### 九阶段索引与正文的采用范围 {#discipline-sources}

[固定流程总表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md)是查对本书索引的依据。**书内收录的是九阶段全部 286 项活动与成果的对应关系**，分别归在 233 项工作产物（Artifact）和 53 项结果（Outcome）下。各阶段章末按活动列出参与角色，点击成果名可读书内中文详情。也可以从[角色的跨阶段工作](../topics/roles/overview.md#role-overviews)或[专业实践](../development/practices.md#practices)查到同一份详情。总表列出一项活动涉及的角色，先后次序不能用来推断谁负主责。第 199 行写的是各专业共同参与。索引把原表简写的 Customer Support、Project Manager 和 QA/Tester 对应到书内各自的完整角色名。各表末列的“原卡”与行号分别通往英文原件和流程表原行。索引范围不含仓库的全部文件，也不表示正文逐条采用了原卡的要求。

**在书内追一项决定。** [Verify](../development/verify.md#basis-work-verify) [第 499 行](../topics/roles/verify.md#aws-l499)是项目经理定期汇集准备状态。[Launch](../development/launch.md#basis-work-launch) [第 546 行](../topics/roles/launch.md#aws-l546)组织作决定所需的材料，[第 547 行](../topics/roles/launch.md#aws-l547)才由有权者决定是否开放。试用反馈良好，值守人员却无法辨别一笔中断的操作有没有生效，报告完全可以如实编完。此时缺的是接管条件，改报告的措辞无助于开放。书中据此拆开了专业意见、放行决定和现场执行。即使当地把材料和决定记在同一页，这几个判断仍然成立。

查阅 AWS 原卡时，以下字段有助于理解工作的起止条件。

- **Definition of Done** 给出单项完成条件。
- **Entry criteria** 列出开始工作所需的前提。
- **Exit signal** 说明如何从事实辨认工作以何种方式结束，可能包括延后或取消。

原卡中的 **Accelerated MVP** 给出精简开发最小可行产品时的处理建议。选用前要查清这些简化做法所依赖的条件在当前产品中能否成立。样例把发布决定所用的资料包也归为 Outcome。读者仍须另查有权者是否已经作出决定、决定是否已经实施。

**采用范围。** 本书保留九阶段的目的和专业依赖。各章先说明如何形成和使用判断，再说明商业背景、可调整的安排与受托边界。这里的 Personal Agent 与团队分工、内部服务取舍、预约服务修复示例和退回条件是本书的设计分析。样例的会议节奏、材料件数、签认安排和商业假设不直接成为其他组织的规则。以下专业来源分别补足具体判断。

### 隐私评估的两种依据 {#privacy-basis}

AWS 的[隐私影响评估卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md)对精简开发仍保留处理个人数据时的评估工作。[爱尔兰数据保护委员会的 DPIA 指引](https://www.dataprotection.ie/en/organisations/know-your-obligations/data-protection-impact-assessments)解释欧盟通用数据保护条例下的触发条件、处理前评估、控制者责任、必要性、相称性与无法缓解高风险时的事先咨询。[用途改变](../development/define.md#privacy-scope)用前者组织工程工作，用后者辨认特定制度下的义务。评分方案是本书假设，并未据此断定某个真实项目的法律结论。

### 风险意见与执行决定 {#release-basis}

同一 AWS 修订的[生产就绪签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)、[合规判断](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md)、[已知问题与风险接受](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md)各有判断对象。[开放决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md)可以是同意、不同意或附条件同意。再查实际是执行、延后还是取消。附条件同意本身不能证明条件已经满足或用户已经取得服务。[分批放行](../development/verify.md#release-boundary)借此区分专业意见和实际执行，具体的时限、替代路径和退回条件来自所设产品情境。样例给出的签认安排不能授予本地项目人员权限。

### 精简工作与投入的区别 {#aws-choice}

**AWS AI-PDLC 固定样例。** 以下对应同一修订，合读才能解释[不同承诺为何分开](../development/lifecycle.md#commitments)。

- Discover 的 [Vision statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md) 形成方向，[Approved budget & investment commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md) 记录初始投入范围和重议条件。前者不能充作后者。
- Define 的 [Approved business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md) 确定衡量投入的依据，[Signed product charter](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md) 明确参与者、范围和决策权。该样例允许在特定加速条件下省略签署产品章程的产物。本地是否能省，仍由实际采用的规则决定。
- Plan 分别给出[人员与资源承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md)、[已经配置的环境](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md)和[具备交付条件的工作项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md)。本书进一步追问当前岗位能否实际取得所需条件。三个阶段的样例与 PMI 的项目授权定义服务于不同判断，不能相加成为固定的审批顺序。

### AWS 的工作流选择与组织评估 {#aws-maturity}

[工作流成熟度模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-model.md)用两个方向选择下一步。纵向看人完成、智能体起草、人审成品或例外介入，横向看涉及单一角色、一个阶段、跨阶段或全生命周期。这套 L0–L3 的用途是选择要尝试的协作范围。本书的五种分工还要查谁监测偏差、谁能及时限制后果，因此不能与 AWS 的 L0–L3 按数字换算。

[采用评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-assessment.md)则描述现状。Automation lens 按阶段看有多少活动得到辅助或自主执行，可以按一个角色或整体观察。Readiness lens 考察组织在五个方面的准备，不能从某个角色的参与率推出。两者用了相同的标签，分母和证据却不同。[原表第 83–93 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-assessment.md#L83-L93)将比例与典型表现并列。书中用[八项起草的反例](../evolution/autonomy.md#coverage-depth)说明为何要把两项一起报告，实际效果仍需查质量、耗时和补救成本。

### 十四种角色的原始依据 {#role-cards}

[按专业责任查阅书内解释](../organization/team.md#aws-roles)。下列链接指向同一次修订的角色卡，书内保留各卡所列的阶段贡献，重组交接关系，另以本书的岗位与授权模型分析。卡中的智能体协作安排仅适用于该示例。核具体成果时还应看阶段章末的活动索引和对应成果卡。

[Product Sponsor](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-sponsor.md) · [Product Owner](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md) · [Business Analyst](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md) · [Sales & Marketing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/sales-marketing.md)

[UI/UX Designer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/ui-ux-designer.md) · [Architect](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md) · [Security & Compliance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md) · [Developer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md)

[Project Manager (Delivery)](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/project-manager.md) · [QA / Tester](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md) · [Release Manager](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md)

[Site Reliability Engineer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md) · [Technical Writer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/technical-writer.md) · [Customer Support / Success](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/customer-support.md)

**从角色卡反查会有遗漏。** 固定总表第 402 行列出最小可行产品（MVP）的交付。[MVP 成果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)明确由开发人员主责、Product Owner 参与，但同版开发人员的角色卡没有单列这项成果。因此查阶段责任要对照[构建章的索引](../development/build.md#basis-build)，不能用角色卡里没写这一条来免除交付责任。另有跨专业共同确认的成果，保留共同分工，不人为指定单一角色。

### 专业主责与签认的来源 {#sample-roles}

**成果主责与批准权。** AWS 将[已批准的要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md)列在业务分析人员名下。形成这份成果需要推动评议并取得相应认可。[业务分析角色卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md)中的智能体协作示例也明确排除代为批准。原卡给轻量路径另列了由 Product Owner 接受待办的做法。书中保留“谁使要求可以交用”与“谁使要求生效”的区别，具体以采用条件为准。

**专业贡献与智能体可独立承担的部分。** [QA / Tester](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md) 的智能体示例允许在范围内持续提供回归结果，对用户验收只汇集证据，签认由人承担。[生产就绪签认原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)的完整做法要求站点可靠性工程师、发布经理及架构师签认，轻量路径另有简化。[Release Manager](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md) 的智能体示例则不签这一项，也不能自行决定影响客户的回退。岗位需要的专业贡献和允许智能体代行的部分可以不同。参见[从意见到行动](../organization/responsibility.md#release-responsibility)。

[AWS 样例中的 Regression Test Results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md) 明确要求在确切候选上运行完整回归集。见[什么时候方法也受约束](../development/engineering.md#method-choice)。按影响范围选测是用来比较的另一种约定。

**交付与运行。** AWS 的[部署方案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md)和[开关计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md)在 Plan 就要求考虑真实开放。[迁移演练验证](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md)对涉及迁移的轻量产品仍有要求，无迁移时可跳过。[继续或回退的决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md)使用发布中的信号。[常态运行移交](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md)与[架构路线更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md)分别把结果交给今天的维护和下一轮演进。[Google SRE 第 4 章](https://sre.google/sre-book/service-level-objectives/)区分服务指标与目标，[工作簿第 16 章](https://sre.google/workbook/canarying-releases/)讨论小范围发布时怎样选择观察范围和比较条件。[积压清空与守时的推算](../development/delivery.md#recovery-capacity)是本书给定假设下的算例。实际容量和时限须在具体服务上取得。

- **机会与市场。** 美国小企业管理局的[市场研究和竞争分析](https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis)从需求、规模、可达人群、市场饱和度和现有价格看机会。[Discover](../development/discover.md#phase-discover)借用这些问题，内部服务另查实际替代渠道与负担。
- **数据使用与风险。** 法国数据保护机构 CNIL 的[隐私影响评估说明](https://www.cnil.fr/en/privacy-impact-assessment-pia)指出，在其说明的适用框架下，处理活动可能对自然人的权利和自由造成高风险时，控制者须评估影响。[Define](../development/define.md#phase-define)用它区分资料清点、评估义务与风险判断，不据此断定所有产品适用同一法律。
- **工程选择。** NASA《系统工程手册》[§4.4](https://www.nasa.gov/reference/4-4-design-solution-definition/)讨论如何从要求形成备选设计并确定适用方案。[§5.3](https://www.nasa.gov/reference/5-3-product-verification/) 与 [§5.4](https://www.nasa.gov/reference/5-4-product-validation/) 分别看符合规格和在预期使用环境满足相关方需要。[Design](../development/design.md#phase-design)与 [Verify](../development/verify.md#phase-verify)借用这些区分，项目治理不照搬。
- **服务与交付。** Google SRE 的[服务水平目标](https://sre.google/sre-book/service-level-objectives/)区分实际观察的指标与期望达到的水平，[可靠发布](https://sre.google/sre-book/reliable-product-launches/)讨论按发布风险协调工程准备。它们分别用于 [Plan](../development/plan.md#phase-plan) 和 [Launch](../development/launch.md#phase-launch)。具体目标值、停止条件和授权由本地决定。
- **软件防护。** NIST [SP 800-218，SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)建议将安全开发实践融入已有生命周期。[Build](../development/build.md#phase-build)据此将防护工作放在日常实现与评议中。采取一项措施不能证明整个框架都已落实。
- **从维护到改进。** GOV.UK [服务标准第 8 项](https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently)指出持续改进还要处理使用困难的成因。[Operate](../development/operate.md#phase-operate)保留当前服务责任，[Iterate](../development/iterate.md#phase-iterate)另查继续投入的价值。方向选择仍须由实际有权者决定。

### 现场案例的借鉴限度 {#practice-examples}

**两项现场对照。** 英国政府数字服务团队[出版指南改版记录](https://insidegovuk.blog.gov.uk/2026/06/08/launching-gov-uks-new-content-and-publishing-guidance/)说明为何要联合检索、重新组织信息，支持[从使用动作推导交付形态](../organization/owner.md#delivery-form)，不替代产品研发的阶段模型。Google [The Site Reliability Workbook 的事故复盘](https://sre.google/workbook/postmortem-culture/) 记述退役操作和后续事件，支持区分[恢复、修正机制与限制影响](../evolution/service.md#learning)。两项经验都不能预先证明另一产品已受益。

### 界面次序和数据集合 {#queue-basis}

[W3C WAI 的可排序表格示例](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)说明通过表头按钮发起排序、在当前排序列标出方向的做法。它是交互示例。PostgreSQL 17 [§7.6](https://www.postgresql.org/docs/17/queries-limit.html)说明限制返回数量时要明确唯一顺序，[§13.2](https://www.postgresql.org/docs/17/transaction-iso.html)说明“读已提交”下两次查询可能看到不同事实。本书在[翻页漏项](../development/fields.md#queue-order)中将两端分开判断。其他数据库要查实际隔离设置，不能套用同一默认值。

[返回全书目录](../read/index.md#contents)　·　[查阅领域术语](./terms.md#terms)
