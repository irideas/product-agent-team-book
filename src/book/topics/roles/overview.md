# 十四个专业角色的全生命周期职责 {#role-overviews}

[主责矩阵](../../lookup/roles.md#role-matrix) · [阶段成果](../../lookup/roles.md#role-phases) · [团队组织与专业角色](../../organization/team.md#team)

这里按 AWS 样例说明角色分工。Product Owner（产品负责人）提出值得投入的方向，产品赞助人在实际授权范围内决定怎样投入。角色分工没有指定现实中谁持续对产品负责。本书还讨论人类直接负责或与个人智能体共同履责的安排。业务分析师和设计师把产品承诺落实为业务规则和使用体验。架构师、开发人员和测试人员共同确定系统怎样实现这些要求、怎样发现偏差。项目经理协调资源与依赖，安全与合规人员明确贯穿各阶段的限制。发布、运行、技术写作、市场和支持人员帮助用户用上产品，并把实际使用情况带回下一轮决策。

专业角色参与工作的时机通常早于它交付主要成果的阶段。以测试为例，质量人员在 Define 就能指出哪些需求无法据以检验，到了 Verify 才集中提供产品表现的证据。查阅矩阵时，要把主责分布和实际参与区分开。

以下内容依据 [AWS 产品开发生命周期样例中的十四种角色](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-14-roles)及成果卡编写。从角色名下的跨阶段工作进入，可查各阶段专业分工、具体交接与成果。展开阶段贡献可按主责数量快速定位。

**主责与参与的区别**　[原角色表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md)区分成果主责（A，Accountable）与共同承担（R，Responsible）。征询意见（C，Consulted）和接收通知（I，Informed）按实际组织安排。角色表未单列 Build 的最小可行产品，矩阵按原成果卡计入开发人员一次。[Define 的跨专业确认](./define.md#aws-l199)按具体要求和执行责任确定参与者，不要求十四个角色全员签字。成员任职与批准权由实际组织确定。

## Product Sponsor（产品赞助人） {#role-overview-1}

把产品投入放回组织战略和资源选择中，判断哪些机会值得支持、哪些需要收窄或停止。样例中，产品赞助人在九个阶段均有主责成果：早期确认投资依据，设计阶段按授权审批架构治理事项，决定自研或采购以及如何应对重大风险，计划阶段确认资源与投入承诺，发布后再根据实际表现调整投入。架构的技术判断由相应专业人员承担。

[阅读产品赞助人的跨阶段工作](./product-sponsor.md#role-path-1)

<details>
<summary>查看产品赞助人的阶段贡献</summary>

[机会研究（3）](./discover.md#p1-r1)、[产品定义（4）](./define.md#p2-r1)、[方案设计（7）](./design.md#p3-r1)、[计划（6）](./plan.md#p4-r1)、[实现（6）](./build.md#p5-r1)、[检验（5）](./verify.md#p6-r1)、[发布（6）](./launch.md#p7-r1)、[运行（5）](./operate.md#p8-r1)、[迭代（4）](./iterate.md#p9-r1)。

</details>

## Product Owner（产品负责人） {#role-overview-2}

把用户价值变成可选的产品方向、范围和优先级，并让交付结果回到最初的价值假设。主责集中于机会研究和后续迭代，中间用最小范围和指标指导计划、接收增量；某些阶段没有主责卡，仍可参与设计取舍或用户验收。

[阅读产品负责人的跨阶段工作](./product-owner.md#role-path-2)

<details>
<summary>查看产品负责人的阶段贡献</summary>

[机会研究（6）](./discover.md#p1-r2)、[产品定义（3）](./define.md#p2-r2)、[计划（2）](./plan.md#p4-r2)、[实现（1）](./build.md#p5-r2)、[发布（1）](./launch.md#p7-r2)、[迭代（6）](./iterate.md#p9-r2)。

</details>

## Business Analyst（业务分析师） {#role-overview-3}

把问题、流程、规则和预期收益整理成各专业可共同使用的依据。九阶段皆有主责，以需求定义最密集；随后维持需求与设计、测试和变更的对应，运行后用实际结果检视收益。它为产品取舍提供证据，也帮助开发和测试对同一行为得出一致判断。

[阅读业务分析师的跨阶段工作](./business-analyst.md#role-path-3)

<details>
<summary>查看业务分析师的阶段贡献</summary>

[机会研究（4）](./discover.md#p1-r3)、[产品定义（9）](./define.md#p2-r3)、[方案设计（5）](./design.md#p3-r3)、[计划（2）](./plan.md#p4-r3)、[实现（3）](./build.md#p5-r3)、[检验（2）](./verify.md#p6-r3)、[发布（3）](./launch.md#p7-r3)、[运行（3）](./operate.md#p8-r3)、[迭代（5）](./iterate.md#p9-r3)。

</details>

## UI/UX Designer（界面与用户体验设计师） {#role-overview-4}

弄清人如何理解信息、完成任务以及遇错后怎样恢复，并将发现变成交互与体验规格。主责任务由早期用户画像引入，集中在设计，在 Verify 核对实际界面与视觉设计的一致性；原型只是其中一种用来辨别方案的工具。

[阅读界面与用户体验设计师的跨阶段工作](./ui-ux-designer.md#role-path-4)

<details>
<summary>查看界面与用户体验设计师的阶段贡献</summary>

[机会研究（1）](./discover.md#p1-r4)、[方案设计（9）](./design.md#p3-r4)、[检验（1）](./verify.md#p6-r4)。

</details>

## Architect（架构师） {#role-overview-5}

决定系统如何分工、交换信息并在明确约束下达到质量目标，使各部件合起来仍能兑现产品承诺。九阶段都有主责，设计、规划与实现尤为集中；前期提供可行性和依赖依据，后期用实际运行发现更新架构选择。

[阅读架构师的跨阶段工作](./architect.md#role-path-5)

<details>
<summary>查看架构师的阶段贡献</summary>

[机会研究（1）](./discover.md#p1-r5)、[产品定义（4）](./define.md#p2-r5)、[方案设计（6）](./design.md#p3-r5)、[计划（5）](./plan.md#p4-r5)、[实现（6）](./build.md#p5-r5)、[检验（2）](./verify.md#p6-r5)、[发布（2）](./launch.md#p7-r5)、[运行（3）](./operate.md#p8-r5)、[迭代（3）](./iterate.md#p9-r5)。

</details>

## Security & Compliance（安全与合规专业） {#role-overview-6}

把数据保护、适用约束和防护要求变成可实施的控制及证据。九阶段皆有主责，定义和运行较集中：先辨认规则及受影响数据，中段安排保护与验证，上线后继续检查权限、监测事件并保留审计依据。

[阅读安全与合规专业的跨阶段工作](./security-compliance.md#role-path-6)

<details>
<summary>查看安全与合规专业的阶段贡献</summary>

[机会研究（2）](./discover.md#p1-r6)、[产品定义（5）](./define.md#p2-r6)、[方案设计（4）](./design.md#p3-r6)、[计划（4）](./plan.md#p4-r6)、[实现（2）](./build.md#p5-r6)、[检验（2）](./verify.md#p6-r6)、[发布（1）](./launch.md#p7-r6)、[运行（6）](./operate.md#p8-r6)、[迭代（2）](./iterate.md#p9-r6)。

</details>

## Site Reliability Engineer（站点可靠性工程师） {#role-overview-7}

让服务在可控条件下运行，并使故障可观察、可处置。主要责任从计划中的环境、交付通路和服务目标开始，经过生产就绪核查与发布支持，集中到运行时的观测、恢复与容量管理。

[阅读站点可靠性工程师的跨阶段工作](./site-reliability-engineer.md#role-path-7)

<details>
<summary>查看站点可靠性工程师的阶段贡献</summary>

[计划（4）](./plan.md#p4-r7)、[实现（1）](./build.md#p5-r7)、[检验（3）](./verify.md#p6-r7)、[发布（1）](./launch.md#p7-r7)、[运行（7）](./operate.md#p8-r7)。

</details>

## Project Manager（项目经理） {#role-overview-8}

把相互依赖的专业工作组织到实际可用的人员、时间和资源上，并跟进阻塞与变更。九阶段都有主责，计划和实现最密集；协调检验、发布与后续复盘时，不以日程或状态汇总替代各专业判断。

[阅读项目经理的跨阶段工作](./project-manager.md#role-path-8)

<details>
<summary>查看项目经理的阶段贡献</summary>

[机会研究（2）](./discover.md#p1-r8)、[产品定义（4）](./define.md#p2-r8)、[方案设计（3）](./design.md#p3-r8)、[计划（9）](./plan.md#p4-r8)、[实现（7）](./build.md#p5-r8)、[检验（3）](./verify.md#p6-r8)、[发布（3）](./launch.md#p7-r8)、[运行（2）](./operate.md#p8-r8)、[迭代（4）](./iterate.md#p9-r8)。

</details>

## Developer（开发人员） {#role-overview-9}

把有效的产品规格和设计落实为可运行、可维护的实现。主责集中在 Build，包括代码、集成与最小可行产品；前期贡献投入估算，后期核实迁移预案、准备发布演示，并交付修复版本，帮助下游辨认某种行为究竟出自哪一版实现。

[阅读开发人员的跨阶段工作](./developer.md#role-path-9)

<details>
<summary>查看开发人员的阶段贡献</summary>

[产品定义（1）](./define.md#p2-r9)、[实现（9）](./build.md#p5-r9)、[检验（1）](./verify.md#p6-r9)、[发布（1）](./launch.md#p7-r9)、[迭代（1）](./iterate.md#p9-r9)。

</details>

## QA / Tester（质量与测试专业） {#role-overview-10}

把产品要求和风险变成可以判定的预期与证据。定义时核对需求与测试覆盖，设计和计划时准备检验办法，实现时观察集成表现，主责在 Verify 最集中；发布时在正式环境核对可用性，迭代时留下可复查的缺陷报告。

[阅读质量与测试专业的跨阶段工作](./qa-tester.md#role-path-10)

<details>
<summary>查看质量与测试专业的阶段贡献</summary>

[产品定义（1）](./define.md#p2-r10)、[方案设计（1）](./design.md#p3-r10)、[计划（1）](./plan.md#p4-r10)、[实现（2）](./build.md#p5-r10)、[检验（6）](./verify.md#p6-r10)、[发布（1）](./launch.md#p7-r10)、[迭代（1）](./iterate.md#p9-r10)。

</details>

## Release Manager（发布经理） {#role-overview-11}

把一个已准备好的版本可靠地交到指定环境和人群，并在异常时能够回退。样例的主责从部署预案开始，在检验阶段关注流水线和就绪状态，集中于正式发布、判定材料与上线观察；组织发布和决定是否放行是不同责任。

[阅读发布经理的跨阶段工作](./release-manager.md#role-path-11)

<details>
<summary>查看发布经理的阶段贡献</summary>

[计划（1）](./plan.md#p4-r11)、[检验（2）](./verify.md#p6-r11)、[发布（3）](./launch.md#p7-r11)。

</details>

## Technical Writer（技术写作者） {#role-overview-12}

把版本所提供的能力、使用条件和限制写成受众能用的资料。主责见于检验、发布和运行：核对文档与实际行为，交出功能说明或用户指南，并持续维护面向客户的知识；写作不只是最后润色。

[阅读技术写作者的跨阶段工作](./technical-writer.md#role-path-12)

<details>
<summary>查看技术写作者的阶段贡献</summary>

[检验（1）](./verify.md#p6-r12)、[发布（2）](./launch.md#p7-r12)、[运行（1）](./operate.md#p8-r12)。

</details>

## Sales & Marketing（销售与市场专业） {#role-overview-13}

把竞争、市场和价格证据带入产品判断，再将实际可交付价值准确传给适用受众。主责见于机会研究和市场进入规划，以 Launch 的定位传播、营销材料和销售准备最集中；在 Operate 分析客户选择或放弃产品的原因，供团队调整产品方向。

[阅读销售与市场专业的跨阶段工作](./sales-marketing.md#role-path-13)

<details>
<summary>查看销售与市场专业的阶段贡献</summary>

[机会研究（2）](./discover.md#p1-r13)、[产品定义（1）](./define.md#p2-r13)、[发布（6）](./launch.md#p7-r13)、[运行（1）](./operate.md#p8-r13)。

</details>

## Customer Support / Success（客户支持与客户成功专业） {#role-overview-14}

让客户知道怎样开始、遇事得到帮助，并把使用困难带回团队。在 Define 设计支持流程，在 Verify 招募试用者，在 Launch 确认支持流程可以实际使用。运行期间处理请求，跟踪客户的使用状况与续约意向，向产品团队提供后续改进的依据。

[阅读客户支持与客户成功专业的跨阶段工作](./customer-support.md#role-path-14)

<details>
<summary>查看客户支持与客户成功专业的阶段贡献</summary>

[产品定义（1）](./define.md#p2-r14)、[检验（1）](./verify.md#p6-r14)、[发布（1）](./launch.md#p7-r14)、[运行（9）](./operate.md#p8-r14)、[迭代（2）](./iterate.md#p9-r14)。

</details>

[主责矩阵](../../lookup/roles.md#role-matrix) · [阶段成果](../../lookup/roles.md#role-phases) · [共同签认](../../lookup/roles.md#shared-sign-off) · [统计口径](../../lookup/roles.md#role-counts)
