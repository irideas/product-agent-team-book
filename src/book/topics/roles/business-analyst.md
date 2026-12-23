# 业务分析师的跨阶段工作 {#role-path-3}

[返回十四角色导读](./overview.md#role-overview-3)　·　[主责分布表](../../lookup/roles.md#role-matrix)　·　[AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md)

把问题、流程、规则和预期收益整理成各专业可共同使用的依据。九阶段皆有主责，以需求定义最密集；随后维持需求与设计、测试和变更的对应，运行后用实际结果检视收益。它为产品取舍提供证据，也帮助开发和测试对同一行为得出一致判断。

以下按阶段说明这个专业与谁协作、成果供谁使用。主责（A）以原成果卡的主要负责者为准；共同承担（R）依原角色责任表。原卡列出的相关方（Stakeholder）、参与讨论或接收成果，并不自动等同 R 或拥有批准权，实际职责和决定权另依组织安排。

业务分析师组织需求评议，批准取决于有权者的决定。各执行方另行[确认自己的承接条件](./define.md#aws-l199)。

## Discover · 机会研究 {#aws-1-discover}

与设计师访谈目标用户，核对问题发生的情境和影响范围。结合市场人员的竞品与定价资料、架构师的成本估计，测算机会规模和投资回报。区分实测数据与假设，方便产品负责人界定最小范围、产品赞助人判断投入。

**主责成果**　[市场分析报告](./discover.md#aws-l125)、[有证据的问题陈述](./discover.md#aws-l126)、[机会规模估算](./discover.md#aws-l127)、[投资回报模型](./discover.md#aws-l128)。

**共同承担**　[用户画像](./discover.md#aws-l129)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/business-analyst.md)　·　[本阶段各专业成果](./discover.md#roles-discover)

## Define · 产品定义 {#aws-2-define}

对照现状流程和目标流程，与架构师分析数据、能力缺口及变更影响，向安全专业说明业务范围，与测试人员拟定可检验的接受条件。把需求、测试和控制关联起来，推动有权各方确认采用的版本，供设计引用。业务分析师的主责并不赋予批准权，各执行专业还需分别确认承接条件。在该 AWS 样例中，业务分析师可为非功能要求和法规范围提供业务依据，但由架构、安全专业分别维护对应主本；共同承担（R）不自动赋予修改权。业务分析师也不负责批准需求或商业论证。实际项目的授权另定。

**主责成果**　[需求文档](./define.md#aws-l173)、[获准采用的需求](./define.md#aws-l174)、[可测试的接受条件](./define.md#aws-l175)、[数据清单与分级](./define.md#aws-l176)、[需求追溯矩阵](./define.md#aws-l177)、[解决方案建议](./define.md#aws-l178)、[业务流程模型](./define.md#aws-l179)、[变更影响分析](./define.md#aws-l181)、[能力差距分析](./define.md#aws-l182)。

**共同承担**　[非功能需求文档](./define.md#aws-l184)、[适用法规清单](./define.md#aws-l186)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/business-analyst.md)　·　[本阶段各专业成果](./define.md#roles-define)

## Design · 方案设计 {#aws-3-design}

沿用户旅程核对设计能否实现业务规则，与安全专业分别检查业务要求和控制措施。评价采购方案时，业务分析师看功能适配，架构师看技术适配。用实际选项修订回报估计，向产品方说明取舍，把规则目录和需求与设计的对应关系交给计划人员。

**主责成果**　[设计对需求的覆盖核对](./design.md#aws-l267)、[更新后的需求追踪矩阵](./design.md#aws-l268)、[供应商评估表](./design.md#aws-l269)、[业务规则目录](./design.md#aws-l270)、[更新后的投资回报模型](./design.md#aws-l271)。

**共同承担**　[设计与商业价值的一致性复核](./design.md#aws-l243)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/business-analyst.md)　·　[本阶段各专业成果](./design.md#roles-design)

## Plan · 实施计划 {#aws-4-plan}

与产品负责人拆分工作项。产品负责人安排价值顺序，业务分析师保留每项的需求来源、设计依据和接受条件，供开发与测试使用。把收益指标的基线、测量办法和负责人写进收益计划，交赞助人审定，并向项目经理说明各受影响群体需要了解的变化。

**主责成果**　[收益实现计划](./plan.md#aws-l345)、[相关方沟通计划](./plan.md#aws-l347)。

**共同承担**　[可承接的交付工作项](./plan.md#aws-l326)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/business-analyst.md)　·　[本阶段各专业成果](./plan.md#roles-plan)

## Build · 构建产品 {#aws-5-build}

解答开发与测试遇到的规则歧义，更新实现与需求的对应关系。新增请求涉及架构时，同架构师评估影响。若实现成本或可达效果动摇了收益假设，及时交产品负责人调整范围、赞助人重新判断投入，不能借澄清改写原承诺。

**主责成果**　[澄清后的需求](./build.md#aws-l412)、[变更影响报告](./build.md#aws-l413)、[假设与收益跟踪记录](./build.md#aws-l414)。

**共同承担**　[商业论证复核或重估](./build.md#aws-l395)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/business-analyst.md)　·　[本阶段各专业成果](./build.md#roles-build)

## Verify · 验证结果 {#aws-6-verify}

与测试人员协调业务用户按实际流程验收，记录结果和未满足条件。再与开发及可靠性工程师核对指标是否已有数据、基线和责任人。业务验收由有权者签认，收益能否测量则另供赞助人判断开放风险。

**主责成果**　[用户验收组织与结果](./verify.md#aws-l491)、[收益衡量就绪报告](./verify.md#aws-l494)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/business-analyst.md)　·　[本阶段各专业成果](./verify.md#roles-verify)

## Launch · 开放服务 {#aws-7-launch}

与产品负责人固定开放前的指标口径和起点，同开发及可靠性工程师确认实际事件进入看板。帮助受影响的业务团队采用新流程。运行人员由此可以比较前后表现，仍须观察流程是否真正被采用。

**主责成果**　[发布前指标基线](./launch.md#aws-l549)、[发布关键指标实时看板](./launch.md#aws-l562)、[业务流程切换](./launch.md#aws-l564)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/business-analyst.md)　·　[本阶段各专业成果](./launch.md#roles-launch)

## Operate · 持续运行 {#aws-8-operate}

与客户支持人员统一反馈分类，结合实际使用数据追踪预期收益，与架构师解释单位成本变化。向产品负责人和赞助人报告业务表现、反复出现的困难及其影响，为下一轮区分采用不足和成本偏高提供证据。

**主责成果**　[业务表现报告](./operate.md#aws-l631)、[持续收益跟踪](./operate.md#aws-l633)、[客户支持与反馈趋势](./operate.md#aws-l634)。

**共同承担**　[毛利、获客成本与客户终身价值](./operate.md#aws-l607)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/business-analyst.md)　·　[本阶段各专业成果](./operate.md#roles-operate)

## Iterate · 迭代改进 {#aws-9-iterate}

与产品负责人按用户群分析采用情况，和设计师持续调查反馈。收益低于预期时，与架构师追查成本和实现因素，更新商业论证。把值得再查的问题交下一轮机会研究，供赞助人重新权衡投入。

**主责成果**　[功能采用指标](./iterate.md#aws-l696)、[反馈分析报告](./iterate.md#aws-l698)、[持续用户研究记录](./iterate.md#aws-l699)、[收益缺口分析](./iterate.md#aws-l709)、[修订后的商业论证](./iterate.md#aws-l710)。

**共同承担**　[与商业论证对照的盈利评估](./iterate.md#aws-l685)、[收益兑现报告](./iterate.md#aws-l686)、[关键指标表现报告](./iterate.md#aws-l695)、[下周期机会清单](./iterate.md#aws-l700)。

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/business-analyst.md)　·　[本阶段各专业成果](./iterate.md#roles-iterate)
