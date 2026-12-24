# Developer（开发人员） {#professional-role}

把有效的产品规格和设计落实为可运行、可维护的实现。主责集中在 Build，包括代码、集成与最小可行产品。前期贡献投入估算，后期核实迁移预案、准备发布演示，并交付修复版本，帮助下游辨认某种行为究竟出自哪一版实现。

最小可行产品在 Build 成果卡中列开发人员为主责。角色表未单列这一项，按成果卡计入主责。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

机会涉及本团队负责的系统时，向架构师说明已知的实现限制。若需要短期原型澄清可行性，说明它验证了哪一项技术假设，避免把试验代码的工作量当成可交付版本的估算。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/developer.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

阅读需求、接受条件和质量目标，与业务分析师、架构师及测试人员查清影响工作量的歧义。按明确的范围给出估计，把依赖和不确定性一并交给项目经理安排时间。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/developer.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

与架构师共同推敲接口契约，和设计师核对界面状态、数据及异常处理。对照测试设计，指出尚不能实现或无法检验的条件，确保交给计划人员的方案足以拆分工作。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/developer.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

与可靠性工程师准备能及时报告失败的构建和测试流程，与架构师安排技术准备工作及功能开关。把工作项中尚不明确的接受条件退给产品负责人和业务分析师澄清，避免在实现时自行填补。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/developer.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

按设计实现工作项，补齐观测事件和接口文档，经同行评议、静态分析及必要安全检查后合并。与测试人员检验集成效果。交付最小可行产品时，要让用户在开发者本机以外独立走完核心任务，标明版本和限制，交产品负责人接收。各组件分别完成仍可能拼不成可用的产品。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/developer.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

用接近实际形态的数据与可靠性工程师演练迁移，核实指标事件能否正确采集。与测试人员复现验收缺陷，处理安全和界面偏差，将修复版本及迁移限制交发布人员。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/developer.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

为销售和支持人员准备用于演示的数据和步骤。与可靠性工程师接通实际指标，配合测试人员诊断正式环境的异常，向架构师和发布经理说明可行的修复办法。演示结果不能代替生产验证。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/developer.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

与可靠性工程师追查生产错误的触发条件，和安全专业处理依赖补丁。把修复纳入受维护的代码，向测试人员交代受影响路径及回归风险，向架构师指出仅靠局部修补难以解决的结构问题。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/developer.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

按产品优先级交付修复版本，请测试人员核对原缺陷和相关路径。与产品负责人检验改进假设，与架构师、可靠性工程师安排技术欠账处理，把实际改动成本带回下一轮可行性判断。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/developer.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
