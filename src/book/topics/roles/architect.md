# 架构师的跨阶段工作 {#role-path-5}

[返回十四角色导读](./overview.md#role-overview-5)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md)

决定系统如何分工、交换信息并在明确约束下达到质量目标，使各部件合起来仍能兑现产品承诺。九阶段都有主责，设计、规划与实现尤为集中；前期提供可行性和依赖依据，后期用实际运行发现更新架构选择。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

## Discover · 机会研究 {#aws-1-discover}

从现有系统、技术风险和数据敏感程度估计投入，把尚未验证的条件单列。向业务分析师提供回报测算所需的成本，和产品负责人、赞助人讨论技术可行性及与组织方向的关系。

**主责成果**　[投资回报的技术成本依据](./discover.md#aws-l132)。

**共同承担**　[可行性初评](./discover.md#aws-l124)、[战略契合说明](./discover.md#aws-l137)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/architect.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

把业务流程映射到系统及外部依赖，与业务分析师核对数据和能力缺口。结合开发、安全和运行意见，明确性能、可靠性等质量要求，向赞助人说明可行条件，向项目经理指出影响排期的依赖。

**主责成果**　[系统与流程映射](./define.md#aws-l180)、[技术可行性结论](./define.md#aws-l183)、[非功能需求文档](./define.md#aws-l184)、[依赖清单](./define.md#aws-l185)。

**共同承担**　[商业模式决定](./define.md#aws-l169)、[数据清单与分级](./define.md#aws-l176)、[解决方案建议](./define.md#aws-l178)、[变更影响分析](./define.md#aws-l181)、[能力差距分析](./define.md#aws-l182)、[定义阶段出口决定](./define.md#aws-l200)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/architect.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

比较方案并记录理由，说明组件如何协作、数据怎样组织、接口如何交换信息。与安全专业分析威胁，与设计师、开发人员核对实现条件。技术意见供自研或采购决定使用，重大风险及投资由有权者裁定。

**主责成果**　[技术选项评估](./design.md#aws-l249)、[架构文档](./design.md#aws-l250)、[架构决定日志](./design.md#aws-l251)、[系统集成关系图](./design.md#aws-l252)、[数据模型](./design.md#aws-l253)、[接口规格](./design.md#aws-l254)。

**共同承担**　[自研、采购、合作或复用决定](./design.md#aws-l242)、[管理层对架构的批准](./design.md#aws-l244)、[威胁模型](./design.md#aws-l255)、[获准采用的安全模式](./design.md#aws-l256)、[设计安全与合规批准](./design.md#aws-l257)、[供实施使用的设计资料](./design.md#aws-l266)、[供应商评估表](./design.md#aws-l269)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/architect.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

从架构反推技能需求和技术里程碑，与开发人员安排基础能力及功能开关，与可靠性工程师明确需要观测的事件。向产品负责人说明哪些准备工作必须先于功能交付，资源冲突交赞助人处理。

**主责成果**　[技术技能需求](./plan.md#aws-l319)、[技术里程碑计划](./plan.md#aws-l322)、[技术支撑待办事项](./plan.md#aws-l327)、[遥测计划](./plan.md#aws-l328)、[功能开关计划](./plan.md#aws-l329)。

**共同承担**　[项目组合优先次序决定](./plan.md#aws-l320)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/architect.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

帮助开发人员解除技术阻碍，核对实现与已采用的架构决定。遇到偏差时，区分应纠正的实现和有理由变更的设计，更新决定记录。将范围变化的技术代价交产品方，将运行和防护影响交相应专业。涉及已发布接口的不兼容改动，需要重新审议。

**主责成果**　[架构进展报告](./build.md#aws-l416)、[技术阻碍得到解决](./build.md#aws-l417)、[技术影响分析](./build.md#aws-l418)、[设计指导讨论记录](./build.md#aws-l419)、[架构符合性发现](./build.md#aws-l420)、[已更新的架构决定记录](./build.md#aws-l421)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/architect.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

用检验环境的实际配置核对组件和接口，与测试、可靠性工程师解释性能和故障恢复结果。向生产就绪评议提供架构偏差、剩余风险与适用边界，注明哪些结论还不能推及生产环境。

**主责成果**　[架构验证报告](./verify.md#aws-l496)、[架构风险报告](./verify.md#aws-l497)。

**共同承担**　[生产就绪评议签认](./verify.md#aws-l481)、[性能测试报告](./verify.md#aws-l485)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/architect.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

与发布经理检查数据结构变化能否撤回、功能开关处于何种状态、新旧依赖能否兼容。发布时与可靠性工程师和开发人员追查异常，将回退的实际可行性及代价交给有权决定者。

**主责成果**　[回退安全性确认](./launch.md#aws-l542)、[发布期间的架构信号](./launch.md#aws-l543)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/architect.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

结合生产事件和容量走势，识别耦合、架构偏离和扩展限制。与可靠性工程师追查故障，与业务分析师核算单位服务成本，向开发人员说明需要调整的设计，向赞助人说明增长的成本。

**主责成果**　[架构健康报告](./operate.md#aws-l636)、[扩展准备评估](./operate.md#aws-l637)、[架构调整记录](./operate.md#aws-l638)。

**共同承担**　[毛利、获客成本与客户终身价值](./operate.md#aws-l607)、[根因分析报告](./operate.md#aws-l610)、[成本与容量报告](./operate.md#aws-l613)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/architect.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

从实际故障、容量和收益差距判断技术欠账的影响，与开发人员安排改造顺序。把替换成本、延后风险和可支持的新能力写入架构路线，供产品负责人和赞助人权衡下一轮投入。

**主责成果**　[修订后的架构路线图](./iterate.md#aws-l688)、[技术更新与迁移计划](./iterate.md#aws-l689)、[技术债优先清单](./iterate.md#aws-l702)。

**共同承担**　[与商业论证对照的盈利评估](./iterate.md#aws-l685)、[收益缺口分析](./iterate.md#aws-l709)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/architect.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
