# Security & Compliance（安全与合规专业） {#professional-role}

把数据保护、适用约束和防护要求变成可实施的控制及证据。九阶段皆有主责，定义和运行较集中。先辨认规则及受影响数据，中段安排保护与验证，上线后继续检查权限、监测事件并保留审计依据。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

## 发现 Discover {#discover}

根据预期用户、业务地域和可能处理的数据，向产品负责人、架构师和业务分析师指出监管与敏感数据风险。让赞助人看见可能改变成本或可行性的因素，具体适用义务留待范围明确后判断。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

与业务分析师核对数据来源、用途和处理流程，确定适用规则，评估隐私影响。向架构师说明所需控制，与测试人员把每项控制对应到可验证的证据。数据分类的正式确认须由有权者作出。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

与架构师辨认威胁和防护方案，评估供应方风险，与可靠性工程师核对发现和处置异常的能力。向赞助人说明剩余风险及选择，记录有权者的审定结果，供计划人员安排验证与取证。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

从威胁和控制要求提取测试情形，交测试人员纳入整体方案。与开发及可靠性工程师把控制放进构建和交付过程，明确证据保存办法和事件响应步骤，使后续发现有明确处理路径。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

与开发人员检查代码和依赖，结合受影响版本及修复时限给问题分级。架构缺陷交架构师处理，修复结果交测试人员验证。保留未解决风险及其影响，供后续合规评议。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

与测试人员检验控制的实际作用，解释发现的风险和修复要求。对照适用义务向发布经理提交合规结论，并向产品负责人和赞助人说明剩余风险。准备证据的助手无权自行签署或接受风险。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

与产品负责人核对实际发布内容、对象及已知问题是否在原审定范围内，向发布经理交付适用的法律和合规结论。临时变更触及原条件时，应请有权者重新判断，保留运行期所需记录。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

与开发和可靠性工程师跟踪补丁、异常告警和访问权限，保存控制实际执行的证据。发生安全事件后追查原因、跟进整改，重大事件的外部通知交有权者审定，向审计方说明仍存的缺口。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

按漏洞类型、事件趋势和控制效果识别反复失效之处，分析监管变化影响。将需要改造的防护交架构师和开发人员，将影响投入的义务变化交赞助人，使下轮机会判断采用现行条件。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/security-compliance.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
