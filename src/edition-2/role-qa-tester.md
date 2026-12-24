# QA / Tester（质量与测试专业） {#professional-role}

把产品要求和风险变成可以判定的预期与证据。定义时核对需求与测试覆盖，设计和计划时准备检验办法，实现时观察集成表现，主责在 Verify 最集中。发布时在正式环境核对可用性，迭代时留下可复查的缺陷报告。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

从问题说明和监管风险提示中辨认哪些失败会造成严重后果，和业务分析师、安全专业讨论后续需要哪些证据。此时可以提出风险线索，具体测试预期仍取决于需求的确定。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

与业务分析师把含糊目标改成可判定的接受条件，和安全专业核对控制措施的覆盖范围。建立需求与测试的对应关系，指出哪些重要要求尚无独立的预期结果，供产品负责人和开发人员处理。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

根据交互设计、接口契约、数据模型和威胁分析细化测试。与设计师、架构师及开发人员确认边界状态如何出现，向业务分析师核对预期，再据此安排环境和数据。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

确定检验范围、环境、工具、自动化边界和进出条件。将安全专业提出的情形纳入测试计划，与开发和可靠性工程师落实所需数据及环境，使集成后能及时发现偏差。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

与开发人员持续检验组件组合后的实际行为，把适合反复执行的检查纳入自动化。记录集成结果，并将无法确定预期的情形交业务分析师澄清，供增量接收与后续回归使用。测试本身频繁失稳时，应先说明证据的可靠程度。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

分别报告性能、无障碍和回归结果，结合安全、恢复、文档与预发布环境的检验说明剩余风险。与开发人员分析用户验收缺陷，向产品负责人提供实际表现。助手可整理试用证据，签认由具备相应权限的人完成。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

与发布经理在部署后核对生产环境中的关键任务，结合早期工单和运行指标，与开发人员确认异常及修复效果。向现场决定者说明检查范围，少量路径通过只支持对这些路径的判断。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

利用可靠性工程师的事件记录和客户支持提供的操作细节复现问题。协助开发、安全人员验证生产修复及补丁，标出原有测试未覆盖的条件，供下一轮补充。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

把实际影响、严重程度、触发条件和复现步骤写入缺陷报告，让产品负责人排定优先级、开发人员定位原因。把生产暴露的遗漏补进回归测试，跟踪原问题及相关路径的表现。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/qa-tester.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
