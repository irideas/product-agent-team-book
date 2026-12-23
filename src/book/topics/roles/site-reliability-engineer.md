# 站点可靠性工程师的跨阶段工作 {#role-path-7}

[返回十四角色导读](./overview.md#role-overview-7)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md)

让服务在可控条件下运行，并使故障可观察、可处置。主要责任从计划中的环境、交付通路和服务目标开始，经过生产就绪核查与发布支持，集中到运行时的观测、恢复与容量管理。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

## Discover · 机会研究 {#aws-1-discover}

阅读机会说明和初步方案，按需向架构师提供同类服务的运行成本与可靠性经验。若赞助人考虑长期服务承诺，指出哪些运行假设尚无依据。此时样例没有要求单独提交运行成果。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/site-reliability-engineer.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

与架构师讨论可用性、延迟、吞吐量和成本能否同时达到。结合安全专业的控制要求，指出难以运行或无法观测的目标，让设计人员在选方案前看清约束。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/site-reliability-engineer.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

从日常监测、事件处置和部署恢复的角度评议方案，同架构师和安全专业检查控制能否在真实环境执行。向发布经理说明环境与交付通路所需的准备条件。

**共同承担**　[设计安全与合规批准](./design.md#aws-l257)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/site-reliability-engineer.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

准备相互隔离的环境，同开发人员打通构建、测试和部署流程，与产品负责人权衡用户预期和保障成本，约定服务目标。和发布经理明确部署步骤及变更记录的审阅办法，供后续每次交付使用。

**主责成果**　[已配置可用的环境](./plan.md#aws-l330)、[可运行的持续集成与交付流水线](./plan.md#aws-l331)、[服务水平目标](./plan.md#aws-l332)、[变更记录评议办法](./plan.md#aws-l351)。

**共同承担**　[部署操作手册](./plan.md#aws-l344)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/site-reliability-engineer.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

持续检查变更记录，和开发人员处理流水线中时好时坏的故障。发现变更影响观测、安全或回退能力时，及时联系架构、安全及发布人员，留下可用于生产就绪评议的变更依据。

**主责成果**　[经过评议的变更记录](./build.md#aws-l428)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/site-reliability-engineer.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

与测试人员检验受扰后的恢复和压力下的表现，核实迁移步骤与业务指标采集。召集架构师和发布经理评议生产运行条件，说明仍未验证的风险。准备评议材料的助手不能自行签认。

**主责成果**　[韧性测试结果](./verify.md#aws-l479)、[生产就绪评议签认](./verify.md#aws-l481)、[经验证的关键指标遥测](./verify.md#aws-l495)。

**共同承担**　[迁移手册演练结果](./verify.md#aws-l480)、[性能测试报告](./verify.md#aws-l485)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/site-reliability-engineer.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

同开发人员把真实事件接到指标看板，与发布经理密切观察开放窗口内的稳定性。向架构师和安全专业传达异常，根据预定条件建议限制或回退。执行动作以已获授权的范围为限。

**主责成果**　[关键指标数据管道](./launch.md#aws-l563)。

**共同承担**　[发布窗口趋于稳定](./launch.md#aws-l553)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/site-reliability-engineer.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

依据服务指标、目标与错误预算组织值守，和开发人员调查故障、恢复服务，与安全专业跟进补丁和事件。通过灾难恢复演练、容量与成本分析，向架构师和产品方提出需优先消除的运行风险。在样例中，助手若要超出事先获准的处置步骤，须另获人工授权。

**主责成果**　[监控看板与告警](./operate.md#aws-l608)、[事件调查报告](./operate.md#aws-l609)、[根因分析报告](./operate.md#aws-l610)、[事件复盘](./operate.md#aws-l611)、[灾难恢复测试结果](./operate.md#aws-l612)、[成本与容量报告](./operate.md#aws-l613)、[生产问题优先清单](./operate.md#aws-l614)。

**共同承担**　[依赖项补丁落实情况](./operate.md#aws-l616)、[安全监控告警](./operate.md#aws-l617)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/site-reliability-engineer.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

从错误预算消耗、事件复盘和容量成本判断继续增长的条件。与架构师、开发人员讨论可靠性欠账，向项目经理说明处置中的组织问题，向赞助人提供下一轮保障成本的估算依据。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/site-reliability-engineer.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
