# 查阅

同一项需求的表达、获准采用、实际承接以及有权者作出的投入决定，是不同判断。先看自己准备依据这句话做什么，再查相应的成果。若一项决定要用到多种依据，逐项核对它们是否属于同一范围和有效版本。

- **词义、相邻概念与权源。** 从[术语与工作模型](#terms)取得简义、适用边界及正文唯一主定义；从[专业原典与适用范围](#sources)查直接来源与本书选用条件。
- **谁贡献。** 从[角色和贡献](./roles.md)查主责、共同承担以及谁有资格作决定。
- **如何使用。** 从[实践所需的依据](./results.md#practices)按手头问题找能支持判断的成果。
- **阶段交出什么。** 从[发现](./results.md#discovery)、[定义](./results.md#definition)、[设计](./results.md#design)、[规划](./results.md#plan)、[建设](./results.md#build)、[验证](./results.md#verify)、[发布](./results.md#launch)、[运行](./results.md#operate)或[迭代阶段的成果](./results.md#iterate)核对形成条件、适用范围和后续用途。

若还在判断值不值得继续，先查[获批预算与投入承诺](./results.md#aws-l138)覆盖什么，再看[发现阶段的去留决定](./results.md#aws-l139)是否允许投入详细定义。暂缓也是一种有效决定。按这套 AWS 固定原典查用时，即便决定继续，也还需辨认定义阶段出口决定具体允许什么。本书各有界工作能否进行，应按实际授权、真正必要的专业输入及工作项依赖判断，不把某个全局阶段出口当每项局部工作的统一前件。

## 从手头的判断出发 {#decide}

| 接下来要做的事 | 到哪里查 | 特别留意 |
| --- | --- | --- |
| 拟定判断通过与否的办法 | [可测的接受条件](./results.md#aws-l175) | 能写出预期，也可能仍在起草 |
| 据此约束设计和测试 | [需求获准](./results.md#aws-l174) | 采用了哪一版，排除了什么 |
| 接下本专业那一部分工作 | [跨专业需求确认](./results.md#aws-l199) | 谁实际执行，谁还留有条件 |
| 决定是否投入设计 | [定义阶段出口决定](./results.md#aws-l200) | 谁能作决定，何时可以行动 |

设计改变了成本估计，原范围和预算还有效吗？查[范围与预算确认或变更请求](./results.md#aws-l245)，分清维持原约、正式提出变更和取得变更批准。再查[进度与预算基线承诺](./results.md#aws-l321)，看双方签认的基准是否也已调整。

有了[开放决策材料](./results.md#aws-l546)，还要查[是否开放的决定](./results.md#aws-l547)允许谁在什么条件下使用。即使[生产部署记录](./results.md#aws-l551)列出了这一版，也要查面向该人群的开关、权限和实际取用。

运行中出现故障，先从[事件调查报告](./results.md#aws-l609)看影响到了谁，查[事件通报的批准与送达](./results.md#aws-l605)，再看[客户问题解决记录](./results.md#aws-l627)能否证明原来的事还办得成。

补丁已发布，为什么老用户还在求助？从[已发布的应用补丁版本](./results.md#aws-l704)核对修复范围和实际抵达情况。若反馈还会改变后续投入，可沿[收益缺口分析](./results.md#aws-l709)追到[产品组合投资决定](./results.md#aws-l684)。

表中四问只是定义阶段的一部分。[需求文档 L173](./results.md#aws-l173)、[可测接受条件 L175](./results.md#aws-l175)及[签署生效的产品章程 L168](./results.md#aws-l168)是原典所列工作产物（Artifact）；[获准采用的需求 L174](./results.md#aws-l174)是特定版本获准的实际结果（Outcome），不是文稿本身。组织评议的业务分析师不因主责整理而取得批准权；L199是实际执行方对自己承担部分的专业确认，L200是另行有权判定定义阶段出口的结果。查明真实角色和授权，不能凭一项成功自动取得下一项许可。编号用于追溯出处，不能据编号大小推断先后，[原流程的汇总栏目](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L202)也不改变具体卡的专业分类。要看四者如何配合，可读[需求如何交接](../chapters/requirements.md#commitments)。要判断换人之后谁的话有效，可从[组织责任](../chapters/organization.md#responsibility)查起。

## 术语与工作模型 {#terms}

此处是统一查阅中的精确辞义定位，不是独立于正文的另一套专业模型。各领域正文解释完整含义、边界与关系；这里用短义、易混淆的条件及主定义链接帮助读者查准术语。原文中同名外部概念须按原模型读，真正工作仍依据适用版本、实际权责与效果证据。可从相应术语回正文继续当前真实任务。不从术语定义推导新增产品功能、实际任命、技术准入或业务授权。

### 个人、组织、任职与权限 {#terms-organization}

#### 个人、智能体与个人智能体（Person、Agent、Personal Agent） {#term-person-agent}
Person 是实际参与、表达意图或作决定的自然人；本书 AI 技术语境的 Agent 是能够在条件范围内利用信息作判断并行动的智能体，区别于 Person；W3C 组织本体中的 foaf:Agent 是广义主体，包括自然人与组织，不能把外部类型约束机械套入本书（[相应原义](../chapters/organization.md#team-model)）。Personal Agent（个人智能体）是以个人为服务对象、在适用条件与授权范围内协作、工作和积累经验及成果的智能体主体，不是抽象能力或岗位。普通协助、一次具体工作承接与持续委任并不相同，可以按不同目的选择并存；是否需要团队是另一个判断。人可以直接组织适任专业团队，也可以只与个人智能体协作；理解个人智能体的潜在优势与真实兑现条件是本书的重点之一。理解个人意图、熟悉的 Bot 或操作工具的能力都不自行授予代表权。Bot 是平台上的自动化协作身份或入口，不必等同持续主体、会话、任职或真实业务许可。[主定义](../chapters/introduction.md#intro-benefits)、[个人协作](../chapters/delegation.md#personal-collaboration)、[协作安排](../chapters/delegation.md#arrangements)、[选择持续委任](../chapters/delegation.md#fit)。

#### 人类负责人、产品负责团队与产品智能体团队（Human Owner、Product Owner Team、Product Agent Team） {#term-teams}
Human Owner（人类负责人）承担实际产品责任，可亲自履责或委托适任者协助与承担；如需代表行为另有真实授权，并保留未授予的决定权。Product Owner Team（产品负责团队）在本书当前安排中由 Human Owner 与真实受任的 Delegate 小组构成，受任小组可以由适任的人、个人智能体或各自具名的混合成员承担相应职责；人类产品负责侧并不因没有个人智能体而少承担产品责任。本书的这个两队安排并非通用产品责任的唯一实现。产品负责团队主动贯穿九阶段推进产品责任：发现、定义（Discover、Define）由产品负责团队主导组织研究与产品判断。适任 Product Agent Team（产品智能体团队）从早期提供专业反证；设计、规划、建设（Design、Plan、Build）由其承担专业主责，产品侧对适用工作项保持独立产品评价；从验证（Verify）起，本项目现行 Delegate 小组主责组织产品质量评价与实际接收，接续发布的放行评价、运行的主动使用与反馈及迭代的产品判断。技术验证、实际工程交付与运行仍由适任 Product Agent Team 承担。具体决定须核真实有效授权；阶段和人数不是硬性团队边界，不因人员兼任而可自签相应独立验收。[主定义](../chapters/organization.md#two-teams)。

#### 产品负责人、产品发起人（Product Owner、Product Sponsor） {#term-product-owner}
一般 Product Owner 是对具体产品及范围承担目标、价值、有效承诺、取舍与持续履责并组织独立评价和反馈的产品责任承担者；实际可由个人、受任负责人或有明确职责的协作安排履行，承担产品责任不自然取得全部批准权。本书当前 Human Owner 与受任 Delegate 小组是这一职能的具体组织实现。Scrum Guide 中一人承担的 Product Owner 是其特定框架角色；AWS 样例的 Product Owner 与 Product Sponsor 是其专业角色，分别关注价值/增量选择与战略/投入，均须核实际制度和授权。旧本书译作“产品赞助人”仅为早期同一 AWS 角色译名，当前统一为产品发起人。[通用产品责任主定义](../chapters/organization.md#product-owner)、[AWS产品负责人](./roles.md#role-2)、[AWS产品发起人](./roles.md#role-1)。

#### 组织、团队、成员（Organization、Team、Agent Team、Member） {#term-member}
Organization 是按共同目标、规则和权责形成成员参与及协作关系的组织；Team 是围绕共同工作目标组织起来、共同承担工作并对可判断的整体结果负责的群体，可以跨组织或短期组成。一支团队可承接多个产品、项目或独立维护对象，一项产品亦可由多队分别履责；每一承担关系按实际对象、范围、结果、期间及接续分别判断。Agent Team 是有智能体实际参与专业工作和责任分工的 Team，也可有人类成员；全部由人组成的 Team 不属于本书 Agent Team 技术语义；多个模型调用、会话或岗位名不能证明团队真正成立。Member 表示主体在具体组织中的真实成员身份，本书 memberOf 表示实际组织归属关系；外部 W3C org:memberOf 可表更广义关联或参与，不能据此推断本书真实 Member 身份。组织成员身份、组织归属、Team 实际参与、具体工作承担、岗位任职及代表权分别查证，筹建、成立与受约束的专业工作开始也不能混同。[通用组织与团队主定义](../chapters/organization.md#team-model)、[岗位与成员关系](../chapters/organization.md#post-and-role)。

#### 岗位类别、岗位、专业角色（PostCategory、Post、Role） {#term-post-role}
PostCategory 定义同类岗位稳定目的、通常职责、通常职权与答责对象；具体 Post 采用类别并细化实际范围。Post 是由有权个人或实际组织保留的持续责任位置，可能暂缺成员；组织岗位归实际组织，个人保留的岗位不必虚设组织。Role 是可独立于具体成员或岗位采用的专业贡献定义，其活动、能力和产物可供多个岗位采用，角色名不自行产生某一组织的决定权。[主定义](../chapters/organization.md#post-and-role)、[岗位职责](../chapters/organization.md#post-categories)。

#### Delegate、Chief、Worker 与小组负责人 {#term-post-categories}
Delegate 是产品负责侧代理人岗位类别，稳定承担受任范围内产品责任的研究、协调与持续履责，本项目现行分工下由 Delegate 小组从 Verify 起主责组织独立产品评价直到迭代，并非每一成员或岗位天然取得全部决定权；实际具有约束力的代表决定及有权接收另核真实授权。Chief 是专业团队对已承诺整体结果进行统筹、分派、协调和交验组织的岗位，向真实委托责任方答责；Worker 向实际团队及 Chief 交有据的专业结果，保留独立异议。本书探索一个 Chief 统筹岗位与按需多个 Worker 岗位，实际人和 Agent 可以兼任适当岗位，非普遍人数制。Leader（小组负责人）可为实际组内协调分工，不据此设新岗位类别或取得外部代表权。[主定义](../chapters/organization.md#post-categories)。

#### 岗位任职关系（Membership）与 ORG 的相关术语 {#term-membership}
本书局部用 Membership 指实际主体与具体 Post 的任职关系，查真实任命依据、适用期间、职责与有效权限条件；当前成员的身份和既有任职效力各自成立。[主定义](../chapters/appointments.md#term)与[组织关系](../chapters/organization.md#post-and-role)。[W3C ORG](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships)中 org:Membership 是 Agent–Organization–Role 的组织参与关系，可选 memberDuring；该期间不等本书具体 Post 任职期或任命授权。holds 从主体指向 Post，heldBy 是反向；当真实 Post 所属组织与相应 Role 等关系具备时可按外部模型推知组织参与，不反推具体 Post 或代表权。postIn 是岗位所属实际组织；本书 memberOf 表示真实组织归属，外部 org:memberOf 可表更广义的关联或参与，不能据此推定本书成员身份或实际任职。本书个人保留 Post 不强造组织或新设 PostHolding 概念。禁止用外部同名术语替换真实任职证据。

#### 职责、主责与答责（Responsibility、Responsibility for Work、Accountability） {#term-responsibility}
职责说明主体应承担哪些任务、结果与后果；工作主责针对具体真实工作、适用范围、实际生效与结束条件。Accountability 表示向真实有权责任方说明依据、实际履责及影响，接受相应专业审查和纠正义务。专业主责、共同贡献、组织权力、产品结果接收不相同。[主定义](../chapters/organization.md#responsibility)。

#### 委任、承接、委授（Mandate、Assignment、Delegation） {#term-mandate}
Mandate 是有权方确定的持续责任委任及适用范围，可授具体主体，或涉及具体岗位及任职条件。Assignment 是某项特定工作的实际承接，不一定经由新任职、持续 Mandate 或具有约束力的代表行为。Delegation 是有权者在可委授范围明确转授职责或具体权限的安排，保留原有决定与答责条件；委授不自动解除原责任或扩大权力；有持续职责并不自动有权代表本人作决定，普通协助也不以持续委任为必要前件。[主定义：持续委任与承接](../chapters/representation.md#mandate)、[协作安排](../chapters/delegation.md#arrangements)、[实际工作承接](../chapters/work.md#assignment)。

#### 授权、业务权限和决策权（Authorization、Authority、Decision Rights） {#term-authorization}
Authorization 是有权者在对象、行动、范围、条件及生效界限内给予实际许可；Authority 指依据组织制度、实际任职或有效授权取得的业务职权。Decision Rights 说明对特定选择谁可作有约束力的决定、谁保留权力、必要参与者与停止条件。意图与授权各自有依据，推断一个人期望什么并不能产生代表权。读取或编辑工具的权限与业务权限不同；撤销、换任或适用条件变化须查当前实际权源，不从前任有效签名推出现在一定许可。[实际决定权](../chapters/representation.md#authority)、[授权撤回](../chapters/representation.md#withdrawal)。

#### 实际行动、行动主体与代表行为（Action、Actor、actedOnBehalfOf） {#term-action}
Action 是实际采取或可能获准的具体动作，而非业务结果本身；Actor 是识别实际行动的主体，通常追到真实 Person 或 Agent，而非只写机构、平台账号或职位。[W3C PROV-DM](https://www.w3.org/TR/prov-dm/#term-delegation)的 actedOnBehalfOf 描述实际代理者代表另一个主体活动的来源关系，不从某项出处记录生成有效授权。代表行为、普通专业工作与后继责任承接分别核实。[主定义](../chapters/representation.md#decisions)。

#### 角色说明、角色族与技能要求（Role Profile、Role Family、Skills Profile） {#term-role-profile}
Role Profile 组织角色的目的、责任、活动、实际结果、依赖和适用前提；Role Family 是按相关专业工作组织知识和发展范围的分组，不表示组织汇报或额外权限；Skills Profile 是为承担具体专业职责所需的技能组合、熟练程度与适用条件。不能用名录或标签确定现实任职与能力。[主定义](../chapters/appointments.md#role-fit)。

#### 知识、技能、能力、胜任（Knowledge、Skill、Capability、Competence） {#term-competence}
知识包含经适当组织的专业原理、事实与规则；Skill 是运用知识及方法进行专业工作的本领，区别于承载可复用方法、规则及辅助资源的 Skill package（技能包）。Capability 指主体在给定条件取得所需结果的实际能力；Competence 指在具体职责、工作条件和质量要求下可靠履责的能力，应有适用实际证据而非凭名义或访问工具判定。[主定义](../chapters/appointments.md#profiles)、[工程能力](../chapters/engineering.md#capability)。

#### 交接、接管（Handoff、Takeover） {#term-handoff}
Handoff 是实际把工作、必要依据和责任交到接手者；实际接任应能按自己的真实身份取得原件、明确未结范围及下一步并实际承责。Takeover 更关注接替处置所需的真实信息、权限、能力、控制手段及可用时间。传消息、文件、签认记录或排好会议不能代替实际接下责任；涉及岗位变更还须核新有效任职。[交接责任](../chapters/representation.md#handover)、[接管](../chapters/autonomy.md#takeover)、[运行责任](../chapters/service.md#takeover)。

### 产品价值、领域、需求与实际生命周期 {#terms-product}

#### 产品、项目、研发轮次（Product、Project、Cycle） {#term-product-project}
Product 是面向实际使用者持续提供价值及能力的产品或服务对象，不是建设产品的组织。Project 是投入特定资源取得明确结果、有结束条件的临时工作；Cycle 是围绕一组需要共同评价的产品结果开展与实际结束或重议的研发经历，可跨阶段、增量和发布。项目结束或一轮停止不能取消实际仍有效的产品义务。[主定义](../chapters/product.md#continuing-duty)。

#### 业务目标、产品目标、需要与机会（Business Goal、Product Goal、Need、Opportunity） {#term-need}
业务目标是组织期望发生的改变；产品目标是计划为产品或使用者达到的实际状态或结果。Need 是真实待解决的问题或可利用机会；Opportunity 来自有依据的困难、风险或可改善的情况，不自动意味着已经选择投入目标或产生履行义务。不能把人的意向直接变成当前要求。[主定义](../chapters/investment.md#opportunity)、[需求规格](../chapters/requirements.md#specification)。

#### 解决办法、改变举措和产品改变（Solution、Initiative、Product Change） {#term-solution}
Solution 是在限定情境满足需要的方式，可以比较现状、其它路径及不建。Initiative 是围绕问题或预期改变而提出并可综合评议的工作举措；不必总是产品项目。Product Change 是相对于实际确定参照状态拟发生或已发生的范围内变化；文稿修订不自动证明实际行为已变。提案、批准和实施分别查证。[主定义](../chapters/solution.md#alternatives)、[产品范围取舍](../chapters/product.md#define)。

#### 业务领域与五类专业模型（Domain、Business Domain Model、Product Model、Requirements Model、Design Model、Data Model） {#term-domain-model}
Domain 是产品服务的现实业务、对象和规则。区分业务领域模型（业务事实及适用规则）、产品模型（用户价值、产品能力及承诺）、需求模型（必须满足或拟研究的条件及效力）、设计模型（团队所选实现办法及约束）、数据模型（为实现与维护所需的数据语义、身份、关系和时效）。一个模型可有若干真实视图；不能由表现图的数量或旧名称证明模型完整，不要求数据库实现全部概念，也不机械强制五图。[主定义](../chapters/foundations.md#models)。Concept Model 强调概念和语义结构，Domain Model 关注现实领域事实与变化，两者可以相互参照。本书五类模型选择同一电子书作为具体产品对象：真实读者所需的专业知识、阅读路径和内容结构等；内部工作管理的对象只说明工程体系的实际采用与反馈，不是电子书的最终产品模型。

#### 业务事实、规则、过程与事件（Business Fact、Business Rule、Business Process、Domain Event） {#term-business-model}
事实是在明确对象、条件与时点有依据成立的情况；规则规定事实判断及适用时的允许、必须或禁止条件；过程是由实际事件触发协同活动取得业务结果的组织；事件则是实际已经发生的变化或动作。消息产生、送达、实际生效和被某方察知的时刻不一定相同，需确认实际效果及权源。[主定义](../chapters/requirements.md#context)。

#### 愿景、战略、产品范围、路线图（Product Vision、Product Strategy、Product Scope、Product Roadmap） {#term-product-direction}
愿景说明长期为谁改善什么及价值方向；战略是选择目标使用者、问题、实现优势与不做范围；范围说明对象、能力、实际条件、程度、质量和排除；路线图表示依据现有认识拟追求结果、优先关系、依赖与可能变化。研究和拟议路线不等已批准投入或正式履约义务。[主定义：方向与路线图](../chapters/investment.md#strategy)、[产品范围](../chapters/product.md#continuing-duty)。

#### 市场范围（TAM、SAM、SOM） {#term-market}
TAM 是在明确产品类别、适用人群及计量口径下的总体潜在市场；SAM 是受实际服务边界与条件限制、可以覆盖的其中一部分；SOM 是依竞争、渠道、获取及履约能力等真实证据合理可争取的范围，不等于已经触达、签约或实际采用的人群。实际市场数据、时间及估计假设须分别核查，不将本书的理论市场范围当已测量结果。[主定义](../chapters/investment.md#market)。

#### 价值假设、经济收益与投入论证（Value Hypothesis、Benefit、Business Case） {#term-value}
价值假设是关于通过什么机制、在何条件下给目标使用者带来真实可反驳改善的解释；Benefit 是相对确定比较参照实际获得的有用改变，区别预测及已制造产物。达标对照既定目标，改善比较实际相称对象及条件的变化；影响与归因需有依据的反事实、可比条件及其它因素判断，不能由前后变化推出因果；不能分离时可据真实机制链判断贡献与未知。收益实现要查真实受益者、结果、持续时间和增量代价；释放时间、成本避免、实际支出减少非同一事实。Business Case 比较价值、总成本、风险、替代、关键假设及投入机会，供有权者判断继续、调整、暂缓或停止。历史投入不自动证明下一笔值得，也不免既有义务。[实际价值评价主定义](../chapters/operation.md#value-evaluation)、[价值假设](../chapters/investment.md#hypothesis)、[经济性与可负担性](../chapters/investment.md#affordability)：比较预期价值与成本、风险及机会成本不等能按期提供所需资源，既有义务和现金或资源约束另判；已计入相对收益的机会成本不重复扣除，无实际回报数据不宣收益。[实际投入判断](../chapters/operation.md#decision)。

#### 承诺、产品章程与项目章程（Commitment、Product Charter、Project Charter） {#term-commitment}
承诺是有权者有效作出并应履行的约定；提出草案、建议或技术可行性并非承诺。AWS 样例 Product Charter 组织产品范围、经营及决定权等；PMI 的 Project Charter 是有权签发并使项目获得组织资源授权的材料，是否实际能够开工仍查前件。其他产品按有效制度确定相应安排，不能把参照的名称或模板当许可。[相关成果：产品章程](./results.md#aws-l168)、[范围与签认](../chapters/requirements.md#commitments)。

#### 产品能力、业务能力、特性与产品增量（Product Capability、Business Capability、Feature、Increment） {#term-product-capability}
Product Capability（产品能力）说明特定产品在约定条件下能够帮助实际使用者取得什么结果；Business Capability（业务能力）属于组织在业务条件下持续取得业务结果的能力，可以由人、组织制度及多个产品共同支持，组织能办成事并不证明某一产品具有相应能力。Feature（特性）是相关方可辨识的有价值产品特征，由密切相关的要求支持。Increment（产品增量）是在确定范围内可独立取得和使用的成型产品结果，既包括首个独立可用的产品结果，也包括在已有成果基础上新增或改变的可用结果；不能以局部代码、产物或已接工作冒可用产品增量。[主定义](../chapters/product.md#continuing-duty)。

#### 原型与最小可行产品（Prototype、MVP、MVP Scope） {#term-mvp}
Prototype 用于比较方案和消除专业不确定性，可能只有模拟条件或局部实物。MVP 是面向选定用户的最小而连贯可用的实际产品结果、能够支持价值或学习判断；MVP Scope 确定本次必要范围、质量及排除项。独立内部样品或部件不自动构成公开可用产品。[原型与真实使用](../chapters/experience.md#decision)、[真增量](../chapters/implementation.md#evidence)、[AWS L402](./results.md#aws-l402)。

#### 需求、需求表达与规格（Requirement、Requirement Expression、Specification） {#term-requirement}
Requirement 为需要或目标形成的可使用表达，包括所需行为、质量、条件与约束；并非每个拟议要求均获采用。按业务、相关方、解决方案和过渡用途区分相关需求；实现与研究对象的规格可以描述现有事实，不自行成为新增义务。Requirement Expression 是需求在特定规格、条款或可追对应中的实际表达，不必为表达方式重复制造需求实体。Requirements Specification 是针对明确对象、范围和用途组织的一组需求表达，给后续共同专业判断使用；具体要求是否生效另查有权决定。[主定义](../chapters/requirements.md#specification)。

#### 需求架构（Requirements Architecture） {#term-requirement-architecture}
需求架构组织全部实际需求之间，以及需求与设计、业务对象和产品目标之间的关系，明确共同业务语义、跨方契约、联合要求和各专业自身规格的作用，不由文章目录或工具内的父子层级代替。实际分解及关联基于用途、影响、责任、变化与验证，须能追到相应原义及有效要求。[主定义](../chapters/requirements.md#requirements-architecture)。

#### 用户故事、用例与场景（User Story、Use Case、Scenario） {#term-user-story}
用户故事从受益角色表达所需行为和用途；用例表达参与者实现目标时的可观察交互及结果；场景给出一段有明确条件与先后的实际或拟评估行为。同一 Need 可导出多个 Requirement，一个具体 Requirement 也可由 Feature、User Story、Use Case、Scenario 等不同视角协同表达；Use Case 可涵盖多项要求。依据真实责任、变化、用途、适用边界及可追关系判断需否独立维护，不默认四套文件、对象或模板。书中真实案例只采用本书真实发生的事实，其它案例须事前获 Human Owner 确认；专业判据仍可分析正常、拒绝及异常边界。[主定义：需求表达](../chapters/requirements.md#requirement-expressions)、[产品特性](../chapters/product.md#continuing-duty)。

#### 需求修订、配置、基线、现行规格（Requirement Revision、Requirements Configuration、Requirements Baseline、Current Specification） {#term-requirement-baseline}
需求修订辨认一项要求在某个准确版本的表达；配置是在明确目的下选定的一组需求修订及实际定义、关系和约束，每项要求须选明具体适用修订；不同用途可以并存，候选冲突或待决定范围及影响应明确标出，不冒已采用一致基线；需求基线是为明确用途经有权采用的固定配置及适用条件，可用于比较并按真实变更控制演进。现行规格指具体当前对象、用途和时间真正适用的所有要求，可能由多个已授权基线、例外及调整形成，不等最新文件。Baseline（基线）的共同含义是为特定用途确立的固定参照；协作基线是工作参与方在真实合法范围内共同明确目的、适用要求、实际职责与规则的描述，是否正式采用及其效力要另查有权决定，不新设业务对象或审批层。数据或工程版本何时可继续使用须核实际关系。[主定义](../chapters/requirements.md#requirements-configuration)。

#### 变更提案、差异规格、可追溯性（Change Proposal、Delta Specification、Traceability） {#term-change}
变更提案说明动机、对象、备选、影响与需有权决定的问题；差异规格表达相对于确定依据拟改变哪些具体条件。Traceability 使相关需要、决策、采用版本、设计、检验、实际结果及反馈可相互追查，不凭一个文档名或引用判断生效。记录的采用、实际实现以及影响范围应区分。[主定义](../chapters/requirements.md#baseline)、[变更控制](../chapters/implementation.md#revision)。

#### 产品开发生命周期与阶段（Product Development Life Cycle、PDLC、Phase） {#term-pdlc}
PDLC 是本书研究具体产品从问题机会、定义与选择、设计规划、建设验证到发布（Launch）、运行与迭代的九阶段专业完整视角。Phase 是围绕共同目的的多项真实专业活动与结果；不同阶段根据真实因果可以并行、交叠、反复与回返，无需从头开始或九次统一审批。Plan 是其中专业规划活动所处阶段，不是另造 Goal-Plan-Tasks 三层业务对象。[主定义](../chapters/product.md#handback)。

### 工作、专业活动与事实依据 {#terms-work}

#### 工作、工作管理、工作项、待办及实际执行（Work、Work Management、Work Item、Backlog） {#term-work-item}
Work 是为实现或改变实际结果开展的有目的活动；Work Management 组织、维护和改进工作范围、责任、成果、约束、依赖、资源、状态、验证和接续，是可独立建设、交付和采用的通用工程能力，在适用的工程、组织及具体产品工作中共同使用。Work Item 是持久业务工作对象，记载具体约定及责任，实际承接（Assignment）与实际开展的活动（Activity）、执行尝试（Attempt）、会话（Session）、运行（Run）分开确认；普通执行任务不是额外通用业务实体。Backlog 可登记已知范围而未承诺开始，选择、批准、具名承接、第一真实动作、交件及有权接受各自成立。旧称 Work Issue 是本书早期用法，当前采用 Work Item。真实组成、直接整项依赖及局部非阻塞关联按业务确定；Issues+Projects 是本项目实际采用，不是通用定义。[三域共同工作关系](../chapters/foundations.md#work-domains)、[工作集](../chapters/work.md#work-set)、[依赖](../chapters/work.md#dependencies)、[具体执行](../chapters/work.md#execution)、[实际承接](../chapters/work.md#assignment)。

#### 活动、动作与执行记录（Activity、Action、Execution Record、Workflow、Run） {#term-activity}
Activity 的专业定义说明某类活动的目的、输入、方法、真实条件及预期结果；一次实际 Activity 由真实参与者在具体条件下开展并产生实际影响。Action 是具体动作。Workflow 组织执行之间的条件、依赖和分支；Run 是实际一次运行。Execution Record 是原生定位的一次执行经过；专业活动和运行可以多对多，成功重跑不消除先前真实影响，不由运行工具名制造业务对象。一次通知确实送达、实际接责、执行首步和真正结果接续分别查证。操作回执不明先核真实外部作用，已完成不重复；在同一真实业务操作身份下，有据的目标端幂等或去重保护真实成立、当前有效输入及授权和安全条件也成立时，可在该保护范围内安全重试，其他有风险未明动作停止并交有权者处置。[实际恢复与接续](../chapters/work.md#resume)、[主定义](../chapters/foundations.md#outcomes)、[执行接续](../chapters/work.md#execution)。

#### 工作产物、实际结果（Artifact、Outcome） {#term-outcome}
Artifact 是已实际形成、能经适用条件复取的专业产物，包括候选、不符合的报告或实物。Outcome 是与目的相关、实际发生且可核实的事实或状态改变，可能未达目标或产生负结果。过程结果、产品使用者真实所得以及价值和成本效果须分别辨认；“成果”可以泛指两类，但不能仅凭记录存在或动作完成推出所述实际结果。具体工作需要交给谁、交到什么程度，按真实委托的范围及必要条件判断，不因产物存在就生出额外交付义务。[主定义](../chapters/foundations.md#outcomes)、[实际委托范围](../chapters/work.md#commission)。

#### 接受、有权决定与状态（Acceptance、Decision、Status） {#term-acceptance}
Acceptance 是有权者针对真实固定对象、事先适用目的与独立证据作出的实际接收决定，结论可以是接受、部分接受、退回或拒绝；接受一份负面评价不等受检产品合格，采用决定、实际采用及效果须分别取证。Decision 是有权主体的真实选择，效力按对象、范围、条件及时间判；Status 标明实际对象当时状态，不能代替责任、实际证据或结果。独立专业判断、验收决策、开放和持续义务均分别成立。[共同主定义](../chapters/foundations.md#outcomes)、[产品接受判断](../chapters/acceptance.md#decision)、[组织责任](../chapters/organization.md#responsibility)、[工作项接受](../chapters/work.md#acceptance)、[采用区别](#term-decision)。

#### 提案、建议、批准、采用决定、实际采用与替代（Proposal、Recommendation、Approval、Adoption Decision、Adoption、Supersession） {#term-decision}
提案或建议提出拟议改变及专业依据；Approval 是有权主体对明确对象同意，可能是最终决定或某项条件；Adoption Decision（采用决定）确定选择哪些内容、范围及适用条件；Adoption（实际采用）是相关主体按相应条件实际落地应用或使用，既可能由主体自主采用，也可能根据有效组织安排采用；命令、权限开通或适用决定不等实际使用，不能据此推出本人自主偏好、实际贡献或收益。决定、实际采用及其有效结果分别取证；Supersession 是新决定改变指定重合范围的旧效力，保原合法未改变的约定。新内容的存在和采用一个版本不能自行使其它备选、承诺、授权或实际环境生效。[主定义](../chapters/rules.md#supersession)、[工程体系采用](../chapters/engineering.md#adoption)、[实际采用](../chapters/operation.md#adoption)、[需求基线](../chapters/requirements.md#baseline)。

#### 证据、内容定位、取用、决定记录（Evidence、Content Location、Usage、Decision Record/Log） {#term-evidence}
Evidence 是针对确切对象、时点、范围和主张实际可核的事实依据；Content Location 让人追到固定源、修订和必要内容而非浮动名称，例如具体仓库提交和路径。Usage 是实际活动按条件利用了某输入。Decision Record 记真实选择及作用范围，Decision Log 按实际议题组织或定位各真实决定，不造重复事实账或以日志身份代实际授权。查真用处和更新效力，当前无法取得处保未知。[主定义](../chapters/environment.md#records)、[规则变更](../chapters/rules.md#decisions)。

### 通用工程体系及实际采用 {#terms-engineering}

#### 工程体系、项目采用、产品开发实践（Engineering System、Adoption、Product Development Practice） {#term-engineering-system}
可独立复用的 Engineering System 由专业知识、规范、方法与实践、工程资产、实施机制及其治理维护构成，可形成有明确用途、适用条件、真实依赖、输入输出和可判接受边界的能力单元，并按共同语义及真实接口组合方法。须区别可交付的共用知识或资产、具体产品选定组合后形成的项目采用结果，以及该环境中实际实践取得的工程结果，实际产品所得另证。项目采用按产品真实用途与权源决定适用版本、组成、补充及限制，实际工程实践应有其使用与效果反馈。[共同关系](../chapters/foundations.md#engineering)、[独立工程能力单元](../chapters/engineering.md#capability-unit)、[实际采用基线](../chapters/engineering.md#adoption-baseline)、[方法组合与接口](../chapters/methods.md#composition)。

#### 原则、政策、标准、规范（Principle、Policy、Standard、Norm） {#term-norm}
原则说明取舍应保护的目的；政策规定适用的治理边界；标准为一类对象提供可以共同遵循的约定；规范明确适用主体、条件、要求和限制。当前团队规范强度以有效指令中的必须、禁止、建议分别判读，不以规范存在证明实际采用和执行，不把当前用户限制擅自移植到所有产品。外部原典的词义按原文件语境保真。工作规范规定实际参与主体怎样履责；通用工程规范可按真实条件采用，具体项目工作规范落实适用权限与协作条件；产品规格规定产品本身应具备的功能、质量属性、行为及条件。规范、专业知识与方法、实际决定、工作记录和当前权源/状态不是一个对象。[规范主定义](../chapters/rules.md#force)、[三域关系](../chapters/foundations.md#work-domains)、[实际记录](../chapters/environment.md#records)、[产品规格](../chapters/requirements.md#specification)。

#### 方法、技术手段、规程、指南、专业实践（Method、Technique、Procedure、Guideline、Professional Practice） {#term-practice}
方法是系统获得某种认识或结果的路径，技术手段解决具体操作问题，规程表达适用条件下的操作与处置，指南提供可选择的办法，Professional Practice（专业实践）是面对反复出现的专业问题、在明确条件下可反复采用及检验的工作方式。工具和技能可辅助实践，不自动拥有适用决定或实际效力。[主定义](../chapters/methods.md#purpose)、[方法接口与实际组合](../chapters/methods.md#method-interfaces)、[适用裁剪](../chapters/methods.md#tailoring)、[三十项实践查阅](./results.md#practices)。

#### 工作环境、工作区（Work Environment、Workspace） {#term-work-environment}
Work Environment 是真实承担者开展具体工作所需的可用条件组合，包括资料、实际身份、权限、工具、设施、资源及依赖；Workspace 是具体设施中组织资料、协作或执行的位置，如资料空间、目录或工作树。环境可跨多个工作区及设施；同一共享目录、登录成功或工具可启动不等于具备实际所需条件、业务许可或独立验证能力。最小必要技术访问按实际主体、具体资源、动作、条件与期限配置，移交撤权的实际生效和在途工作另核；技术许可与业务授权不互推。[主定义](../chapters/environment.md#work-environment)、[环境条件交付](../chapters/environment.md#environment-delivery)。

#### 智能体工作支撑设施、两类Harness（Agent Harness、Personal Agent Harness、Agent Team Harness） {#term-harness}
Agent Harness 围绕智能体实际工作提供上下文与知识取得、工具行动条件、执行观察和必要接续等运行及工作支撑。[主定义](../chapters/environment.md#agent-harness)。Personal Agent Harness 直接面向个人与其个人智能体的普通协助、特定承接及持续协作；[面向个人的主定义](../chapters/environment.md#personal-agent-harness)。Agent Team Harness 为至少有一个智能体实际作为专业共同承担者的团队工作提供运行与工作支撑，团队可包含适任人类成员；[共同专业工作的主定义](../chapters/environment.md#agent-team-harness)。普通智能体辅助不等于实际共同专业承担，纯人团队也不因此成为智能体团队。两类可共用设施，同一设施也可服务纯人协作，不据此推定已经用于智能体团队。设施均不是智能体本身、全部工作环境或组织，不生成业务权力、团队成立或实际成果；使用设施与获得实际优势须另证。持续或共同工作中的信息、实际权源和行动条件见[共享信息怎样成为可用依据](../chapters/environment.md#harness-information)。

#### 配置项、修订、配置管理、运行配置（Configuration Item、Revision、Configuration Management、Runtime Configuration） {#term-configuration}
配置项是基于实际用途选定需单独辨认和控制变更的对象；Revision 指其确定版本；Configuration Management 维护身份、实际组成、变更及适用状态，基线是正式选定比较参照；Runtime Configuration 指实际程序和请求真正使用的配置、依赖及观察条件。保存、传播、加载和真实使用不相同。[主定义](../chapters/implementation.md#trace)。

#### 资源身份、版本前件与 If-Match（Resource Identity、If-Match） {#term-resource-identity}
先确认业务对象及其真实资源身份，再查版本、授权和业务适用条件。HTTP If-Match 将所选资源的当前实体标签与请求前件比较；即使标签匹配，若此前已选错资源，版本前件仍可能满足而业务操作错误。不能据此推定业务对象、操作许可及实际更新结果均正确。[主定义](../chapters/solution.md#resource-identity)、[RFC 9110 原义](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1)。

#### 架构决定记录、意见征求与质量场景（ADR、RFC、Quality Scenario） {#term-architecture-decision}
Architecture Decision Record（ADR）记录有持续专业影响的实际架构取舍、依据、条件、后果与效力及后续需重议的条件；经替代仍保真实历史，不由记录本身授业务权限。项目 Request for Comments（RFC）组织具体拟议变更、依据和征求意见，讨论不等有权决定，也不同于 RFC Editor 正式出版、来自多种文件流的 RFC 系列文献（并非所有 RFC 都是同一类标准）。Quality Scenario（质量场景）依据真实品质义务组织触发来源、刺激、环境、受影响对象、预期响应及可判断性质，不从候选行为倒填预期。[ADR及项目RFC主定义](../chapters/rules.md#decisions)、[质量场景主定义](../chapters/solution.md#quality-scenario)、[架构交验](../chapters/solution.md#handoff)。

#### Agent Notes、技能包、PSTACK {#term-agent-notes}
Agent Notes 是部分 Agent Harness 所采用的工程提案、选择、决定及理由的持久信息实践，活跃和历史记录的实际效力分别处理，不等对话记忆、日常状态或业务授权。Skill package 是可复用工程方法与资源的封装；Cursor PSTACK 是其工程实践/技能集合，Open Pstack 为社区移植并有版本与宿主差异，应核真实原件、实际加载、采用和效果，不把存在的技能当已具备能力。[主定义](../chapters/rules.md#agent-notes)、[方法与移植](../chapters/methods.md#port)、[实际来源](#sources-engineering)。

#### 形式规格、模型检查与静态约束（Formal Specification、TLA+、TLC、Lint） {#term-formal}
形式规格用精确定义的数学语义描述选定对象、状态、行为与性质。TLA+ 是规格语言，TLC 是模型检查工具，检查范围受模型、配置和所选性质限制；抽象规格到真实实现的精化/对应应另查，不由形式检查推出整个产品目的。Lint 是可机械判断的结构或语义约束的静态分析，规则准确性、合法近邻以及真实自动执行的适用范围还需独立判。[形式专题](../chapters/formal.md#sources)、[Lint 方法](../chapters/behavior.md#lint)。

#### 提交、合并请求、构建制品、发布候选（commit、Pull Request、Build Artifact、Release Candidate） {#term-build-artifact}
Git commit 固定记录一次代码快照及历史关系，Pull Request 是呈递评议和请求合入一组具体修改的方式；Build Artifact 是由确定输入经实际制造形成、内容固定且来源可辨的文件或集合。候选制品是选作特定专业评议的对象，Release Candidate 是实际选作拟发布候选的对象及其适用版本、配置与条件。重复部署原制品与制造新对象不同；必要运输封装独有身份及摘要，完整展开应对应真实原制品，不能冒原件。合入、制造、实际受检、接收和公开各有证据。[主定义](../chapters/implementation.md#reproduce)、[交验](../chapters/acceptance.md#exposure)。

#### 产品版本、制品发行、部署、发布阶段及开放许可（Product Version、Release、Deployment、Launch、Release Authorization） {#term-release}
Product Version 识别适用范围内持续说明的产品版本；Release（制品发布或发行）按有权决定使具体版本及制品在适用发行范围内真实可获得，不只是确定待发范围，也不等于部署或用户实际使用；Deployment（部署）将真实制品和配置投入指定环境；发布（Launch）阶段涵盖专业就绪、有权放行、面向目标使用者实际开放及初期稳定。Release Authorization（开放许可）是有权者在明确条件、用户及范围内作出的真实决定，不等于部署或分发制品。实际用户取用、用途、长期效果各有证据。[阶段与概念主定义](../chapters/product.md#launch)、[实际开放判断](../chapters/acceptance.md#opening)、[样例实际放行决定](./results.md#aws-l547)。

#### 回退、恢复、事件、弃用（Rollback、Recovery、Incident、Deprecation、Sunset） {#term-recovery}
Rollback 恢复实际可依靠的已知组合；Recovery 使受影响服务重新达到所需实际能力，真正用户补救、遗留义务和根因纠正另查。Incident 是需要按实际影响处置的事件。HTTP Deprecation（弃用通知）与 Sunset（预计停止响应时点）依 [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745)及[RFC 8594](https://www.rfc-editor.org/rfc/rfc8594)各自语义，两者并用时 Sunset 不早于 Deprecation；通知不自行变更有效承诺或证明现场已停止服务。[回退与恢复主定义](../chapters/service.md#recovery)、[回退控制](../chapters/acceptance.md#rollback)。

### 验证、运行与受益 {#terms-verification}

#### 验证、确认、接受（Verification、Validation、Acceptance） {#term-vv}
Verification（验证）判断对象是否符合当前适用要求；Validation（确认）判断对象在预期使用条件下是否能满足真实需要；Acceptance（接受）由有权者据实际预期、独立证据和固定对象作出接受、部分接受、退回或拒绝的决定。需求、原型与设计同样可开展相应专业活动，Verify 阶段主要面对实际拟投入使用的确切产品组合。独立工程技术验证和产品侧独立评价、实际有权接受不得互代。[主定义](../chapters/acceptance.md#verification-validation-acceptance)、[接受](#term-acceptance)。

#### 完成定义、接受条件、进入条件、退出信号（Definition of Done、Acceptance Criteria、Entry Criteria、Exit Signal） {#term-done}
Definition of Done 是针对具体工作结果的适用完成判断；Acceptance Criteria 是针对具体接收对象与用途应观察到的结果及必要条件；Entry Criteria 是开始适用活动的真实前提，Exit Signal 是说明其实际完成或结束的可观察事实。满足条件与实际有权接受不同，不从外部卡片的要求推导本项目固定的全局阶段关口。[可测接受条件](./results.md#aws-l175)、[工作接收](../chapters/work.md#acceptance)。

#### 测试依据、判定依据、预期与实际结果、覆盖与回归（Test Basis、Test Oracle、Expected Result、Actual Result、Coverage Item、Confirmation/Regression Testing） {#term-test}
Test Basis（测试依据）是分析、设计测试所依据的有效知识；Test Oracle（测试判定依据）是确定预期结果的参考来源或判法；Expected Result（预期结果）是从适用依据与判法、在具体明确条件下推得的可观察预期行为；Actual Result（实际结果）是从真正受检对象按所述条件得到的实际观察，缺证不冒符合或功能缺失。Coverage Item（覆盖项）是按适用测试技术从测试条件确定、需要覆盖的具体属性、对象、条件或组合，例如等价分区、边界值、状态、转换或适用的结构对象；列入设计、实际执行和可辨错误分别取证。Confirmation Testing 针对已知缺陷核修复，Regression Testing 核变化是否破坏仍需保护的行为，两者不等产品用途确认。测试设计、执行和设施维护有各自真实工作及责任，访问环境不等专业决定或设施写权。[测试设计主定义](../chapters/acceptance.md#test-design)、[独立预期](../chapters/acceptance.md#expectation)、[实际范围](../chapters/acceptance.md#limits)、[测试设施与责任](../chapters/acceptance.md#test-infrastructure)。

#### 用户验收与生产就绪评议（User Acceptance Testing、Production Readiness Review） {#term-uat-prr}
User Acceptance Testing 由适任业务代表或真实适用使用者，在允许的条件下按实际任务验证产品是否满足用途；专业试用、证据汇总和有权签认分别查。Production Readiness Review 判断切实运行、值守、观测、停止与恢复条件是否具备，不自行授予发布或业务责任。[主定义](../chapters/acceptance.md#task)、[生产准备](../chapters/acceptance.md#authority)。

#### Web 可访问性、浏览器支持范围和输入法（WCAG、WebDX Baseline、IME） {#term-web}
Web Content Accessibility Guidelines（WCAG）提供可访问性专业准则与适用符合条件，声称等级需实际满足适用范围内的全部对应要求。WebDX Baseline 描述特定核心浏览器支持情况，不能替代实际用户设备、产品配置基线、辅助技术与输入条件；IME（Input Method Editor，输入法）组合输入和确认提交是不同过程，不以单次按键推出实际搜索。具体采用和验收依真实阅读需求与固定候选，非新增功能。WCAG 2.2 对同一过程中的重复输入与可访问认证有具体适用要求及所列例外，认证方式的可访问性与安全强度、完整过程和业务权限分别判断。[进入与认证](../chapters/experience.md#entry-and-authentication)、[体验主定义](../chapters/experience.md#evidence)、[真实技术读路](../chapters/experience.md#access)。

#### 服务、指标、目标、协议、错误预算（Service、SLI、SLO、SLA、Error Budget） {#term-service-level}
Service 是按适用条件持续提供约定能力。Service Level Indicator 刻画某类实际服务表现；Service Level Objective 明确该指标的目标、适用范围与观察窗口；Service Level Agreement 是有关实际责任方适用的协议或服务承诺。Error Budget 依目标及真正分母计算容许偏离，不能豁免事故影响、旧义务或非可豁免限制。实际测量须定义分母、分子、时间窗、未知与处理范围，不凭接口返回或浏览记录宣布使用价值。容量经济性还须辨明实际负载、瓶颈、余量与阈值，按真实结果分母分别比较平均成本、增量成本、业务单位成本及失败成本；工程测量、经济价值和实际因果贡献不可互推。比较实际负载须说明请求群、起止、成功、失败、合法拒绝、未结、外部到达与尾部差异，不只测成功样本；相同结果多次重试不增加业务分母。[工程诊断](../chapters/behavior.md#diagnosis)、[服务主定义](../chapters/service.md#coverage)、[容量经济](../chapters/operation.md#capacity-economics)。

#### 最大可容忍中断、恢复时间目标、恢复点目标（MTD、RTO、RPO） {#term-recovery-objectives}
MTD（Maximum Tolerable Downtime）是业务能承受的最大中断界限；RTO（Recovery Time Objective）是明确对象中断后应于何时达到约定恢复能力；RPO（Recovery Point Objective）是数据至少应恢复到何时或可容忍的时间缺口，不是需要再加到 RTO 上的一段执行耗时。预先按真实影响、能力、数据及既有责任确定；恢复后的真实业务与用户补救另有证据。[主定义](../chapters/service.md#recovery)。

#### 受控开放与小范围先行发布（Canary Release） {#term-controlled-release}
Canary Release 是把真实变更限制于可辨范围先观察实际结果的专业办法；实际影响并不必然被前端入口或开关限定。需核共享状态、适用旧用户、可观测性和实际停止/回退权力，不从该术语提出本书必需功能或强制发布形态。[主定义](../chapters/acceptance.md#readiness)。

#### 数据保护影响评估（DPIA） {#term-dpia}
Data Protection Impact Assessment 是针对个人数据处理可能带给自然人权利和自由的风险开展的影响评估。GDPR 确实适用时，依实际处理性质、范围、情境和目的，该处理很可能造成高风险，控制者须依法在处理前实施评估；依法适用例外另查。若评估显示缓解措施不足、仍有高残余风险，须在处理前依法咨询有权主管监管机构。内部签认不能替代法定咨询，未触发事前评估不免除其它适用义务；较严格组织规则、AWS原卡的特定实践要求各有独立适用依据。[主定义](../chapters/solution.md#dpia)、[外部源卡](./results.md#aws-l189)。

### 自主、监督与后备责任 {#terms-autonomy}

#### 自主性与自主等级（Autonomy、Autonomy Level） {#term-autonomy}
自主性（自主程度）体现一次专业活动正常判断和执行、异常识别及后果控制由谁承担；其有效性受真实胜任、权源、环境、实际履责、人工干预与失效边界共同影响。冻结1.0的L0–L4是本书描述具体活动分工的研究表达：由人承担、Agent局部辅助、Agent正常承担且有人监督、再有例外识别与接替能力、及在限定故障条件下无人立即干预仍能控制后果。保这些专业差别，不把等级数字硬化为所有团队评级、技术自动化比例或验收门；不同活动可采用适用的分工方式。[主定义](../chapters/autonomy.md#levels)。

#### 覆盖、参与、准备度（Coverage、Participation、Readiness） {#term-readiness}
Coverage 说明实际涵盖哪些工作或条件；Participation 是谁在实际活动中作了何种专业贡献；Readiness 是资源、资料、能力、权源、实际环境与必要机制具备程度。不能由参与率、工具调用量、审批次数或覆盖一项工作推出另两项，更不能据此断言自主、任职有效或实际价值达到。[主定义](../chapters/autonomy.md#coverage)、[接任条件](../chapters/environment.md#handover)。

#### 人参与与监督（Human-in-the-loop、Supervision） {#term-supervision}
Human-in-the-loop 可指人提供关键专业判断、实际有权选择、监督或异常处理，具体职责须明确。Supervision 是持续发现关键偏差并依有效权限组织真处置，不只增加检查频率或提醒次数；它不能代替组织制度与工作机制，也不能仅凭人不介入认定工作正确。[主定义](../chapters/autonomy.md#conditions)、[人参与的真实作用](../chapters/autonomy.md#human-participation)。

#### 后备处置与影子运行（Fallback、Shadow Operation） {#term-fallback}
Fallback 是在原安排无法可靠继续时采取有效替代或保护措施，使实际影响限制在允许范围内；需要在实际作用点获证，恢复另取真实条件。Shadow Operation（影子运行）在相同授权材料和要求下独立形成对照答案，试验写入、通知及真实外部影响须隔离，正式处理和责任不变；正确差异、共同错误、遗漏及难样本分别观察，难样本不代表发生率。暂停或迟到均查真实时点、时限和影响；迟到最终答案若有确切依据可另行评价正确性，但不能计为及时履责，权限、故障保护、真实正式采用及实际效果仍各自取证。[后备处置](../chapters/autonomy.md#fallback)、[影子运行](../chapters/autonomy.md#shadow-operation)、[恢复](../chapters/service.md#recovery)。


## 专业原典与适用范围 {#sources}

原始标准、公开研究、行业实践与实际产品资料支持辨认共同模型、专业方法和适用条件，不能由引用的存在推定其对本项目已经生效、具体工作已经发生或获得授权。收费标准仅按公开说明介绍，不声称阅读全文或取得认证。外部资料所含案例、数据与治理选择不自动成为本书实践；本书案例仅依据真实本书事实，其它案例须经 Human Owner 事前确认。各条链接用于查原义和现行正文专业判断，查阅不另立第二套权威资料库。

### 组织、个人协作、权责与自主 {#sources-organization}

- [W3C ORG (2014)](https://www.w3.org/TR/vocab-org/) 与 [PROV-DM (2013)](https://www.w3.org/TR/prov-dm/)、[修订来源关系](https://www.w3.org/TR/prov-dm/#term-revision)、[ORG 勘误](https://www.w3.org/2001/sw/wiki/Org_Errata)：真实成员、角色、岗位和参与关系，来源及实际代表的关系。不得将 W3C org:Membership 误成本书具体 Post 任职或赋权，见[词义边界](#term-membership)。
- [SFIA 9 专业责任层次](https://sfia-online.org/en/sfia-9/responsibilities)、[产品管理](https://sfia-online.org/en/sfia-9/skills/product-management)、[业务情境分析](https://sfia-online.org/en/sfia-9/skills/business-situation-analysis)、[需求定义与管理](https://sfia-online.org/en/sfia-9/skills/requirements-definition-and-management)、[功能测试](https://sfia-online.org/en/sfia-9/skills/functional-testing)：描述真实专业技能和工作责任；不把专业级别等同岗位、具体授权或智能体自主等级。
- [Clark 与 Brennan 的共同理解研究](https://web.stanford.edu/~clark/1990s/Clark%2C%20H.H.%20_%20Brennan%2C%20S.E.%20_Grounding%20in%20communication_%201991.pdf)、[Horvitz 混合主动界面](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/chi99horvitz.pdf)、[Amershi 等人-人工智能交互指南](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/)：共享理解、打扰成本、目标不确定性、纠正和用户控制；不从界面研究证明长期委任效果与代表权。
- [Vaccaro 等人机组合效果研究（2024）](https://www.nature.com/articles/s41562-024-02024-1)、[公开作者摘要](https://pubmed.ncbi.nlm.nih.gov/39468277/)、[Parasuraman 等自动化类型和程度摘要](https://pubmed.ncbi.nlm.nih.gov/11760769/)、[Anthropic 实际智能体自主研究](https://www.anthropic.com/research/measuring-agent-autonomy)：区别专业判断、实际执行与监督，以及真实人机任务成效，不能依均值、批准或中断次数预测实际长期履责。
- [NIST AI RMF 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)、[SAE J3016 车辆自动化分类](https://doi.org/10.4271/J3016_202609)、[出版方登记摘要](https://api.crossref.org/works/10.4271/J3016_202609)：真实风险、职责、监督、异常处置；SAE只参考公开摘要中的功能分工意义，不移植驾驶等级或数字。本书自主分工取[正文实际模型](../chapters/autonomy.md#levels)。
- [Anthropic Building effective agents](https://www.anthropic.com/research/building-effective-agents)、[Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)：任务适配、预定流程及灵活编排的成本，实际评测、候选、环境和观察的区别。技术编排和模型评测不产生业务职权。
- 公开产品资料 [OpenAI Introducing dots](https://openai.com/index/introducing-dots/)、[ChatGPT Space](https://help.openai.com/en/articles/20001549-getting-started-with-space-in-chatgpt)、[ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)、[Dots、Work 与 Codex](https://developers.openai.com/training/walkthroughs/dots/work-and-codex)、[Anthropic Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)：相关发布者所述的长期协作、资料/交互入口、工作环境与主动跟进机制，须核实际可用范围，不保证目前某环境已具备相同能力，也不从产品说明推断岗位履责。

### 产品价值、需求与实际用途 {#sources-product}

- [IIBA Business Analysis Standard / BACCM](https://www.iiba.org/knowledgehub/the-business-analysis-standard/2-understanding-business-analysis/2-2-a-model-for-effective-analysis-baccm/)、[需求与设计](https://production.iiba.org/knowledgehub/the-business-analysis-standard/4-implementing-business-analysis/4-4-understanding-requirements-and-designs/)、[BABOK 术语表](https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/glossary/)：六核心概念、工作举措、真实需要与解决办法；需求表达与已获采用分别确认。
- [IREB CPRE 术语](https://cpre.ireb.org/en/downloads-and-resources/glossary)、[需求获取手册 v2.1](https://cockpit.ireb.org/media/pages/downloads/cpre-requirements-elicitation-handbook/adc3d55045-1733311667/advanced_level_elicitation_handbook_en_v2.1.pdf)、[基础手册 v1.2 原型方法](https://cockpit.ireb.org/media/pages/downloads/cpre-foundation-level-handbook/943ee4272d-1733311662/cpre_foundationlevel_handbook_en_v1.2.pdf#page=74)：需求类型、有效要求和基线、获得研究认识与原型评价，真实用途须核实际条件。
- [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html)、[ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html)、[ISO 9241-210:2019](https://www.iso.org/standard/77520.html)（公开说明）：需求过程及信息、产品质量模型和以人为中心的设计，不声称标准全文或认证符合。
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html)、[PMI Lexicon 5.0](https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf?rev=447328d841c249af985d14177ddd5f95#page=24)、[PMI 项目管理说明](https://www.pmi.org/about/learn-about-pmi/what-is-project-management)：产品价值、可用增量、项目暂时性及真正签发的资源授权。Scrum 的专门角色责任与本书人及代理人协同履责的设计分别说明。
- [GOV.UK Service Standard](https://www.gov.uk/service-manual/service-standard)、[发现阶段](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works)、[从使用需要开始](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)、[深度访谈](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews)、[制作原型](https://www.gov.uk/service-manual/design/making-prototypes)、[定义成功及服务观察](https://www.gov.uk/service-manual/service-standard/point-10-define-success-publish-performance-data)、[持续改善](https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently)：从真实困难和服务任务决定研究，允许停止和跨阶段回返；政府服务治理义务不自动成为本书规则。
- [美国 SBA 市场和竞争分析](https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis)、[Design Council 双钻](https://www.designcouncil.org.uk/resources/framework-for-innovation/)、[NASA 决策分析 §6.8](https://www.nasa.gov/reference/6-8-decision-analysis/)：查实际市场与替代、重新辨认问题、比较选项和不确定性，产品有权取舍另证。
- [Diátaxis](https://diataxis.fr/)的[说明和参考](https://diataxis.fr/reference-explanation/)与[Google Technical Writing](https://developers.google.com/tech-writing/)：按真实读者任务组织概念、说明和查阅，不机械复制栏目或示例。见[专业写作方法](../chapters/methods.md#writing)。

### 工程体系、工作管理与工程资产 {#sources-engineering}

- [OMG Essence 1.2](https://www.omg.org/spec/Essence/1.2/PDF)、[SPEM 2.0](https://www.omg.org/spec/SPEM/2.0)、[SPEM PDF](https://www.omg.org/spec/SPEM/2.0/PDF/)：共同工程基础、方法、实践、活动及工作产物的组织和实际采用关系。本书的 Activity、Artifact、Outcome 及工作管理关系不是其元模型实现。
- [IEEE SWEBOK Guide V4 知识域](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics)、[ISO 10007:2017 配置管理公开说明](https://committee.iso.org/sites/tc176/home/projects/published/iso-10007-2017.html)、[OASIS OSLC RM 2.1](https://docs.oasis-open-projects.org/oslc-op/rm/v2.1/requirements-management-shapes.html)：工程知识域、配置标识与控制、需求细化和实现关系；状态效力和实际配置由本产品真实决定及观察确立。
- [OpenSpec 固定 28818247](https://github.com/Fission-AI/OpenSpec/blob/288182470c89874d098609396b98ce129ff4d4ab/docs/commands.md#L456-L475)、[AWS 架构决定记录方法](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html)、[DeepSeek Harness 固定工程笔记规则](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/README.zh.md)、[活跃记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/AGENTS.md)、[已实现记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/AGENTS.md)：提案、规格差异、实际决定、实施与历史的真实可追关系；不会自行创造项目授权或当前要求。
- [Cursor PSTACK b7b93c36](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack)、[poteto-mode 历史固定修订](https://github.com/cursor/plugins/blob/d457567332aa6989e753ea289f30ea2bfbc80bc0/pstack/skills/poteto-mode/SKILL.md#L64-L68)、[Open Pstack 上游及版本说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md)、[《研发规范与实践》0.1 固定 aebf2e94](https://github.com/irideas/product-development-practices/tree/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0)：专业方法、规范与资产、观察和交验机制，辨认真实适用版本、上游与宿主差异。不宣本项目已采用全部外部技能或强制相同工具路径。
- [Superpowers 完成声明验证](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md)、[固定分工与评议技能](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)：实际对象、独立规格和代码质量判断、相称复验。专业判断、真实接受和工作授权不能由工具自报替代。
- [DeepSeek Harness 工作板真实源码](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/team/agent-team/src/task-board.ts#L118-L228)、[其 GitHub 工作项管理说明](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.github/issue-management/README.zh.md#L25-L88)，[WorkerBots Work Board 固定实现](https://github.com/andrewyng/openworker/blob/388767af406ce95e714aff6b99e2c2ff0a481066/workerbots/src/work-board.ts)及[实际 CLI 说明](https://github.com/andrewyng/openworker/blob/388767af406ce95e714aff6b99e2c2ff0a481066/workerbots/docs/cli-reference.md#L249-L266)：持久工作项与运行身份、真实承接和接收、依赖与恢复控制不同，不能把外部工具局部 Task 专名（如 DeepSeek Harness 的 TeamTask、WorkerBots 实际 taskId）推广为本书通用工作对象或用运行身份代 Work Item。它们适合查成熟机制，不要求复制源实现。[本书工作管理](../chapters/work.md#work-set)。
- [OpenAI Codex 运行体系说明](https://developers.openai.com/blog/codex-as-a-platform)、[Anthropic 长时间运行智能体的 Harness 研究](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)：实际上下文与工具、执行状态、接续及失败处理依赖于运行支撑；实际业务权责和结果不由技术机制产生。两类Harness的适用目的和真实条件详见[工作支撑设施主定义](../chapters/environment.md#agent-harness)。
- [GitHub 官方资料](https://docs.github.com/)、[projen](https://github.com/projen/projen)、[cdk8s](https://cdk8s.io/docs/latest/)：原生版本、工作项、评议、流水线与制品分别承载事实，或以可管理的工程资产生成配置。GitHub 是本项目经真实采用的具体载体，不要求采用其他两个工具及其基础设施。

### 架构、系统行为及体验技术 {#sources-design}

- [arc42](https://docs.arc42.org/)、[上下文](https://docs.arc42.org/section-3/)、[运行视图](https://docs.arc42.org/section-6/)、[架构决定](https://docs.arc42.org/section-9/)、[质量场景](https://docs.arc42.org/section-10/)：解释所选真实架构、业务及技术边界、运行协作与决定证据，模板不代真实设计和责任。
- [NASA 设计方案定义 §4.4](https://www.nasa.gov/reference/4-4-design-solution-definition/)、[需求管理 §6.2](https://www.nasa.gov/reference/6-2-requirements-management/)、[接口管理 §6.3](https://www.nasa.gov/reference/6-3-interface-management/)、[配置管理 §6.5](https://www.nasa.gov/reference/6-5-configuration-management/)、[技术策划 §6.1](https://www.nasa.gov/reference/6-1-technical-planning/)：实际选择、追溯、接口及比较基线的工程范围。
- [RFC 9110 If-Match 及实体标签](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1)、[RFC 9111 no-store](https://www.rfc-editor.org/rfc/rfc9111.html#section-5.2.2.5)、[PostgreSQL 17 分页](https://www.postgresql.org/docs/17/queries-limit.html)、[事务隔离](https://www.postgresql.org/docs/17/transaction-iso.html)：技术条件、配置、具体数据状态与实际语义；不由 HTTP 技术规则、缓存或数据库机制直接推出业务承诺、合法授权或真实效果。
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)、[完整流程](https://www.w3.org/TR/WCAG22/#cc3)、[错误识别](https://www.w3.org/TR/WCAG22/#error-identification)、[状态消息](https://www.w3.org/TR/WCAG22/#status-messages)、[焦点顺序](https://www.w3.org/TR/WCAG22/#focus-order)、[WAI 表单通知](https://www.w3.org/WAI/tutorials/forms/notifications/)、[ARIA APG 表格排序](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)：可访问性实际准则、适用范围和交互专业方法。只解释参照的实际技术含义，不增加该项目其它交互功能或把上游演示冒本书案例。
- [WebDX Baseline](https://web-platform-dx.github.io/baseline/)、[Chrome Modern Web Guidance 固定作者库](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd)、[作者库说明](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md)、[实际指南](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd/guides)、[评估上下文](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/docs/CONTEXT.md#L63-L111)、[分发边界](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/AGENTS.md#L1-L5)、[较早固定预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/2dec81681c6730166f45a76ed27c0b202c148cf1/guides/ui-components/dialog/expectations.md)：区分真实分发给 Agent 的指南、作者库中的检验依据和实际浏览器支持条件，真正目标用户需相应实证。早期不同修订仅用于读原规范，不推入未批准的本书功能。

### 验证、发布、运行及实际效益 {#sources-delivery}

- [ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30)、[NASA 产品验证 §5.3](https://www.nasa.gov/reference/5-3-product-verification/)、[NASA 产品确认 §5.4](https://www.nasa.gov/reference/5-4-product-validation/)：适用要求、真实用途、独立预期、修复确认和回归分别对应实际受检对象和证据，接受需要实际有权者作出决定。
- [NIST SP 800-34 Rev.1 应急规划](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final)、[Google SRE 服务水平目标](https://sre.google/sre-book/service-level-objectives/)、[SRE Book](https://sre.google/sre-book/table-of-contents/)、[SRE Workbook](https://sre.google/workbook/table-of-contents/)：服务承诺、范围及分母、观察、恢复目标与真实处置。不存在因引用而自定本书 SLO、RTO/RPO、服务协议或数据采集功能。
- [Canarying Releases](https://sre.google/workbook/canarying-releases/)、[Reliable Product Launches](https://sre.google/sre-book/reliable-product-launches/)、[Managing Incidents](https://sre.google/sre-book/managing-incidents/)、[复盘文化](https://sre.google/sre-book/postmortem-culture/)、[复盘实践](https://sre.google/workbook/postmortem-culture/)：受控开放、责任与真实停止、恢复、实际用户补救和根因分析。采用专业方法，不复述其它项目事故成本书案例。
- [OSCAL Profile](https://pages.nist.gov/OSCAL/learn/concepts/layer/control/profile/)、[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)、[CNIL 隐私影响评估](https://www.cnil.fr/en/privacy-impact-assessment-pia)、[Ireland DPC DPIA](https://www.dataprotection.ie/en/organisations/know-your-obligations/data-protection-impact-assessments)：按真实权源辨控制选择、软件开发风险、实际数据处理与依法适用条件。不得据其通用方法擅增本书安全要求、审批或评估事项。
- [GDPR 第35条](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016R0679#page=53)、[第36条](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32016R0679#page=54)、[欧委会数据保护义务说明](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/obligations_en#data-protection-impact-assessment-dpia)：实际适用的事前影响评估和事前咨询分别判断，非普遍适用于所有处理或所有项目的同一门槛。见[数据保护影响评估](../chapters/solution.md#dpia)。
- [DORA 2025 Report](https://dora.dev/research/2025/dora-report/)：工程组织条件与实际研发效果的研究依据，不从统计关联推具体项目因果，更不从技术指标替代用户实际所得及总投入。[真实业务结果](../chapters/operation.md#decision)。

### 固定 AWS 产品团队样例-专业角色和阶段成果 {#sources-aws}

取 [AWS AI-PDLC 固定源树 55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)、[原九阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)、[原线性流程总表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md)的专业角色、活动、真实可用产物与结果原义。原例明确采用线性流程表达新产品任务；本书专业生命周期按真实活动因果交叠回返，不复制线性全局门或固定审批，也不取消实际必要前件。角色与原卡编号、分类、原行和专业责任关系供追溯，不规定本书成员数、案例数、工作项数量或表示活动已经发生。

[唯一角色查阅](./roles.md#definition)、[唯一实践与阶段成果查阅](./results.md#practices)已链接源角色、原卡及冻结1.0对应的历史专业原义。来自不同角色、实践、实际主章的入口必须落在同一成果锚，不另造卡。在[获准需求 L174](./results.md#aws-l174)、[可测接受条件 L175](./results.md#aws-l175)、[实际执行方确认 L199](./results.md#aws-l199)和[出口判断 L200](./results.md#aws-l200)之间，在[开放准备 L546](./results.md#aws-l546)、[放行决定 L547](./results.md#aws-l547)、[生产部署记录 L551](./results.md#aws-l551)、[事件通报 L605](./results.md#aws-l605)与[发布补丁 L704](./results.md#aws-l704)之间，真实专业依据、选择和结果各自不同。

[成熟度模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-model.md)、[采用评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-assessment.md)、[实际计算和覆盖段](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-assessment.md#L83-L93)从活动自动化层次、生命周期覆盖与组织准备等角度研究真实采用及工作表现，数字只在其定义语境中有效，不能换算为本书具体活动的自主等级、人员配置或授权。实际自主性、职责和控制后果见[正文主定义](../chapters/autonomy.md#levels)。

### 本书自身正确专业事实的承继 {#sources-book}

[冻结1.0真实源身份](https://github.com/irideas/product-agent-team-book/tree/v1.0)与[固定出版工程经验](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/docs/experience/publication-engineering/publication-identity.md)是研究已有正确原义和真实实践的历史依据，不将旧图量、错误案例、1.0历史资源、旧控制方案升格为2.0当前产品要求。现行完整研究使用[三项独立研究](../chapters/foundations.md#studies)、[具体产品开发活动](../chapters/product.md#handback)以及[本书真实实录](../chapters/case.md)，按实际有效主文、专业来源和后续验收的真实适用范围理解。旧内容或历史事实与当前效力须分开，尚未采用、未检验、未知的内容以真实条件为准。
