# 质量与测试专业的跨阶段工作 {#role-path-10}

[返回十四角色导读](./overview.md#role-overview-10)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md)

把产品要求和风险变成可以判定的预期与证据。定义时核对需求与测试覆盖，设计和计划时准备检验办法，实现时观察集成表现，主责在 Verify 最集中；发布时在正式环境核对可用性，迭代时留下可复查的缺陷报告。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

## Discover · 机会研究 {#aws-1-discover}

从问题说明和监管风险提示中辨认哪些失败会造成严重后果，和业务分析师、安全专业讨论后续需要哪些证据。此时可以提出风险线索，具体测试预期仍取决于需求的确定。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/qa-tester.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

与业务分析师把含糊目标改成可判定的接受条件，和安全专业核对控制措施的覆盖范围。建立需求与测试的对应关系，指出哪些重要要求尚无独立的预期结果，供产品负责人和开发人员处理。

**主责成果**　[测试与需求覆盖关系](./define.md#aws-l192)。

**共同承担**　[可测试的接受条件](./define.md#aws-l175)、[控制与测试覆盖关系](./define.md#aws-l188)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/qa-tester.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

根据交互设计、接口契约、数据模型和威胁分析细化测试。与设计师、架构师及开发人员确认边界状态如何出现，向业务分析师核对预期，再据此安排环境和数据。

**主责成果**　[与设计对应的测试设计](./design.md#aws-l272)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/qa-tester.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

确定检验范围、环境、工具、自动化边界和进出条件。将安全专业提出的情形纳入测试计划，与开发和可靠性工程师落实所需数据及环境，使集成后能及时发现偏差。

**主责成果**　[测试计划](./plan.md#aws-l339)。

**共同承担**　[安全测试计划](./plan.md#aws-l340)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/qa-tester.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

与开发人员持续检验组件组合后的实际行为，把适合反复执行的检查纳入自动化。记录集成结果，并将无法确定预期的情形交业务分析师澄清，供增量接收与后续回归使用。测试本身频繁失稳时，应先说明证据的可靠程度。

**主责成果**　[自动化测试套件](./build.md#aws-l410)、[集成测试结果](./build.md#aws-l411)。

**共同承担**　[需求问题记录](./build.md#aws-l415)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/qa-tester.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

分别报告性能、无障碍和回归结果，结合安全、恢复、文档与预发布环境的检验说明剩余风险。与开发人员分析用户验收缺陷，向产品负责人提供实际表现。助手可整理试用证据，签认由具备相应权限的人完成。

**主责成果**　[分功能测试就绪评估](./verify.md#aws-l482)、[用户验收或试用签认](./verify.md#aws-l484)、[性能测试报告](./verify.md#aws-l485)、[无障碍审查报告](./verify.md#aws-l486)、[回归测试结果](./verify.md#aws-l487)、[已分类处置的用户验收缺陷](./verify.md#aws-l493)。

**共同承担**　[安全测试报告](./verify.md#aws-l478)、[韧性测试结果](./verify.md#aws-l479)、[经确认的预发布环境](./verify.md#aws-l488)、[实测核对过的文档](./verify.md#aws-l490)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/qa-tester.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

与发布经理在部署后核对生产环境中的关键任务，结合早期工单和运行指标，与开发人员确认异常及修复效果。向现场决定者说明检查范围，少量路径通过只支持对这些路径的判断。

**主责成果**　[生产环境验证](./launch.md#aws-l552)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/qa-tester.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

利用可靠性工程师的事件记录和客户支持提供的操作细节复现问题。协助开发、安全人员验证生产修复及补丁，标出原有测试未覆盖的条件，供下一轮补充。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/qa-tester.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

把实际影响、严重程度、触发条件和复现步骤写入缺陷报告，让产品负责人排定优先级、开发人员定位原因。把生产暴露的遗漏补进回归测试，跟踪原问题及相关路径的表现。

**主责成果**　[缺陷报告](./iterate.md#aws-l705)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/qa-tester.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
