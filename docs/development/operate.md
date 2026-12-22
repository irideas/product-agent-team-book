# Operate　维持服务与价值 {#phase-operate}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](../index.md#part-development)　/　[从开放到持续改进](../index.md#improvement)　/　Operate

> **本章要点**　服务恢复接收新请求时，旧请求可能仍在排队。分别追到每笔业务的结果、用户受到的影响和继续维持服务的代价。

值守人员接过一批尚未办完的业务。故障排除以后，新请求几分钟就能办完，昨天提交的人却仍在等。此时最有用的消息，可能是他的请求停在了哪一步，原来的办理资格能否保住，谁来处理。

Launch 期间作出的安排会随人员、环境和负载而改变，原先的承诺却可能一直有效。负责 Operate 的团队接过实际开放范围内的服务和未结事项，维持服务、保护用户权益，并把可靠性、成本和实际收益与最初预期放在一起。今天需要处置的问题和下一次要重议的产品选择由此分开。

## 维持服务与保护权益

可靠性工程人员把服务目标落实到观测、告警、值守、事件响应和灾难恢复，结合负载与成本决定何时扩容。架构与开发人员评估依赖、故障模式和修复影响。安全与合规岗位持续维护访问权、组件和审计依据。一次恢复演练应当能够发现错误授权被一同恢复、已停用的资料重回日常处理等问题。恢复文件只证明一部分技术能力。

面向用户的工作从启用就开始。支持人员区分咨询、已知问题和需要升级的事件，记录实际解决与仍然受阻的情形。写作者根据现场误解修正说明。若多个使用者需要相同人工补救，单次办结能保护眼前的用户，反复发生的同类问题仍应交给产品和工程人员。紧急处置应按有效权限及时进行，对外承诺与沟通另查适用责任。

一旦错误说明进入业务决定，修正文档只保护了部分后续工作。负责运行的人还要找到用过旧说明的客服、渠道和自动任务，查它们是否已停止误用，哪些既有决定需要重开。见[更正调价意见后，逐方追查扣款与退款](../evolution/service.md#recipient-effects)。

## 支持结案、客户所得和经营记录 {#basis-work-operate}

客户支持人员可能已经从有权的业务记录证实服务交付成功，却还没收到用户回访。可以报告已交付，满意程度仍未知。Amazon Web Services（AWS）样例的完整问题处理记录还包含客户确认与满意度，缺这部分就说明哪项记录尚未取得。反过来，一句满意也不足以证明后续步骤都已履行。即使支持人员逐页查过列表，也可能因为[集合在变化](./fields.md#queue-order)而漏掉原本应处理的一笔。

在商业服务中，Customer Support / Success（客户支持与客户成功）还要分清三类信息。用户是否持续使用，要看启用、活跃和流失等指标。客户表达续约或扩大使用的意向，只是跟进线索。要认定已经成交，须查实际合同、金额与期限。AWS 原表第 624 行还列出 Sales & Marketing（销售与市场）。共同维护记录不会自动产生谈判、让利或签约权。内部产品没有续约业务时，保留实际采用、用户负担和持续成本，供[重估投入](./iterate.md#basis-work-iterate)使用，不把登录次数换算成销售价值。

<details id="booking-operate">
<summary>应用示例　会议室预订（选读） · 预约有效，人却进不了门</summary>

**教学推演**　14:00，组织者在 A 会议室门口刷卡失败。支持人员向设施方核实，新的预约 R2 仍然有效。此时可以明确回答“房间分给了谁”，还不能回答“为什么进不去”。

设施管理人员把新生效的预约 R2 与门禁正在使用的记录逐项比对，核实谁在什么时段可以进门。若门禁仍认已撤销的 R1，设施管理人员在权限内按 R2 更新放行依据。支持人员可以协助联系，不能代改门禁记录。若不能及时恢复，请设施方安排替代场地，产品不能自行承诺另一间房。

到交班时，门禁已能读到 R2，会议却可能已经改到别处。接班人要分清门禁何时恢复、组织者是否及时进入、会议是否得以举行。只查到第一项，后两项仍得追下去。

[上一例　Launch](./launch.md#booking-launch)　·　[下一例　Iterate](./iterate.md#booking-iterate)

</details>

## 从技术表现到持续价值

服务可用率只反映了部分体验。若用户始终完不成任务，即使接口响应再快，业务目标也可能落空。分析人员要把使用、未完成、支持趋势和实际收益放回可比较的人群及期间，结合用户研究解释变化。Delegate（受托代表）可以把分散的反馈和原投入理由联系起来，不能用没有投诉推出全部受益。见[真实所得与持续效果](../evolution/service.md#effects)。

Product Owner（产品负责人）和 Product Sponsor（产品赞助人）要比较收入、获客成本、持续交付成本与毛利。客户增加可能扩大收益，也可能让支持成本增长得更快。内部服务也面临同类取舍。受益人数上升时，处理例外所占用的人力是否挤掉了其他必要工作？

### 统计对象和未知结果怎样影响判断 {#service-evidence}

同一批记录可以回答不同的问题。统计下载服务的负载时，同一文件成功下载三次就有三次传输。判断[批量导出](./engineering.md#first-adoption)有多少业务办成时，这三次下载可能只对应一次请求。还要确认文件属于该次任务、内容符合约定、用户在期限内取得。只按文件名去重，又可能把两次独立申请合成一次。

再看 [Define 约定的自助目标](./define.md#first-target)。假设首月应计的 100 笔事项都已过办理期限，76 笔确认独立办完，14 笔靠人工代办，其余 10 笔结果未知。即使无法再补记录，仍可判断自助比例最低为 76%，最高为 86%。八成的目标落在这个区间内，目前无法判定是否达到。若要求至少九成，则即使余下十笔全部成功也未达标。**证据不全时，先判断缺失部分能否改变决定。** 见 [Iterate 怎样决定下一笔投入](./iterate.md#next-choice)。

## 当天处置与下一轮研究

交班时先看[原暂停决定、现任职责和恢复许可](../organization/responsibility.md#continuing-responsibility)。新任能够辨认故障，还可能需要另一个有权的人执行恢复。

[原来事项办完、积压清空和逐件守时](./delivery.md#recovery-capacity)需要不同的容量依据。知道何时恢复受理，仍要查恢复后的处理速度、到达量和每笔截止时间。

在现有授权内，运行方先恢复服务、处理受影响的事项，无须等产品一侧重新作决定。如果恢复方案会改变已经答应用户的期限或服务范围，就要把影响和替代办法带回 Product Owner 一侧，由有权者决定是否改变承诺。

Chief（团队负责人）组织专业人员区分计量错误、服务偏差、岗位接续缺失和需求改变。交给 [Iterate](./iterate.md#phase-iterate) 时，团队要分别说明服务表现、已知原因、尚未排除的解释、已完成的补救、持续成本和新发现的需要。即使由原班人马继续值守，也要明确谁跟进尚未办完的事项，不能让受影响的用户等到下一轮改进。

## 应用边界　恢复受理以后，谁还在等 {#example-operate}

助学金申请系统中断后恢复，新的提交都能成功。有人却在截止前收过回执，名单上仍找不到这笔申请。先核对回执确认的是收到文件还是已经受理，再查申请在哪一步停住，是否已经有人依据不完整的名单决定资助范围。若只剩一个编号，不能凭它断定申请人少交了资料。

在权限内先阻止错误名单继续影响后续分配，保全相关记录。恢复系统的人可以重启处理，却未必有权判定申请资格。是否保留原提交时间、是否需要重议已经作出的决定，应由有权者依据适用规则处置。对照[恢复许可](../evolution/service.md#recovery)，分别追查入口重开、申请办结和当事人实际取得的结果。

**为什么会漏办，为什么一直没人发现？** 假设查明，服务重启时跳过了中断前排队的申请，而值守看板只统计重启后新收的申请。开发人员要修复重启后读取队列的逻辑。运行人员则要从独立保存的受理回执出发，找出已过办理期限却没有结果的申请。如果只在那份不完整的名单里查，仍会漏掉同一批人。

AWS 的[事件复盘示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)把事件成因与发现、响应过程分开分析。可靠性工程人员还要明确每项改进由谁负责、何时完成。

若资助方缩短了处理期限，按时收到告警也可能已经来不及阻断。值班人员要看[实际接管与后备处置](../evolution/professional-autonomy.md#takeover-window)各能保护到哪里，特别是已经送出、尚未得到最终处置的事项。

运行人员要把仍需补救的业务继续办下去，同时把哪些人受阻、怎样才办成、付出了多少额外代价交给产品团队。回到[首月自助办理的统计](#service-evidence)，还有十笔去向不明。要决定下一笔投入，[Iterate](./iterate.md#phase-iterate) 需要先查清全部十笔吗？

## Operate 的来源与应用范围 {#basis-operate}

[Operate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/README.md) · [固定流程原表第 604–640 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604-L640) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（34 项工作产物，3 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 核查运行指标和服务目标 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [运行表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md) | [604](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604) |
| 追踪收入 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [收入](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md) | [606](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L606) |
| 分析服务成本与收益 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [毛利与客户经济性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md) | [607](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L607) |
| 监测应用 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [监测与告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md) | [608](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L608) |
| 调查生产差错 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [事件调查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md) | [609](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L609) |
| 解释问题成因 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer)、[Architect](../organization/team.md#role-architect) | [原因分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md) | [610](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L610) |
| 响应事件和组织值班 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md) | [611](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L611) |
| 实测备份与恢复 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [灾难恢复演练](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md) | [612](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L612) |
| 监测成本与容量 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Architect](../organization/team.md#role-architect) | [成本与容量](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md) | [613](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L613) |
| 向开发移交问题 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [线上问题优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md) | [614](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L614) |
| 整理合规依据 | [Security & Compliance](../organization/team.md#role-security-compliance) | [审计依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md) | [615](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L615) |
| 维护防护更新 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Developer](../organization/team.md#role-developer)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [依赖维护](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md) | [616](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L616) |
| 监测风险信号 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [安全告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md) | [617](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L617) |
| 响应安全事件 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md) | [618](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L618) |
| 定期复核符合性 | [Security & Compliance](../organization/team.md#role-security-compliance) | [审计结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md) | [619](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L619) |
| 核对访问权限 | [Security & Compliance](../organization/team.md#role-security-compliance) | [访问权复核](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md) | [620](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L620) |
| 帮助客户开始使用 | [Customer Support / Success](../organization/team.md#role-customer-support) | [客户启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md) | [621](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L621) |
| 判断使用健康度 | [Customer Support / Success](../organization/team.md#role-customer-support) | [客户使用健康度](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md) | [622](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L622) |
| 回访客户 | [Customer Support / Success](../organization/team.md#role-customer-support) | [潜在续约与扩大使用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md) | [623](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L623) |
| 记录续约及扩展 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [已落实的续约与扩展](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md) | [624](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L624) |
| 分析赢得或失去客户的原因 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [得失原因](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md) | [625](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L625) |
| 分流求助 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持请求分流](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md) | [626](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L626) |
| 查明并解决问题 | [Customer Support / Success](../organization/team.md#role-customer-support) | [问题处理记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md) | [627](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L627) |
| 识别共性问题 | [Customer Support / Success](../organization/team.md#role-customer-support) | [已知问题](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md) | [628](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L628) |
| 升级需协助事项 | [Customer Support / Success](../organization/team.md#role-customer-support) | [升级事项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md) | [629](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L629) |
| 维护帮助知识 | [Technical Writer](../organization/team.md#role-technical-writer) | [客户知识库](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md) | [630](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L630) |
| 报告业务指标 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md) | [631](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L631) |
| 追踪收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [收益跟踪](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md) | [633](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L633) |
| 分析求助数据 | [Business Analyst](../organization/team.md#role-business-analyst) | [支持与用户反馈趋势](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md) | [634](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L634) |
| 标记支持请求 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持记录分类](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md) | [635](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L635) |
| 评估架构表现 | [Architect](../organization/team.md#role-architect) | [架构健康](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md) | [636](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L636) |
| 判断扩容条件 | [Architect](../organization/team.md#role-architect) | [扩容准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md) | [637](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L637) |
| 据运行事实调整架构 | [Architect](../organization/team.md#role-architect) | [架构调整](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md) | [638](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L638) |
| 组织日常运行评议 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [运行评议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md) | [640](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L640) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 核准重大事件对外说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [事件沟通获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md) | [605](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L605) |
| 组织经营取舍 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [经营评议决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md) | [632](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L632) |
| 移交常态运行 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [常态运行交接](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md) | [639](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L639) |

</details>

前一阶段　[Launch　开放服务与初期稳定](./launch.md#phase-launch)　·　接着读　[Iterate　依据成效重议方向](./iterate.md#phase-iterate)

<details>
<summary>随书宣讲 · 本章相关页</summary>

[宣讲 61 · 保存看板一片正常，为什么又少了一句？](../talks/web.md#slide-61)

[宣讲 63 · 读错版本的建议已经撤回，谁还在照它做？](../talks/web.md#slide-63)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
