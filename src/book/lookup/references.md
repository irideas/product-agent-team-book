# 专业资料索引 {#professional-references}

在这里按资料类型查原始出处、书中用法和适用限制。要了解一项具体判断的来由，可以从表格右栏回到正文，或按专业问题查[来源与取舍](./sources.md#scope)。

[标准与公开规范](#references-standards) · [专业框架与知识体系](#references-frameworks) · [专业方法与实践指南](#references-guides) · [研究与行业案例](#references-research) · [技能包、方法工具与工程资产](#references-assets) · [协作平台与产品实例](#references-products)

本目录将同一作品的章节、条款与配套示例合在一起。例如，AWS 样例在这里占一项，具体的 233 张工作产物卡和 53 张结果卡，可按[专业角色和阶段](../topics/roles.md#role-matrix)查阅。标准的适用范围取决于产品实际承担的义务，书中举例只说明所讨论的部分。

## 标准与公开规范 {#references-standards}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| Web 内容无障碍指南 · [WCAG 2.2，W3C](https://www.w3.org/TR/WCAG22/) | 用焦点顺序、错误识别、状态消息和完整流程等要求分析访问障碍。声称符合某一等级，需要满足该等级的全部适用要求。 | [体验与质量](../development/fields.md#access) |
| 组织与成员关系 · [W3C Organization Ontology（ORG），2014 Recommendation](https://www.w3.org/TR/vocab-org/) | 借用 Role、Post、Membership 和 holds 等关系。ORG 中的 Agent 有更广泛的含义。本书另行设计 Delegate、Chief 和 Worker 岗位。 | [组织与任职](../organization/team.md#posts)、[任职与成员关系](../topics/team.md#team-posts) |
| 来源与修订关系 · [W3C PROV-DM，2013 Recommendation](https://www.w3.org/TR/prov-dm/) | 用来源、修订和代表关系追溯成果由谁形成、基于哪个版本。代表关系的记录本身不能授予权限。 | [岗位责任与委托](../organization/responsibility.md#post-work)、[工作记录](../development/engineering.md#records) |
| 需求的关联 · [OSLC RM 2.1 约束](https://docs.oasis-open-projects.org/oslc-op/rm/v2.1/requirements-management-shapes.html) | 区分细化、实现与评价关系。具体哪份要求适用，还需要查业务决定。 | [要求表达与生效范围](../development/requirements.md#effective-expression) |
| 配置管理 · [ISO 10007:2017 公开说明](https://committee.iso.org/sites/tc176/home/projects/published/iso-10007-2017.html) | 依据配置标识、变更控制和状态记录追查版本。另从实际运行记录确认使用条件。 | [版本与定位](../topics/workspace.md#governance-identity) |
| 需求工程 · [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) | 据公开摘要区分需求工程过程与信息内容。项目按用途选择规格形式。 | [需求与规格](../development/requirements.md#specification-views) |
| 产品质量模型 · [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) | 据公开摘要说明功能之外的质量特性。产品团队确定适用的指标及测量方式。 | [专业领域判断](../development/fields.md#review-requirements) |
| 以人为中心的设计 · [ISO 9241-210:2019](https://www.iso.org/standard/77520.html) | 据公开摘要说明设计需要持续关注用户及使用情境。阶段划分和设计交件由项目另定。 | [专业活动委托](../organization/owner.md#professional-activity) |
| HTTP 请求与版本条件 · [IETF RFC 9110，2022](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) | 采用 If-Match 强比较和实体标签的技术语义，用于明确目标资源版本。跨资源的业务约束、决定效力和权限另行定义。 | [实现及版本](../development/fields.md#review-implementation) |
| HTTP 缓存 · [IETF RFC 9111，2022](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2.5) | 采用 HTTP 缓存 no-store 的适用语义，不将其扩大成数据保密、撤回已分发材料或整个产品隐私保证。 | [实现及版本](../development/fields.md#review-implementation) |
| 驾驶自动化分类 · [SAE J3016_202609 道路机动车驾驶自动化分类](https://doi.org/10.4271/J3016_202609) | 参照公开摘要，按具体功能区分正常责任和后备处置。本书的 L0–L4 针对专业活动，与驾驶自动化等级没有换算关系。 | [自主程度](../evolution/autonomy.md#activity-levels) |
| 软件工程方法的共同基础 · [OMG Essence 1.2](https://www.omg.org/spec/Essence/1.2/PDF) | 借鉴共同基础、方法与实践的关系。书中只采用与组织工程方法相关的概念。 | [通用工程体系](../development/basis.md#basis-system) |
| 过程与方法建模 · [OMG SPEM 2.0](https://www.omg.org/spec/SPEM/2.0) | 参照活动、工作产物、过程与方法的不同表达和组织关系；本书 Activity/Artifact/Outcome 工作定义及多对多关系结合 AWS 和实际研究整理，非 SPEM 元模型实现。 | [活动与成果](../development/basis.md#basis-outcomes) |

## 专业框架与知识体系 {#references-frameworks}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| 需求工程术语表 · [IREB CPRE Glossary](https://cpre.ireb.org/en/downloads-and-resources/glossary) | 区分功能要求、质量要求与约束，查明验收依据和基线。这与按业务、利益相关方、解决方案及过渡需要划分需求的用途不同。 | [Define](../development/define.md#phase-define)、[需求与规格](../development/requirements.md#requirements) |
| 产品价值与增量 · [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) | 借鉴产品目标、价值责任、委派和可用增量的概念。Scrum 规定由一位 Product Owner 答责。人和代理人共同履责是本书的组织设计。 | [Delegate](../organization/delegate.md#delegate)、[产品与项目](../development/basis.md#basis-project) |
| 业务分析核心概念 · [IIBA Business Analysis Standard / BACCM](https://www.iiba.org/knowledgehub/the-business-analysis-standard/2-understanding-business-analysis/2-2-a-model-for-effective-analysis-baccm/) | 用需要、方案、价值、情境、变化和利益相关方分析机会，区分[要求与设计](https://production.iiba.org/knowledgehub/the-business-analysis-standard/4-implementing-business-analysis/4-4-understanding-requirements-and-designs/)。本书另设五种专业模型。 | [产品定义](../development/product.md#definition)、[Discover](../development/discover.md#phase-discover) |
| 业务分析术语表 · [BABOK Glossary，IIBA](https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/glossary/) | 解释 Initiative 可以涵盖项目及其他行动。具体工作是否需要独立项目，取决于结果、授权、投入及结束条件。 | [产品与举措](../development/product.md#initiative-project) |
| 项目管理术语 · [PMI Lexicon 5.0](https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95#page=24) | 适配 Project Charter 的授权含义及项目暂时性，区分项目成立与具备开工条件。项目管理协会[项目说明](https://www.pmi.org/about/learn-about-pmi/what-is-project-management)补充理解，不把 9 阶段视作 PMI 过程组。 | [投入和实际启动](../development/lifecycle.md#commitments) |
| 专业能力与责任层次 · [SFIA 9](https://sfia-online.org/en/sfia-9/responsibilities) | 适配专业知识能力与七级责任层次；使用产品管理、业务处境分析、需求定义与管理、利益相关方关系、功能测试等技能条目描述实际工作。专业能力、岗位条件、Agent自主程度和具体授权分别判断。 | [团队胜任](../organization/team.md#competence)、[Delegate](../organization/delegate.md#delegate) |
| 人工智能风险管理 · [NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) | 借鉴风险治理、使用背景和监督要求。接管条件、时限和 L0–L4 分工由本书结合专业任务讨论。 | [岗位边界](../organization/owner.md#fit)、[自主性](../evolution/professional-autonomy.md#incident-duty) |
| 控制基线 · [NIST OSCAL Profile](https://pages.nist.gov/OSCAL/learn/concepts/layer/control/profile/) | 说明从目录中选择、组合和调整控制项的办法。选编完成后还要明确本项目的生效条件。 | [采用与生效](../topics/engineering/assets.md#adoption-effect) |
| 业务连续性 · [NIST SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) | 通过业务影响分析确定系统的恢复目标。旧请求的补救还要逐件追查。 | [服务恢复与用户补救](../topics/operations.md#operations-recovery) |
| 安全软件开发 · [NIST SP 800-218，SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) | 把安全开发实践纳入已有研发活动。产品团队仍需分析具体风险，选择有效的保护措施。 | [Build](../development/build.md#phase-build) |
| 软件配置管理 · [IEEE SWEBOK Guide V4，Configuration Management](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics) | 参照知识域中的配置标识、变更控制、状态记录、审核和发布管理，辨认实际版本及恢复所需的原件。 | [研发信息与工作条件](../development/basis.md#basis-information) |
| 产品开发生命周期样例 · [AWS Samples AI-PDLC 固定 55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060) | 选用九阶段、十四种专业角色和工作产物与结果的区分。用样例的成熟度评估区分自动化深度、覆盖面和组织准备。实际项目另行安排岗位和授权。 | [PDLC](../development/index.md#development-cycle)、[角色专题](../topics/roles.md#role-matrix)、[自主](../evolution/autonomy.md#activity-levels) |

## 专业方法与实践指南 {#references-guides}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| 数字服务设计与交付 · [GOV.UK Service Manual / Service Standard](https://www.gov.uk/service-manual/service-standard) | 借鉴用户研究、原型探索、团队配置、跨渠道服务和上线后的持续改进。英国政府服务的阶段名称及治理要求适用于其自身情境。 | [发现](../development/discover.md#phase-discover)、[原型](../development/design.md#prototype-purpose)、[Delegate](../organization/delegate.md#delegate)、[迭代](../development/iterate.md#phase-iterate) |
| 系统工程手册 · [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/6-1-technical-planning/) | 参考第 4.4、5.3–5.5、6.1–6.5 及 [6.8 节](https://www.nasa.gov/reference/6-8-decision-analysis/)，区分[决策分析](../topics/owner.md#decision-analysis)与决定，说明设计方案、规格符合性、使用效果和移交条件。软件团队需按实际风险裁剪。 | [工程体系](../development/engineering.md#engineering-layers)、[Design](../development/design.md#phase-design)、[Verify](../development/verify.md#phase-verify) |
| 服务可靠性工程 · [Google Site Reliability Engineering Book（2016）](https://sre.google/sre-book/table-of-contents/) | 用服务指标、服务目标和错误预算解释可靠性取舍。事故复盘分清影响与促成条件。具体业务义务和人员安排需另行确定。 | [Operate](../development/operate.md#phase-operate)、[事件纠偏](../evolution/service.md#learning)、[引言](../introduction.md#intro-cooperation) |
| 可靠性工程实践 · [Google SRE Workbook（2018）](https://sre.google/workbook/table-of-contents/) | 借鉴小范围发布的比较方法和设备退役事故的复盘。案例中的影响范围和损失只适用于该事件。 | [Launch](../development/launch.md#phase-launch)、[纠偏](../evolution/service.md#learning) |
| 软件架构说明 · [arc42](https://docs.arc42.org/) | 适配上下文、运行视图、架构决定、质量情境用于解释架构选择和专业约束。架构文档模板不能替代真实领域规则、产品责任及设计方案。 | [系统架构与设计取舍](../development/architecture.md#architecture) |
| 表单通知 · [W3C WAI Tutorials：Forms Notifications](https://www.w3.org/WAI/tutorials/forms/notifications/) | 适配错误提示、字段级反馈与纠正方式。教程为实现指南，WCAG 才是相关符合性依据；实际业务结果与用户情境另行说明。 | [体验与质量](../development/fields.md#access) |
| 可排序表格 · [W3C WAI ARIA APG Sortable Table Example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/) | 参照表头排序交互与方向标识，接口与数据库实际排序、分页集合一致性另由专业设计决定。 | [队列排序](../development/fields.md#queue-order) |
| 浏览器特性支持 · [WebDX Baseline](https://web-platform-dx.github.io/baseline/) | 参照核心浏览器特性支持范围，帮助组织替代路径；目标用户浏览器、设备、输入条件及合同要求由产品决定。 | [浏览器能力与工作任务](../development/fields.md#web-work) |
| 隐私影响评估 · [CNIL Privacy Impact Assessment](https://www.cnil.fr/en/privacy-impact-assessment-pia) | 参照适用法律下高风险个人数据处理要求及风险评估；具体适用法律、控制者职责以及实际处理风险须单独确定，非统一国际要求。 | [Define](../development/define.md#privacy-scope) |
| 数据保护影响评估 · [Ireland DPC Data Protection Impact Assessments](https://www.dataprotection.ie/en/organisations/know-your-obligations/data-protection-impact-assessments) | 参照 GDPR 制度下触发评估、事前评估、必要性、相称性与事先咨询等要求；未对任何现实组织作法律判断。 | [隐私评估](./sources.md#privacy-basis) |
| 市场与竞争分析 · [U.S. SBA Market Research and Competitive Analysis](https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis) | 参照客户需求、市场规模、竞争与进入机会；不将美国市场指导当所有产品的强制研究流程。 | [Discover](../development/discover.md#phase-discover) |
| 技术写作 · [Google Technical Writing](https://developers.google.com/tech-writing/) | 适配受众、信息组织、明确术语及精确句法，作为通用协作规范中实际可阅读成果的专业方法；不抹去领域术语和必要解释。 | [通用工作规范](../organization/working-agreements.md#working-agreements) |
| 需求获取 · [IREB Requirements Elicitation v2.1](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf) | 依据要取得的认识选择提问方法。访谈意见还需结合实际任务研究。 | [主动提问](../topics/personal-agent.md#questions-that-matter) |
| 创新框架 · [Design Council 双钻方法](https://www.designcouncil.org.uk/resources/framework-for-innovation/) | 探索中可以重定问题。开发阶段仍按本书采用的模型组织。 | [产品研究](../topics/owner.md#organizing-discovery) |
| 需求工程基础手册 · [IREB CPRE Foundation Level Handbook v1.2](https://cockpit.ireb.org/media/pages/downloads/cpre-foundation-level-handbook/943ee4272d-1733311662/cpre_foundationlevel_handbook_en_v1.2.pdf#page=74) | 借鉴第 3.7 节所述的原型方法。用原型消除不确定性，明确设计选择。产品质量与服务条件需另行落实。 | [Design](../development/design.md#prototype-purpose)、[原型观察与实施约束](../development/architecture.md#prototype-evidence) |
| 软件测试基础大纲 · [ISTQB Certified Tester Foundation Level Syllabus v4.0.1, §2.2.3](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30) | 区分确认测试和回归测试。前者核实特定缺陷已修复，后者查找变更对既有行为的影响。 | [Verify](../development/verify.md#phase-verify) |

## 研究与行业案例 {#references-research}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| 共同理解 · [Clark 与 Brennan，Grounding in Communication](https://web.stanford.edu/~clark/1990s/Clark%2C%20H.H.%20_%20Brennan%2C%20S.E.%20_Grounding%20in%20communication_%201991.pdf) | 借人际沟通研究解释共同努力与理解所需的精度。智能体应用是本书的推论。 | [协作成本](../topics/personal-agent.md#shared-understanding) |
| 人机交替主导 · [Eric Horvitz，Principles of Mixed-Initiative User Interfaces，CHI 1999](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf) | 适配目标不确定性、打扰成本、动作后果、用户停止控制，解释何时主动问或受限行动。界面研究不直接证明长期代理岗位有效。 | [主动介入](../organization/collaboration.md#initiative) |
| 人机交互设计指南 · [Amershi 等，Guidelines for Human-AI Interaction，CHI 2019](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) | 适配能力局限、纠错、疑义时收窄、整体控制和变化告知。长期约定与代表权限由实际协作设计确定。 | [长期协作中的控制](../organization/collaboration.md#control) |
| 人机协作的效果 · [Vaccaro、Almaatouq、Malone，When combinations of humans and AI are useful，2024](https://www.nature.com/articles/s41562-024-02024-1) | 据公开摘要讨论人、人工智能及人机组合在不同任务上的表现差异。实验均值无法预测某个岗位的长期效果。 | [协作带来的改变](../organization/collaboration.md#benefit) |
| 自动化类型与程度 · [Parasuraman、Sheridan、Wickens，A Model for Types and Levels of Human Interaction with Automation，2000](https://pubmed.ncbi.nlm.nih.gov/11760769/) | 参照原摘要对信息获取、分析、决定选择、执行的不同自动化分工。借以区分专业判断及操作权限，不沿用同名级别。 | [专业自主](../evolution/professional-autonomy.md#release-advice) |
| 智能体的自主行为 · [Anthropic Measuring AI Agent Autonomy in Practice，2026-02-18](https://www.anthropic.com/research/measuring-agent-autonomy) | 自动批准与人主动中断可能同时增多。仅凭批准频率无法判断专业责任的分配。 | [自主](../evolution/autonomy.md#activity-levels) |
| 人工智能辅助软件开发 · [DORA 2025 Report](https://dora.dev/research/2025/dora-report/) | 参照组织条件与软件研发成效的关系。研究中的关联不能解释某一次具体失败的成因。 | [引言](../introduction.md#intro-cooperation)、[专业基础](../development/basis.md#basis-system) |
| 出版指南改版 · [GOV.UK 出版指南改版，2026-06-08](https://insidegovuk.blog.gov.uk/2026/06/08/launching-gov-uks-new-content-and-publishing-guidance/) | 参照真实项目重新组织信息及联合检索的实践，支持从用户活动推导交付形态；不把政府出版平台个案当整个产品开发标准。 | [交付形态](../organization/owner.md#delivery-form) |
| 智能体执行方式 · [Anthropic Building effective agents](https://www.anthropic.com/research/building-effective-agents) | 根据工作复杂度和成本选择预定流程或灵活编排。技术架构无法授予成员代表权。 | [协作安排](../organization/collaboration.md#arrangements) |
| 智能体评测 · [Anthropic Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 参照评测设施、执行环境及结果证据范围，判断真实成员在特定条件下的工作表现。职业胜任与业务授权不是由跑一次评测自动获得。 | [团队表现](../organization/team.md#performance) |

## 技能包、方法工具与工程资产 {#references-assets}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| 规格变更 · [OpenSpec 固定 28818247](https://github.com/Fission-AI/OpenSpec/blob/288182470c89874d098609396b98ce129ff4d4ab/docs/commands.md#L456-L475) | 适配提案、规格差异、设计与实施工作的区分、归档及同步。本书采用其变更维护思想，不要求安装工具或把同步动作当实际决定。 | [规格变更](../development/requirements.md#spec-delta) |
| 工程方法与宿主适配 · [Cursor PSTACK](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack) 与 [Open Pstack](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md) | 区分原版专业方法、不同版本的工具与移植时保留的资产。实际使用还取决于项目能力和环境。 | [方法选择](../topics/engineering/methods.md#method-pstack) |
| 专业过程、规范与工程资产 · [《研发规范与实践》0.1](https://github.com/irideas/product-development-practices/tree/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0) | 用交付案例解释技术、管理、支持过程与本地采用的关系。原项目实例的选择只在相应条件下适用。 | [通用工程体系](../topics/engineering.md#engineering-fields) |
| 交付与观察证据 · [Cursor PSTACK 固定 d4575673](https://github.com/cursor/plugins/blob/d457567332aa6989e753ea289f30ea2bfbc80bc0/pstack/skills/poteto-mode/SKILL.md#L64-L68) | 参照对实际交付制品及观察证据的工作原则，适用于明确了专业目标及工作条件后。此为 Cursor poteto-mode 所在项目，不扩展到其他同名 Pstack，也不将事后验证代替设计。 | [专业实践证据](../development/engineering.md#practice-proof) |
| 分工与完成声明 · [Superpowers 固定 522986da](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) | 参照完成声明及[可分解工作中的分工](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)，专业意见、质量来源及责任分别保留。未指定团队规模、模型或安装要求。 | [团队证据](../organization/team.md#evidence)、[工程工作](../development/engineering.md#practice-proof) |
| 工程决定及其演进 · [DeepSeek Harness（DSH）Agent Notes 修订 ba452cf](https://github.com/deepseek-ai/deepseek-harness/commit/ba452cf919061c5869deb6ab7e8816928e9dace5) | 参照其[活跃记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/AGENTS.md)、[已实现记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/AGENTS.md)区分当前决定、历史依据及实现状态。不假定每款产品都使用此记录格式。 | [决定和工作记录](../development/engineering.md#records) |
| 现代 Web 开发指南 · [Google Chrome Modern Web Guidance 固定 473cb703](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd) | 从交互反馈、布局、长任务、输入法、错误提示、设备端摘要与对话框七个例子区分指南、演示与评估。项目仍要核实用户和浏览器条件。 | [Web指导](./sources.md#web-guidance)、[专业领域判断](../development/fields.md#disciplines) |
| 项目配置生成 · [projen](https://github.com/projen/projen) | 以代码生成项目配置和工作流。项目类型可以复用，工程要求仍由采用者明确。 | [工程资产与采用](../development/basis.md#basis-system) |
| 基础设施配置 · [cdk8s](https://cdk8s.io/docs/latest/) | 用构件与 Chart 生成 Kubernetes 配置，说明基础设施资产的复用。架构和运行权限需由项目确定。 | [工程资产与采用](../development/basis.md#basis-system) |

## 协作平台与产品实例 {#references-products}

| 主题与出处 | 书中用法与适用限制 | 正文位置 |
| --- | --- | --- |
| 协作与版本管理 · [GitHub Docs](https://docs.github.com/) | 区分 Code、Issues、Projects、PR、Actions 和 Releases 各自记录的工程事实。实现同样的治理关系也可以采用其他工具。 | [研发信息的载体](../development/basis.md#information-services)、[本书的一次出版记录](../topics/workspace.md#book-release-evidence) |
| 分页与事务隔离 · [PostgreSQL 17](https://www.postgresql.org/docs/17/queries-limit.html) | 参照 §7.6 分页顺序和[§13.2事务隔离](https://www.postgresql.org/docs/17/transaction-iso.html)用于讨论不同查询可能观察到不同状态，具体数据库及配置另核。 | [分页与排序](../development/fields.md#queue-order) |
| 持续个人协作 · [OpenAI Introducing dots](https://openai.com/index/introducing-dots/) | 观察个人持续协作与主动跟进的产品机制。产品说明不能证明具体岗位的履责成效。 | [通用工作规范](../organization/working-agreements.md#working-agreements)、[引言](../introduction.md#intro-products) |
| 资料协作 · [OpenAI ChatGPT Space](https://help.openai.com/en/articles/20001549-getting-started-with-space-in-chatgpt) | 说明共享资料和协作的入口。资料权限与具体执行环境的权限分别确定。 | [研发信息治理](../development/basis.md#information-services) |
| 站点与交互工具 · [OpenAI ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites) | 说明站点如何呈现信息。若系统还承担业务操作，需明确数据来源、权限及运行条件。 | [研发信息治理](../development/basis.md#information-services) |
| 工作环境与执行方式 · [OpenAI Dots、Work与Codex](https://developers.openai.com/training/walkthroughs/dots/work-and-codex) | 说明不同工作环境的能力。访问环境的技术权限与代表人采取行动的业务授权分别确定。 | [研发工作条件](../development/basis.md#basis-information) |
| 主动跟进 · [Anthropic Claude Duet 产品更新](https://claude.com/resources/articles/claude-duet-waitlist-lifted) | 用主动提示和持续跟进说明协作条件。产品功能与长期协作效果要分别判断。 | [Personal Agent通用规范](../organization/working-agreements.md#working-agreements) |

## 本书提出的工作模型 {#references-models}

[通用工作规范](../organization/working-agreements.md#working-agreements)和[代理人岗位职责](../organization/delegate.md#delegate)分别说明长期协作的共同要求和受任后的工作。人和 Personal Agent 共同履责、Chief 统筹专业工作，是[本书的组织设计](../organization/index.md#organization)。

[五种专业模型](../development/basis.md#basis-models)、[通用工程体系的采用](../development/basis.md#basis-system)、[产品研发信息的维护责任](../development/basis.md#information-owners)及[自主程度 L0–L4](../evolution/autonomy.md#activity-levels)综合了多种专业参照。读者可以结合自己的产品检验这些安排。书里的预约、文件导出和改价示例用于说明判断方法。
