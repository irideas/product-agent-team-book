# Site Reliability Engineer（站点可靠性工程师） {#professional-role}

让服务在可控条件下运行，并使故障可观察、可处置。主要责任从计划中的环境、交付通路和服务目标开始，经过生产就绪核查与发布支持，集中到运行时的观测、恢复与容量管理。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

阅读机会说明和初步方案，按需向架构师提供同类服务的运行成本与可靠性经验。若赞助人考虑长期服务承诺，指出哪些运行假设尚无依据。此时样例没有要求单独提交运行成果。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

与架构师讨论可用性、延迟、吞吐量和成本能否同时达到。结合安全专业的控制要求，指出难以运行或无法观测的目标，让设计人员在选方案前看清约束。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

从日常监测、事件处置和部署恢复的角度评议方案，同架构师和安全专业检查控制能否在真实环境执行。向发布经理说明环境与交付通路所需的准备条件。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

准备相互隔离的环境，同开发人员打通构建、测试和部署流程，与产品负责人权衡用户预期和保障成本，约定服务目标。和发布经理明确部署步骤及变更记录的审阅办法，供后续每次交付使用。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

持续检查变更记录，和开发人员处理流水线中时好时坏的故障。发现变更影响观测、安全或回退能力时，及时联系架构、安全及发布人员，留下可用于生产就绪评议的变更依据。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

与测试人员检验受扰后的恢复和压力下的表现，核实迁移步骤与业务指标采集。召集架构师和发布经理评议生产运行条件，说明仍未验证的风险。准备评议材料的助手不能自行签认。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

同开发人员把真实事件接到指标看板，与发布经理密切观察开放窗口内的稳定性。向架构师和安全专业传达异常，根据预定条件建议限制或回退。执行动作以已获授权的范围为限。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

依据服务指标、目标与错误预算组织值守，和开发人员调查故障、恢复服务，与安全专业跟进补丁和事件。通过灾难恢复演练、容量与成本分析，向架构师和产品方提出需优先消除的运行风险。在样例中，助手若要超出事先获准的处置步骤，须另获人工授权。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

从错误预算消耗、事件复盘和容量成本判断继续增长的条件。与架构师、开发人员讨论可靠性欠账，向项目经理说明处置中的组织问题，向赞助人提供下一轮保障成本的估算依据。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/site-reliability-engineer.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
