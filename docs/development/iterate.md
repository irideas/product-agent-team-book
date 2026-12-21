# Iterate　用真实结果重议方向 {#phase-iterate}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Iterate

[全书目录](../index.md#contents) · [按领域查术语](../lookup/terms.md#terms) · [随书宣讲](../talks/web.md#talk-web)

> **本章要点**　收益落空时，先分清原承诺没有兑现，还是兑现后仍无助于用户。前者可能要修复，后者需要重看最初的问题。

运行中出现差距时，要回到当初决定投入的理由。Iterate 比较预期和真实结果，找出应当修复的偏差、仍需查证的假设和已经改变的需要。Product Owner（产品负责人）据此提议继续改进、转向、增加投入或有序停止。团队可以一边维持现有服务，一边重开调查。

[宣讲 55 · 同一个坏结果，可能要回不同阶段](../talks/web.md#slide-55)

## 履约偏差、需求变化与投入代价

先还原当初希望保护谁、改变什么、在什么期间看见效果。业务分析人员将使用、完成、留存、反馈、实验和成本与原基线对照。口径变了先解释差异，不能把换了一群人误当产品改善。商业服务还要看盈利和后续投入能力。销售和支持人员带回流失、未采用及转回旧渠道的原因。满意度得分可以提示方向，无法单独说明哪个改变导致结果。

把工作分开会产生不同的优先顺序。有效承诺已经失守，要先处置和修复。承诺兑现却无人愿意用，须重查需求和替代选择。用户确实获益，但技术债与供方成本使服务难以继续，可能需要改架构、重新定价或限制扩展。监管与安全条件发生变化，有时会使原方案无法继续，不能因使用量增长就忽略。参见[维护与改进的区别](../lookup/sources.md#discipline-sources)。

## 从专业判断到投入选择

Product Owner 更新路线与试验重点。质量与开发人员说明缺陷怎样出现、修复保护了哪些旧行为。架构人员把扩展限制、现代化改造和技术债放进可比较的备选方案。Chief（团队负责人）要能指出哪些代价会随规模增加，哪些结论只适用于先前的小范围。Human Owner 和 Delegate（受托代表）再将这些影响告知有权决定的人，不能把一个好评自动变成扩大投入的决定。

AWS 样例由赞助人作产品组合中的投入决定。改变收益预测时要保留原预测与修订依据，否则以后无法判断最初假设是否成立。继续投入应说明为什么值得做、必须保持什么和在什么条件下会停止。转向意味着重查服务人群和目标。若决定停止，要保留已有用户、数据与支持义务的处理安排。本书写到这项选择，不另增退役阶段。

## 新发现怎样成为下一轮的起点

交给 Discover 的是有来路的机会。说明哪项假设被什么事实动摇、影响谁、还存在哪些解释、什么新观察能区分它们。新机会可以进入[下一轮产品选择](./product.md#investment)，修复任务可以在现有范围内继续，两者不必互相等待。临时项目结清时，尚未到观察期的收益仍要有实际承担者。

再沿[三个研究方向](../evolution/service.md#learning)反查。通用方法遗漏了某种失败，维护者应给实际采用方可辨认的修订。方法完备但成员未能独立判断，应改变履职条件或收窄[自主范围](../evolution/autonomy.md#adjustment)。现场组合偏离设计，先纠正具体产品。记录经验、他队采用和[另一产品受益](./engineering.md#transfer)不能由同一份复盘证明。

同一项失败可能同时牵涉[通用方法、成员胜任和产品目标](../organization/responsibility.md#continuing-responsibility)。更新方法不等于原来受阻的用户已经获得补救。

从[运行后果反查共用办法](./delivery.md#engineering-feedback)。若旧演练只测了重新启动，要找回哪些产品曾据此断言积压可以按期处理。

## 投入重估与尚未兑现的收益 {#basis-work-iterate}

把先前约定的改善幅度与实际表现相减，先确认两边说的是同一群人、同一时间范围和同一种结果。若人群已换，先重算可比部分。若真实差距仍在，查是低估了替代办法、交付遗漏，还是使用环境发生变化。前者可能改变投资理由，第二种应先修交付，第三种需要新调查。

AWS 样例分别列出收益差距的成因、投入预测修订和对预测的决定。临时项目结束时，仍可能要把未结项交给常态负责人，为稍后才能观测的收益约定取证人和时点。把新问题连同受影响人群、证据与估计价值交给 [Discover](./discover.md#basis-work-discover)，下轮才知道该挑战原假设的哪一部分。

当修复与新需求一起提出，先查哪些承诺早已对用户生效。旧承诺所欠的补救不会因为新目标预期收益高而消失。两项改变可以共同部署，是否可以分别接受和开放，见[一次发布中的两项承诺](./lifecycle.md#parallel-changes)。

## 应用边界　求助减少与问题消失 {#example-iterate}

送审服务的求助量下降。可能是审核对象终于清楚，也可能是遇到困难的人转回人工，或根本放弃。若旧入口又给错附件，先修正仍在发生的偏差。若原稿都取对了，人却辨认不出对象，重议呈现和纠错。若另一群人需要的是共同编辑，下一轮问题应是他们怎样使用修改意见、现有工具缺什么。把它写成“继续优化送审”会预先选定还没获得依据的答案。

同一种错判若只有人主动观察才能及时发现，就收回相应的监测责任。若问题仅在新客户端出现，可先缩小适用环境。两种修正对其他工作的影响不同，参见[下调、退出与恢复](../evolution/professional-autonomy.md#incident-duty)。

## Iterate 的来源与应用范围 {#basis-iterate}

[Iterate 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/README.md) · [固定流程原表第 684–711 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684-L711) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（26 项工作产物，2 项结果）</summary>

表内是活动和成果的中文简述及样例主责。英文 Role 名链接到书内的中文释义和跨阶段分工。成果名链接到外部原卡，行号链接到原流程表。具体完成条件、参与人和裁剪说明请查原卡。主责不授予决定权。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 样例主责 | 成果卡 | 原表行号 |
|---|---|---|---|
| 核查商业表现 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [盈利与预期](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md) | [685](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L685) |
| 对照预期收益 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [收益实现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md) | [686](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L686) |
| 重排产品路线 | [Product Owner](../organization/team.md#role-product-owner) | [产品路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md) | [687](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L687) |
| 重排架构路线 | [Architect](../organization/team.md#role-architect) | [架构路线修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md) | [688](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L688) |
| 安排技术演进 | [Architect](../organization/team.md#role-architect) | [技术更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md) | [689](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L689) |
| 复查防护 | [Security & Compliance](../organization/team.md#role-security-compliance) | [防护现状](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md) | [690](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L690) |
| 评估监管变化 | [Security & Compliance](../organization/team.md#role-security-compliance) | [监管变化影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md) | [691](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L691) |
| 沉淀可用经验 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [经验复用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) | [692](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L692) |
| 结清临时项目 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [项目结清与归档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md) | [693](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L693) |
| 安排后续收益复查 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [后续收益复查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md) | [694](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L694) |
| 核对成功指标 | [Product Owner](../organization/team.md#role-product-owner) | [指标表现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md) | [695](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L695) |
| 分析实际采用 | [Business Analyst](../organization/team.md#role-business-analyst) | [实际采用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md) | [696](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L696) |
| 比较实验结果 | [Product Owner](../organization/team.md#role-product-owner) | [实验结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md) | [697](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L697) |
| 综合反馈 | [Business Analyst](../organization/team.md#role-business-analyst) | [反馈分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md) | [698](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L698) |
| 继续发现问题 | [Business Analyst](../organization/team.md#role-business-analyst) | [连续发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md) | [699](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L699) |
| 把新线索交回发现阶段 | [Product Owner](../organization/team.md#role-product-owner) | [下一轮机会](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md) | [700](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L700) |
| 排序缺陷 | [Product Owner](../organization/team.md#role-product-owner) | [缺陷优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md) | [701](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L701) |
| 排序技术债 | [Architect](../organization/team.md#role-architect) | [技术债优先级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md) | [702](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L702) |
| 安排局部弃用 | [Product Owner](../organization/team.md#role-product-owner) | [弃用计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) | [703](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L703) |
| 交付纠正版本 | [Developer](../organization/team.md#role-developer) | [修复版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md) | [704](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L704) |
| 描述可复现问题 | [QA / Tester](../organization/team.md#role-qa-tester) | [缺陷记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md) | [705](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L705) |
| 保留用户反馈 | [客户支持](../organization/team.md#role-customer-support) | [用户反馈](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md) | [706](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L706) |
| 回访使用成效 | [客户支持](../organization/team.md#role-customer-support) | [推荐意愿和使用健康度](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md) | [707](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L707) |
| 回看发布与协作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [工作复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md) | [708](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L708) |
| 解释收益短缺 | [Business Analyst](../organization/team.md#role-business-analyst) | [收益差距](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md) | [709](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L709) |
| 重估投入依据 | [Business Analyst](../organization/team.md#role-business-analyst) | [投入依据修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md) | [710](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L710) |

**Outcome · 决定与状态等结果**

| 专业活动 | 样例主责 | 成果卡 | 原表行号 |
|---|---|---|---|
| 决定停止、转向或追加 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [后续投入方向](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md) | [684](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684) |
| 决定是否调整预测 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [预测调整决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md) | [711](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L711) |

</details>

前一阶段　[Operate　维持服务与持续价值](./operate.md#phase-operate)　·　重新调查时回到　[Discover　发现值得投入的机会](./discover.md#phase-discover)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
