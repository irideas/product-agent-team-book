# 安全与合规专业的跨阶段工作 {#role-path-6}

[返回十四角色导读](./overview.md#role-overview-6)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md)

把数据保护、适用约束和防护要求变成可实施的控制及证据。九阶段皆有主责，定义和运行较集中：先辨认规则及受影响数据，中段安排保护与验证，上线后继续检查权限、监测事件并保留审计依据。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

## Discover · 机会研究 {#aws-1-discover}

根据预期用户、业务地域和可能处理的数据，向产品负责人、架构师和业务分析师指出监管与敏感数据风险。让赞助人看见可能改变成本或可行性的因素，具体适用义务留待范围明确后判断。

**主责成果**　[初步监管风险提示](./discover.md#aws-l133)、[数据敏感性初判](./discover.md#aws-l134)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/security-compliance.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

与业务分析师核对数据来源、用途和处理流程，确定适用规则，评估隐私影响。向架构师说明所需控制，与测试人员把每项控制对应到可验证的证据。数据分类的正式确认须由有权者作出。

**主责成果**　[适用法规清单](./define.md#aws-l186)、[安全控制要求](./define.md#aws-l187)、[控制与测试覆盖关系](./define.md#aws-l188)、[隐私影响评估](./define.md#aws-l189)、[确认数据分类](./define.md#aws-l190)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/security-compliance.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

与架构师辨认威胁和防护方案，评估供应方风险，与可靠性工程师核对发现和处置异常的能力。向赞助人说明剩余风险及选择，记录有权者的审定结果，供计划人员安排验证与取证。

**主责成果**　[威胁模型](./design.md#aws-l255)、[获准采用的安全模式](./design.md#aws-l256)、[设计安全与合规批准](./design.md#aws-l257)、[供应商风险评估](./design.md#aws-l273)。

**共同承担**　[风险处置决定获核准](./design.md#aws-l246)、[设计对需求的覆盖核对](./design.md#aws-l267)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/security-compliance.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

从威胁和控制要求提取测试情形，交测试人员纳入整体方案。与开发及可靠性工程师把控制放进构建和交付过程，明确证据保存办法和事件响应步骤，使后续发现有明确处理路径。

**主责成果**　[安全测试计划](./plan.md#aws-l340)、[流水线安全控制](./plan.md#aws-l341)、[合规证据采集计划](./plan.md#aws-l342)、[安全事件响应计划与手册](./plan.md#aws-l343)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/security-compliance.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

与开发人员检查代码和依赖，结合受影响版本及修复时限给问题分级。架构缺陷交架构师处理，修复结果交测试人员验证。保留未解决风险及其影响，供后续合规评议。

**主责成果**　[漏洞扫描报告](./build.md#aws-l400)、[漏洞处置清单](./build.md#aws-l401)。

**共同承担**　[已评议代码](./build.md#aws-l405)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/security-compliance.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

与测试人员检验控制的实际作用，解释发现的风险和修复要求。对照适用义务向发布经理提交合规结论，并向产品负责人和赞助人说明剩余风险。准备证据的助手无权自行签署或接受风险。

**主责成果**　[安全测试报告](./verify.md#aws-l478)、[合规放行或暂缓决定](./verify.md#aws-l483)。

**共同承担**　[已知问题与风险接受决定](./verify.md#aws-l475)、[分功能测试就绪评估](./verify.md#aws-l482)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/security-compliance.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

与产品负责人核对实际发布内容、对象及已知问题是否在原审定范围内，向发布经理交付适用的法律和合规结论。临时变更触及原条件时，应请有权者重新判断，保留运行期所需记录。

**主责成果**　[法律许可](./launch.md#aws-l548)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/security-compliance.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

与开发和可靠性工程师跟踪补丁、异常告警和访问权限，保存控制实际执行的证据。发生安全事件后追查原因、跟进整改，重大事件的外部通知交有权者审定，向审计方说明仍存的缺口。

**主责成果**　[审计证据](./operate.md#aws-l615)、[依赖项补丁落实情况](./operate.md#aws-l616)、[安全监控告警](./operate.md#aws-l617)、[安全事件复盘](./operate.md#aws-l618)、[审计报告或鉴证意见](./operate.md#aws-l619)、[访问权限复核结果](./operate.md#aws-l620)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/security-compliance.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

按漏洞类型、事件趋势和控制效果识别反复失效之处，分析监管变化影响。将需要改造的防护交架构师和开发人员，将影响投入的义务变化交赞助人，使下轮机会判断采用现行条件。

**主责成果**　[安全状况报告](./iterate.md#aws-l690)、[法规变化影响分析](./iterate.md#aws-l691)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/security-compliance.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
