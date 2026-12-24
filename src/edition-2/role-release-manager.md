# Release Manager（发布经理） {#professional-role}

把一个已准备好的版本可靠地交到指定环境和人群，并在异常时能够回退。样例的主责从部署预案开始，在检验阶段关注流水线和就绪状态，集中于正式发布、判定材料与上线观察。组织发布和决定是否放行是不同责任。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

留意机会涉及的交付渠道、外部集成和供应方式，必要时向架构师与赞助人指出对发布节奏的影响。本阶段没有单独的发布交付项，仍可及早辨认会限制上线的条件。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/release-manager.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

从商业模式、可用性和部署频率要求推导可能的发布窗口及环境限制，向架构师与安全专业确认哪些变更受特殊约束，供后续选择部署方式。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/release-manager.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

对照架构、集成关系和采购决定，辨认必须同步变更的组件和受供应方限制的时间。与架构师、可靠性工程师商量可行的部署顺序和撤回条件，为编制预案做准备。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/release-manager.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

与可靠性工程师写明发布顺序、逐步检查办法、回退触发条件和沟通安排。核对流水线能否支持预定方式，结合架构及安全限制明确需要人工决定的步骤。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/release-manager.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

跟踪服务、依赖和迁移脚本的变化，向开发人员核实影响，及时修订部署预案。与可靠性工程师观察流水线的稳定性，把仍有疑问的步骤带到预发布演练。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/release-manager.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

按预案在预发布环境部署，与测试人员检查关键路径并解决流水线不稳定的问题。参与生产就绪评议，将演练结果和限制交项目经理与赞助人，作为商定开放日期的依据。
AWS 常规样例要求可靠性工程师、发布经理和架构师分别作出生产就绪评议（PRR）签认。加速路径的签认范围见[原卡说明](./cards.md#aws-l481)。[发布经理智能体](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md)可整理证据、说明例外，签认由承担相应责任的人员作出。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/release-manager.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

按实际版本编写发布说明，向产品负责人及赞助人报告执行条件。获准后部署，与测试和可靠性人员核对生产结果、集中值守。回退步骤失效或实际损害超过阈值时，立即报告。涉及客户的回退按样例须由人授权，执行后确认结果，再把遗留问题交给运行团队。
样例中的智能体向产品负责人和赞助人提供放行依据，向有权决定继续或回退的人员提交影响判断。共同承担准备工作不赋予最终决定权。执行前仍须查明决定、授权和适用范围。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/release-manager.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

协调缺陷修复、小版本和安全补丁的发布节奏，与可靠性工程师跟踪变更失败和恢复用时。向开发和测试人员指出反复出错的步骤，确保后续发布仍能验证和回退。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/release-manager.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

与项目经理复盘哪些变更导致故障、恢复时间花在哪里。同开发、测试和可靠性人员提出改进发布与验证方式的建议，让下一轮可行性估计计入真实交付代价。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/release-manager.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
