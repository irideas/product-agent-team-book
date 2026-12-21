# 来源与取舍 {#scope}

[全书总纲](../index.md#overview)　/　术语与出处　/　来源与取舍

以下列出本阶段已经用于具体判断的原始资料和借鉴边界。阅读正文无需先读这些材料。可按[组织关系](../organization/team.md#posts)、[工程采用](../development/engineering.md#adoption)、[产品证据](../evolution/service.md#effects)与[可访问性](../development/fields.md#access)回查应用处。

这里的共同履责和团队分工是本书提出的设计。它不预设所有组织采用相同的岗位，也不预设采用后效果一定更好。

本书把初步调查与正式投入分开。[GOV.UK Service Manual 的发现阶段说明](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works)强调先理解用户处境、现有办法和现实限制，再决定是否继续。这里借鉴调查方法，未把英国政府服务的阶段安排当成产品开发通则。

[GOV.UK Service Standard 第 10 项](https://www.gov.uk/service-manual/service-standard/point-10-define-success-publish-performance-data)要求从线上和线下各渠道取得表现数据，用来判断服务是否解决问题。这里采用跨渠道核对的思路。该标准关于政府服务公开数据的要求不会据此成为所有产品的义务。

[Scrum Guide 2020 的 Increment](https://scrumguides.org/scrum-guide.html#increment) 强调增量可用且与既有增量共同工作。一个 Sprint 可以产生多个增量，评审前也可以交付。这里借其区分可用改变与时间安排。[NASA Product Transition §5.5](https://www.nasa.gov/reference/5-5-product-transition/) 讨论接收环境、支持条件及人员准备。软件服务中技术接收与支持接续的区分是本书的应用。

[AWS 样例中的 Regression Test Results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md) 明确要求在确切候选上运行完整回归集。上文用它说明指定方法会怎样约束核验。按影响范围选测是用来比较的另一种约定。

在 [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html#product-owner) 中，Product Owner 由一人承担，负责最大化产品价值。产品待办列表的管理工作可以委派，答责仍由这位负责人承担。本书讨论人可以怎样与个人智能体协力完成产品负责工作。若采用 Scrum，仍须能指出具体的答责者。

[W3C PROV-DM §5.3.4](https://www.w3.org/TR/prov-dm/#term-delegation) 描述谁代表谁承担活动中的责任。这里借用它来追溯实际代表关系。要判断某次行动是否获准，还得核对该事项有效的决定、适用条件和保留权限。

[AWS 产品团队样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060) 提供九阶段和角色分工的参照。上文用本书的判断问题重新组织，未将样例当成实际任命或强制规范。[W3C ORG（特别是 holds 与 heldBy）](https://www.w3.org/TR/vocab-org/#property-holds) 中的组织、成员关系和岗位有助于区分任职与角色。把具体工作的时限、兼岗条件和接手证据纳入判断，属于本书的扩展。[WCAG 2.2 完整流程要求](https://www.w3.org/TR/WCAG22/#cc3) 说明声明符合时必须考虑完成流程所需的全部页面，实际人群能否顺利完成仍要另查。

[GOV.UK 的用户需要研究说明](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)将未经使用者研究支持的意见视为待验证的假设。[从发现到定义](../development/product.md#definition)据此把人的意图与现场需要分开。本书的 Delegate 分工和小组复核办法是设计建议。

[WCAG 2.2 的错误识别](https://www.w3.org/TR/WCAG22/#error-identification)和[状态消息](https://www.w3.org/TR/WCAG22/#status-messages)在[体验与质量](../development/fields.md#access)分别用于判断错误内容和技术可感知性。[WAI 表单提示教程](https://www.w3.org/WAI/tutorials/forms/notifications/)提供错误清单等实现思路，具体办法还要在目标环境验证。

## 个人智能体的协作设计依据 {#sources-cooperation}

**主动介入。** Eric Horvitz 的 [Principles of Mixed-Initiative User Interfaces](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf)（CHI 1999，原则 2–8）把目标不确定性、打扰成本、行动后果和停止服务的能力放在一起讨论。[介入时机](../organization/collaboration.md#initiative)据此区别先少做一步和及时询问。论文中的界面研究不能证明长期代表岗位已经有效。

**长期纠正。** Saleema Amershi 等的 [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/)（CHI 2019，G1、G2、G9、G10、G17、G18）涉及说明能力和局限、纠错、疑义时收窄服务、整体控制与变化告知。[单次纠正和长期约定](../organization/collaboration.md#control)把这些交互原则用于产品协作。更改默认设置与取得代表权需要不同的依据。

**职责与监督。** [NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) 的 GOVERN 2.1、3.2 分别讨论 AI 风险工作的责任和沟通路径，以及人机分工和监督职责的区别。本书据此要求能说明谁可以介入、什么工作仍有人负责。[Delegate 与 Chief 的边界](../organization/owner.md#fit)是本书的岗位设计。

**简单办法的价值。** Anthropic [Building effective agents](https://www.anthropic.com/research/building-effective-agents) 中关于何时采用智能体的讨论，比较了明确任务下工作流的可预测性与灵活安排的成本。本书借用这种比较来考察[限定辅助是否已经足够](../organization/collaboration.md#arrangements)。技术实现分类不能直接决定由谁代表人。

**效果比较。** Michelle Vaccaro、Abdullah Almaatouq 和 Thomas W. Malone 的 [When combinations of humans and AI are useful](https://www.nature.com/articles/s41562-024-02024-1)（2024，依据[作者摘要](https://pubmed.ncbi.nlm.nih.gov/39468277/)）综合比较人单独、AI 单独和组合的表现。在所纳入实验中，组合的平均表现低于两者中表现较好的一方，任务类型之间也有差异。[协作带来的实际改变](../organization/collaboration.md#benefit)据此保留可行替代方案作比较。研究没有直接评估本书的长期组织模式。

## 工程交接与效果归因 {#sources-practice}

**团队判断。** Anthropic 的 [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) 区分执行评测的设施和让智能体实际工作的环境。评测观察到的是模型与工作环境共同产生的表现。本书进一步区分[首次交件、他人帮助和最后结果](../organization/team.md#performance)，用来判断哪些工作还需支持。这种判断不自行产生岗位授权。

**运行交接。** AWS 固定样例的 [Steady-state operating handoff](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md) 把各领域有负责人、日常安排已运行及项目收尾等列为完成条件。Google 的 [Managing Incidents](https://sre.google/sre-book/managing-incidents/) 另强调事件指挥交接双方明确确认并告知参与者。前者关乎常态责任，后者关乎异常期间谁在指挥。[换任判断](../organization/team.md#succession)借鉴两者，另查接手方有无实际处置能力。两种安排没有相互替代。

**发布与复用。** Google 的 [Canarying Releases](https://sre.google/workbook/canarying-releases/) 指出基础设施差异和共同故障都可能干扰观察。[受控开放](../development/fields.md#canary)把它用于说明何时不能从两组数据推断因果。AWS 的 [Lessons learned repository](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) 强调保留情境、建议和可检索的经验。本书再以[另一产品的实际采用](../development/engineering.md#transfer)检验方法的迁移价值。

[返回全书目录](../index.md#contents)　·　[查阅领域术语](./terms.md#terms)
