# 产品负责人的跨阶段工作 {#role-path-2}

[返回十四角色导读](./overview.md#role-overview-2)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md)

把用户价值变成可选的产品方向、范围和优先级，并让交付结果回到最初的价值假设。主责集中于机会研究和后续迭代，中间用最小范围和指标指导计划、接收增量；某些阶段没有主责卡，仍可参与设计取舍或用户验收。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

## Discover · 机会研究 {#aws-1-discover}

围绕目标用户受阻的任务，结合设计师和业务分析师的调查，写明机会、愿景和可以被事实推翻的效果预期。与架构师判断可行性，向赞助人提出商业论证，标明哪些关键假设仍需在定义时查清。

**主责成果**　[机会说明](./discover.md#aws-l119)、[产品愿景](./discover.md#aws-l120)、[预期结果假设](./discover.md#aws-l121)、[商业论证](./discover.md#aws-l122)、[利益相关者分布](./discover.md#aws-l123)、[可行性初评](./discover.md#aws-l124)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/product-owner.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

将已确认的需求和技术限制落实为产品路线、最小范围与成效指标。与赞助人商定章程和商业模式，说明暂缓哪些需求及其代价，让设计师知道最先要验证的用户任务。

**主责成果**　[产品路线图](./define.md#aws-l170)、[关键绩效指标定义](./define.md#aws-l171)、[最小可行产品范围](./define.md#aws-l172)。

**共同承担**　[签署生效的产品章程](./define.md#aws-l168)、[商业模式决定](./define.md#aws-l169)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/product-owner.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

依据设计师的可用性发现、业务分析师的需求对照和架构师的技术意见，判断方案能否兑现承诺。与设计师确认采用的设计，超出原预算的部分交赞助人处理，再把有效范围交给计划人员。

**共同承担**　[设计与商业价值的一致性复核](./design.md#aws-l243)、[范围与预算确认或变更请求](./design.md#aws-l245)、[获准的体验设计成果](./design.md#aws-l265)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/product-owner.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

与业务分析师拆出可以独立说明结果和接受条件的工作项，按价值、依赖与可用资源排序。向可靠性工程师说明用户能容忍的中断程度，共定服务目标，让开发人员知道先实现什么、要达到何种表现。

**主责成果**　[已排序待办事项](./plan.md#aws-l325)、[可承接的交付工作项](./plan.md#aws-l326)。

**共同承担**　[服务水平目标](./plan.md#aws-l332)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/product-owner.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

按约定条件审阅实际增量和测试证据，与项目经理记录接受、欠缺及处置。业务分析师帮助辨明哪些属于原要求，哪些改变范围。影响投入的变化交赞助人共同决定，避免用已经完成的工作倒推要求。

团队形成[最小可行产品（MVP）](./build.md#aws-l402)后，AWS样例中的产品负责人和项目经理共同开展增量评议和接受；产品负责人据实际受检候选、配置、环境和约定作相应产品选择，项目经理组织评议节奏。实际接受权及必要同意另查有权安排。形成候选与作出接受决定是两项不同的工作。

**主责成果**　[增量接受决定](./build.md#aws-l398)。

**共同承担**　[范围变更决定](./build.md#aws-l394)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/product-owner.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

依据测试人员与业务用户的试用结果，判断目标用户能否办成事，并查看收益能否实际测得。与赞助人、安全专业明确首批对象和已知风险，向发布经理交代适用条件。用户验收不能代替开放决定。

**共同承担**　[首批开放人群获批](./verify.md#aws-l473)、[已知问题与风险接受决定](./verify.md#aws-l475)、[用户验收或试用签认](./verify.md#aws-l484)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/product-owner.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

主持开放评议，汇合发布经理的部署准备、赞助人的投入意见和适用的法律与安全结论，形成有权各方的决定。与业务分析师固定开放前基线，与市场人员核实定价及说明，供运行期比较。

**主责成果**　[是否开放的决定](./launch.md#aws-l547)。

**共同承担**　[法律许可](./launch.md#aws-l548)、[发布前指标基线](./launch.md#aws-l549)、[定价与套餐方案](./launch.md#aws-l558)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/product-owner.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

把客户支持收到的困难、可靠性工程师报告的中断和业务分析师测得的效果放在一起，和赞助人讨论原承诺的履行情况。与架构师商量技术欠账对用户的影响，据此调整待办顺序。

**共同承担**　[业务评审决定](./operate.md#aws-l632)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/product-owner.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

与业务分析师检视指标、采用情况和反馈，与开发人员用实验区分不同解释。若结果推翻原先的价值假设，先重估方向。将缺陷优先级、路线变化和退役安排同赞助人的投入决定衔接，把尚待查明的机会交下一轮研究。

**主责成果**　[修订后的产品路线图](./iterate.md#aws-l687)、[关键指标表现报告](./iterate.md#aws-l695)、[实验结果](./iterate.md#aws-l697)、[下周期机会清单](./iterate.md#aws-l700)、[缺陷优先清单](./iterate.md#aws-l701)、[弃用与退出计划](./iterate.md#aws-l703)。

**共同承担**　[功能采用指标](./iterate.md#aws-l696)、[反馈分析报告](./iterate.md#aws-l698)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/product-owner.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
