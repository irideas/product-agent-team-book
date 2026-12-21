# Iterate　用真实结果重议方向 {#phase-iterate}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Iterate

Iterate 把当前表现与投入时的预期重新放到一起。它要解释收益为何达到或落空，决定下一步继续改进、转向、增加投入还是有序停止，并让下一轮调查从已经取得的认识出发。服务仍在运行时，这种判断就可以开始。

## 判断差距从哪里来

先还原当初希望保护谁、改变什么、在什么期间看见效果。业务分析人员将使用、完成、留存、反馈、实验和成本与原基线对照。口径变了先解释差异，不能把换了一群人误当产品改善。商业服务还要看盈利和后续投入能力。销售和支持人员带回流失、未采用及转回旧渠道的原因。满意度得分可以提示方向，无法单独说明哪个改变导致结果。

把工作分开会产生不同的优先顺序。有效承诺已经失守，要先处置和修复。承诺兑现却无人愿意用，须重查需求和替代选择。用户确实获益，但技术债与供方成本使服务难以继续，可能需要改架构、重新定价或限制扩展。监管与安全条件发生变化，有时会使原方案无法继续，不能因使用量增长就忽略。参见[维护与改进的区别](../lookup/sources.md#discipline-sources)。

## 从专业判断到投入选择

产品负责人更新路线与试验重点。质量与开发人员说明缺陷怎样出现、修复保护了哪些旧行为。架构人员把扩展限制、现代化改造和技术债放进可比较的备选方案。团队负责人 Chief 要能指出哪些代价会随规模增加，哪些结论只适用于先前的小范围。人和获准代表再把影响送回有权者，不能把一个好评自动变成扩大投入的决定。

AWS 样例由赞助人作产品组合中的投入决定。改变收益预测时要保留原预测与修订依据，否则以后无法判断最初假设是否成立。继续投入应说明为什么值得做、必须保持什么和在什么条件下会停止。转向意味着重查服务人群和目标。若决定停止，要保留已有用户、数据与支持义务的处理安排。本书写到这项选择，不另增退役阶段。

## 新发现怎样成为下一轮的起点

交给 Discover 的是有来路的机会。说明哪项假设被什么事实动摇、影响谁、还存在哪些解释、什么新观察能区分它们。新机会可以进入[下一轮产品选择](./product.md#investment)，修复任务可以在现有范围内继续，两者不必互相等待。临时项目结清时，尚未到观察期的收益仍要有实际承担者。

再沿[三个研究方向](../evolution/service.md#learning)反查。通用方法遗漏了某种失败，维护者应给实际采用方可辨认的修订。方法完备但成员未能独立判断，应改变履职条件或收窄[自主范围](../evolution/autonomy.md#adjustment)。现场组合偏离设计，先纠正具体产品。记录经验、他队采用和[另一产品受益](./engineering.md#transfer)不能由同一份复盘证明。

同一项失败可能同时牵涉[通用方法、成员胜任和产品目标](../organization/responsibility.md#continuing-responsibility)。更新方法不等于原来受阻的用户已经获得补救。

从[运行后果反查共用办法](./delivery.md#engineering-feedback)。若旧演练只测了重新启动，要找回哪些产品曾据此断言积压可以按期处理。

## 应用边界　求助减少与问题消失 {#example-iterate}

送审服务的求助量下降。可能是审核对象终于清楚，也可能是遇到困难的人转回人工，或根本放弃。若旧入口又给错附件，先修正仍在发生的偏差。若原稿都取对了，人却辨认不出对象，重议呈现和纠错。若另一群人需要的是共同编辑，下一轮问题应是他们怎样使用修改意见、现有工具缺什么。把它写成“继续优化送审”会预先选定还没获得依据的答案。

同一种错判若只有人主动观察才能及时发现，就收回相应的监测责任。若问题仅在新客户端出现，可先缩小适用环境。两种修正对其他工作的影响不同，参见[下调、退出与恢复](../evolution/professional-autonomy.md#incident-duty)。

## 来源与应用范围 {#basis-iterate}

[Iterate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/README.md) · [固定流程原表第 684–711 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684-L711) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（26 项工作产物，2 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[盈利与预期](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md) · [收益实现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md) · [产品路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md) · [架构路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md) · [技术更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md) · [防护现状](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md) · [监管变化影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md) · [经验复用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) · [项目结清与归档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md) · [后续收益复查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md) · [指标表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md) · [实际采用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md) · [实验结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md) · [反馈分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md) · [连续发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md) · [下一轮机会](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md) · [缺陷优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md) · [技术债优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md) · [弃用计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) · [修复版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md) · [缺陷记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md) · [用户反馈](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md) · [推荐意愿和使用健康度](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md) · [工作复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md) · [收益差距](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md) · [投入依据修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md)

**Outcome · 决定与状态等结果**

[后续投入方向](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md) · [预测调整决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md)

</details>

前一阶段　[Operate　维持服务与持续价值](./operate.md#phase-operate)　·　重新调查时回到　[Discover　发现值得投入的机会](./discover.md#phase-discover)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
