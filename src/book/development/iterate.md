# Iterate　依据成效重议方向 {#phase-iterate}

> **本章要点**　依据真实使用结果、原产品目标和经营条件，判断哪些承诺需要修复、哪些需要重新研究或定义、哪些经验应该进入后续工程与团队建设，并形成下一步产品投入的依据。

Iterate 是根据真实使用结果调整产品方向、工程安排与组织能力的阶段。它以 Operate 的运行与用户信息、Discover 和 Define 的原始目标及业务假设、当前实际产品承诺为基础，比较预期和真实结果，找出应当修复的偏差、仍需查证的假设和已经改变的需要。Product Owner（产品负责人）据此提议继续改进、转向、增加投入或有序停止。团队可以一边维持现有服务，一边重开调查。

回到会议室预订。若当初希望减少支持负担，就应观察人工处理的频次、时间和成本。若希望组织者少白跑，就应追查出发前取得了什么信息，最后有没有及时调整安排。咨询电话减少可能来自查询改善、转向其他渠道，也可能来自放弃。两项目标不能共用这一个结论。

![运行与用户事实对照原产品目标之后，不同成因分别进入产品研发的相应工作；已有服务责任继续承担。](../public/r6-iterate-feedback.svg)

*图：Iterate 由实际差异确定后续工作，既有运行与用户责任依有效约定持续。*

## 履约偏差、需求变化与投入代价

先还原当初希望保护谁、改变什么、在什么期间看见效果。业务分析人员将使用、完成、留存、反馈、实验和成本与原基线对照。口径变了先解释差异，不能把换了一群人误当产品改善。商业服务还要看盈利和后续投入能力。销售和支持人员带回流失、未采用及转回旧渠道的原因。满意度得分可以提示方向，无法单独说明哪个改变导致结果。

差距的成因决定先做什么。有效承诺已经失守，要先处置和修复。承诺兑现却无人愿意用，须重查需求和替代选择。用户确实获益，但技术债与供方成本使服务难以继续，可能需要改架构、重新定价或限制扩展。监管与安全条件发生变化，有时会使原方案无法继续，不能因使用量增长就忽略。参见[维护与改进的区别](../lookup/sources.md#discipline-sources)。

## 差异分析与下一轮工作的选择

不同变化具有不同的业务含义，也需要回到不同的专业依据。下面以预约产品为例说明阶段之间的实际联系；它们是专业目的与依赖，不要求每次小变更都从 Discover 重走九阶段。

| 真实变化 | 所需专业判断与工作 | 后续责任与依据 |
| --- | --- | --- |
| 有效承诺尚未兑现 | Operate 处置实际影响，Build 修复实现，Verify 检查受影响要求与组合，Launch 按既定规则交付修订 | 原有预约结果已承诺但因旧入口或错误实现仍无法取得；保护既有用户与在途业务 |
| 原有约定遗漏或发生确定变化 | Define 明确适用用户、规则和接受条件；Design/Plan 更新专业方案及安排 | 分配记录的生效条件尚不明确；有权业务方确定规则，产品一侧据此明确承诺 |
| 原方案无法持续或不适合条件 | Design 研究替代方案、Plan 重新落实工作条件；必要时 Define 重议范围 | 现有接口无法及时取得结果，外部依赖成本上升；不能擅自降低已生效的用户承诺 |
| 真实需求或机会假设改变 | Discover 研究新的用户情境、替代方向与收益，Define 据新证据形成有权选择 | 原来希望减少电话，但用户真正需要出发前取得确定安排；新方向与原已生效责任分别管理 |
| 通用方法或岗位胜任存在缺口 | 更新专业实践、工作规范、能力和工作环境；化为实际采用及有条件的工作 | 原有发布办法遗漏入口指向问题，或成员无法根据现有资料独立判断；形成适用的共用方法及成员能力改进 |

当前产品可以同时承担多种改变。临时项目的范围、某轮研发工作及长期产品责任分别维护：一个修复可以进入现有持续工作；一个需要整体交付、独立资源和结束条件的新举措可能成立为项目；产品增量和后续发行则是将改变落实至具体产品的方式。用既有 Product、Initiative、Project、Cycle、Increment、Release 概念组织这些工作（见[产品定义与开发体系](./basis.md#basis-product)）。不同项目可以服务同一持续产品，结束一轮不解除仍有效的用户和运行义务。

**从实际依赖选起点。** 假设旧确认错误取消了改期后的新预约。既有 D3 已要求办理方核对确认对象，查明实现遗漏时按[实现偏差](./verify.md#booking-cancel-verify)处理。换一个产品，若从未约定改期后确认是否有效，就要回到 Define 找有权者形成规则。若业务规则清楚、原接口却根本无法做到，应重开技术设计。把三种情况都交给开发人员修改页面，可能在无权改变规则时改变用户权益。

## 投入重估与尚未兑现的收益 {#basis-work-iterate}

若投入理由是减少代办，业务分析人员就要查清原来由人代办、现在能独立办完的事项有多少，估算由此省下的人工成本，再扣除新增的支持成本。有人已在别处找到了更方便的办法，团队就得重估还有多少人愿意改用这项服务。若用户在承诺支持的设备上无法完成操作，团队就欠他一次修复。

当修复与新需求一起提出，先查哪些承诺早已对用户生效。旧承诺所欠的补救不会因为新目标预期收益高而消失。两项改变可以共同部署，是否可以分别接受和开放，见[一次发布中的两项承诺](./lifecycle.md#parallel-changes)。

### 首期预约：减少电话与减少无效出行 {#booking-iterate}

**教学推演**　如果团队起初希望参会人在 13:30 出发前就能作出安排，统计 A 会议室 14:00 场次的咨询电话只能回答一小部分问题。

把同一期间所有符合条件的申请都纳入，包括被拒、撤销、没得到及时答复和结果不明的申请。按会议核对出发前实际知道了什么、有没有及时改计划、最后是否白跑。同一场会议的原预约 R1 被撤销后，设施方又作出新的分配 R2。追查时要保留两笔，计算受影响的会议数时只计一次。

例如，观察到十场原计划到场的会议，其中两场按时得知没有房间而改为线上，一场到门口后才被拒，另有一场不知最终去向。若问题是“出发前是否取得足以改变安排的信息”，及时改开的两场也应算入；若问题是“是否按原计划使用了房间”，两场都未实现原计划。去向不明的一场在两种统计中都要保留，不能为了提高成功率把它删掉。

若员工不再打电话，却要到门口才知道门禁没更新，先修复分配记录与门禁之间的衔接。若设施方每次都要等到大家出发后才能决定，改进页面也帮不上忙。Product Owner 应与设施方重议答复时点，或研究提前安排备选场地的价值。

[上一例　Operate](./operate.md#booking-operate)

### 渠道采用、办理完成与净收益 {#channel-choice}

[GOV.UK 的数字渠道采用口径](https://www.gov.uk/service-manual/measuring-success/measuring-digital-take-up)把数字渠道放在各渠道办理情况中比较。[完成率](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate)则从已经开始的办理过程看有多少走到终点。两个分母不同。入口难找的人可能根本没有开始，得到人工帮助的人也可能被计入完成者。

假设新报表只统计了成功迁移的团队。若这些团队查明关闭原因所需的时间变短，说明它对这部分人有用。扩大投入之前，还要调查未迁移的团队在哪一步受阻，估算新状态给日常录入和支持增加的成本。若主要负担来自维护重复标签，先消除重复录入可能比扩大首批范围更有价值。

**归因需要比较条件。** 若两个部门同时简化了制度，只有一个部门换了产品，前后变化中可能同时包含两种效果。比较时应先判断两组原有趋势、人员与业务量是否可比。详见[收益归因与对照条件](../topics/value/operation.md#economics-14)。

## 从专业判断到投入选择

AWS 样例将收益评价、产品路线、经验回馈及进一步投入作为 Iterate 的专业交付内容。各专业根据实际产品需要贡献相应依据，具体工作安排由产品团队组织。

| 专业活动 | 主要专业参与者 | 关键产物与下游用途 |
| --- | --- | --- |
| 汇总采用、实际价值和收益落差 | 业务分析师、产品负责人、产品赞助人 | KPI 结果、采用指标、反馈与收益实际实现报告、收益落差分析；说明与最初投入假设相比的差异和不确定性 |
| 研究后续机会及产品路线 | 产品负责人、业务分析师、界面与用户体验设计师、客户支持人员、销售与市场专业 | 用户反馈原件与分析、持续发现资料、试验结果、路线图和下一轮候选机会；支持后续 Discover、Define 和投入选择 |
| 分析缺陷、架构与工程成本 | 架构师、开发人员、质量与测试专业 | 缺陷记录、修复发行、技术债、架构演进及现代化计划；明确受影响行为、持续代价与可行改变 |
| 研究安全与变化中的外部义务 | 安全与合规专业 | 安全状态、规则变化影响和必要的防护调整；将新的约束落实到有权产品决定和专业工作 |
| 管理投入、收尾和经验采用 | 产品赞助人、产品负责人、项目经理、业务分析师 | 调整后的投入依据、未来投资决定、项目归档与持续责任安排、经验与后续收益观察；保障工作继续，并明确新旧约定 |

Chief 组织专业成员分析影响、风险、技术条件和团队能力。若已委任 Delegate，代理人应找回原始投入依据和历次有效变更，对照实际结果，指出应当修复的偏差和需向 Human Owner 澄清的取舍。Delegate 可以在授权范围内组织研究、推动获准的改变。追加预算、变更产品承诺或停止已有服务，分别由有相应决定权的人作出决定。

### 哪些事实会改变下一笔投入 {#next-choice}

[Operate 的首月记录](./operate.md#service-evidence)里，100 笔事项有 76 笔由本人办完，14 笔靠人代办，10 笔结果未知。要判断是否有至少八成能独立办完，只要再确认其中 4 笔独立办完，就能确定目标已经达到。反过来，若查出其中 7 笔已由他人代办，余下 3 笔即使都能独立办完，也只到 79%。

假如补查后确认又有 4 笔独立办完，八成目标已经达到。还要不要改？回看那 14 笔代办。若符合条件的人在入口被错误拒绝，团队仍要修复。如果有人能自己办，却主动选择由人代办，就要了解他们为什么这样选。回到 [Discover 当初的投入理由](./discover.md#investment-choice)，组织希望减少的是哪一类负担？

制度要求必须由他人确认的事项，不能靠优化网页省掉正式责任。应先查这类事项按原定义是否属于自助目标，保留原口径，并说明改变资格规则要谁决定。即使达标，也要看节约的时间能否用于其他必要工作，能否覆盖新增的维护和支持成本。

[自助比例仍不确定](./operate.md#service-evidence)时，若能依法从已有记录补证，就先查那些会改变结论的事项。若已经确认低于目标，下一步还取决于用户在哪里受阻。需要帮助的人从未进入网页，改善提交后的提示就很难帮到他们。若人们能提交，却因结果难以辨认而改请人工办理，才有理由优先试验新的结果说明。

有时团队改进了统计方法。能取得原始记录，就对同一批事项分别按新旧口径计算，辨认哪些变化只来自计数方式。无法还原时，标明比较的断点。即使有权者决定从下月起改用新目标，本月是否履约仍按本月有效的承诺判断。若当初只把这项目标用于试验，未达标会影响[路线与投入](./product.md#value)，却不能据此断定产品违反了服务约定。

### 从调整路线到调配资源

Product Owner 更新路线与试验重点。质量与开发人员说明缺陷怎样出现、修复保护了哪些旧行为。架构人员把扩展限制、现代化改造和技术债放进可比较的备选方案。Chief（团队负责人）要能指出哪些代价会随规模增加，哪些结论只适用于先前的小范围。

Human Owner（人类负责人）可以直接比较继续、转向和停止的后果，也可以委托 [Delegate](../organization/team.md#posts)（Product Owner 一侧的代理人岗位）汇集证据、说明分歧并提出建议。若授权只到建议，追加投入仍由有权者决定。

在 Amazon Web Services（AWS）的样例中，Product Sponsor（产品赞助人）在多项产品之间权衡投入。改变收益预测时要保留原预测与修订依据，否则以后无法判断最初假设是否成立。继续投入应说明为什么值得做、必须保持什么和在什么条件下会停止。转向意味着重查服务人群和目标。若决定停止，要保留已有用户、数据与支持义务的处理安排。本书写到这项选择，不另增退役阶段。

在 AWS 的[收益差距报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md)中，Business Analyst（业务分析师）要找出哪项假设没有成立，说明差距和应对选择。即使团队据此调低了收益预测，也没有改变已批准的投入。Product Sponsor 还要决定是否[采纳新预测、调整范围或停止投入](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md)。

例如，原预测假定各部门可以独立办完相同业务。首批部门已经采用，第二批仍须两人确认。业务分析师据此重估可释放的工时，列出维持现范围、延后推广、调整方案各自的条件和代价。应同时保留**原预测及假设、修订建议和有权者实际采用的预测**。决定只影响第二批时，不能回写第一批的投入理由。详见[部分替代的效力](../topics/decisions.md#decision-change)。

若项目结束时还没到观察收益的日期，应由日常负责方接手未结事项，约定谁在何时取得结果。

复盘结论还可能改变别的产品怎样工作。若来电下降只是因为旧入口关闭，应把“同时观察未完成办理和替代渠道”写进指标使用条件。知识库里有了这条经验，只能说明后续团队有资料可查。要判断改进是否有用，还要看下一次投入评议有没有据此找到被漏掉的人、改变取舍。

## 减少投入、弃用接口与退出服务 {#iterate-sunset}

例如，一套旧预约接口已经很少被调用，也许仍有某个场地自动化系统依赖它处理关键预约。低调用频率不足以证明没有需要继续保护的使用者。

[AWS 的弃用计划成果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) 包含范围、理由、公告和停止日期、迁移支持及相关承诺安排。这些内容不能被少量使用统计所代替。

有权者决定停止新增投入后，团队先找出仍受支持约定保护的消费者，核实替代接口能否接续存量数据、在途请求及历史凭据，再比较迁移成本和维持旧版的成本。决定限制新采用、通知已有使用者、协助迁移和停止旧服务，各自有对象和生效条件。若仍有受保护的消费者无法迁移，就要给出继续服务安排。

对 HTTP 接口，[RFC 9745 的 Deprecation](https://www.rfc-editor.org/rfc/rfc9745) 可告知资源已弃用或将被弃用，[RFC 8594 的 Sunset](https://www.rfc-editor.org/rfc/rfc8594) 可提示资源预计何时不再响应。两者都不能自行改变合同或终止访问数据的权利。项目收尾也不会自动解除未到期的支持义务。

## 教学推演　求助指标与真实产品效果 {#example-iterate}

学习平台更新后，找人帮忙选课的学生少了。有人确实更容易找到适合的课程，有人改去线下求助，也可能有人找不到求助入口，干脆放弃。先把求助变化和选课完成、放弃、转向其他渠道的情况放在一起，再去了解受阻的人怎样作选择。

如果先修课信息显示错误，先纠正仍在影响学生的内容。若信息都准确，学生却无法判断课程难度是否适合自己，就值得重新调查他们靠什么作决定。两者可以同时发生，只统计求助次数会把需要采取的两种行动混在一起。

若只有人主动观察才能及时发现同一种错判，就由人重新承担这项监测，暂停依赖 Agent 独立监测的操作。若问题仅在新客户端出现，可先缩小适用环境。两种修正对其他工作的影响不同，参见[下调、退出与恢复](../evolution/professional-autonomy.md#incident-duty)。

再看 [Discover 中的预约机会](./discover.md#booking-discover)。改进查询入口后，组织者可能确实减少重复询问，但如果实际分配答复仍晚于出发时间，就需要重新研究约定答复时点、设施能力与用户的实际安排。原先的查询工作可能仍有价值，新的目标需要独立说明其收益、范围和可行条件。

当使用结果与预期不符，团队可以根据[原有分工](../organization/collaboration.md#collaboration)查证原因，提出可行的调整。改变了目标、投入或服务承诺的建议，需要交给有相应决定权的人。

## 新发现怎样成为下一轮的起点

以[已发布的应用补丁版本](../topics/roles/iterate.md#aws-l704)为例，开发人员能说明本版修复了什么。若客户仍遇到原问题，客服先核对实际使用的版本和触发条件。客户仍在用旧版，要查更新如何抵达客户；已用新版仍能复现，就应带着现场条件重新调查。仅凭发布记录不能认定客户的问题已经解决。

再沿[三个研究方向](../evolution/service.md#learning)反查。通用方法遗漏了某种失败，维护者应给实际采用方可辨认的修订。方法完备但成员未能独立判断，应改变履职条件或收窄[自主范围](../evolution/autonomy.md#adjustment)。现场组合偏离设计，先纠正具体产品。记录经验、他队采用和[另一产品受益](../topics/engineering/assets.md#independent-adoption)不能由同一份复盘证明。

同一项失败可能同时牵涉[通用方法、成员胜任和产品目标](../organization/responsibility.md#continuing-responsibility)。更新方法不等于原来受阻的用户已经获得补救。

把一项改进用于其他产品之前，团队要说明原来的失效原因、方法解决的问题和适用条件，再由维护者决定如何[修订共用方法](../topics/engineering/assets.md#asset-feedback)。具体产品仍须决定采用哪个版本。面对[运行中的用户反馈](../topics/operations.md#operations-value)，产品负责人要分清哪些事属于兑现现有承诺，哪些新证据足以改变下一轮投入。

从[运行后果反查共用办法](./delivery.md#engineering-feedback)。若原有演练只测了重新启动，要找回哪些产品曾据此断言积压可以按期处理。

例如，[助学金申请的恢复工作](./operate.md#example-operate)暴露了中断前已收申请被遗漏的风险。下列工作不能互相抵偿。

- **产品开发实践。** 对受影响的申请逐件补救，修正队列恢复和观测机制，以一次实际中断前后的受理与办结记录说明结果。
- **通用工程体系。** 如果共用演练只查重新启动，补入跨中断的受理记录、积压处理和逐件时限判据。说明哪些产品适用，哪些旧判断有必要重议。
- **团队组织与能力。** 给接任者可用的独立依据、相应权限和干预时间。观察他能否在未知样例中辨认漏办并采取有效行动。演练材料发到另一团队，仍要另查其采用和实际效果。

新的机会进入[下一轮产品选择](./product.md#investment)之前，应说明哪项假设被什么事实动摇、影响谁、还存在哪些解释、什么新观察能区分它们。把这些依据和预期价值交给 [Discover](./discover.md#basis-work-discover)，团队才知道要重新调查什么。原有责任范围内的修复可以同时继续。

## Iterate 的来源与应用范围 {#basis-iterate}

[按专业角色查阅 Iterate 的成果与主责](../topics/roles/iterate.md#roles-iterate)

[Iterate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/README.md) · [固定流程原表第 684–711 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684-L711) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（26 项工作产物，2 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 核查商业表现 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [与商业论证对照的盈利评估](../topics/roles/iterate.md#aws-l685) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md) · [685](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L685) |
| 对照预期收益 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst) | [收益兑现报告](../topics/roles/iterate.md#aws-l686) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md) · [686](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L686) |
| 重排产品路线 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [修订后的产品路线图](../topics/roles/iterate.md#aws-l687) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md) · [687](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L687) |
| 重排架构路线 | [Architect](../organization/team.md#role-architect) | [修订后的架构路线图](../topics/roles/iterate.md#aws-l688) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md) · [688](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L688) |
| 安排技术演进 | [Architect](../organization/team.md#role-architect) | [技术更新与迁移计划](../topics/roles/iterate.md#aws-l689) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md) · [689](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L689) |
| 复查防护 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全状况报告](../topics/roles/iterate.md#aws-l690) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md) · [690](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L690) |
| 评估监管变化 | [Security & Compliance](../organization/team.md#role-security-compliance) | [法规变化影响分析](../topics/roles/iterate.md#aws-l691) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md) · [691](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L691) |
| 整理可复用的经验 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [经验教训库](../topics/roles/iterate.md#aws-l692) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) · [692](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L692) |
| 结清临时项目 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [项目结清与归档](../topics/roles/iterate.md#aws-l693) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md) · [693](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L693) |
| 安排后续收益复查 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [收益评审安排](../topics/roles/iterate.md#aws-l694) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md) · [694](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L694) |
| 核对成功指标 | [Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [关键指标表现报告](../topics/roles/iterate.md#aws-l695) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md) · [695](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L695) |
| 分析实际采用 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [功能采用指标](../topics/roles/iterate.md#aws-l696) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md) · [696](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L696) |
| 比较实验结果 | [Product Owner](../organization/team.md#role-product-owner)、[Developer](../organization/team.md#role-developer) | [实验结果](../topics/roles/iterate.md#aws-l697) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md) · [697](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L697) |
| 综合反馈 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [反馈分析报告](../topics/roles/iterate.md#aws-l698) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md) · [698](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L698) |
| 继续发现问题 | [Business Analyst](../organization/team.md#role-business-analyst)、[UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [持续用户研究记录](../topics/roles/iterate.md#aws-l699) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md) · [699](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L699) |
| 把新线索交给 Discover | [Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [下周期机会清单](../topics/roles/iterate.md#aws-l700) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md) · [700](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L700) |
| 确定缺陷修复顺序 | [Product Owner](../organization/team.md#role-product-owner) | [缺陷优先清单](../topics/roles/iterate.md#aws-l701) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md) · [701](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L701) |
| 确定技术债处理顺序 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [技术债优先清单](../topics/roles/iterate.md#aws-l702) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md) · [702](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L702) |
| 安排局部弃用 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [弃用计划](../topics/roles/iterate.md#aws-l703) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) · [703](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L703) |
| 发布应用补丁 | [Developer](../organization/team.md#role-developer) | [已发布的应用补丁版本](../topics/roles/iterate.md#aws-l704) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md) · [704](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L704) |
| 描述可复现问题 | [QA / Tester](../organization/team.md#role-qa-tester) | [缺陷报告](../topics/roles/iterate.md#aws-l705) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md) · [705](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L705) |
| 保留用户反馈 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [用户反馈记录](../topics/roles/iterate.md#aws-l706) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md) · [706](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L706) |
| 回访使用成效 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [净推荐值与客户健康评分](../topics/roles/iterate.md#aws-l707) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md) · [707](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L707) |
| 回看发布与协作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [迭代复盘报告](../topics/roles/iterate.md#aws-l708) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md) · [708](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L708) |
| 解释收益未达预期的原因 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [收益缺口分析](../topics/roles/iterate.md#aws-l709) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md) · [709](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L709) |
| 重估投入依据 | [Business Analyst](../organization/team.md#role-business-analyst) | [修订后的商业论证](../topics/roles/iterate.md#aws-l710) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md) · [710](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L710) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 决定停止、转向或追加 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [产品组合投资决定](../topics/roles/iterate.md#aws-l684) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md) · [684](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684) |
| 决定是否调整预测 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [预测调整决定](../topics/roles/iterate.md#aws-l711) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md) · [711](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L711) |

</details>

新机会值得调查时，团队可回到 [Discover](./discover.md#phase-discover)。已经受阻的用户仍需得到帮助。下一章[持续履行与自主性](../evolution/index.md#evolution)说明原有承诺如何约束后续分工，再由[现场判断、纠偏与恢复](../evolution/service.md#service)展开具体处置与补救。

[Presentation 108 · 同样的用户困难，需要回到不同决定](../presentations/team-development/index.md#slide-66)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
