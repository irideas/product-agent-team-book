# Architect（架构师） {#professional-role}

决定系统如何分工、交换信息并在明确约束下达到质量目标，使各部件合起来仍能兑现产品承诺。九阶段都有主责，设计、规划与实现尤为集中。前期提供可行性和依赖依据，后期用实际运行发现更新架构选择。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

从现有系统、技术风险和数据敏感程度估计投入，把尚未验证的条件单列。向业务分析师提供回报测算所需的成本，和产品负责人、赞助人讨论技术可行性及与组织方向的关系。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/architect.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

把业务流程映射到系统及外部依赖，与业务分析师核对数据和能力缺口。结合开发、安全和运行意见，明确性能、可靠性等质量要求，向赞助人说明可行条件，向项目经理指出影响排期的依赖。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/architect.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

比较方案并记录理由，说明组件如何协作、数据怎样组织、接口如何交换信息。与安全专业分析威胁，与设计师、开发人员核对实现条件。技术意见供自研或采购决定使用，重大风险及投资由有权者裁定。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/architect.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

从架构反推技能需求和技术里程碑，与开发人员安排基础能力及功能开关，与可靠性工程师明确需要观测的事件。向产品负责人说明哪些准备工作必须先于功能交付，资源冲突交赞助人处理。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/architect.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

帮助开发人员解除技术阻碍，核对实现与已采用的架构决定。遇到偏差时，区分应纠正的实现和有理由变更的设计，更新决定记录。将范围变化的技术代价交产品方，将运行和防护影响交相应专业。涉及已发布接口的不兼容改动，需要重新审议。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/architect.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

用检验环境的实际配置核对组件和接口，与测试、可靠性工程师解释性能和故障恢复结果。向生产就绪评议提供架构偏差、剩余风险与适用边界，注明哪些结论还不能推及生产环境。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/architect.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

与发布经理检查数据结构变化能否撤回、功能开关处于何种状态、新旧依赖能否兼容。发布时与可靠性工程师和开发人员追查异常，将回退的实际可行性及代价交给有权决定者。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/architect.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

结合生产事件和容量走势，识别耦合、架构偏离和扩展限制。与可靠性工程师追查故障，与业务分析师核算单位服务成本，向开发人员说明需要调整的设计，向赞助人说明增长的成本。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/architect.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

从实际故障、容量和收益差距判断技术欠账的影响，与开发人员安排改造顺序。把替换成本、延后风险和可支持的新能力写入架构路线，供产品负责人和赞助人权衡下一轮投入。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/architect.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
