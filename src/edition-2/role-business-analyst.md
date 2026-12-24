# Business Analyst（业务分析师） {#professional-role}

把问题、流程、规则和预期收益整理成各专业可共同使用的依据。九个阶段都有主责，定义阶段最集中。随后维持需求与设计、测试和变更的对应，运行后用实际结果检视收益。它为产品取舍提供证据，也帮助开发和测试对同一行为得出一致判断。

业务分析师组织需求评议，批准取决于有权者的决定。各执行方另行[确认自己的承接条件](./cards.md#aws-l199)。

本篇按 [AWS 角色原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md) 与成果卡解释一种专业分工。主责与共同承担分别查原卡和角色表，项目中的决定权限见[实际授权](./teams.md#authority)。[对照其他角色和阶段](./contributions.md#distribution)。

[回到需求分工](./requirements.md#requirements)　·　[谁能批准预算变化](./roles.md#budget)

## 发现 Discover {#discover}

与设计师访谈目标用户，核对问题发生的情境和影响范围。结合市场人员的竞品与定价资料、架构师的成本估计，测算机会规模和投资回报。区分实测数据与假设，方便产品负责人界定最小范围、产品赞助人判断投入。

<!-- role-work Discover -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-discover)　·　[按角色比较](./contributions.md#distribution)

## 定义 Define {#define}

对照现状流程和目标流程，与架构师分析数据、能力缺口及变更影响，向安全专业说明业务范围，与测试人员拟定可检验的接受条件。把需求、测试和控制关联起来，推动有权各方确认采用的版本，供设计引用。业务分析师的主责并不赋予批准权，各执行专业还需分别确认承接条件。在该 AWS 样例中，业务分析师可为非功能要求和法规范围提供业务依据，但由架构、安全专业分别维护对应主本。共同承担（R）不自动赋予修改权。业务分析师也不负责批准需求或商业论证。实际项目的授权另定。

<!-- role-work Define -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-define)　·　[按角色比较](./contributions.md#distribution)

## 设计 Design {#design}

沿用户旅程核对设计能否实现业务规则，与安全专业分别检查业务要求和控制措施。评价采购方案时，业务分析师看功能适配，架构师看技术适配。用实际选项修订回报估计，向产品方说明取舍，把规则目录和需求与设计的对应关系交给计划人员。

<!-- role-work Design -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-design)　·　[按角色比较](./contributions.md#distribution)

## 规划 Plan {#plan}

与产品负责人拆分工作项。产品负责人安排价值顺序，业务分析师保留每项的需求来源、设计依据和接受条件，供开发与测试使用。把收益指标的基线、测量办法和负责人写进收益计划，交赞助人审定，并向项目经理说明各受影响群体需要了解的变化。

<!-- role-work Plan -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-plan)　·　[按角色比较](./contributions.md#distribution)

## 建设 Build {#build}

解答开发与测试遇到的规则歧义，更新实现与需求的对应关系。新增请求涉及架构时，同架构师评估影响。若实现成本或可达效果动摇了收益假设，及时交产品负责人调整范围、赞助人重新判断投入，不能借澄清改写原承诺。

<!-- role-work Build -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-build)　·　[按角色比较](./contributions.md#distribution)

## 验证与确认 Verify {#verify}

与测试人员协调业务用户按实际流程验收，记录结果和未满足条件。再与开发及可靠性工程师核对指标是否已有数据、基线和责任人。业务验收由有权者签认，收益能否测量则另供赞助人判断开放风险。

<!-- role-work Verify -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-verify)　·　[按角色比较](./contributions.md#distribution)

## 开放 Launch {#launch}

与产品负责人固定开放前的指标口径和起点，同开发及可靠性工程师确认实际事件进入看板。帮助受影响的业务团队采用新流程。运行人员由此可以比较前后表现，仍须观察流程是否真正被采用。

<!-- role-work Launch -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-launch)　·　[按角色比较](./contributions.md#distribution)

## 运行 Operate {#operate}

与客户支持人员统一反馈分类，结合实际使用数据追踪预期收益，与架构师解释单位成本变化。向产品负责人和赞助人报告业务表现、反复出现的困难及其影响，为下一轮区分采用不足和成本偏高提供证据。

<!-- role-work Operate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-operate)　·　[按角色比较](./contributions.md#distribution)

## 改进 Iterate {#iterate}

与产品负责人按用户群分析采用情况，和设计师持续调查反馈。收益低于预期时，与架构师追查成本和实现因素，更新商业论证。把值得再查的问题交下一轮机会研究，供赞助人重新权衡投入。

<!-- role-work Iterate -->

[阶段分工原文](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/business-analyst.md)　·　[同阶段其他成果](./cards.md#results-iterate)　·　[按角色比较](./contributions.md#distribution)
