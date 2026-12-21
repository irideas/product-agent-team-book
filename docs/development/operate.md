# Operate　维持服务与持续价值 {#phase-operate}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Operate

Operate 要在环境、人员、负载和业务不断变化的情况下，持续提供可靠、安全且符合约定的服务，并判断它是否仍然值得维持。起点是已经生效的承诺、实际开放范围、当前技术组合、服务目标、早期基线和未结问题。运行中形成的证据既用于今天的处置，也用于以后的产品选择。

## 维持服务与保护权益

可靠性工程人员把服务目标落实到观测、告警、值守、事件响应和灾难恢复，结合负载与成本决定何时扩容。架构与开发人员评估依赖、故障模式和修复影响。安全与合规岗位持续维护访问权、组件和审计依据。一次恢复演练应当能够发现错误授权被一同恢复、已停用的资料重回日常处理等问题。恢复文件只证明一部分技术能力。

面向用户的工作从启用就开始。支持人员区分咨询、已知问题和需要升级的事件，记录实际解决与仍然受阻的情形。写作者根据现场误解修正说明。若多个使用者需要相同人工补救，单次办结能保护眼前的用户，反复发生的同类问题仍应交给产品和工程人员。紧急处置应按有效权限及时进行，对外承诺与沟通另查适用责任。

## 从技术表现到持续价值

可用率反映服务的一侧。若用户始终完不成任务，即使接口响应再快，业务目标也可能落空。分析人员要把使用、未完成、支持趋势和实际收益放回可比较的人群及期间，结合用户研究解释变化。受任助手可以把分散的反馈和原投入理由联系起来，不能用没有投诉推出全部受益。见[真实所得与持续效果](../evolution/service.md#effects)。

商业服务还要辨认启用、持续使用、流失风险、续约与扩大使用。客户表达续约意向和实际成交是不同事实。AWS 样例让支持岗位主责已成交记录，不能据此推定它有谈判、让利或签约权。产品负责人和赞助人要把收入、获客成本、持续交付成本与毛利放在一起。增长可能使服务更难维持。内部服务也有同类权衡，例如受益人数上升的同时，人工例外处理是否已挤占其他必要工作。

## 当天处置与下一轮研究

运行方主动处理仍在发生的影响。团队负责人 Chief 组织专业人员区分计量错误、服务偏差、岗位接续缺失和需求改变。把服务表现、事件原因与未排除的解释、补救结果、持续成本和新发现的需要交给 Iterate。项目的临时管理可转入常态职责，若原小组一直负责运行，无须另设一次形式移交。无论组织如何安排，当前责任都不能等到下一轮再履行。

交班时先看[原暂停决定、现任职责和恢复许可](../organization/responsibility.md#continuing-responsibility)。新任能够辨认故障，还可能需要另一个有权的人执行恢复。

[原来事项办完、积压清空和逐件守时](./delivery.md#recovery-capacity)需要不同的容量依据。恢复入口的时刻只能回答其中一个前提。

## 应用边界　恢复入口与纠正旧决定 {#example-operate}

送审系统的成功率统计只看网络响应。有人投诉意见对不上正文。获准查证的人要分别取得送审身份、实际提供内容和已有意见，核实[下游谁已经依赖这条意见](./fields.md#review-operation)。若只剩标识，不能据此还原当时的文字，更不能断定审核人看错。

即使错误提供已停止，下游还可能准备依据错误意见作决定。值班人要在权限内阻止继续误用，由有权者决定重审及补救。若只允许恢复链接，不能自行改写历史意见。对照[恢复许可](../evolution/service.md#recovery)，可区分服务重开、旧事项结清与下一轮改进。

若外方缩短了处理期限，按时收到告警也可能已经来不及阻断。值班人员要看[实际接管与后备处置](../evolution/professional-autonomy.md#takeover-window)各能保护到哪里，特别是已经送出、尚未得到最终处置的事项。

## 来源与应用范围 {#basis-operate}

[Operate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/README.md) · [固定流程原表第 604–640 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604-L640) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（34 项工作产物，3 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[运行表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md) · [收入](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md) · [毛利与客户经济性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md) · [监测与告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md) · [事件调查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md) · [原因分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md) · [事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md) · [灾难恢复演练](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md) · [成本与容量](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md) · [线上问题优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md) · [审计依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md) · [依赖维护](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md) · [安全告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md) · [安全事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md) · [审计结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md) · [访问权复核](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md) · [客户启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md) · [客户使用健康度](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md) · [潜在续约与扩大使用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md) · [已落实的续约与扩展](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md) · [得失原因](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md) · [支持请求分流](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md) · [客户问题解决](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md) · [已知问题](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md) · [升级事项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md) · [客户知识库](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md) · [业务表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md) · [收益跟踪](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md) · [支持与用户反馈趋势](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md) · [支持记录分类](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md) · [架构健康](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md) · [扩容准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md) · [架构调整](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md) · [运行评议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md)

**Outcome · 决定与状态等结果**

[事件沟通获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md) · [经营评议决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md) · [常态运行交接](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md)

</details>

前一阶段　[Launch　使用户取得服务并稳定初期运行](./launch.md#phase-launch)　·　接着读　[Iterate　用真实结果重议方向](./iterate.md#phase-iterate)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
