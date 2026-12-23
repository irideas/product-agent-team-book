# Operate　维持服务与价值 {#phase-operate}

> **本章要点**　在持续提供产品服务的过程中，维护可靠性、安全、使用支持和实际业务收益；及时处置异常及受影响事项，并将真实运行经验交给下一轮产品决策。

Operate 是持续履行当前产品责任的阶段。产品已经由用户实际使用，运行团队需要保持服务和依赖可靠，提供必要的用户支持和安全保护，了解真实服务效果以及经营成本。Launch 已经确立开放范围、生产组合、运行观察及临时保障；常态运行的专业职责必须覆盖仍在使用的入口、不同版本和未办结事项。

例如，预约服务恢复受理后，新请求可以及时得到答复，但故障前已经受理的申请仍可能停在队列。运行人员须恢复实际服务能力，支持人员须协助仍在等待的申请者，研发人员研究失效机制并处理相关产品缺陷。运行恢复、用户补救和长期缺陷修正彼此有关，也各有完成条件。

![持续服务、用户问题处理、研发修正与产品效果观察各自有结果及后续责任。](../public/r6-operate-service.svg)

*图：运行中分别处理服务健康、实际用户事项、根因与产品收益；运行反馈持续支持产品决策。*

## 常态运行的专业职责

常态运行意味着产品按已有承诺持续服务，并以观察所得改进真实能力。商业服务还应关注采用、支持与留存、持续成本和收入。下表结合 AWS 的活动和本书的岗位安排说明工作分工。

| 专业活动 | 主要专业参与者 | 关键产物与结果用途 |
| --- | --- | --- |
| 监测、值守、事件响应、容量与灾难恢复 | 站点可靠性工程师、架构师、开发人员 | 运行观测及告警、事件记录与根因分析、恢复演练记录、成本容量与架构健康报告；用于限制影响、恢复服务和持续可靠性改进 |
| 安全运行及合规保持 | 安全与合规专业，配合开发人员、站点可靠性工程师 | 安全监测、补丁及依赖管理、访问审查、审计资料和事件分析；落实持续保护及相应处置 |
| 用户启用、支持与经营关系 | 客户支持人员、销售与市场专业、技术写作者 | 启用与采用信息、支持事项及解决记录、已知问题、知识库、健康度以及续约和扩展记录；用于改善支持及运营成本，并识别实际使用困难 |
| 观察经营与产品实际价值 | 业务分析师、产品负责人、产品赞助人 | 经营表现、业务指标与收益跟踪、续约和收入相关信息、运营评议和决定；为后续产品选择及资源调整提供依据 |
| 运行接续与专业协调 | 项目经理、Chief 及实际运行岗位 | 常态运行的责任安排与实际工作条件、未结事项、工作记录与处置关系；保障团队或环境变化后的持续履行 |

担任团队统筹岗位（Chief）的成员协调各方，使运行工作能够持续开展。临时项目结束、实现团队换人或 Agent 工作环境变化，都不会自动消除已经承担的用户责任。

## 按用户依赖的行为设定服务目标 {#operate-objective}

站点可靠性工程（Site Reliability Engineering，SRE）从用户依赖的服务行为出发。[Google SRE 的服务水平目标方法](https://sre.google/sre-book/service-level-objectives/)区分指标、实测值和目标。

- **服务水平指标（SLI）** 定义需要量化的服务表现，例如符合条件的请求中按期办结的比例。按约定口径统计，才能得到一段时间内的实测值。
- **服务水平目标（SLO）** 规定指标要达到的水平、适用范围和计算时期。
- **[错误预算（Error Budget）](https://sre.google/workbook/implementing-slos/)** 按同一口径从目标推算，供团队权衡可靠性改进和变更风险。

例如，若目标是符合条件的请求每月按期办结率至少达到 99.9%，错误预算就是该月这类请求总数的 0.1%。一万笔中已有十笔未按期办结，预算就已用完。低于目标后没有额外额度。这个算法适用于按事件比例设定的目标。平均可用性达标也不能抵消错误的业务结果或豁免安全要求。

先按独立业务申请去重，一笔重发三次仍只计一笔。若已有十笔超期，另有两笔连是否办结都无法确认，能断定预算至少耗尽，却不能报告恰好达标。还要查所用分母能否发现整个入口遗漏的申请。即使时间目标达到，预约分错了人，仍是应当纠正的业务错误。

## 维持服务与保护权益

可靠性工程人员把服务目标落实到观测、告警、值守、事件响应和灾难恢复，结合负载与成本决定何时扩容。常态运行的[工作环境](./basis.md#basis-information)应提供实际指标、日志、事件和业务事实的获准入口、版本与配置记录、相关环境的真实身份和处置权限；接任成员还须知道哪些服务由其他团队或供应方负责。仅有告警发送权限的人不必然能够恢复服务，能够重启软件的人也未必能够改变一项预约的业务决定。

确定常态运行的工作范围时，应从用户享有的服务和有效的支持约定出发。[服务范围与支持责任](../topics/operations.md#operations-scope)决定哪些问题必须有人处理，[日常可靠性与安全治理](../topics/operations.md#operations-reliability)则说明怎样维持履责条件、减少重复劳动。

以值守智能体为例。只有当它能及时取得关键事件、认清当前实例、按授权在保护期限内采取措施并核实生效，才适合独立承担该项处置。更换工作环境后，若它仍能发通知，却无法访问受影响记录，应立即限制相应自主动作。接手者必须有足够时间和权限止损。通知送达和工作接手分别记录，参见[接手时的实际工作](../topics/engineering/work-management.md#work-pickup)。

架构和开发人员研究依赖、故障传播及修复风险；安全与合规人员检查当前访问权和审计依据。例如，从备份恢复了已撤销的访问权限，文件恢复即使成功，服务也不能按原样重新开放。恢复演练要包含这类反例。

面向用户的工作从启用就开始。支持人员区分咨询、已知问题和需要升级的事件，记录实际解决与仍然受阻的情形。写作者根据现场误解修正说明。若多个使用者需要相同人工补救，单次办结能保护眼前的用户，反复发生的同类问题仍应交给产品和工程人员。紧急处置应按有效权限及时进行，对外承诺与沟通另查适用责任。

一旦错误说明进入业务决定，修正文档只保护了部分后续工作。负责运行的人还要找到用过旧说明的客服、渠道和自动任务，查它们是否已停止误用，哪些既有决定需要重开。见[更正调价意见后，逐方追查扣款与退款](../evolution/service.md#recipient-effects)。

## 事件响应中的用户权益和在途事务 {#operate-inflight}

同一次中断可能影响新请求、积压事项和已写入的业务状态。还有人已经依赖错误答复作了安排。值守人员按权限限制影响、恢复必要能力，同时保留能逐件辨认的业务事实和处置记录。实际服务恢复得很快，先前使用者的损失仍可能继续扩大。

### 首期查询：预约有效，门禁却未生效 {#booking-operate}

**教学推演**　14:00，组织者在 A 会议室门口刷卡失败。支持人员向设施方核实，新的预约 R2 仍然有效。此时可以明确回答“房间分给了谁”，还不能回答“为什么进不去”。

设施管理人员把新生效的预约 R2 与门禁正在使用的记录逐项比对，核实谁在什么时段可以进门。若门禁仍认已撤销的 R1，设施管理人员在权限内按 R2 更新放行依据。支持人员可以协助联系，不能代改门禁记录。若不能及时恢复，请设施方安排替代场地，产品不能自行承诺另一间房。

到交班时，门禁已能读到 R2，会议却可能已经改到别处。接班人要分别查清三件事。

- **设施恢复。** 门禁何时按 R2 放行？设施方用更新记录和现场试开说明。
- **当事人取得服务。** 组织者是否及时进入？事后一次试开不能代替当时的通行事实。
- **会议实际结果。** 会议是否如期举行，是否另付了改场地的代价？必要时向组织者核实，按服务约定确定谁继续补救。

若组织者及时转到备选场地，会议可能如期举行，原场地却未履约。应同时保留两项结论。

[上一例　Launch](./launch.md#booking-launch)　·　[下一例　Iterate](./iterate.md#booking-iterate)

### 代办试点：暂停入口之后的四类请求 {#booking-cancel-operate}

下面只讨论[后来另获有限开放授权的假设](./launch.md#booking-cancel-launch)。若 D7 仍是最新有效决定，真实员工本来就不能使用代办。假设甲场地另获批准，使用中又因异常暂停入口，运行人员必须沿原申请、实际确认和设施方记录分别调查。

| 查到的业务状态 | 立即采取的措施 | 后续责任 |
| --- | --- | --- |
| 已合法取消 | 保留有效取消，避免回退程序使旧预约重新出现 | 核实用户取得结果，确认后续分配不受干扰 |
| 已受理，尚未办理 | 辨认在途请求，按有效规则继续、暂停或移交 | 确定谁能处理积压及何时告知用户 |
| 超时，无法判明外部效果 | 先按原请求身份向有权方查证，防止重复办理 | 提供核实渠道，追到最终业务记录 |
| 怀疑使用了旧确认或错误权限 | 限制同类动作，保护记录，查清受影响者 | 由有权方纠正状态、通知并补救，研发人员另查原因 |

![暂停受理后，合法生效的取消仍然有效。在途或未知请求须追到结果，疑似错误取消交有权方纠正。](../public/r7p-outstanding.svg)

*图　技术处置和业务后果。先辨认已发生的效果，再决定怎样保护用户。*

软件回退只改变接下来的处理条件。若取消后房间已分配给其他人，直接恢复旧数据还可能损害第三方权益。

对外通报也有时间差。以 AWS 样例中的一级严重事件为例，发送前要取得产品赞助人批准。[这项成果](../topics/roles/operate.md#aws-l605)还要求客户在服务协议规定的时间内收到准确通报。批准稿只能说明获准发送的内容，还要按约定核对实际消息、送达时间和未触达的客户。渠道故障时，运行方要及时换用允许的方式联系受影响的人，并保留仍待通知的范围。

## 支持结案、客户所得和经营记录 {#basis-work-operate}

同一个支持渠道可能收到操作咨询、缺陷、紧急业务事件和新增需求。先查用户实际要办什么、何时必须办成，再决定是解释已有规则、立即保全权益、转研发修正，还是交给产品负责人研究。受理、答复、临时替代、真实解决、用户确认和长期修正分别记录。

**教学示例**　观察期内有 10 笔独立请求到达服务入口，每笔都得到受理回执。到约定期限，8 笔确认办结，1 笔确认失败，1 笔结果未知。受理率为 100%，已确认办结的占 80%。结果不明的那笔若已办结，实际办结率便是 90%，否则为 80%。运营人员据此追查未明事项。若存在重发，先按业务标识核清独立请求数，再计算比例。

客户支持人员可能已经从有权的业务记录证实服务交付成功，却还没收到用户回访。可以报告已交付，满意程度仍未知。Amazon Web Services（AWS）样例的[完整问题处理记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md)还包含客户确认与满意度，缺这部分就说明哪项记录尚未取得。反过来，一句满意也不足以证明后续步骤都已履行。即使支持人员逐页查过列表，也可能因为[集合在变化](./fields.md#queue-order)而漏掉原本应处理的一笔。

在商业服务中，Customer Support / Success（客户支持与客户成功）还要分清三类信息。用户是否持续使用，要看启用、活跃和流失等指标。客户表达续约或扩大使用的意向，只是跟进线索。要认定已经成交，须查实际合同、金额与期限。AWS 原表第 624 行还列出 Sales & Marketing（销售与市场）。共同维护记录不会自动产生谈判、让利或签约权。内部产品没有续约业务时，保留实际采用、用户负担和持续成本，供[重估投入](./iterate.md#basis-work-iterate)使用，不把登录次数换算成销售价值。

## 从技术表现到持续价值

服务可用率只反映了部分体验。若用户始终完不成任务，即使接口响应再快，业务目标也可能落空。分析人员要把使用、未完成、支持趋势和实际收益放回可比较的人群及期间，结合用户研究解释变化。担任 Delegate（代理人岗位）的成员可以把分散的反馈和原投入理由联系起来，不能用没有投诉推出全部受益。见[真实所得与持续效果](../evolution/service.md#effects)。

Product Owner（产品负责人）和 Product Sponsor（产品赞助人）要比较收入、获客成本、持续交付成本与毛利。客户增加可能扩大收益，也可能让支持成本增长得更快。内部服务也面临同类取舍。受益人数上升时，处理例外所占用的人力是否挤掉了其他必要工作？

### 统计对象和未知结果怎样影响判断 {#service-evidence}

同一批记录可以回答不同的问题。统计下载服务的负载时，同一文件成功下载三次就有三次传输。判断[批量导出](./engineering.md#first-adoption)有多少业务办成时，这三次下载可能只对应一次请求。还要确认文件属于该次任务、内容符合约定、用户在期限内取得。只按文件名去重，又可能把两次独立申请合成一次。

再看 [Define 约定的自助目标](./define.md#first-target)。假设首月应计的 100 笔事项都已过办理期限，76 笔确认独立办完，14 笔靠人工代办，其余 10 笔结果未知。即使无法再补记录，仍可判断自助比例最低为 76%，最高为 86%。八成的目标落在这个区间内，目前无法判定是否达到。若要求至少九成，则即使余下十笔全部成功也未达标。**证据不全时，先判断缺失部分能否改变决定。** 见 [Iterate 怎样决定下一笔投入](./iterate.md#next-choice)。

服务方还要分清哪些人取得了入口、开始办理、独立完成或由人协助。把未开始者排除在外，会漏掉可达性问题。参见[一百次校准状态查询的四种结果](../topics/value/operation.md#economics-6)。

首期的 R1、R2 是两项分配，计算受影响会议时却可能只算一场。业务分析师应交出从符合条件、获得入口、尝试办理到取得结果各环节的人数及统计单位，区分独立完成和人工支持。还要把人工补救、异常值守、持续运行的成本带入[收益分析](../topics/value/operation.md#economics-12)。

### 服务恢复后仍须追查的数据缺口 {#restore-gap}

[GitHub 公开的服务事故复盘](../topics/operations.md#operations-recovery)说明，数据库恢复后，运行团队还要处理积压事件并追查数据不一致的影响。参见[GitHub 2018 年 10 月事故的原始说明](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/)。

[GitLab.com 对 2017 年数据库事故的复盘](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)记载，团队最终使用了事故前约六小时的快照，部分数据丢失。这是一次独立的数据库事故，与后来的自定义状态功能无关。

从较早时点恢复时，运行人员先界定快照覆盖到何时，找出此后已经向用户确认的写入。若还有独立回执或下游记录，可以用它们逐笔核对。能够安全重建的，恢复后确认使用者实际取得的结果。无法重建的，说明影响、可用的替代办法和后续责任。恢复后的服务即使能正常接收新请求，先前确认过的事项仍需有人处理。

## 教学推演　服务恢复与原有未办结事项 {#example-operate}

助学金申请系统中断后恢复，新的提交都能成功。有人却在截止前收过回执，名单上仍找不到这笔申请。先核对回执确认的是收到文件还是已经受理，再查申请在哪一步停住，是否已经有人依据不完整的名单决定资助范围。若只剩一个编号，不能凭它断定申请人少交了资料。

在权限内先阻止错误名单继续影响后续分配，保全相关记录。恢复系统的人可以重启处理，却未必有权判定申请资格。是否保留原提交时间、是否需要重议已经作出的决定，应由有权者依据适用规则处置。对照[恢复许可](../evolution/service.md#recovery)，分别追查入口重开、申请办结和当事人实际取得的结果。

**为什么会漏办，为什么一直没人发现？** 假设查明，服务重启时跳过了中断前排队的申请，而值守看板只统计重启后新收的申请。开发人员要修复重启后读取队列的逻辑。运行人员则要从独立保存的受理回执出发，找出已过办理期限却没有结果的申请。如果只在那份不完整的名单里查，仍会漏掉同一批人。

AWS 的[事件复盘示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)把事件成因与发现、响应过程分开分析。可靠性工程人员还要明确每项改进由谁负责、何时完成。

若资助方缩短了处理期限，按时收到告警也可能已经来不及阻断。值班人员要看[实际接管与后备处置](../evolution/professional-autonomy.md#takeover-window)各能保护到哪里，特别是已经送出、尚未得到最终处置的事项。

## 当天处置与下一轮研究

[Google SRE 的事件响应方法](https://sre.google/workbook/incident-response/)关注事件怎样被组织处理。[事后分析](https://sre.google/sre-book/postmortem-culture/)则要解释哪条保护最先失守，设计和观测为何没有挡住它，谁能改变这些条件。助学金案例中，修复队列读取、补足独立的漏办观测、逐一恢复申请人的权益，三项工作可以并行，各有完成依据。

Product Owner 一侧的 Delegate 维护产品承诺与真实用户所得之间的联系，主动了解业务损失、持续未结事项、需要改变的资源或产品边界；Chief 组织专业成员落实当前处置及根因研究，协调运行、研发和外部依赖。若某种既有授权允许立即暂停有害操作，按实际条件采取措施；改变用户利益、资源范围、服务责任或外部承诺则由相应有权者决定。人可以直接履行产品责任，也可由受任的 Personal Agent 共同履行；对真正的服务负责始终需要专业判断和现实的执行条件。

交班时先看[原暂停决定、现任职责和恢复许可](../organization/responsibility.md#continuing-responsibility)。新任能够辨认故障，还可能需要另一个有权的人执行恢复。

[原来事项办完、积压清空和逐件守时](./delivery.md#recovery-capacity)需要不同的容量依据。知道何时恢复受理，仍要查恢复后的处理速度、到达量和每笔截止时间。

在现有授权内，运行方先恢复服务、处理受影响的事项，无须等产品一侧重新作决定。如果恢复方案会改变已经答应用户的期限或服务范围，就要把影响和替代办法带回 Product Owner 一侧，由有权者决定是否改变承诺。

**同一事件可以引出不同的改进。** 一处实现偏差交给开发人员修正；多处共同失效要追到架构约束。若共用方法反复漏掉中断前的事项，应把这一反例及适用前提交给工程方法维护者。若瓶颈在权限和响应时间，先调整岗位、工作条件与自主范围。用户需要或市场条件改变，也可能使原来的产品方向值得重新研究。

Chief（团队负责人）组织专业人员区分计量错误、服务偏差、岗位接续缺失和需求改变。交给 [Iterate](./iterate.md#phase-iterate) 时，团队要分别说明服务表现、已知原因、尚未排除的解释、已完成的补救、持续成本和新发现的需要。即使由原班人马继续值守，也要明确谁跟进尚未办完的事项，不能让受影响的用户等到下一轮改进。

运行人员要把仍需补救的业务继续办下去，同时把哪些人受阻、怎样才办成、付出了多少额外代价交给产品团队。回到[首月自助办理的统计](#service-evidence)，还有十笔去向不明。要决定下一笔投入，[Iterate](./iterate.md#phase-iterate) 需要先查清全部十笔吗？

## Operate 的来源与应用范围 {#basis-operate}

[按专业角色查阅 Operate 的成果与主责](../topics/roles/operate.md#roles-operate)

[Operate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/README.md) · [固定流程原表第 604–640 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604-L640) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（34 项工作产物，3 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 核查运行指标和服务目标 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [运行表现评审](../topics/roles/operate.md#aws-l604) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md) · [604](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604) |
| 追踪收入 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [收入报告](../topics/roles/operate.md#aws-l606) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md) · [606](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L606) |
| 分析服务成本与收益 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [毛利、获客成本与客户终身价值报告](../topics/roles/operate.md#aws-l607) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md) · [607](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L607) |
| 监测应用 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [监控看板与告警](../topics/roles/operate.md#aws-l608) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md) · [608](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L608) |
| 调查生产差错 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [事件调查报告](../topics/roles/operate.md#aws-l609) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md) · [609](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L609) |
| 解释问题成因 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer)、[Architect](../organization/team.md#role-architect) | [根因分析报告](../topics/roles/operate.md#aws-l610) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md) · [610](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L610) |
| 复盘值班与事件响应 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [事件复盘](../topics/roles/operate.md#aws-l611) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md) · [611](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L611) |
| 实测备份与恢复 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [灾难恢复测试结果](../topics/roles/operate.md#aws-l612) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md) · [612](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L612) |
| 监测成本与容量 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Architect](../organization/team.md#role-architect) | [成本与容量报告](../topics/roles/operate.md#aws-l613) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md) · [613](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L613) |
| 向开发移交问题 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [生产问题优先清单](../topics/roles/operate.md#aws-l614) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md) · [614](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L614) |
| 整理合规依据 | [Security & Compliance](../organization/team.md#role-security-compliance) | [审计证据](../topics/roles/operate.md#aws-l615) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md) · [615](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L615) |
| 维护防护更新 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Developer](../organization/team.md#role-developer)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [依赖项补丁落实情况](../topics/roles/operate.md#aws-l616) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md) · [616](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L616) |
| 监测风险信号 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [安全告警](../topics/roles/operate.md#aws-l617) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md) · [617](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L617) |
| 复盘安全事件处置 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全事件复盘](../topics/roles/operate.md#aws-l618) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md) · [618](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L618) |
| 定期复核符合性 | [Security & Compliance](../organization/team.md#role-security-compliance) | [审计报告或鉴证意见](../topics/roles/operate.md#aws-l619) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md) · [619](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L619) |
| 核对访问权限 | [Security & Compliance](../organization/team.md#role-security-compliance) | [访问权限复核结果](../topics/roles/operate.md#aws-l620) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md) · [620](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L620) |
| 帮助客户开始使用 | [Customer Support / Success](../organization/team.md#role-customer-support) | [客户启用记录](../topics/roles/operate.md#aws-l621) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md) · [621](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L621) |
| 判断使用健康度 | [Customer Support / Success](../organization/team.md#role-customer-support) | [客户健康评分与风险名单](../topics/roles/operate.md#aws-l622) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md) · [622](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L622) |
| 回访客户 | [Customer Support / Success](../organization/team.md#role-customer-support) | [潜在续约与扩大使用](../topics/roles/operate.md#aws-l623) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md) · [623](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L623) |
| 记录续约及扩展 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [续约与增购签约结果](../topics/roles/operate.md#aws-l624) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md) · [624](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L624) |
| 分析赢得或失去客户的原因 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [成交与失单分析](../topics/roles/operate.md#aws-l625) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md) · [625](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L625) |
| 分流求助 | [Customer Support / Success](../organization/team.md#role-customer-support) | [已分诊的工单队列](../topics/roles/operate.md#aws-l626) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md) · [626](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L626) |
| 查明并解决问题 | [Customer Support / Success](../organization/team.md#role-customer-support) | [客户问题解决记录](../topics/roles/operate.md#aws-l627) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md) · [627](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L627) |
| 识别共性问题 | [Customer Support / Success](../organization/team.md#role-customer-support) | [已知问题清单](../topics/roles/operate.md#aws-l628) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md) · [628](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L628) |
| 升级需协助事项 | [Customer Support / Success](../organization/team.md#role-customer-support) | [升级处理工单](../topics/roles/operate.md#aws-l629) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md) · [629](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L629) |
| 维护帮助知识 | [Technical Writer](../organization/team.md#role-technical-writer) | [客户知识库](../topics/roles/operate.md#aws-l630) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md) · [630](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L630) |
| 报告业务指标 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务表现报告](../topics/roles/operate.md#aws-l631) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md) · [631](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L631) |
| 追踪收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [收益跟踪](../topics/roles/operate.md#aws-l633) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md) · [633](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L633) |
| 分析求助数据 | [Business Analyst](../organization/team.md#role-business-analyst) | [支持与用户反馈趋势](../topics/roles/operate.md#aws-l634) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md) · [634](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L634) |
| 标记支持请求 | [Customer Support / Success](../organization/team.md#role-customer-support) | [带分类标签的工单数据集](../topics/roles/operate.md#aws-l635) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md) · [635](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L635) |
| 评估架构表现 | [Architect](../organization/team.md#role-architect) | [架构健康报告](../topics/roles/operate.md#aws-l636) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md) · [636](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L636) |
| 判断扩容条件 | [Architect](../organization/team.md#role-architect) | [扩展准备评估](../topics/roles/operate.md#aws-l637) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md) · [637](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L637) |
| 据运行事实调整架构 | [Architect](../organization/team.md#role-architect) | [架构调整记录](../topics/roles/operate.md#aws-l638) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md) · [638](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L638) |
| 组织日常运行评议 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [运行评审例会](../topics/roles/operate.md#aws-l640) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md) · [640](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L640) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 核准重大事件对外说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [事件通报的批准与送达](../topics/roles/operate.md#aws-l605) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md) · [605](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L605) |
| 组织经营取舍 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [经营评议决定](../topics/roles/operate.md#aws-l632) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md) · [632](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L632) |
| 移交常态运行 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [常态运行交接](../topics/roles/operate.md#aws-l639) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md) · [639](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L639) |

</details>

前一阶段　[Launch　开放服务与初期稳定](./launch.md#phase-launch)　·　接着读　[Iterate　依据成效重议方向](./iterate.md#phase-iterate)

<details>
<summary>Presentation · 本章相关页</summary>

[Presentation 99 · Operate　预约有效，组织者却进不了门](../presentations/team-development/index.md#slide-61)

[Presentation 104 · 更正价格以后，谁还在依赖旧结论](../presentations/team-development/index.md#slide-63)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
