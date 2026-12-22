# Iterate　依据成效重议方向 {#phase-iterate}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](../index.md#part-development)　/　[从开放到持续改进](../index.md#improvement)　/　Iterate

> **本章要点**　收益落空时，先分清原承诺没有兑现，还是兑现后仍无助于用户。前者可能要修复，后者需要重看最初的问题。

[Operate 的首月记录](./operate.md#service-evidence)里，100 笔事项有 76 笔由本人办完，14 笔靠人代办，10 笔结果未知。要判断是否有至少八成能独立办完，只要再确认其中 4 笔独立办完，就能确定目标已经达到。反过来，若查出其中 7 笔已由他人代办，余下 3 笔即使都能独立办完，也只到 79%。

假如补查后确认又有 4 笔独立办完，八成目标已经达到。还要不要改？回看那 14 笔代办。若符合条件的人在入口被错误拒绝，团队仍要修复。如果有人能自己办，却主动选择由人代办，就要了解他们为什么这样选。回到 [Discover 当初的投入理由](./discover.md#investment-choice)，组织希望减少的是哪一类负担？

Iterate 比较预期和真实结果，找出应当修复的偏差、仍需查证的假设和已经改变的需要。Product Owner（产品负责人）据此提议继续改进、转向、增加投入或有序停止。团队可以一边维持现有服务，一边重开调查。

## 履约偏差、需求变化与投入代价

先还原当初希望保护谁、改变什么、在什么期间看见效果。业务分析人员将使用、完成、留存、反馈、实验和成本与原基线对照。口径变了先解释差异，不能把换了一群人误当产品改善。商业服务还要看盈利和后续投入能力。销售和支持人员带回流失、未采用及转回旧渠道的原因。满意度得分可以提示方向，无法单独说明哪个改变导致结果。

差距的成因决定先做什么。有效承诺已经失守，要先处置和修复。承诺兑现却无人愿意用，须重查需求和替代选择。用户确实获益，但技术债与供方成本使服务难以继续，可能需要改架构、重新定价或限制扩展。监管与安全条件发生变化，有时会使原方案无法继续，不能因使用量增长就忽略。参见[维护与改进的区别](../lookup/sources.md#discipline-sources)。

## 投入重估与尚未兑现的收益 {#basis-work-iterate}

若投入理由是减少代办，业务分析人员就要查清原来由人代办、现在能独立办完的事项有多少，估算由此省下的人工成本，再扣除新增的支持成本。有人已在别处找到了更方便的办法，团队就得重估还有多少人愿意改用这项服务。若用户在承诺支持的设备上无法完成操作，团队就欠他一次修复。

当修复与新需求一起提出，先查哪些承诺早已对用户生效。旧承诺所欠的补救不会因为新目标预期收益高而消失。两项改变可以共同部署，是否可以分别接受和开放，见[一次发布中的两项承诺](./lifecycle.md#parallel-changes)。

<details id="booking-iterate">
<summary>应用示例　会议室预订（选读） · 少了电话，是否也少了白跑？</summary>

**教学推演**　如果团队起初希望参会人在 13:30 出发前就能作出安排，统计 A 会议室 14:00 场次的咨询电话只能回答一小部分问题。

把同一期间所有符合条件的申请都纳入，包括被拒、撤销、没得到及时答复和结果不明的申请。按会议核对出发前实际知道了什么、有没有及时改计划、最后是否白跑。同一场会议的原预约 R1 被撤销后，设施方又作出新的分配 R2。追查时要保留两笔，计算受影响的会议数时只计一次。

若员工不再打电话，却要到门口才知道门禁没更新，先修复分配记录与门禁之间的衔接。若设施方每次都要等到大家出发后才能决定，改进页面也帮不上忙。Product Owner 应与设施方重议答复时点，或研究提前安排备选场地的价值。

[上一例　Operate](./operate.md#booking-operate)

</details>

## 从专业判断到投入选择

### 哪些事实会改变下一笔投入 {#next-choice}

[自助比例仍不确定](./operate.md#service-evidence)时，若能依法从已有记录补证，就先查那些会改变结论的事项。若已经确认低于目标，下一步还取决于用户在哪里受阻。需要帮助的人从未进入网页，改善提交后的提示就很难帮到他们。若人们能提交，却因结果难以辨认而改请人工办理，才有理由优先试验新的结果说明。

有时团队改进了统计方法。能取得原始记录，就对同一批事项分别按新旧口径计算，辨认哪些变化只来自计数方式。无法还原时，标明比较的断点。即使有权者决定从下月起改用新目标，本月是否履约仍按本月有效的承诺判断。若当初只把这项目标用于试验，未达标会影响[路线与投入](./product.md#value)，却不能据此断定产品违反了服务约定。

### 从调整路线到调配资源

Product Owner 更新路线与试验重点。质量与开发人员说明缺陷怎样出现、修复保护了哪些旧行为。架构人员把扩展限制、现代化改造和技术债放进可比较的备选方案。Chief（团队负责人）要能指出哪些代价会随规模增加，哪些结论只适用于先前的小范围。

Human Owner（人类负责人）可以直接比较继续、转向和停止的后果，也可以委托 [Delegate](../organization/team.md#posts)（Product Owner 一侧的代表岗位）汇集证据、说明分歧并提出建议。若授权只到建议，追加投入仍由有权者决定。

在 Amazon Web Services（AWS）的样例中，Product Sponsor（产品赞助人）在多项产品之间权衡投入。改变收益预测时要保留原预测与修订依据，否则以后无法判断最初假设是否成立。继续投入应说明为什么值得做、必须保持什么和在什么条件下会停止。转向意味着重查服务人群和目标。若决定停止，要保留已有用户、数据与支持义务的处理安排。本书写到这项选择，不另增退役阶段。

在 AWS 的[收益差距报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md)中，Business Analyst（业务分析师）要找出哪项假设没有成立，说明差距和应对选择。即使团队据此调低了收益预测，也没有改变已批准的投入。Product Sponsor 还要决定是否[采纳新预测、调整范围或停止投入](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md)。

若项目结束时还没到观察收益的日期，应由日常负责方接手未结事项，约定谁在何时取得结果。

## 新发现怎样成为下一轮的起点

再沿[三个研究方向](../evolution/service.md#learning)反查。通用方法遗漏了某种失败，维护者应给实际采用方可辨认的修订。方法完备但成员未能独立判断，应改变履职条件或收窄[自主范围](../evolution/autonomy.md#adjustment)。现场组合偏离设计，先纠正具体产品。记录经验、他队采用和[另一产品受益](./engineering.md#transfer)不能由同一份复盘证明。

同一项失败可能同时牵涉[通用方法、成员胜任和产品目标](../organization/responsibility.md#continuing-responsibility)。更新方法不等于原来受阻的用户已经获得补救。

从[运行后果反查共用办法](./delivery.md#engineering-feedback)。若原有演练只测了重新启动，要找回哪些产品曾据此断言积压可以按期处理。

新的机会进入[下一轮产品选择](./product.md#investment)之前，应说明哪项假设被什么事实动摇、影响谁、还存在哪些解释、什么新观察能区分它们。把这些依据和预期价值交给 [Discover](./discover.md#basis-work-discover)，团队才知道要重新调查什么。原有责任范围内的修复可以同时继续。

## 应用边界　求助减少与问题消失 {#example-iterate}

学习平台更新后，找人帮忙选课的学生少了。有人确实更容易找到适合的课程，有人改去线下求助，也可能有人找不到求助入口，干脆放弃。先把求助变化和选课完成、放弃、转向其他渠道的情况放在一起，再去了解受阻的人怎样作选择。

如果先修课信息显示错误，先纠正仍在影响学生的内容。若信息都准确，学生却无法判断课程难度是否适合自己，就值得重新调查他们靠什么作决定。两者可以同时发生，只统计求助次数会把需要采取的两种行动混在一起。

若只有人主动观察才能及时发现同一种错判，就由人重新承担这项监测，暂停依赖 Agent 独立监测的操作。若问题仅在新客户端出现，可先缩小适用环境。两种修正对其他工作的影响不同，参见[下调、退出与恢复](../evolution/professional-autonomy.md#incident-duty)。

再看[引言中的期望](../introduction.md#intro-foundation)。假如更多创作者能开始起稿，却仍得重新输入刚才的想法，就要追查前一次输入在哪里失去作用。入口更好找，只能说明开始更容易，还不能说明创作者能接着做。

沿九阶段走过一遍，再回头看最初提出想法的人。哪些判断需要他亲自作出？哪些困难原本可以由协作者更早发现？第二篇从 [Personal Agent 的协作设计](../organization/collaboration.md#collaboration) 开始，讨论怎样分担这些工作，同时保留团队提出不同意见的能力。

## Iterate 的来源与应用范围 {#basis-iterate}

[Iterate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/README.md) · [固定流程原表第 684–711 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684-L711) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（26 项工作产物，2 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 核查商业表现 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [盈利与预期](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md) | [685](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L685) |
| 对照预期收益 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst) | [收益实现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md) | [686](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L686) |
| 重排产品路线 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [产品路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md) | [687](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L687) |
| 重排架构路线 | [Architect](../organization/team.md#role-architect) | [架构路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md) | [688](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L688) |
| 安排技术演进 | [Architect](../organization/team.md#role-architect) | [技术更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md) | [689](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L689) |
| 复查防护 | [Security & Compliance](../organization/team.md#role-security-compliance) | [防护现状](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md) | [690](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L690) |
| 评估监管变化 | [Security & Compliance](../organization/team.md#role-security-compliance) | [监管变化影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md) | [691](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L691) |
| 整理可复用的经验 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [经验复用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) | [692](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L692) |
| 结清临时项目 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [项目结清与归档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md) | [693](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L693) |
| 安排后续收益复查 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [后续收益复查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md) | [694](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L694) |
| 核对成功指标 | [Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [指标表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md) | [695](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L695) |
| 分析实际采用 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [实际采用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md) | [696](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L696) |
| 比较实验结果 | [Product Owner](../organization/team.md#role-product-owner)、[Developer](../organization/team.md#role-developer) | [实验结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md) | [697](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L697) |
| 综合反馈 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [反馈分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md) | [698](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L698) |
| 继续发现问题 | [Business Analyst](../organization/team.md#role-business-analyst)、[UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [连续发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md) | [699](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L699) |
| 把新线索交给 Discover | [Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [下一轮机会](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md) | [700](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L700) |
| 确定缺陷修复顺序 | [Product Owner](../organization/team.md#role-product-owner) | [缺陷优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md) | [701](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L701) |
| 确定技术债处理顺序 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [技术债优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md) | [702](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L702) |
| 安排局部弃用 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [弃用计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) | [703](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L703) |
| 交付纠正版本 | [Developer](../organization/team.md#role-developer) | [修复版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md) | [704](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L704) |
| 描述可复现问题 | [QA / Tester](../organization/team.md#role-qa-tester) | [缺陷记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md) | [705](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L705) |
| 保留用户反馈 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [用户反馈](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md) | [706](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L706) |
| 回访使用成效 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [推荐意愿和使用健康度](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md) | [707](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L707) |
| 回看发布与协作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [工作复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md) | [708](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L708) |
| 解释收益未达预期的原因 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [收益差距](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md) | [709](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L709) |
| 重估投入依据 | [Business Analyst](../organization/team.md#role-business-analyst) | [投入依据修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md) | [710](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L710) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 决定停止、转向或追加 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [后续投入方向](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md) | [684](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684) |
| 决定是否调整预测 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [预测调整决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md) | [711](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L711) |

</details>

如果新的问题值得调查，回到 [Discover](./discover.md#phase-discover)。沿全书继续读，下一篇转向[个人与团队怎样分工](../organization/collaboration.md#collaboration)。面对同一项新发现，哪些事可以交给 Personal Agent，哪些取舍仍要由人来做？

[宣讲 66 · 同样要人帮忙，下一步该改哪里？](../talks/web.md#slide-66)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
