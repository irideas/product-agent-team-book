# Discover　判断机会价值 {#phase-discover}

> **本章要点**　明确受影响的人、现实困难与业务价值，比较可行的改变方向，形成有依据的投入建议。Discover 的结果可能是继续研究、改进现有产品、启动新产品，也可能是不再投入。

Discover 是产品机会研究阶段。新产品的构思、已有产品的用户反馈、经营目标和上一轮 Iterate 的结果，都可能成为这一阶段的起点。产品负责人（Product Owner）组织团队从现状出发，判断问题是否真实存在、改变是否有必要、投入是否值得，以及哪些风险需要进一步研究。首先确定本次研究对象、可访问的资料、投入边界和研究目的。

产品团队在这里研究机会与实现方向，而不是提前承担未经明确的产品承诺。获准调查某项需求，也可能允许比较现有系统或制作探索性示意；正式产品开发的范围和条件仍待后续决定。

以会议室预订为教学例。组织者希望少给设施方打电话。产品负责人要分清三件事：组织者真正需要什么结果，哪些业务条件使他不得不打电话，改变这些条件能让多少人受益。若同一通电话还承担正式确认的作用，减少通话反而可能使他失去必要的凭据。

![从用户需要、现状与证据到投入选择，保留可推翻的假设及未解决的依赖。](../public/r4-discover-opportunity.svg)

*图：Discover 将机会研究结果转化为有条件的投入选择，继续的范围以实际授权为准。*

AWS 的 Discover 阶段提供了专业活动及成果的参照。本书区分 Activity（专业活动）、Artifact（工作产物）和 Outcome（过程结果，即与该项工作目的相关、可以核实的决定或状态），详细关系见[专业活动与成果](./lifecycle.md#result-relations)。章末保留原样例的活动与成果入口。

## 需要、替代办法与可达范围

业务分析需要把真实需要放在使用情境、相关人、可选方案与价值之中。IIBA 的 Business Analysis Core Concept Model（BACCM）以 Change、Need、Solution、Value、Stakeholder、Context 六个概念联系业务变化、需要、方案、价值、相关人和情境。对探索阶段而言，这意味着从使用者的工作和组织的目标出发，再考察现行方案以及可能的改变，而不是根据已有工具的功能推定需要。

例如，同一间会议室的预约失败会影响组织者、参会人、原预约使用者及负责场地分配的人员。若设施方虽掌握结果但未能及时传给组织者，改进信息取得可能有价值；若设施方尚无法决定场地，首先需要研究分配制度与资源条件。一个形式上更快的网页未必解决后者。现行过程中的人工办法、其他产品和不改变的选择都值得比较。

同一种需要可以有多种解决办法。Product Owner 要把用户的处境和组织的目标联系起来，说明为什么现在值得考虑这项改变。业务分析和用户研究人员核对实际工作、未满足的需要、已经奏效的办法及其代价。提出要求的人、实际使用的人、承担成本的人和最终受益者可能各不相同。若只调查已经进入产品的人，就会漏掉原有条件排除的人。见[使用与受益](./product.md#beneficiaries)。

销售与市场人员比较替代产品、定价、渠道及进入壁垒。估计机会要依次缩小范围。先估有这类需要的人，再看地域、资格、技术和渠道允许服务到谁，最后估计有多少人愿意改变做法。市场很大、现有产品很多、用户切换代价很高，可以同时成立。竞争者少也可能意味着需求弱。

内部服务没有售价，仍要比较继续人工处理、改进现有工具和单独建设的总成本。减少一个部门的录入时间，却把核对和补救转给另一个部门，不能代表整体受益。技术人员应查明关键依赖，估算开发及持续运行成本，安全与合规人员提早辨识敏感资料和监管限制。若只有最乐观的采用率才能支撑投入，应先查那项最可能改变选择的假设。

同一项查询请求可能源于三种需要。先[分辨实际使用目的](./requirements.md#needs-work)，再估计其中哪些人会因为这项改变受益。

[IIBA 的战略分析](https://www.iiba.org/knowledgehub/the-business-analysis-standard/5-applying-business-analysis-tasks/5-3-business-analysis-knowledge-areas/)把现状、目标状态、风险和改变策略联系起来。仍以预约为例，若目标是让组织者在出发前决定去向，团队可以比较提前分配场地、及时通知分配结果、提供替代场地三种办法。先辨明哪一种等待造成了实际损失，才知道值得把研究资源投向哪里。

## 产品愿景与可被推翻的假设 {#basis-work-discover}

机会概述（Opportunity Brief）记录候选问题、相关人和预期变化；愿景（Vision Statement）明确产品希望提供什么价值以及暂不承担的方向；结果假设（Outcome Hypothesis）说明在一定人群、情境与预计的改变下，预期能观察到怎样的效果。三者由 Product Owner 维护，业务分析师（Business Analyst）与界面与用户体验设计师（UI/UX Designer）提供研究依据，并可对前提提出异议。它们的作用在于支持选择，而非承诺已实现的结果。

AWS 原卡称 Outcome Hypothesis，本书从[价值假设](./product.md#investment)解释它的用途。写清谁会因何改变、什么观察会推翻预期，得到的是可供讨论的产物。选择投入是另一项过程结果，实际收益仍取决于比较依据和使用表现。

问题研究可以使用访谈、观察、已有服务记录、支持信息和市场材料。研究者应记录样本来源、实际发现与解释、未覆盖人群，以及哪项证据会使原判断改变。用户的原话可以说明他遇到了什么，却不一定揭示问题的真实成因。没有数据支持的收益、使用比例与市场规模，应当如实标为估计或假设；已有可靠业务资料可以减少重复调查。

Personal Agent 可以通过[连续交流](../topics/personal-agent.md#information-in-use)澄清人的想法，区分事实、选择和授权。即使已经准确理解了愿望，团队仍须研究用户遇到的困难、现有替代办法和改变的代价。这些证据才足以支撑[产品负责人的投入判断](../topics/owner.md#organizing-discovery)。

愿景说明想改变什么。要据此投入，还得指出，哪群人目前采取什么办法，改变其中哪一步以后，什么结果应当不同。即使用户频繁求助，若求助都由一次临时中断造成，修复以后困难便消失，长期建设一套新产品的理由就削弱了。业务分析师要把支持与反驳这项解释的材料一并交给 Product Owner。

AWS 样例允许在愿景与结果假设已经说清机会时，省去单独的机会概述。合并文档时仍要保留足以推翻建议的条件。

市场分析报告能帮助团队估计可能有多少组织遇到相似问题，却不能回答一个员工今天为什么仍要打电话。要把机会落实到可调查的对象，可以挑出本来就能自行查明分配结果的人，再与必须求助前台的人比较。若两组都会来电，原先把来电归因于缺少查询功能的假设就值得重查。

## 从一笔申请还原真实工作 {#discover-inquiry}

研究目的决定取样和观察的方法。把一次会议从申请到出发的全过程作为观察单位，才能把业务决定与信息到达的时间对应起来。只读页面访问日志，既不知道设施方何时分配，也看不到放弃申请的人。

### 出发前的电话承担什么作用 {#booking-discover}

**教学推演**　组织者申请了今天 14:00 至 15:00 的 A 会议室。参会人要在 13:30 出发。日历里已经有了地点，组织者却又给设施方打了电话。有人建议做一个订房页面，省掉这通电话。

获准调查以后，业务分析师与体验设计师可以一起访谈。前者查业务规则和职责，后者观察组织者如何理解信息、采取行动。架构师独立调查现行系统能提供哪些可靠事实。接触原始资料需要相应许可。无法接触时，可请有权方协助比对或限定结论。

- 从组织者实际操作复原提出申请、看日历、询问、通知参会人、调整地点等行为，追问每一步看到什么、什么时候需要据此行动。记录对方所说的理由及研究者的解释，区分两者。
- 从设施方了解何人或哪个业务系统有权作出分配，收到申请和实际分配是否为不同事件、变更如何生效。与同一笔申请的业务记录及组织者所见信息对应，确认时间差在哪个环节。
- 找到可以反驳原解释的情形：已经及时取得结果却仍必须询问的案例；等待未结束而组织者及时改用其他场地的案例；不曾提问但因不确定而放弃申请的案例。观察范围要包括不同办理渠道及未获得服务者。
- 架构师依据已授权的现行接口与业务规则研究是否可以按申请或分配身份取得结果，能否辨认核实时间、变更与撤销；不能从房间某时段显示占用直接推出该员工获得了房间。业务方未负责承诺答复时间，技术上也不能自行创造这种保证。
- 评估替代方案：提示原信息入口、改善设施方信息传送、提供现行权威结果查询、提前安排分配或提供替代场地。比较真实受益者、业务和技术可行性、对现行职责的影响、一次建设和持续运行代价，而非只比较功能多少。

假设设施方在 13:00 已完成分配，组织者到 13:25 才查到答复。应先查这 25 分钟用在传递、查找还是另外确认。若另一笔申请到 13:40 仍未分配，出发前即使查到权威记录，也只能确认当时尚未分配。查不到记录时，连这一判断也要保留。两组申请应分别估算，不能把 25 分钟当作所有申请的平均等待时间。

可对照[GOV.UK 的探索工作](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works)与[用户研究方法](https://www.gov.uk/service-manual/user-research/user-research-in-discovery)。这里借鉴对现有渠道、限制与停止理由的调查方法，阶段划分仍沿用本书的专业参照。

### 从证据形成机会概述 {#discover-opportunity}

把相互竞争的解释交给有权决定投入的人。下例区分已经得到的线索、仍须查明的条件和本次可以决定的范围。

- **受影响的人和情境**　需在参会人出发前协调地点的组织者；其他直接或间接受影响者包括参会人、设施方、原预约使用者。哪些数量和访问方式适用，仍要依据样本与服务范围判断。
- **当前困难**　部分组织者无法从现有日历区分申请已登记与已有效分配，不得不向设施方核实。当前了解的情况是否覆盖其他渠道或设施，仍需说明。
- **目标变化**　让首期范围内的组织者及时取得可信结果，知道结果所对应的申请及其当前效力；此目标不同于保证提供房间。
- **主要替代方向**　改善原渠道、建立有权来源的查询连接、改变分配时限与服务责任。每种选择的依赖、代价和获得业务支持的可能性应注明。
- **结果假设**　对于原本需要人工确认且现场已经产生正式答复的申请，查询能力有可能减少重复询问并帮助组织者安排出发。预计改善的数量、比例及代价尚待实际估算；保证提前分配不是这个假设。
- **反驳条件**　若大多数等待发生于分配本身未决定，改善查询的主要收益将小于原判断；若原渠道已有稳定适用的方式，也未必值得新建产品。
- **建议与决定**　建议在一定范围研究原系统改进和查询连接的可行性。有权者可选择继续研究、利用既有产品改进、安排独立项目或不再投入；这项选择的范围、期限、经费或责任应可辨认。

若已有服务足以提供权威答复，优先比较改进入口和新建查询的总成本。若主要问题在设施方的决定时间，先查业务流程和资源。减少电话的收益会随成因分布而变化，只有方案确实改变了相应环节，才可将该环节的收益计入；同一笔节省只算一次。详见[机会规模与实际可达范围](../topics/value.md#value-choice-9)。

[下一例　Define](./define.md#booking-define)

## 受托探索中的专业责任

Discover 的专业工作并不由十四种角色机械地各出一份文档。相关角色根据机会的性质共同完成一组可供后续使用的研究与判断：

| 专业活动及目的 | 主要专业参与者 | 形成的可用产物与结果用途 |
| --- | --- | --- |
| 界定机会、方向与价值假设 | 产品负责人 | 机会概述、愿景、结果假设；供调查人员研究及 Define 选择首期范围 |
| 调查用户、市场与现行过程 | 业务分析师、界面与用户体验设计师 | 有证据的问题说明、目标人群、市场与用户研究、机会规模；支持确定实际困难与受益范围 |
| 比较可选路径、价格与投入收益 | 销售与市场专业、业务分析师、产品负责人 | 竞争与价格分析、成本收益模型、投入理由；供产品赞助人或其他有权方作出投入决定 |
| 初判技术、数据、监管风险 | 架构师、安全与合规专业，与产品负责人协作 | 可行性判断、技术成本参数、监管与数据敏感性初判；为后续需求和方案研究标出重要限制 |
| 组织相关人、资源与后续研究 | 项目经理、产品负责人、产品赞助人 | 利益相关方关系、初步项目说明、与组织目标的关系、明确的共同方向及投入状态 |

这些活动使最初的动机逐渐形成更明确的产品目标。会议组织者起初只说希望少打电话；调查可能发现真正的困难是出发前不知道场地是否确定，愿景由“减少一次沟通”进一步明确为“使组织者及时取得可信的预约结果”。结果假设可以用不同候选目标分别表达，例如让原本需要电话询问的组织者能够自行取得有效答复，或缩短等待实际分配的时间。选定哪一类目标取决于用户收益、场地分配能力与可承担代价。它们先作为可被证据修正的产品机会进入 Define，而非直接变成固定的技术指令。

这些活动可以并行，也会互相纠正。例如技术初判发现设施方不能提供实时分配记录，用户研究需要重新查清在何时能够取得结果；成本分析发现人工处理并不频繁，团队则需要重新考察实际机会。确定专业参与方式取决于所需知识及决定权限。角色并不意味着固定额外岗位。

人可以直接组织调查，也可以和 Personal Agent（个人智能体）共同履行产品责任。后者受任为 Delegate（Product Owner 一侧的代理人岗位）后，可以还原以往选择、识别彼此冲突的意图并[询问只有人能补足的背景](../organization/owner.md#inquiry)。担任 Chief 岗位的成员组织各专业独立求证。即使提出愿望的人偏爱某种实现，团队仍有责任带回对它不利的材料。Delegate 可以推动研究，只有获授权的一方才能承诺投入。

Delegate 在 Owner 一侧应主动承接这一阶段的工作：把随口提出的想法连同真实动机、历史决定和当前约束整理成研究问题，找回已经存在的可靠信息，主动提出歧义、潜在冲突和替代方向。对于预约产品，如果只知道组织者希望“不用再打电话”，需要区分他想减少重复沟通、知道确定分配结果，还是希望保证所有会议都有场地。已有记录无法区分时，Delegate 可说明不同解释会改变哪些承诺，向 Owner 提出有目的的开放问题。

担任团队统筹岗位（Chief）的成员根据研究目的安排分工。业务分析师调查组织者和设施方的工作，界面与用户体验设计师观察当前用户旅程，架构师查明现有接口能提供哪些事实；这些专业意见应保留来源、适用情境及分歧。Delegate 负责把新的认识转化为 Owner 可据以判断的产品选择，并与团队讨论补查的优先级，而不直接代替专业研究，也不将未经确认的愿望当作要求传给实现人员。

研究人员须能在[获准的工作环境](./basis.md#basis-information)中查到支持判断的原始资料。有关访问真实预约信息、访谈参与者或检查现有接口的工作，应在允许的数据用途与相应身份下实施。研究记录除结论外还应保存依据、重要限制及有效决定，使后续人员能够理解本次机会研究的适用范围。

若希望改变的结果还不清楚，先分开[只由本人知道的背景、可调查的事实与保留取舍](../organization/responsibility.md#discover-responsibility)。三者分别决定该问谁、查什么和把选择交给谁。

## 从推荐到投入决定

Product Owner 的[投入建议](../organization/owner.md#recommendation)应当让接收者看到有证据的问题、可选方向、预期改善、成本范围和仍可能推翻建议的事实。愿景说明希望改善谁的处境，投入建议还要解释为何应优先选择这个机会。两者还须经受可行性与资源约束。

### 多少业务转为自助才值得投入 {#investment-choice}

假设团队考虑把人工代办改成 Web 自助服务。相对维持现状，第一年开发和运行预计多用 600 个工时。每笔真正从代办转为自助的业务，扣除新增支持和返工后，平均能省半个工时。若只看这一年的净工时，至少要转成 1,200 笔才抵得上投入。有人反复打开网页，并不会因此多省几次代办。

若一年只有 800 笔代办业务适合转为自助，靠这项节省无法支持原建议。若有 2,000 笔代办业务适合转为自助，关键就变成其中能否有六成改用自助。可以先查使用者在哪一步仍需他人帮助，再决定投入多少。若真正的价值是让原本无法办理的人获得服务，Product Owner 应把这项收益和成本单独说清，交给有权者取舍。以上数字仅说明比较办法，工时没有涵盖全部价值。见 [Define 怎样设定首期目标](./define.md#first-target)。

**估算能省下多少工时，应以可能转为自助的代办业务为[统计范围](./practices.md#practice-04)。** 假设从网页发起办理的十人中，六人自行办成，其余四人的结果待查。我们只知道这十人中至少六成自行办成，不能推算所有渠道的自助比例。六人中可能有人原本就能自己办，另一些需要代办的人可能根本没找到网页。要判断节省的工时能否抵得上新增的 600 个工时，得从那 2,000 笔适合转为自助的代办业务中，查明有多少笔确实改由本人办成。

**收益边界决定哪些变化可以相加。** 把代办费用从一个部门转给另一个部门，前者的预算下降，组织未必节约了资源。节省工时、避免增员与少付工资可能来自同一次改进，只能按实际发生的效果计一次。由不同产品共同消除的一次重复填写也只能计一次。

上例的 1,200 笔是按可互换工时计算的临界值。若所有可靠估计都低于它，扩大市场样本无助于改变这项判断。若估计分布在临界值两侧，优先查清实际采用的障碍。用户的等待时间与专业人员的工时应分开比较，法定义务和不可接受的损害也不能用其他收益抵销。英国财政部的 [Green Book](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government) 提供公共决策的评价方法，企业仍须按自身决策范围选取成本与收益。

当多种选择都能达到最低要求时，可以反推哪项成本或采用率会改变它们的优先次序。例如，[校准服务的投入比较](../topics/value.md#value-choice-17)中，第三年额外值守成本可能抵消新建方案的预期优势。这种情况下应先调查容量与成本。

### 谁能决定继续投入

需要把三个业务问题分别落实：是否认定机会值得继续，是否批准一定范围与期限的投入，以及是否已决定建设并设立正式项目。一次决定可以同时回答其中几个问题，但批准继续研究不意味着已批准开发。

假如组织者确有需要，而设施方目前只允许人工查到结果，Product Owner 可以建议先研究共享结果接口，获得有权者同意后开展相应工作；若改进原入口就足以解决困难，可以将其纳入已有产品的研发工作，无需为新入口另立产品。若要独立建设预约服务并整体承担投入、交付和长期责任，可以进入下一阶段进一步明确产品和项目安排。

在 AWS 样例中，Product Sponsor（产品赞助人）决定是否值得进入 [Define](./define.md#phase-define)。有些团队此时已经获得初始经费，有些只能在特定条件下继续。若决定继续，Product Owner 要说明各方已同意的方向、尚有争议的人群和待验证的收益假设，逐项明确谁负责补查。若决定暂缓，说明出现什么新证据才值得重议。若决定停止，也要讲清现有办法为何已经够用，或额外收益为何不值得投入。

## 教学推演　机会研究的用户覆盖范围 {#example-discover}

一座图书馆想把借阅证续期搬到网上。服务台收到的建议，大多希望延长开放时间。若只访问到馆的人，很容易得出“晚些关门就够了”的结论。轮班工作、长期不能到馆的人，却很少有机会提出建议。

获准查阅的续期记录能帮助团队找到到期后停止借阅的人。再去了解他们的处境，才可能区分没时间来、手续难懂和已经不需要借书。把所有流失的人都当成线上续期的潜在用户，会高估收益。只看服务台的问询，又可能漏掉最需要远程服务的人。回到[实际受阻的工作](./product.md#discovery)，再向负责 Define 的成员说明哪些人值得优先帮助，哪些推断还要补查。

质量人员可以在调查时辨明哪些读者仍须靠原渠道续期。若 Agent 只能看到新入口的记录，就无法据此解释原渠道上的困难。这项限制会一直影响[以后怎样判断改动有没有损害原有服务](../evolution/professional-autonomy.md#regression-duty)。

如果续期记录和访谈都表明，轮班读者确实因为无法到馆而失去借阅资格，团队就有了一个具体的投入理由。图书馆提出“向所有读者提供在线续期”，规定了渠道。“让无法到馆的轮班读者也能保住借阅资格”，说清了谁的什么权益要得到保障。两者可能同时实现，也可能只做到了前一件事。进入 [Define](./define.md#phase-define)，先把这两件事分开。

## 进入 Define 的专业条件

先查有权者同意继续哪一部分。若只获准调查电话确认的原因，团队可以访谈获准接触的人员，不得据此动用建设预算。进入产品定义时，下游需要三类依据。

- **问题和证据。** 用户在何种情境受阻，哪些人没有进入现有渠道，调查原件能支持多大范围的结论。
- **机会和取舍。** 当前愿景、预期受益者、改变结果的假设、比较过的方向及选择理由。
- **投入与未决条件。** 允许投入的资源、主要风险、尚未落实的外部条件和可能推翻收益估计的事实。

例如，组织者打电话可能为了确认房间，也可能为了临时调整座次。只查到通话次数时，下一项工作应先查明电话承担的任务，不能直接把取消人工渠道写进需求。

业务分析师把调查所得交给 Define，用于区分产品与设施方的责任。架构师可以沿用已经查清的接口限制。Plan 根据受益范围估计投入，Operate 沿用同一人群口径收集结果，Iterate 再比较收益。若只留下成功登录的人数，后续就无法判断原来需要打电话的人是否真的得到帮助。

Product Owner 汇总这些结果，标明哪些决定已经生效，Chief 明确参与 Define 的专业责任、实际资料入口与工作条件。已有项目的 Iterate 可以带来新的观察及方向，重新进入 Discover 可以沿用结论仍然适用的调查，也无需停止与新问题无关的获准工作。

## Discover 的来源与应用范围 {#basis-discover}

[按专业角色查阅 Discover 的成果与主责](../topics/roles/discover.md#roles-discover)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Discover 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/README.md) · [固定流程原表第 119–139 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119-L139) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（18 项工作产物，3 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 界定机会 | [Product Owner](../organization/team.md#role-product-owner) | [机会概述](../topics/roles/discover.md#aws-l119) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-brief.md) · [119](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119) |
| 说明产品方向 | [Product Owner](../organization/team.md#role-product-owner) | [愿景](../topics/roles/discover.md#aws-l120) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md) · [120](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L120) |
| 提出可检验的改善假设 | [Product Owner](../organization/team.md#role-product-owner) | [预期结果假设](../topics/roles/discover.md#aws-l121) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/outcome-hypothesis.md) · [121](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L121) |
| 论证投入 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [投入理由](../topics/roles/discover.md#aws-l122) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/business-case.md) · [122](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L122) |
| 梳理并协调各方诉求 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [利益相关者分布](../topics/roles/discover.md#aws-l123) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/stakeholder-map.md) · [123](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L123) |
| 初判可行性与风险 | [Product Owner](../organization/team.md#role-product-owner)、[Architect](../organization/team.md#role-architect)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [可行性初判](../topics/roles/discover.md#aws-l124) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/feasibility-memo.md) · [124](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L124) |
| 调查市场与客户 | [Business Analyst](../organization/team.md#role-business-analyst) | [市场分析报告](../topics/roles/discover.md#aws-l125) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/market-analysis-report.md) · [125](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L125) |
| 向使用者核实问题 | [Business Analyst](../organization/team.md#role-business-analyst)、[UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [有证据的问题陈述](../topics/roles/discover.md#aws-l126) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md) · [126](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L126) |
| 估计机会范围 | [Business Analyst](../organization/team.md#role-business-analyst) | [机会规模估算](../topics/roles/discover.md#aws-l127) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-sizing.md) · [127](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L127) |
| 比较成本与收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [投入回报模型](../topics/roles/discover.md#aws-l128) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md) · [128](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L128) |
| 辨认目标使用者 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Business Analyst](../organization/team.md#role-business-analyst) | [用户画像](../topics/roles/discover.md#aws-l129) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/user-personas.md) · [129](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L129) |
| 分析竞争者 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [竞争格局报告](../topics/roles/discover.md#aws-l130) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/competitive-landscape-report.md) · [130](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L130) |
| 调查定价 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [定价基准报告](../topics/roles/discover.md#aws-l131) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/pricing-benchmark-report.md) · [131](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L131) |
| 估算技术代价 | [Architect](../organization/team.md#role-architect) | [技术成本测算依据](../topics/roles/discover.md#aws-l132) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-technical-inputs.md) · [132](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L132) |
| 初筛监管约束 | [Security & Compliance](../organization/team.md#role-security-compliance) | [监管风险初判](../topics/roles/discover.md#aws-l133) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/regulatory-risk-flag.md) · [133](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L133) |
| 初判数据敏感程度 | [Security & Compliance](../organization/team.md#role-security-compliance) | [数据敏感性初判](../topics/roles/discover.md#aws-l134) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/data-sensitivity-flag.md) · [134](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L134) |
| 准备项目初步说明 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [初始项目概述](../topics/roles/discover.md#aws-l135) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/initial-project-brief.md) · [135](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L135) |
| 核对组合战略 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [战略契合说明](../topics/roles/discover.md#aws-l137) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/strategic-alignment-statement.md) · [137](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L137) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 协调产品方向与投入意见 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [领导层对问题与目标的共识](../topics/roles/discover.md#aws-l136) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/aligned-leadership-team.md) · [136](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L136) |
| 争取初始资金 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [获批预算与投入承诺](../topics/roles/discover.md#aws-l138) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md) · [138](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L138) |
| 评议是否继续 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [继续、停止或暂缓的决定](../topics/roles/discover.md#aws-l139) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md) · [139](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L139) |

</details>

接着读　[Define　明确产品承诺](./define.md#phase-define)

<details>
<summary>Presentation · 本章相关页</summary>

[Presentation 51 · Discover　出发前为什么还要打电话](../presentations/team-development/index.md#slide-18)

[Presentation 53 · 研究投入价值时，分母要包括未办成的人](../presentations/team-development/index.md#slide-20)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[产品与阶段术语](../lookup/terms.md#terms-product)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
