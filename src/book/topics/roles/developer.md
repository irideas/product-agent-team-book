# 开发人员的跨阶段工作 {#role-path-9}

[返回十四角色导读](./overview.md#role-overview-9)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md)

把有效的产品规格和设计落实为可运行、可维护的实现。主责集中在 Build，包括代码、集成与最小可行产品；前期贡献投入估算，后期核实迁移预案、准备发布演示，并交付修复版本，帮助下游辨认某种行为究竟出自哪一版实现。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

最小可行产品在 Build 成果卡中列开发人员为主责。角色表未单列这一项，分布表已按成果卡计入一次。

## Discover · 机会研究 {#aws-1-discover}

机会涉及本团队负责的系统时，向架构师说明已知的实现限制。若需要短期原型澄清可行性，说明它验证了哪一项技术假设，避免把试验代码的工作量当成可交付版本的估算。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/developer.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

阅读需求、接受条件和质量目标，与业务分析师、架构师及测试人员查清影响工作量的歧义。按明确的范围给出估计，把依赖和不确定性一并交给项目经理安排时间。

**主责成果**　[工作量估算](./define.md#aws-l191)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/developer.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

与架构师共同推敲接口契约，和设计师核对界面状态、数据及异常处理。对照测试设计，指出尚不能实现或无法检验的条件，确保交给计划人员的方案足以拆分工作。

**共同承担**　[接口规格](./design.md#aws-l254)、[供实施使用的设计资料](./design.md#aws-l266)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/developer.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

与可靠性工程师准备能及时报告失败的构建和测试流程，与架构师安排技术准备工作及功能开关。把工作项中尚不明确的接受条件退给产品负责人和业务分析师澄清，避免在实现时自行填补。

**共同承担**　[技术支撑待办事项](./plan.md#aws-l327)、[功能开关计划](./plan.md#aws-l329)、[可运行的持续集成与交付流水线](./plan.md#aws-l331)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/developer.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

按设计实现工作项，补齐观测事件和接口文档，经同行评议、静态分析及必要安全检查后合并。与测试人员检验集成效果。交付最小可行产品时，要让用户在开发者本机以外独立走完核心任务，标明版本和限制，交产品负责人接收。各组件分别完成仍可能拼不成可用的产品。

**主责成果**　[最小可行产品](./build.md#aws-l402)、[已实现工作项](./build.md#aws-l403)、[功能代码](./build.md#aws-l404)、[已评议代码](./build.md#aws-l405)、[已合入主干的代码](./build.md#aws-l406)、[代码规范与静态分析报告](./build.md#aws-l407)、[已接入观测的代码](./build.md#aws-l408)、[自动生成的接口参考文档](./build.md#aws-l409)、[需求问题记录](./build.md#aws-l415)。

**共同承担**　[漏洞扫描报告](./build.md#aws-l400)、[集成测试结果](./build.md#aws-l411)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/developer.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

用接近实际形态的数据与可靠性工程师演练迁移，核实指标事件能否正确采集。与测试人员复现验收缺陷，处理安全和界面偏差，将修复版本及迁移限制交发布人员。

**主责成果**　[迁移手册演练结果](./verify.md#aws-l480)。

**共同承担**　[已分类处置的用户验收缺陷](./verify.md#aws-l493)、[经验证的关键指标遥测](./verify.md#aws-l495)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/developer.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

为销售和支持人员准备用于演示的数据和步骤。与可靠性工程师接通实际指标，配合测试人员诊断正式环境的异常，向架构师和发布经理说明可行的修复办法。演示结果不能代替生产验证。

**主责成果**　[演示环境与样例](./launch.md#aws-l561)。

**共同承担**　[关键指标数据管道](./launch.md#aws-l563)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/developer.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

与可靠性工程师追查生产错误的触发条件，和安全专业处理依赖补丁。把修复纳入受维护的代码，向测试人员交代受影响路径及回归风险，向架构师指出仅靠局部修补难以解决的结构问题。

**共同承担**　[根因分析报告](./operate.md#aws-l610)、[依赖项补丁落实情况](./operate.md#aws-l616)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/developer.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

按产品优先级交付修复版本，请测试人员核对原缺陷和相关路径。与产品负责人检验改进假设，与架构师、可靠性工程师安排技术欠账处理，把实际改动成本带回下一轮可行性判断。

**主责成果**　[应用补丁发布](./iterate.md#aws-l704)。

**共同承担**　[实验结果](./iterate.md#aws-l697)、[技术债优先清单](./iterate.md#aws-l702)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/developer.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
