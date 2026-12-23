# 术语表 {#terms}

> **本章要点**　先按用途找到相邻概念，再沿段内链接回到做决定的地方。查岗位时要区分职责、任职与权限，查结果时要区分受理、完成和取得。

本表统一全书专业术语的标准名称、定义和适用范围。正文与专题说明这些概念如何用于具体工作。原始资料采用不同口径时，保留其分类并标明差别。见[来源与取舍](./sources.md#scope)。

需要辨认一个对象、查明它属于哪一类或怎样与其他对象关联时，参见[模型对象清单](./models.md#models)。例如，[任职与授权](./models.md#relation-organization)分开说明谁在任、谁能代表负责人作出决定。

- [个人与委托](#terms-owner)　Product Owner、Human Owner、Personal Agent、Delegate、Bot、协作基线
- [组织与任职](#terms-team)　Agent、Agent Team、Chief、Worker、Role、Post、Member、Membership、holds / heldBy、Action、Handoff。另查[专业角色中英对照](#terms-roles)
- [产品、工程与交付](#terms-product)　Need、Business Case、Product Goal、PDLC、Prototype、Increment、[成果与交付物](#deliverable)
- [工程实践与运行证据](#terms-practice)　规格、架构决定、隐私影响、验证与确认、服务目标
- [版本与回退](#terms-revision)　Revision、Pull Request、commit、构建制品、部署范围、Rollback
- [浏览器支持与交付](#terms-checks)　Baseline、完成条件、UAT、PRR
- [自主与监督](#terms-control)　Autonomy、Supervision、Fallback

## 个人、产品责任与委托 {#terms-owner}

[通用工作规范](../organization/working-agreements.md#working-agreements)适用于不同领域的协作。[Delegate 岗位职责与工作要求](../organization/delegate.md#delegate)适用于受任承担产品责任的具体工作。

- **Product Owner（产品负责人）** 指持续判断产品价值、推动实现并对结果负责的职责，也指承担这些职责的个人或组织安排。 人类负责人可以直接承担，也可与 Personal Agent 共同履责。AWS 的同名专业角色描述工作分工，不能据此推定某个产品的正式决定权。
- **Human Owner（人类负责人）** 可以直接履责，提供关键背景，作出保留给本人的决定。
- **Personal Agent（个人智能体）** 持续协助个人理解和推进工作。只提供分析和建议不会产生代表权。

本书重点研究 Human Owner 与 Personal Agent 共同履责的安排。

**Delegate（代理人岗位类别）** 属于 Product Owner 一侧。具体[岗位（Post）](#terms-team)要落实服务对象、职责及权源，不属于 Product Agent Team 的内部岗位，也不指某一类 Agent。文中“Delegate 组织工作”指实际任职者履责。受任的 Personal Agent 可以在授权范围内组织团队、跟进结果并带回异议。多名成员可以组成 Delegate 小组共同履责，对外代表、决定权和跟进责任要分别明确。Human Owner 保留的决定和 Chief 的专业判断仍由各自承担。

**Leader（小组负责人）** 可承担 Delegate 小组内部的协调工作。该分工不新增岗位类别或对外代表权，也不替代 Chief 在研发团队中的专业判断。

- **Mandate（持续委任）** 规定代理人岗位为谁、就哪一产品承担哪些持续职责。一般的工作委托未必形成这项委任。可对照[一次调查与持续负责](../organization/team.md#accepting-work)。
- **actedOnBehalfOf（代表行为）** 在 W3C PROV-DM 中说明一个主体代表另一个主体开展了工作。
- **Authorization（授权）** 规定有权主体允许谁采取哪些行动或作出哪些有实际效力的决定。具体[代表权限](./models.md#model-authorization)可以只授予一名任职者。参见[换任案例](../topics/team.md#team-succession)。

**Bot** 在这里指协作者能识别和联系的自动化身份。仍能给同一个 Bot 发消息，不足以证明原来承担工作的人或智能体仍在任。见[Personal Agent 的协作设计](../organization/collaboration.md#collaboration)、[三种分工](../organization/collaboration.md#arrangements)、[代表权的收回](../organization/collaboration.md#return)和[Delegate 的工作依据](../organization/owner.md#stewardship)。

**协作基线** 是参与者为一项工作共同确认的目的、要求、职责和适用规则。只获准调查时，可以先约定要查清的疑点、资料范围和停止条件。产品目标仍可在调查中形成。与下文的 [Baseline](#terms-product) 相比，这里强调参与者按什么约定共事。要认定某版规格已经正式采用，仍须找到有权者作出的决定。见[引言](../introduction.md#intro-cooperation)与[产品判断的接续](../organization/owner.md#stewardship)。

**意图与授权**　意图说明想保护什么。授权说明谁可以在什么条件下代表人行动。Personal Agent 能够从长期合作中推断偏好，这份推断仍然可能出错。人的一次纠正可以只适用于当前工作，详见[长期协作中的纠正与控制](../organization/collaboration.md#control)。

## 专业组织与任职 {#terms-team}

从[产品承诺与专业分工](../organization/index.md#organization-promise)理解组织关系。要区分岗位、任职和权限，先看[团队章概览](../organization/team.md#posts-overview)。要追查谁在任、何时可以兼岗，见[详述与 W3C 组织本体的用语](../organization/team.md#posts)。

- **Role（角色）** 独立于具体组织、岗位和任职者的一类专业职责、活动和成果的抽象定义。岗位可引用同一专业角色的确定版本，角色名称不决定谁在任或有权行动。
- **Post（岗位）** 是负责人一侧或团队为持续承担职责设置的位置。岗位可以暂时空缺。
- **PostCategory（岗位类别）** 区分岗位归属及共同职责和职权。参见[三类岗位及各自的归属](./models.md#model-postcategory)。
- **Member（成员）** 指人或智能体在特定组织中的成员身份。主体沿用原有身份。同一成员可以兼岗，仍须满足相应的胜任、负荷、授权和独立性要求。
- **memberOf（组织归属）** 说明人或智能体是哪个组织的成员，无须由此指明专业角色。
- **Membership（成员关系）** 在组织本体的语境中关联实际主体、组织和所承担的角色。知道成员属于团队，还不足以辨认他具体担任哪个岗位、何时在任。
- **holds / heldBy（任职关系）** 把具体任职者与所担任的岗位关联起来。W3C ORG 用这两个方向描述组织中的任职。本书另说明任职依据、期间和分工，并将这一关系用于个人保留的代理人岗位。见[两个岗位采用同一专业角色](../topics/team.md#team-posts)及[换任与共同履责](../topics/team.md#team-succession)。
- **postIn（岗位所属组织）** W3C ORG 用它指明岗位所在的实际组织。本书的 belongsTo 指向组织时可作这一对应。个人保留代理人岗位属于本书的扩展，不据此认定个人是组织。
- **Actor（行动主体）** 指实际行事的人或智能体，记录时引用 Person 或 Agent 原有的身份。
- **Decision Rights（决策权）** 对一类或一次选择，明确谁可作出有约束力的决定、哪些同意不可缺、谁能在规定范围内阻止或改变决定。
- **Delegation（委授）** 有权主体在可委授范围内，使另一主体承担职责或行使确定职权。可以只授予某项决策权，需明确保留事项、适用条件以及监督和答责关系。查[实际权源](../topics/decisions.md#decision-rights)时要分清授予者本有何权、可否下授及行权边界。
- **Authority（权限）** 依组织制度、约定和有效授权取得的业务职权，可涉及决定、代表、派工、资源使用、实际操作与监督纠正。取得工具访问许可不证明具有业务权限。查[常态职权与具体授权](../topics/team.md#team-mandate)时须分清来源、对象及条件。
- **Action（业务动作）** 说明可以对什么对象或关系采取哪一类行动，以及成立时会产生什么业务效果。见[动作与行权条件](../topics/team.md#team-actions)。动作定义不表明实际发生过。

- **Person（个人）** 是实际参与工作或作出决定的自然人。
- **Agent（智能体）** 能在给定范围内根据已有信息作出判断并采取行动。它是否获准执行某个操作，还要看具体授权。

- **Responsibility（责任）** 应承担的工作、应满足的结果和义务，以及发生异常时须采取的行动。
- **Accountability（答责）** 就明确的决定、履职或结果，向特定有权主体说明依据和实际效果、接受审查并承担相应纠正义务。

AWS 原卡中的 Primary owner 标明某项成果的主要承担者。具体组织另行确定决定权。

- **Role Profile（角色说明）** 说明一类专业工作的动机、目的、职责、活动、成果、依赖及适用前提，可引用技能要求。
- **Role Family（角色族）** 为查找、比较、复用知识和培养能力而组织的相近角色分组，不表示岗位类别、汇报关系或额外权限。
- **Skills Profile（技能要求）** 为承担特定职责所需的技能组合、熟练程度及适用前提。应与实际岗位范围、成员胜任证据分别判断。

任职者需要用实际工作表现说明自己具备相应能力。

- **Knowledge（知识）** 包括专业原理、事实和领域规则。
- **Skill（专业技能）** 是运用知识和方法完成一类专业活动的本领。
- **Skill package（技能包）** 承载可复用的方法、规范及辅助资源。能调用技能包的成员，仍需在实际工作条件下展现专业技能。见[专业能力知识](../organization/team.md#shared-professional-knowledge)。
- **Capability（能力）** 指特定主体在一定条件下取得所需结果的能力。成员、团队和产品都可以是这里的主体。
- **Competence（胜任）** 指在给定的责任范围、工作条件和质量要求下可靠地履责。岗位要求、成员实际作出的贡献与可依靠的支持共同限定判断范围。见[岗位配置](../organization/team.md#competence)与[胜任证据](../topics/competence.md#competence-evidence)。

**Product Sponsor（产品赞助人）** 是 AWS 样例中判断战略适配、投入和投资价值的专业角色。具体授权取决于组织安排。见[专业角色主责分布](../topics/roles.md#role-matrix)。

**Agent Team（智能体团队）** 由承担相互依赖职责的成员围绕共同结果组织起来。能看到多少个会话，不能说明谁能派工或作决定。

- **Organization（组织）** 由按共同规则协作、承担相应责任的成员构成。
- **Team（团队）** 是围绕共同成果持续协作的组织。本书主要讨论 Product Agent Team。
- **Product Agent Team（产品智能体团队）** 持续承担产品的专业研发。
- **Chief（团队负责人）** 是承担团队统筹职责的岗位类别。任职者组织专业判断，处理相互矛盾的意见，对各项成果能否共同使用负责。
- **Worker（专业工作承担者）** 是承担具体专业工作的岗位类别。任职者对分工范围内的判断和交件负责，可依据专业事实提出异议。

Chief 和 Worker 是团队内部的岗位类别。本书中，已承接专业工作的团队设一个 Chief 岗位和至少一个 Worker 岗位。任职人数还取决于空缺和兼任情况。成员有效任职后承担该类别的共同组织职责，行使相应职权。具体岗位可以配置不同的专业角色，任职者还要具备相应的专业能力。本书采用 AWS 样例中的十四种专业角色，说明产品开发九阶段的主要专业工作。团队按需设岗，还要根据具体产品、行业和适用法规补齐相应职责。 常态职权仅在团队有效承担、规则适用、成员在任且分工允许的范围内成立。跨组织写入、对外承诺和开放服务应另查相应权源。

见[组织与任职](../organization/team.md#posts)、[十四种专业角色辨析](../organization/team.md#aws-roles)、[活动与岗位](../organization/responsibility.md#post-work)、[换任后的实际判断](../organization/responsibility.md#continuing-responsibility)及[标准的原义](./sources.md#responsibility-sources)。

**Handoff（交接）** 是把工作和必要依据交给下一位承担者。接替者应当能查清未完事项，并据此作出下一项判断。交出一份方案可以让开发人员开始工作，设计人员仍须解释设计选择。若解释和修正方案的责任也要转交，还须确认谁从何时起接下哪些事项、凭什么行动。岗位换任时要交清未完工作、有效依据、限制及下一步责任。转移责任须有有效的承责安排、适用权源及实际承接；若涉及岗位换任，还须确认有效任职、分工及相关授权。见[从任职到可靠接续](../organization/team.md#handoff)。

### 专业角色中英对照 {#terms-roles}

[十四种专业角色](../topics/roles/overview.md#role-overviews)来自 AWS 样例。按实际职责选择角色，再落实到岗位、成员及授权。这里的名称说明专业分工，不能据此推断业务权限。

| 专业职责 | 样例英文名称 |
| --- | --- |
| [产品赞助人](../topics/roles/overview.md#role-overview-1) | Product Sponsor |
| [产品负责人](../topics/roles/overview.md#role-overview-2) | Product Owner |
| [业务分析师](../topics/roles/overview.md#role-overview-3) | Business Analyst |
| [界面与用户体验设计师](../topics/roles/overview.md#role-overview-4) | UI/UX Designer |
| [架构师](../topics/roles/overview.md#role-overview-5) | Architect |
| [安全与合规专业](../topics/roles/overview.md#role-overview-6) | Security & Compliance |
| [站点可靠性工程师](../topics/roles/overview.md#role-overview-7) | Site Reliability Engineer |
| [项目经理](../topics/roles/overview.md#role-overview-8) | Project Manager |
| [开发人员](../topics/roles/overview.md#role-overview-9) | Developer |
| [质量与测试专业](../topics/roles/overview.md#role-overview-10) | QA / Tester |
| [发布经理](../topics/roles/overview.md#role-overview-11) | Release Manager |
| [技术写作者](../topics/roles/overview.md#role-overview-12) | Technical Writer |
| [销售与市场专业](../topics/roles/overview.md#role-overview-13) | Sales & Marketing |
| [客户支持与客户成功专业](../topics/roles/overview.md#role-overview-14) | Customer Support / Success |

## 产品、工程与交付 {#terms-product}

- **Product（产品）** 为特定使用者持续提供满足需要的能力或服务。
- **Business Goal（业务目标）** 指组织期望取得的变化。

同一业务目标可以通过不同产品或服务改进来实现。

- **Domain（业务领域）** 包含产品所服务的现实业务、对象及其规则。本书的[五种模型](../development/basis.md#basis-models)分别说明业务事实与规则（Business Domain Model）、产品价值与承诺（Product Model）、必须满足的条件（Requirements Model）、实现选择（Design Model）及数据的身份、关系与有效时间（Data Model）。
- **Prototype（原型）** 帮助团队理解、比较或试验方案。能在模拟条件下排除一种设计，不代表能对用户提供真实服务。见 [Design 中原型与产品增量的区别](../development/design.md#prototype-purpose)。

- **Need（需要）** 是要处理的问题或可以把握的机会。
- **Solution（解决办法）** 是在一定情境下满足需要的具体方式。
- **Initiative（改变举措）** 围绕特定问题或预期改变提出、可作为整体审议与承担的工作，可以跨产品。举措可以还在提议中，也可以已经开展。方案、投入、委托及预期结果分别确定。
- **Product Change（产品改变）** 相对于确定的产品参照状态，在指定范围拟发生或已发生的具体差异。要求不变也可能改变实现，规格修订也未必改变了实际服务。
- **Project（项目）** 是为取得特定成果而组织的临时工作，有明确的结束条件。

持续委任、任职与授权可在同一决定中明确。任何一项单独成立，都不足以证明其余两项成立。具体行权还要满足适用的任职、授权及现场条件。参见[持续委任与实际授权](../topics/team.md#team-mandate)。

见[产品、团队与项目](../development/product.md#initiation)和[受托承办](../organization/team.md#accepting-work)。

- **Product Vision（产品愿景）** 长期为谁改善什么处境，所坚持的方向、价值和边界。
- **Product Strategy（产品战略）** 为实现愿景和组织目标，选择服务对象、优先问题、创造价值的途径、相对替代方案的优势以及放弃的范围。
- **Product Scope（产品范围）** 针对确定对象和目的选择的能力、特性、情境、程度、质量和排除范围。
- **Product Roadmap（产品路线图）** 根据现有依据说明先后拟追求的产品结果、优先关系、依赖和可能的改变。具体交付承诺另查实际决定。
- **Value Hypothesis（价值假设）** 关于给谁带来什么改变、通过何种机制并在什么条件下产生可观察价值的可反驳解释。机会（Opportunity）可来自有依据的困难、未满足需要、风险或改善可能，尚不表示已选定目标。
- **Business Case（投入论证）** 对拟议改变的价值、成本、风险、备选方案和投入依据形成的系统判断。
- **Benefit（收益）** 相对于明确比较依据实际取得的改善，须与预测及已经交出的成果区分。
- **Commitment（承诺）** 由有权主体确定并需实际履行的义务。意向或假设本身不构成承诺。
- **Product Charter（产品章程）** 在 Amazon Web Services（AWS）样例中明确产品范围、决策权和经费使用权。
- **Project Charter（项目章程）** 按项目管理协会（PMI）的定义，由有权者签发，正式授权项目并赋予项目经理调动组织资源的权力。

具体效力取决于签发和采用它的组织。见[投入与实际开工](../development/lifecycle.md#commitments)。

- **Product Goal（产品目标）** 指将要达到的产品状态或使用结果。
- **Business Capability（业务能力）** 组织在特定情境中持续取得某种业务结果的能力，可由多个产品、制度、外部协作及人的活动共同支持。
- **Product Capability（产品能力）** 说明在什么条件下，产品能让谁完成什么事。
- **Feature（产品特性）** 相关方能辨认、可带来价值且由一组相关要求共同支持的产品特征，可体现为功能、质量或可选特性。
- **MVP（Minimum Viable Product，最小可行产品）** 为解决选定用户的实际问题、取得有意义的反馈或价值而形成的最小连贯可用产品。
- **MVP Scope（最小可行产品范围）** 这次要形成的能力、必要质量和明确排除的内容。范围说明可以先确定，产品是否可用须凭实际结果判断。
- **Requirement（需求或要求）** 说明业务、产品、系统或软件应满足的结果、行为、质量或限制。同一项要求可有[多份规格表达](../development/requirements.md#effective-expression)，各自适用的人群和生效时间由有权方决定。 需求陈述直接表达要求。业务、相关方、解决方案和过渡需求各有用途。候选要求尚不产生履行义务。
- **Requirement Expression（需求表达）** 把一项可追踪的要求定位到特定规格修订中的条款。具体效力见[新旧约定的适用范围](../topics/prototype.md#requirement-supersession)。
- **User Story（用户故事）** 从受益角色表达所需行为或质量及其价值，供进一步讨论。
- **Use Case（用例）** 描述参与者为达成目标与系统发生的可观察交互及结果。
- **Scenario（场景）** 具有次序的一段交互或事件情形。同一要求可以有不同表达，不必按每种写法拆成几项需求。
- **Concept Model（概念模型）** 侧重概念含义及语义结构。
- **Domain Model（领域模型）** 侧重领域现象、业务对象、规则、过程和变化。同一份图文可以兼具这两种用途。
- **Baseline（基线）** 在这里指为特定用途正式采用的一组确定版本及其适用条件。候选的最新版本未必属于当前维护基线。见[产品范围](../development/product.md#boundary)与[多版本判断](../development/product.md#agreement)。[开发技术基线](../topics/engineering/development.md#development-baseline)说明实现时共同采用的技术条件，可由一组受控配置和技术约定共同表达。

- **Product Development Life Cycle（产品开发生命周期，简称 PDLC）** 说明开发一款产品时各项工作怎样相互依赖。
- **Phase（阶段）** 组织一组有共同目的的研发活动。立项中的投入和授权属于治理决定，可以跨越不同阶段。
- **Activity（专业活动）** 指参与者为实现一个明确的专业目的而开展的工作。活动定义描述可重复采用的做法，具体活动说明实际发生的工作。
- **成果** 泛指本轮工作形成的产物及取得的结果。一次评议可使用多份产物、形成一份记录并作出几项决定。多项活动也可共同支持同一结果。
- **Artifact（工作产物）** 可以识别、取得、检查或复用的工作对象，包括信息、设计、代码、制品、记录及可操作的环境等。本书也用 Work Product 泛指工作产物。保存在团队内部的中间版本同样可以是产物。
- **Outcome（过程结果）** 与某项工作目的相关、可以核实的决定或状态。明确作出选择、形成共识、某项能力已具备、原有条件经复核继续成立，都可构成结果。讨论用户成效时，应说明实际使用者获得了什么变化及其依据。
- **Increment（产品增量）** 是能与原有能力一起使用的改变。

### 交付物与委托范围 {#deliverable}

- **Deliverable（交付物）** 交付物指在特定委托中约定向某一方交付、能按要求核实的内容。它可以含一份产物、一组产物，或约定需实现并证明的状态。并非每份中间产物都需要交给 Owner。

产物和过程结果说明工作形成了什么。交付物说明这次对谁承诺交付什么。同一份报告可以是一次调查的交付物，也可以仅供另一次修复作输入。提交与[接受](../development/lifecycle.md#acceptance)各有成立条件。参见[缺陷报告的两次用途](../development/lifecycle.md#commission-deliverable)及 [AWS 阶段目录的用法](../topics/roles.md#aws-deliverables)。

## 工程实践与运行证据 {#terms-practice}

- **Cycle（研发轮次）** 围绕一组需要共同评价的产品结果，从获准开展研发到按实际结果结束或终止的一段经历。一轮可以跨多个阶段、增量及发布。见[责任边界](../development/lifecycle.md#cycle-boundaries)。
- **Service（服务）** 按适用范围和条件持续为使用者提供约定的能力。
- **Business Rule（业务规则）** 规定如何判明事实，以及哪些条件下允许、必须或禁止某项行动。规则改变时需要辨认[新旧约定各自适用的事项](../topics/prototype.md#requirement-supersession)。
- **Business Fact（业务事实）** 在明确的业务语境和时点，有依据确认成立的具体情况。
- **Business Process（业务过程）** 由实际事件触发，参与者通过一系列活动、判断和交互取得可辨认的业务结果。
- **Domain Event（领域事件）** 在领域中需要辨明的已发生事件。事件发生、业务生效、系统得知和消息送达可能在不同时刻。见[从业务规则推导行为](../development/requirements.md#rules-to-behaviour)。
- **Reservation（预约）** 在本书会议室示例中指有权分配方确认成立的一笔资源使用承诺。申请只是提出请求，提交回执和日历会议也不能证明预约已成立。撤销后仍可按原身份查清历史。
- **Incident（服务事件）** 指需要处置的服务中断或质量下降等异常情况。
- **Release Authorization（开放许可）** 确定执行方有权在什么条件下向哪些用户开放服务。 本书在服务开放语境使用这个词。仅准许分发制品，不能据以开放服务。
- **Runtime Configuration（运行配置）** 说明实际处理请求的实例加载了哪些设置。
- **Release（发布）** 使确定的版本或制品可供获取。软件发行记录标明这次发布包含的内容。需要跨多次发布追踪同一版产品时，用 **Product Version（产品版本）** 辨认它。
- **Deployment（部署）** 将制品和配置安装到指定环境。
- **Launch（开放服务与初期稳定）** 包括向用户开放、支持使用和稳定初期运行。

[部署与开放记录](../development/delivery.md#deployment-evidence)说明技术组合和可用范围。[用户已经取得的结果](../topics/operations.md#reservation-remedy)还要与具体业务记录核对。

- **Responsibility for Work（工作主责）** 标明直接对某项工作及其结果负责的承担者。尚未承接时可提出人选或暂缺，正式承接的范围内须明确一个主责方。主责岗位、实际执行者另行辨明。
- **Execution Record（执行记录）** 由工具原生保存一次执行的实际经过。活动中引用其原生定位，同一项工作可能有多次执行记录。参见[执行与工作项](../topics/engineering/work-management.md#execution-and-work)。
- **Evidence（证据）** 是与特定对象、时间和适用范围相关的事实依据。
- **Decision（决定）** 是有权主体就明确事项作出的选择，效力取决于对象、范围与条件。可查[决定、采用和运行事实](../topics/decisions.md#decision-effect)。
- **Proposal（提案）** 提出可供研究的改变或方案。
- **Recommendation（建议）** 说明专业人员倾向的选择及成立条件。
- **Approval（批准）** 表示有权主体对特定对象作出同意，可能是最终决定，也可能是必要条件之一。参见[批准与接受](../topics/decisions.md#decision-acts)。
- **Adoption（采用）** 指有权方明确选定哪些内容在约定范围内适用。
- **Supersession（替代）** 指新决定在指定范围内改变原有约定的效力。
- **Acceptance（接受）** 在交付中指接收方或其授权代表依据约定，认可某一对象在一定范围内已满足接受条件、可计入履约。评议可以决定退回，此时已有处置结果，尚未接受该对象。
- **Status（状态）** 说明对象在某一时点的实际状况。[专业成果与下游依赖](../development/basis.md#basis-outcomes)解释同一项决定如何影响多项活动。

- **Engineering System（工程体系）** 把专业知识、要求、实践方法、工程资产和实施机制组织起来，规定如何采用、维护和改进。适用于一类产品、由明确主体持续建设并交付给不同团队使用的体系，见[通用工程体系](../topics/engineering.md#engineering-fields)。
- **Work Environment（工作环境）** 是成员实际开展一项专业活动所需的身份、访问权、资料、工具、资源及依赖条件。具备构建条件的成员仍须另有相应授权才能发布。见[产品研发信息与工作环境](../development/basis.md#basis-information)。
- **Workspace（工作区）** 指具体工具为一项工作提供的资料入口、协作区域或执行目录。工作区能做什么、谁可以访问，由相应产品及其配置决定。成员打开工作区后，可能还缺少构建依赖或测试服务。见[研发信息与工作条件](../development/basis.md#basis-information)。
- **Work Issue（工作项）** 围绕可辨认结果承担、需要独立跟进、衔接或持续履责的工作，如调查问题、处理缺陷或落实变更。记录、承接和开工是不同事实。此处英文只标识本书关系示例中的工作项，另见[看板与服务语境](../topics/engineering/work-management.md#work-definition)。GitHub Issues 是记录和跟踪工作项的一种服务。见[实际工作关系](../topics/team.md#team-activity)和[协作服务的用途与记录](../development/basis.md#information-services)。
- **Workflow（工作流）** 规定各项活动之间的依赖、分支等组织方式。
- **Run（一次执行）** 工作流在具体输入和时点下的实际运行。一次成功重跑不会消除先前执行已经产生的业务效果。

**AWS 产品团队样例**是本书采用的九阶段参照。样例中的 Outcome 有时是组织决定所需的一组材料。用它判断某次开放是否获准，仍要找到有效决定。见[索引范围与正文用法](./sources.md#discipline-sources)。

- **Data Protection Impact Assessment（数据保护影响评估，DPIA）** 评估个人数据处理对人的权利和自由可能造成的影响，适用条件取决于法规与具体处理活动。
- **Web Content Accessibility Guidelines（Web 内容无障碍指南，WCAG）** 提供可检验的无障碍要求。

两者分别见[隐私评估](./sources.md#privacy-basis)和[界面行为与专业依据](./sources.md#web-guidance)。

- **Specification（规格）** 按一定准则系统表达某个对象的要求或已经实现的性质。描述现状的规格不能自动成为未来必须满足的要求。
- **Requirements Specification（需求规格）** 针对明确对象和适用范围，按一定准则组织并表达的一组需求。应能据此确定哪些要求共同适用、各自含义和责任边界，以及如何判断对象是否满足要求。草案也可构成需求规格，采用哪一版、何时对谁生效须另查[采用依据](../development/requirements.md#effective-expression)。

### 需求的组合与效力 {#terms-requirement-versions}

- **Requirement Revision（需求修订）** 某项要求在一次修订中的确定内容。要追溯其表达，还须定位载有该内容的规格版本和条款。不同规格中出现同义表述，不必据此新建要求。
- **Requirements Configuration（需求配置）** 为具体目的选定的要求修订、相关规则、定义等内容组合；候选配置可以复原但未必已获批准。
- **Requirements Baseline（需求基线）** 经适当专业处理和有权采用、为明确用途固定的需求配置及适用条件；它可以还原，后续改变受控。
- **Current Specification（现行规格）** 在某个对象、范围、时间及判断用途中实际有效的共同要求。它可能是多项基线、有效例外及采用关系共同形成的内容，不等于仓库最新版。
- **Change Proposal（变更提案）** 说明拟改变的问题、动机、范围、备选及影响，请有权者取舍。
- **Delta Specification（差异规格）** 以确定的原依据为起点，准确表示拟改变的规定及条件。

差异规格写明改变的内容，哪些条款已经取代旧版须另查有效决定。[对照同一业务规则的修订和采用](../development/requirements.md#requirements-configuration)。
- **Traceability（可追溯性）** 使人能从要求追到设计、验证和实际使用，也能反查发现的问题影响哪项要求。

见[规格对象与用途](../development/requirements.md#specification-views)、[变化后的追溯](../development/requirements.md#trace-change)。

- **Architecture Decision Record（架构决定记录）** 说明选择、理由与后果。
- **质量场景** 用具体条件、响应及尺度判断某项性质能否成立。

见[方案比较](../development/architecture.md#quality-scenario)。

- **Content Location（内容定位）** 指明一份确定内容在来源中的位置。
- **Usage（取用）** 在这里指一次具体活动实际利用了某项输入。
- **Configuration Item（配置项）** 指项目为具体工程目的选定、需要独立识别并控制变化的对象。文件是否作为配置项取决于控制需要，不能由文件存在直接推断。
- **Configuration Management（配置管理）** 维护版本身份、组成、变化及适用状态。

- **Request for Comments（RFC）** 在团队提出变更的语境中指征求意见的提案。
- **Decision Log（决策日志）** 按议题组织决定人、时间、选择、依据、适用范围和后续状态。条目可直接记录小型决定，也可索引单项决定的原件。见[四种载体的取舍](../topics/decisions.md#decision-log)。
- **Decision Record（决定记录）** 保存一次具体选择、依据、作出者和适用条件，必要时记录其后续变化。其所在的日志可以同时索引其他选择。
- **形式规格** 用具有明确数学语义的语言描述所选行为或性质。[TLA+ 与 TLC](../topics/engineering/formal.md#formal-language)分别是规格语言和模型检查工具。检查结论受模型、配置与所选性质限制。
- **Lint** 对源代码、配置等结构化内容作静态分析，识别可机械判定的违规。详见[规则及覆盖范围](../topics/engineering/governance.md#governance-lint)。
- **PSTACK** 指 Cursor 的工程实践与技能集合。[Open Pstack](../topics/engineering/methods.md#method-port)是社区移植，取用时要区分上游版本、内容取舍和宿主适配。

- **[Agent Notes](../topics/decisions.md#agent-notes)** 是 DeepSeek Harness 保存工程提案、决定与取舍理由的实践。后续研发还要分清采纳、实现、替代和归档各自的依据。日常进度与会话记忆另行维护。参阅[分类、维护和冻结归档](../topics/decisions.md#dsh-notes)。

决定的效力取决于授权和作出决定的事实。见[工作记录](../development/engineering.md#records)。

- **Verification（验证）** 判断需求、设计或实际产品等对象是否符合适用的规定要求。就需求而言，需判断表达是否明确、要求是否相容、能否供后续工作使用。
- **Validation（确认）** 判断需求、设计或实际产品等在预期使用情境中能否满足真实需要。规格表达清楚也可能选错目标。参见 [Verify 中的两类判断](../development/verify.md#phase-verify)。
- **Confirmation Testing（修复确认测试）** 针对一项已知缺陷核实修复效果。它与判断产品是否满足真实需要的确认任务有不同目的。

见[Verify 的专业任务](../development/verify.md#phase-verify)。

- **Service Level Indicator（服务水平指标，SLI）** 定义要量化的服务表现。实测值来自对指定时段和范围的实际观测。
- **Service Level Objective（服务水平目标，SLO）** 规定指标在指定范围及期间内要达到的水平。
- **Error Budget（错误预算）** 由目标和统计口径确定。按事件比例计算时，99.9% 的合格率目标对应 0.1% 的不合格额度。预算用于管理变更风险，不能豁免安全或业务义务。
- **Service Level Agreement（服务水平协议，SLA）** 约定向适用的使用方提供怎样的服务，也可规定未履行约定时的处理方式。
- **Recovery Time Objective（恢复时间目标，RTO）** 规定中断后应在多长时间内恢复服务。
- **Recovery Point Objective（恢复点目标，RPO）** 规定数据需要恢复到的时间点。
- **Maximum Tolerable Downtime（最大可容忍中断时间，MTD）** 业务能够承受的最长中断。安排恢复时须为服务恢复后的核对、补录和办理留出时间。RPO 指数据恢复点，不是另一段须累加的耗时。

恢复目标用于设计和安排投入。事故中的实际恢复情况与[受影响事项的补救](../topics/operations.md#operations-recovery)须分别确认。

见[交付组合](../development/delivery.md#release-combination)、[服务目标](../development/delivery.md#recovery-capacity)。

- **通用工程体系** 汇集可跨产品采用的专业规范、方法、工程条件和资产。
- **项目采用** 指团队针对本产品选用、调整和补充这些内容，明确适用范围、版本和生效条件。参见[采用决定与实际生效](../topics/engineering/assets.md#adoption-effect)。
- **产品开发实践** 在具体产品中采用工程体系、组织实际工作并据使用结果改进。见[两项基础与产品开发实践](../development/basis.md#research-relations)。

- **Principle（原则）** 说明作取舍时应保护的价值。
- **Policy（政策）** 规定组织的治理边界。
- **Standard（标准）** 为同类对象提供共同遵循的规定。
- **Norm（规范）** 明确适用主体在一定条件下应当遵守的要求或限制。[工程规范](../topics/engineering.md#engineering-fields)可约束工作方式、操作权限、工程对象的状态及产物应具有的性质。是否对某一项工作生效，还须查明权源、采用依据与适用范围。

- **Method（方法）** 系统地取得某种认识或结论的路径。
- **Technique（技术手段）** 完成具体专业操作所用的手段。
- **Procedure（规程）** 规定适用条件下的操作与例外处理。
- **Guideline（指南）** 说明可以选用的做法及条件。

见[工程体系](../development/basis.md#basis-system)。

- **Professional Practice（专业实践，简称 Practice）** 针对一类反复出现的专业问题，为实现明确目标，在可说明的适用条件下反复采用、可以检验效果和改进的工作方式。书中[专业实践](../development/practices.md#practices)说明做法，[资源](../resources/index.md#practice-resources)则用两个 ChatGPT Dots 技能包示范协作方法怎样用于具体工作。专业实践可以由人直接采用，也可以借助工具实施。
- **Regression Testing（回归测试）** 重新检查改变可能破坏的既有行为，判断依据来自仍有效的要求。
- **Canary Release（小范围先行发布）** 让选定范围先使用改变后的服务，以便观察改变。

三者分别见[方法的适用条件](../development/engineering.md#practice)、[判断依据](../development/lifecycle.md#decision)和[先行组与对照组](../development/fields.md#canary)。

### 版本与回退 {#terms-revision}

- **Revision（修订）** 是一个配置项的一份确定版本。同一配置项可以多次修订，一次提交也可改变多个配置项。具体效力要查[采用决定](../topics/workspace.md#governance-use)。
- **commit（提交）** 在 Git 中记录一份代码快照及其历史关系。
- **Pull Request（PR）** 是提出、讨论和请求合入一组变更的方式。

同一 PR 可追加提交。要判断评议覆盖哪些改动，应回到当时比较的差异。

- **Build Artifact（构建制品）** 由确定输入经实际构建形成、内容固定且可追溯来源的文件或文件集合。源码修订和发布记录各有自己的身份。
- **候选制品** 是团队选定用于本轮验证或发布的构建制品。 称为 **Release Candidate（发布候选）** 时，要具体说明已进入拟发布选择的制品、适用配置、依赖和范围。

同一提交也可能因依赖或构建参数不同而生成不同制品。

- **部署范围** 说明把哪份制品和配置装到哪些环境或实例。
- **开放范围** 说明哪些用户能从哪些入口实际使用。

部署到生产环境后，功能开关仍可能只向一组人开放。见[从代码评议到上线决定](../development/fields.md#change-evidence)。

- **Rollback（回退）** 恢复先前选定的组合。
- **Recovery（恢复）** 在运行语境下指受影响的服务重新达到所需能力。根因查明、永久修正及受损业务或数据的补救各有完成依据。
- **Deprecation（弃用）** 在 HTTP 中提示某资源已弃用或预定弃用。
- **Sunset（预计停止响应）** 指示预计不再响应的时点。两字段并用时 Sunset 不得早于 Deprecation。通知本身不改变支持承诺，也不证明现场停止响应。见 [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745) 和 [RFC 8594](https://www.rfc-editor.org/rfc/rfc8594)。

回退可以是恢复手段，已发生的外部决定仍须[按原操作核查](../evolution/service.md#outstanding)。

### 浏览器支持与交付判断 {#terms-checks}

- **WebDX Baseline（浏览器特性支持范围）** 按一组核心浏览器说明平台能力，区别于产品自己采用的配置基线。
- **Input Method Editor（输入法，IME）** 在文字组合期间可把回车用于选字。[输入行为](../development/fields.md#web-input)要根据完整输入过程判断。

- **Definition of Done（完成定义）** 针对指定工作产物或过程结果的一组完成判断规则。单项完成条件只是其中一部分。见[增量与接受记录的区别](../development/lifecycle.md#completion-and-acceptance)。
- **Acceptance Criteria（接受条件）** 针对确定接收对象和用途，约定在何条件下应观察到什么结果或特性才能支持接受。在正式验收中也称验收标准。满足条件与实际接受分别确认。
- **Test Basis（测试依据）** 提出测试问题、选择条件所依据的规格、规则、契约或已知失效模式。
- **Test Oracle（测试判定依据）** 为独立判断实际结果提供预期值、允许范围或应成立的关系。
- **Coverage Item（覆盖项）** 采用特定测试技术需要辨认和检查的具体对象。设计中包含该项、实际执行到该项以及能够发现错误，分别需要依据。
- **Entry criteria（进入条件）** 说明开始工作的前提。
- **Exit signal（出口信号）** 指从什么可观察的情形辨认一项工作如何结束。

例如发布可能执行、延后或取消，要查明实际发生了哪一种。材料可以齐全而授权仍未发生，见[成果关系](../development/lifecycle.md#result-relations)。

- **User Acceptance Testing（用户验收测试，UAT）** 由业务使用者按接受条件试办实际任务。智能体可以协助准备证据。需要正式签认时，由有权的业务方作出决定。
- **Production Readiness Review（生产就绪评议，PRR）** 查上线所需的运行条件。

分别对照[用户与运行两种结论](../development/verify.md#basis-work-verify)和[实际开放](../development/launch.md#basis-work-launch)。

## 自主与监督 {#terms-control}

- **Autonomy（自主性）** 体现在一项活动中谁完成正常判断、谁发现越界、谁控制后果。[L0 至 L4](../evolution/autonomy.md#activity-levels)是本书提出的分工简写。
- **Autonomy Level（自主等级）** 描述具体活动在明确起点、终点和适用条件下的分工。
- **Coverage（覆盖范围）** 说明涉及哪些工作。
- [权限（Authority）](#terms-team)的边界须依据具体工作确定。自主程度提高后，原有授权范围仍然适用，除非有权者另作决定。

同一岗位可独立报告不合格，却无权豁免缺陷。三者都不能直接折算为长期成熟度。

- **Participation（参与）** 说明成员实际在哪些活动中作了什么贡献。
- **Readiness（准备度）** 说明能力、资料、工具、规则和组织条件的具备程度。
- **Human-in-the-loop（人参与工作过程）** 可以指人作专业判断、批准、监督或处理例外。

授权前要明确人的具体工作及干预条件。

**自主程度** 按具体活动划分。L0 由人承担，L1 由 Agent 局部辅助，L2 由 Agent 完成正常工作、人主动监督，L3 还要求能发现例外并及时交给人接管，L4 则要求在界定的失效范围内，即使人不能立即介入也能控制后果。SAE 的驾驶自动化等级、AWS 的工作自动化分类、SFIA 的专业责任等级各有用途，不能按数字换算。见[自主范围与能力保持](../evolution/autonomy.md#activity-levels)。

- **Supervision（监督）** 包括主动寻找关键偏差，或在约定触发条件出现后介入。
- **Takeover（接管）** 与一般的 [Handoff](#terms-team) 相比，还要求接替者实际取得处置所需的信息、权力与控制手段，来得及行动。收到告警还不足以证明这一点。

- **Fallback（失效时的后备处置）** 指原安排已无法可靠继续时，采取替代行动将影响限制在允许范围内。它可能保留旧服务、暂停使用新结果或改由人处理。须在[影响发生处](../evolution/professional-autonomy.md#takeover-window)核实。恢复正常工作另查[恢复条件](../evolution/service.md#recovery)。
- **Shadow operation（影子运行）** 在不改变正式处理结果的条件下，同步形成可对照的独立判断。可发现[人在替 Agent 补什么](../evolution/autonomy.md#complete-work)，不能证明现场处置已经奏效。[各术语采用的参照及边界](./sources.md#autonomy-sources)说明哪些是本书的设计。

[返回全书目录](../read/index.md#contents)　·　[返回术语分组](#terms)
