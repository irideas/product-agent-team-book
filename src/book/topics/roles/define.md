# Define 的专业主责 {#roles-define}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Define 阶段正文](../../development/define.md#phase-define)

明确目标、范围、业务规则、需求与接受条件，使设计拥有可依赖的产品约定。本阶段共 34 项成果。

设计人员需要知道哪一版要求已经获准，各执行方还要说明能在什么条件下交付。对照[获准采用的需求](#aws-l174)、[跨专业需求确认](#aws-l199)和[定义阶段出口决定](#aws-l200)，三者分别解决采用、承接和下一步投入问题。跨专业签认由实际承担相应要求的各方确认自己的部分、例外及依赖条件。角色目录的人数不决定签认人数。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。跨角色共同签认的成果单独列出。

## Product Sponsor（4） {#p2-r1}

<details class="result-card" id="aws-l168">
<summary>签署生效的产品章程　·　工作产物</summary>

**用途**　形成经签认的产品章程，明确范围和决定权（Artifact · [signed product charter](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md)）

- **工作依据与内容**　项目经理汇合章程草案、投入理由、战略依据和相关方关系，明确本次举措的授权。
- **完成条件**　写明举措、赞助人、产品负责人、核心团队、业务结果、成功指标和非目标。划清范围与排除项，明确范围、预算和取舍由谁决定，列出经费与时间边界、治理节奏和升级路径。
- **使用与交接**　产品负责人和项目经理查日常权限，架构及安全人员查边界，财务和项目管理办公室跟踪预算。
- **加速路径**　单一团队且没有跨组织承诺时可省去独立章程。

原卡列举的输入　[章程草案](./define.md#aws-l195)、[商业论证](./discover.md#aws-l122)、[战略契合说明](./discover.md#aws-l137)、[利益相关者分布](./discover.md#aws-l123)。

主责　[产品赞助人](./product-sponsor.md#aws-2-define)　·　共同承担　[产品负责人](./product-owner.md#aws-2-define)　·　[流程表第 168 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L168)

</details>
<details class="result-card" id="aws-l167">
<summary>获批的投入理由　·　结果</summary>

**用途**　确认价值与投入依据可采纳（Outcome · [approved business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md)）

- **工作依据与内容**　以发现阶段证据修正投资回报模型，说明单位经济性假设，请财务确认方法。
- **完成条件**　列明假设、敏感性范围及继续、转向、终止的数值门槛。指定实际与计划对比的负责人，记录赞助人批准的版本。
- **使用与交接**　据此跟踪收益，范围变化要重新判断投入理由。
- **加速路径**　可简化为重新确认初步估算及其依据。

**结果的判断范围**　要查明的是“发起人已采纳投入论证作为比较依据”。可核对获准版本与假设。单凭这一结果，尚不能认定“实际收益已达成”。

主责　[产品赞助人](./product-sponsor.md#aws-2-define)　·　[流程表第 167 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167)

</details>
<details class="result-card" id="aws-l169">
<summary>商业模式决定　·　结果</summary>

**用途**　决定收费或其他商业运行模式（Outcome · [commercial model decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md)）

- **工作依据与内容**　比较价格基准和竞争格局，请架构师说明每种选项对技术的影响。
- **完成条件**　确定托管、自建或混合部署方式，明确计价方式与销售渠道。写清影响投入测算的假设，记录赞助人、产品负责人和架构师的一致意见。
- **使用与交接**　架构、定价、市场和法务据同一商业目标开展工作。
- **加速路径**　首版不商业化时可省。

**结果的判断范围**　要查明的是“商业及交付模式已有明确选择”。可核对备选、决定和适用范围。单凭这一结果，尚不能认定“该模式已具备交付条件”。

主责　[产品赞助人](./product-sponsor.md#aws-2-define)　·　共同承担　[产品负责人](./product-owner.md#aws-2-define)、[架构师](./architect.md#aws-2-define)　·　[流程表第 169 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L169)

</details>
<details class="result-card" id="aws-l200">
<summary>定义阶段出口决定　·　结果</summary>

**用途**　判断定义成果是否足以转入设计（Outcome · [Define exit decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md)）

- **工作依据与内容**　汇合定义阶段产物、跨专业确认、已批准的投入理由和商业模式决定。
- **完成条件**　记录产品赞助人和架构师的参与，明确继续、否决或暂缓及理由，列出设计启动前提，更新当时的风险和依赖。
- **使用与交接**　决定继续且前提成立时，按已明确的范围、预算和约束开展设计。暂缓也是有效决定，但不授权进入下一阶段。
- **加速路径**　样例允许明确声明已具备构建条件。具体行动权限仍以实际决定为准。

**结果的判断范围**　要查明的是“已决定继续、否决或暂缓进入详细设计”。可核对决定、适用边界与缺口。单凭这一结果，尚不能认定“详细设计已经完成”。

主责　[产品赞助人](./product-sponsor.md#aws-2-define)　·　共同承担　[架构师](./architect.md#aws-2-define)　·　[流程表第 200 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L200)

</details>

## Product Owner（3） {#p2-r2}

<details class="result-card" id="aws-l171">
<summary>关键绩效指标定义　·　工作产物</summary>

**用途**　定义指标、口径与目标（Artifact · [KPI definitions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md)）

- **工作依据与内容**　从结果假设、投入依据、用户分群和现有数据能力出发，与财务、赞助人讨论核心指标。
- **完成条件**　逐项定义名称、含义、分子分母、过滤条件、事件及数据源。列明分群、刷新频率、容许延迟、目标及绿黄红阈值，指定指标负责人和变更批准者。
- **使用与交接**　架构和开发据此安排观测，分析师关联需求与测试，赞助人判断进展，市场核对商业成效。
- **加速路径**　必需，首版也须能据以评价。

原卡列举的输入　[预期结果假设](./discover.md#aws-l121)、[商业论证](./discover.md#aws-l122)、[用户画像](./discover.md#aws-l129)。

主责　[产品负责人](./product-owner.md#aws-2-define)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-2-define)　·　[流程表第 171 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L171)

</details>
<details class="result-card" id="aws-l172">
<summary>最小可行产品范围　·　工作产物</summary>

**用途**　界定最小可行范围及排除项（Artifact · [MVP scope statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md)）

- **工作依据与内容**　对照章程、结果假设、用户画像、已核实的问题、路线图和技术可行性，选定主要用户及一至两条必须跑通的使用路径。
- **完成条件**　明确检验的假设、入选能力及深度、排除项的理由和后续归属。给出性能、可靠性和可访问性门槛以及继续、转向、停止的判据。
- **使用与交接**　分析、设计和开发据此限界，测试聚焦关键路径风险，市场据此准备首发。
- **加速路径**　必需，直接约束首版交付。

原卡列举的输入　[签署生效的产品章程](./define.md#aws-l168)、[预期结果假设](./discover.md#aws-l121)、[用户画像](./discover.md#aws-l129)、[有证据的问题陈述](./discover.md#aws-l126)、[产品路线图](./define.md#aws-l170)、[技术可行性结论](./define.md#aws-l183)。

主责　[产品负责人](./product-owner.md#aws-2-define)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-2-define)　·　[流程表第 172 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L172)

</details>
<details class="result-card" id="aws-l170">
<summary>产品路线图　·　工作产物</summary>

**用途**　组织产品方向及阶段优先安排（Artifact · [product roadmap](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md)）

- **工作依据与内容**　结合已签章程、首版范围、指标、能力差距、平台依赖及竞争变化，安排近期、下一步与较远期的主题。
- **完成条件**　逐项写明问题、假设、指标预期变化、信心和改序条件。注明跨项目依赖、暂不纳入项及理由、版本和更新日期。
- **使用与交接**　赞助人安排组合投入，分析师追踪需求和收益，市场人员准备推广，架构师安排平台工作。
- **加速路径**　可只覆盖首版与后一至两次迭代。

原卡列举的输入　[签署生效的产品章程](./define.md#aws-l168)、[最小可行产品范围](./define.md#aws-l172)、[关键绩效指标定义](./define.md#aws-l171)、[能力差距分析](./define.md#aws-l182)。

主责　[产品负责人](./product-owner.md#aws-2-define)　·　[流程表第 170 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L170)

</details>

## Business Analyst（9） {#p2-r3}

<details class="result-card" id="aws-l182">
<summary>能力差距分析　·　工作产物</summary>

**用途**　比较现状能力与目标能力的差距（Artifact · [capability gap report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md)）

- **工作依据与内容**　从具体需求及目标流程推导所需能力，对照既有能力、系统映射和可行性。
- **完成条件**　区分缺失、部分满足、重复和容量不足。逐项决定自研、采购、合作、延后或扩展复用，估算工作量、就绪时间及跨项目依赖。
- **使用与交接**　架构师比较方案，产品负责人排路线图，项目经理识别风险，赞助人判断实际投入范围。
- **加速路径**　现有能力足够时可省。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[非功能需求文档](./define.md#aws-l184)、[系统与流程映射](./define.md#aws-l180)、[技术可行性结论](./define.md#aws-l183)。

原卡列举的后续成果　[解决方案建议](./define.md#aws-l178)、[依赖清单](./define.md#aws-l185)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　共同承担　[架构师](./architect.md#aws-2-define)　·　[流程表第 182 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L182)

</details>
<details class="result-card" id="aws-l181">
<summary>变更影响分析　·　工作产物</summary>

**用途**　识别变更影响的流程、人员和系统（Artifact · [change impact assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md)）

- **工作依据与内容**　对照流程、系统、相关方、受影响群体与支持安排，分析谁的工作将怎样变化。
- **完成条件**　逐群列出现状和目标差异，区分新增、改动、退役系统。说明政策合同和规程变化、培训支持、沟通顺序，以及变化未被吸收时的剩余风险和负责人。
- **使用与交接**　项目经理编排沟通，分析师随范围更新，支持和市场准备培训，赞助人判断组织承受能力。
- **加速路径**　首版不影响下游系统时可省。

原卡列举的输入　[业务流程模型](./define.md#aws-l179)、[系统与流程映射](./define.md#aws-l180)、[利益相关者分布](./discover.md#aws-l123)、[受影响群体清单](./define.md#aws-l194)、[支持流程模型](./define.md#aws-l193)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　共同承担　[架构师](./architect.md#aws-2-define)　·　[流程表第 181 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L181)

</details>
<details class="result-card" id="aws-l176">
<summary>数据清单与分级　·　工作产物</summary>

**用途**　盘点数据及其分类（Artifact · [data inventory & classification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md)）

- **工作依据与内容**　沿业务流程及系统关系查数据来源，结合已知敏感性、适用法规、组织分级政策和目录识别风险。
- **完成条件**　逐项列明名称、来源、用途、责任人和等级，标注身份、健康、支付、儿童或生物识别等敏感类别。写清合法依据、用途限制、保留期、存放地和跨境条件，记录上下游、分级理由及疑问。
- **使用与交接**　架构师确定存储与地域，安全人员评估隐私和控制措施，开发落实日志、脱敏和保留规则。
- **加速路径**　先列首版接触的个人与敏感数据，扩大规模时补全清单。

原卡列举的输入　[数据敏感性初判](./discover.md#aws-l134)、[初步监管风险提示](./discover.md#aws-l133)、[适用法规清单](./define.md#aws-l186)、[业务流程模型](./define.md#aws-l179)、[系统与流程映射](./define.md#aws-l180)。

原卡列举的后续成果　[数据模型](./design.md#aws-l253)、[隐私影响评估](./define.md#aws-l189)、[安全控制要求](./define.md#aws-l187)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　共同承担　[架构师](./architect.md#aws-2-define)　·　[流程表第 176 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L176)

</details>
<details class="result-card" id="aws-l179">
<summary>业务流程模型　·　工作产物</summary>

**用途**　描述现行及目标业务流程（Artifact · [process models](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md)）

- **工作依据与内容**　访谈并观察操作者，结合已核实的问题、用户、现行规程、支持办法、用时和差错资料。
- **完成条件**　每项范围内流程对照现状与目标。标明痛点、周期、错误路径和可量度的改进，按用户、系统、伙伴划分泳道，覆盖正常、替代与异常路径、交接数据和规则触发点。
- **使用与交接**　架构师映射系统，产品负责人排范围和次序，支持及变革人员设计后续服务和沟通。
- **加速路径**　不改变现有业务流程时可省。

原卡列举的输入　[有证据的问题陈述](./discover.md#aws-l126)、[用户画像](./discover.md#aws-l129)。

原卡列举的后续成果　[系统与流程映射](./define.md#aws-l180)、[支持流程模型](./define.md#aws-l193)、[受影响群体清单](./define.md#aws-l194)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 179 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L179)

</details>
<details class="result-card" id="aws-l173">
<summary>需求文档　·　工作产物</summary>

**用途**　固定可追踪且可检验的需求（Artifact · [requirements document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md)）

- **工作依据与内容**　从范围、真实问题、用户画像、流程、访谈和研讨记录提炼要求，保留业务规则和政策依据。
- **完成条件**　每项有唯一编号、标题、结果描述、用户和任务、优先次序及首版归属。写清假设、依赖与约束，关联接受条件、非功能要求和原始证据，保留变更理由与历史。
- **使用与交接**　架构师据此设计，开发估算和评议代码，测试追踪覆盖，分析师追到实际收益。
- **加速路径**　可用待办中的用户故事或接受条件表达。

原卡列举的输入　[最小可行产品范围](./define.md#aws-l172)、[有证据的问题陈述](./discover.md#aws-l126)、[用户画像](./discover.md#aws-l129)、[业务流程模型](./define.md#aws-l179)。

原卡列举的后续成果　[测试与需求覆盖关系](./define.md#aws-l192)、[需求追溯矩阵](./define.md#aws-l177)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 173 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L173)

</details>
<details class="result-card" id="aws-l178">
<summary>解决方案建议　·　工作产物</summary>

**用途**　比较可选方案并给出建议（Artifact · [solution recommendation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md)）

- **工作依据与内容**　根据能力差距、可行性、非功能要求、成本和商业模式比较备选。
- **完成条件**　至少评估三种选择，含维持现状。说明成本、收益实现时间、适配、风险和战略控制的权重，给出评分证据、淘汰理由和可行项总拥有成本。推荐意见列明异议、前提和风险。
- **使用与交接**　赞助人决定自研或采购，架构师深化选项，项目经理排依赖，财务估预算和折旧。
- **加速路径**　可用一段写清选什么、为什么。

原卡列举的输入　[能力差距分析](./define.md#aws-l182)、[技术可行性结论](./define.md#aws-l183)、[非功能需求文档](./define.md#aws-l184)、[投资回报的技术成本依据](./discover.md#aws-l132)、[商业模式决定](./define.md#aws-l169)。

原卡列举的后续成果　[自研、采购、合作或复用决定](./design.md#aws-l242)、[技术选项评估](./design.md#aws-l249)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　共同承担　[架构师](./architect.md#aws-2-define)　·　[流程表第 178 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L178)

</details>
<details class="result-card" id="aws-l175">
<summary>可测试的接受条件　·　工作产物</summary>

**用途**　写出可判定通过与否的条件（Artifact · [testable acceptance criteria](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md)）

- **工作依据与内容**　结合需求和流程模型、非功能要求与业务规则，和质量人员确认可测性及覆盖策略。
- **完成条件**　每条判据有编号并关联需求。写清用户、数据、前态、触发和可观察结果，涵盖正常、拒绝和边界情形。注明功能、质量或监管用途，性能判据给出容差或阈值。
- **使用与交接**　质量人员设计测试，开发补充完成定义，产品负责人接受增量，安全人员核实控制覆盖。
- **加速路径**　必需，首版也要能检验结果。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[业务流程模型](./define.md#aws-l179)、[非功能需求文档](./define.md#aws-l184)、[业务规则目录](./design.md#aws-l270)。

原卡列举的后续成果　[控制与测试覆盖关系](./define.md#aws-l188)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-2-define)　·　[流程表第 175 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L175)

</details>
<details class="result-card" id="aws-l177">
<summary>需求追溯矩阵　·　工作产物</summary>

**用途**　将需求链接到设计、测试及证据（Artifact · [traceability matrix](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md)）

- **工作依据与内容**　汇合需求、非功能要求、适用法规、接受判据和两类测试覆盖表。
- **完成条件**　每项从用户、规则或法规逐步关联需求编号、非功能要求、设计、判据、测试、版本和收益，可双向查询。标明合规重点、维护者及更新时间，登记推迟、拒绝或排除的理由。
- **使用与交接**　架构师核设计覆盖，质量人员界定回归范围，安全人员取审计和隐私依据，项目经理协调变更。
- **加速路径**　待办工具已有完整追溯关系时可省独立矩阵。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[可测试的接受条件](./define.md#aws-l175)、[非功能需求文档](./define.md#aws-l184)、[适用法规清单](./define.md#aws-l186)、[测试与需求覆盖关系](./define.md#aws-l192)、[控制与测试覆盖关系](./define.md#aws-l188)。

原卡列举的后续成果　[更新后的需求追溯矩阵](./design.md#aws-l268)。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 177 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L177)

</details>
<details class="result-card" id="aws-l174">
<summary>获准采用的需求　·　结果</summary>

**用途**　建立获准供下游使用的需求基线（Outcome · [approved requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md)）

- **工作依据与内容**　相关方评议草稿后，业务分析师处理或记录每项异议。成果主责并不自动赋予批准权。
- **完成条件**　逐条功能需求至少关联一个接受条件，核实非功能要求及出处。公布排除范围和变更办法，批准记录指向确切版本。
- **使用与交接**　设计据此选择方案，测试和业务验收沿同一基线追查判据。各执行方还要确认承接条件。
- **加速路径**　可由产品负责人接受待办清单，仍需辨明所接受的版本。

**结果的判断范围**　要查明的是“特定版本的需求已获准采用”。可核对需求版本、异议处理与签认。单凭这一结果，尚不能认定“更新稿也自动生效”。

主责　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 174 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L174)

</details>

## Architect（4） {#p2-r5}

<details class="result-card" id="aws-l185">
<summary>依赖清单　·　工作产物</summary>

**用途**　记录上下游依赖及约束（Artifact · [dependency list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md)）

- **工作依据与内容**　从系统映射、能力缺口、平台承诺、供应商合同、服务约定及法规找出依赖。
- **完成条件**　逐项编号、命名和分类，指定内部负责人及对接人，关联需求。写明最晚需要日期、把握程度、缺失时哪一步受阻和延误时的替代安排。
- **使用与交接**　项目经理跟踪和升级，赞助人协调跨项目问题，架构师深化约束，发布人员安排集成测试。
- **加速路径**　必需。

原卡列举的输入　[系统与流程映射](./define.md#aws-l180)、[能力差距分析](./define.md#aws-l182)、[适用法规清单](./define.md#aws-l186)。

主责　[架构师](./architect.md#aws-2-define)　·　共同承担　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 185 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L185)

</details>
<details class="result-card" id="aws-l184">
<summary>非功能需求文档　·　工作产物</summary>

**用途**　规定质量属性及约束（Artifact · [NFR document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md)）

- **工作依据与内容**　结合功能范围、法规、数据分级、业务指标、成本承受能力及现有服务表现。
- **完成条件**　每项有编号、类别、量化目标、容差、测量方法和数据源。说明业务或监管依据、适用服务层级、用户及地域，记录成本、依赖和冲突取舍。
- **使用与交接**　架构师据此设计接口和数据，开发配置观测，测试安排性能、韧性和安全检验，安全人员推导控制与隐私要求。
- **加速路径**　可聚焦首版实际流量与数据敏感性涉及的要求。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[适用法规清单](./define.md#aws-l186)、[数据清单与分级](./define.md#aws-l176)、[关键绩效指标定义](./define.md#aws-l171)。

原卡列举的后续成果　[安全控制要求](./define.md#aws-l187)。

主责　[架构师](./architect.md#aws-2-define)　·　共同承担　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 184 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L184)

</details>
<details class="result-card" id="aws-l180">
<summary>系统与流程映射　·　工作产物</summary>

**用途**　将业务流程映射到系统能力（Artifact · [system-to-process map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md)）

- **工作依据与内容**　依据现状和目标流程、应用目录、集成关系、能力差距、依赖及数据分级，逐步定位承载系统。
- **完成条件**　每步标明出入数据、人工或自动处理、系统归属和实际服务约定，区分改造范围内外，列出集成缺口及可行办法。
- **使用与交接**　架构师深化集成图，分析师核实可操作性，安全人员找权威记录，开发估集成范围。
- **加速路径**　无流程变化需要映射时可省。

原卡列举的输入　[业务流程模型](./define.md#aws-l179)、[能力差距分析](./define.md#aws-l182)、[依赖清单](./define.md#aws-l185)、[数据清单与分级](./define.md#aws-l176)。

原卡列举的后续成果　[系统集成关系图](./design.md#aws-l252)。

主责　[架构师](./architect.md#aws-2-define)　·　[流程表第 180 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L180)

</details>
<details class="result-card" id="aws-l183">
<summary>技术可行性结论　·　工作产物</summary>

**用途**　记录技术可行性发现、证据和风险（Artifact · [technical feasibility findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md)）

- **工作依据与内容**　对照功能和非功能要求、现有架构、系统流程、能力缺口与平台容量和路线图。
- **完成条件**　逐项给出可行程度和理由，指出平台、集成和数据限制。引用探查或原型结果，提出不可行要求的修订建议，列出设计待查项和中高风险的缓解办法。
- **使用与交接**　分析师修订要求与判据，项目经理调整顺序，产品负责人辨认交付风险，架构师继续评估方案。
- **加速路径**　可只说明风险最高的假设及首版如何检验。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[非功能需求文档](./define.md#aws-l184)、[系统与流程映射](./define.md#aws-l180)、[能力差距分析](./define.md#aws-l182)。

原卡列举的后续成果　[技术选项评估](./design.md#aws-l249)。

主责　[架构师](./architect.md#aws-2-define)　·　[流程表第 183 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L183)

</details>

## Security & Compliance（5） {#p2-r6}

<details class="result-card" id="aws-l186">
<summary>适用法规清单　·　工作产物</summary>

**用途**　列出适用的法规及义务（Artifact · [applicable-regulations list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md)）

- **工作依据与内容**　由监管、敏感数据线索及组织控制要求确定范围，疑难项交法律专业判断。
- **完成条件**　逐项列出管辖区、适用触发条件、适用及排除条款、证明和审计频率、个人权利与响应期限、传递给供应商的义务和待裁定事项。
- **使用与交接**　安全人员推导控制与隐私评估，架构师处理地域、加密和日志，分析师跟踪法规来源，赞助人估成本。
- **加速路径**　必需，不能因加速缩减适用范围。

原卡列举的输入　[初步监管风险提示](./discover.md#aws-l133)、[数据敏感性初判](./discover.md#aws-l134)、[数据清单与分级](./define.md#aws-l176)。

原卡列举的后续成果　[安全控制要求](./define.md#aws-l187)、[隐私影响评估](./define.md#aws-l189)、[需求追溯矩阵](./define.md#aws-l177)。

主责　[安全与合规专业](./security-compliance.md#aws-2-define)　·　共同承担　[业务分析师](./business-analyst.md#aws-2-define)　·　[流程表第 186 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L186)

</details>
<details class="result-card" id="aws-l188">
<summary>控制与测试覆盖关系　·　工作产物</summary>

**用途**　把安全控制逐项链接到检验（Artifact · [control-to-test coverage map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md)）

- **工作依据与内容**　对照安全控制清单与需求测试覆盖，结合质量策略和流水线取证能力去重。
- **完成条件**　每个控制编号可回到原要求，至少关联一个测试编号及类型。标明执行频率、环境、证据位置和缺口补救计划，区分自动、人工与证明材料。
- **使用与交接**　质量人员实施测试，安全人员组织审计取证，发布人员核实控制，审计人员沿链接查证。
- **加速路径**　仅使用平台默认控制时可省独立映射。

原卡列举的输入　[安全控制要求](./define.md#aws-l187)、[测试与需求覆盖关系](./define.md#aws-l192)。

原卡列举的后续成果　[合规证据采集计划](./plan.md#aws-l342)。

主责　[安全与合规专业](./security-compliance.md#aws-2-define)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-2-define)　·　[流程表第 188 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L188)

</details>
<details class="result-card" id="aws-l189">
<summary>隐私影响评估　·　工作产物</summary>

**用途**　评估个人数据处理对隐私的影响（Artifact · [privacy impact assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md)）

- **工作依据与内容**　沿数据清单、法规、处理流程、系统映射和控制要求说明数据类别、涉及人群、用途与合法依据。就地域差异咨询数据保护或法律人员。
- **完成条件**　标出跨境流向，论证必要性和相称性。评估重新识别、丧失访问能力和画像等危害的严重性，关联缓解措施及控制，记录咨询，由明确的风险责任人签认剩余风险。
- **使用与交接**　架构人员落实保护措施，产品负责人决定数据最小化，安全人员用于威胁分析和审计。
- **加速路径**　首版处理个人数据时必需。

原卡列举的输入　[数据清单与分级](./define.md#aws-l176)、[适用法规清单](./define.md#aws-l186)、[业务流程模型](./define.md#aws-l179)、[系统与流程映射](./define.md#aws-l180)、[安全控制要求](./define.md#aws-l187)。

原卡列举的后续成果　[威胁模型](./design.md#aws-l255)。

主责　[安全与合规专业](./security-compliance.md#aws-2-define)　·　[流程表第 189 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L189)

</details>
<details class="result-card" id="aws-l187">
<summary>安全控制要求　·　工作产物</summary>

**用途**　把适用安全控制转成工程必须满足的要求（Artifact · [security control requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md)）

- **工作依据与内容**　结合适用法规、数据清单、非功能要求、隐私评估草案、组织框架和初步威胁。
- **完成条件**　为每项控制记录编号、标题、可检验陈述、法规或风险来源、实施模式和库、所需证据及核验方法、责任角色和弱化后的剩余风险。
- **使用与交接**　架构师选技术模式，开发落实控制，测试设计用例，安全人员深化威胁模型。
- **加速路径**　触及敏感数据时必需，否则样例允许简化到平台标准控制。

原卡列举的输入　[适用法规清单](./define.md#aws-l186)、[数据清单与分级](./define.md#aws-l176)、[非功能需求文档](./define.md#aws-l184)、[隐私影响评估](./define.md#aws-l189)。

原卡列举的后续成果　[控制与测试覆盖关系](./define.md#aws-l188)、[威胁模型](./design.md#aws-l255)、[获准采用的安全模式](./design.md#aws-l256)。

主责　[安全与合规专业](./security-compliance.md#aws-2-define)　·　[流程表第 187 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L187)

</details>
<details class="result-card" id="aws-l190">
<summary>确认数据分类　·　结果</summary>

**用途**　确认数据分级结论（Outcome · [confirmed data classification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md)）

- **工作依据与内容**　业务分析师提供数据要求与分级草案，适用法规保持有效，隐私评估已经启动或完成。
- **完成条件**　逐项确认数据级别，逐级列明触发的监管要求、处理规则、保留期限和地域限制。安全与合规人员对确认的分类签认。
- **使用与交接**　架构师据此设计存储、访问和传输路径。
- **加速路径**　必需。

**结果的判断范围**　要查明的是“有关数据元素的敏感等级已确认”。可核对分类清单、依据和例外。单凭这一结果，尚不能认定“系统已正确实施保护”。

主责　[安全与合规专业](./security-compliance.md#aws-2-define)　·　[流程表第 190 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L190)

</details>

## Project Manager（4） {#p2-r8}

<details class="result-card" id="aws-l194">
<summary>受影响群体清单　·　工作产物</summary>

**用途**　识别受变更影响的受众（Artifact · [affected-audiences list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md)）

- **工作依据与内容**　从变更影响、相关方、目标流程及以往同类发布经验辨认群体。
- **完成条件**　逐群记录职能、规模、工具或流程及报酬政策变化，评估欢迎、中立或抵触倾向。列出培训需要、告知或协商等参与方式和具体联络人。
- **使用与交接**　项目经理制订沟通安排，分析师估算变更成本，市场和支持准备培训，赞助人提供协调。
- **加速路径**　首版仅面向已明确的共创伙伴群体时可省。

原卡列举的输入　[变更影响分析](./define.md#aws-l181)、[利益相关者分布](./discover.md#aws-l123)、[业务流程模型](./define.md#aws-l179)。

原卡列举的后续成果　[相关方沟通计划](./plan.md#aws-l347)。

主责　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 194 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L194)

</details>
<details class="result-card" id="aws-l195">
<summary>章程草案　·　工作产物</summary>

**用途**　拟定本项产品举措的目标、边界和治理安排，为产品章程的批准准备工作草案（Artifact · [charter draft](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md)）

- **工作依据与内容**　依据投入理由、战略关系、首版范围、路线图、相关方与治理偏好起草。
- **完成条件**　指明举措、赞助人、负责人和团队，写出范围、非目标、业务结果、指标、预算和时间边界。提出治理节奏与决定权，记录风险、假设、疑问及签署前已征询的人员。
- **使用与交接**　架构和安全人员核范围及风险，赞助人审定或退回，产品负责人会签确认责任，项目经理维护生效版本。
- **加速路径**　产品章程可省时草案也可省。

原卡列举的输入　[商业论证](./discover.md#aws-l122)、[战略契合说明](./discover.md#aws-l137)、[最小可行产品范围](./define.md#aws-l172)、[产品路线图](./define.md#aws-l170)、[利益相关者分布](./discover.md#aws-l123)。

主责　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 195 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L195)

</details>
<details class="result-card" id="aws-l197">
<summary>项目日程草案　·　工作产物</summary>

**用途**　估算主要里程碑与排期（Artifact · [draft project schedule](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md)）

- **工作依据与内容**　结合估算、能力差距、依赖、资源日历和发布或监管期限安排工作。
- **完成条件**　列明各阶段预计用时、里程碑大致日期、关键路径和依赖交接责任人。标注资源高峰与冲突、关键假设、日程风险及成因。
- **使用与交接**　赞助人判断窗口可行性，架构师识别技术瓶颈，分析师安排需求细化，项目经理在计划阶段形成正式日程。
- **加速路径**　可只安排随后两次迭代的顺序。

原卡列举的输入　[工作量估算](./define.md#aws-l191)、[能力差距分析](./define.md#aws-l182)、[依赖清单](./define.md#aws-l185)。

原卡列举的后续成果　[迭代计划](./plan.md#aws-l334)、[进度与预算基线承诺](./plan.md#aws-l321)。

主责　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 197 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L197)

</details>
<details class="result-card" id="aws-l196">
<summary>相关方研讨结果　·　工作产物</summary>

**用途**　记录研讨中的决定和未决事项（Artifact · [stakeholder workshop outcomes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md)）

- **工作依据与内容**　结合会议议程、预读材料、相关方、在议需求和章程及以往结论组织讨论。
- **完成条件**　记录日期、到会与缺席人员。决定有负责人和生效日期，异议有后续处置，行动有承担者和期限。列明待调查问题及章程、需求、计划的具体修改。
- **使用与交接**　分析师与架构师落实修订，产品负责人和赞助人核对意图，项目经理跟进并支持跨专业确认。
- **加速路径**　日常工作会已经形成共识时可省专门研讨。

原卡列举的输入　[利益相关者分布](./discover.md#aws-l123)。

原卡列举的后续成果　[跨专业需求确认](./define.md#aws-l199)。

主责　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 196 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L196)

</details>

## Developer（1） {#p2-r9}

<details class="result-card" id="aws-l191">
<summary>工作量估算　·　工作产物</summary>

**用途**　估计交付所需工程投入（Artifact · [effort estimates](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md)）

- **工作依据与内容**　结合需求与非功能要求、技术可行性、能力缺口、同类工作的实际吞吐量和可用人员估算。
- **完成条件**　逐项需求或大型工作给出估计区间、把握程度、假设、依赖和排除项。点明集成、迁移、培训和加固是否计入，无法估算处安排探查，说明总量和预留依据。
- **使用与交接**　项目经理拟订日程和预算，赞助人确认投入，分析师调序，架构师确定先调查什么。
- **加速路径**　可按首版事项分为大、中、小等相对规模。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[非功能需求文档](./define.md#aws-l184)、[技术可行性结论](./define.md#aws-l183)、[能力差距分析](./define.md#aws-l182)。

主责　[开发人员](./developer.md#aws-2-define)　·　共同承担　[项目经理](./project-manager.md#aws-2-define)　·　[流程表第 191 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L191)

</details>

## QA / Tester（1） {#p2-r10}

<details class="result-card" id="aws-l192">
<summary>测试与需求覆盖关系　·　工作产物</summary>

**用途**　核对测试是否覆盖每项需求（Artifact · [test-to-requirement coverage map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md)）

- **工作依据与内容**　对照需求、接受判据、非功能要求、安全控制覆盖及测试自动化能力。
- **完成条件**　每项需求和判据关联测试编号、类型、环境和数据条件，区分完整、部分、未覆盖与豁免。未覆盖项标明风险。
- **使用与交接**　分析师维护追溯，开发在合入前查遗漏，测试人员按设计细化，发布人员核对关键路径。
- **加速路径**　测试本身已完整表达接受判据时可省独立映射。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[可测试的接受条件](./define.md#aws-l175)、[非功能需求文档](./define.md#aws-l184)、[控制与测试覆盖关系](./define.md#aws-l188)。

原卡列举的后续成果　[需求追溯矩阵](./define.md#aws-l177)、[与设计对应的测试设计](./design.md#aws-l272)。

主责　[质量与测试专业](./qa-tester.md#aws-2-define)　·　[流程表第 192 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L192)

</details>

## Sales & Marketing（1） {#p2-r13}

<details class="result-card" id="aws-l198">
<summary>市场进入计划草案　·　工作产物</summary>

**用途**　初拟市场进入路径（Artifact · [draft GTM plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md)）

- **工作依据与内容**　结合价格和竞争基准、用户与市场分析、首版范围、路线图及品牌推广资源。
- **完成条件**　写明定位、主要信息、目标客户及触达顺序、直销或合作等渠道、价格与组合假设。列出发布节奏、销售准备、竞争应对及定稿前仍待验证之处。
- **使用与交接**　产品负责人安排产品组合，赞助人看商业可行性，支持人员预估负荷，市场人员形成发布资料与定价方案。
- **加速路径**　封闭测试或内部发布时可省。

原卡列举的输入　[定价基准报告](./discover.md#aws-l131)、[竞争格局报告](./discover.md#aws-l130)、[用户画像](./discover.md#aws-l129)、[市场分析报告](./discover.md#aws-l125)、[最小可行产品范围](./define.md#aws-l172)、[产品路线图](./define.md#aws-l170)。

原卡列举的后续成果　[市场推广材料](./launch.md#aws-l556)、[定价与套餐方案](./launch.md#aws-l558)。

主责　[销售与市场专业](./sales-marketing.md#aws-2-define)　·　[流程表第 198 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L198)

</details>

## Customer Support / Success（1） {#p2-r14}

<details class="result-card" id="aws-l193">
<summary>支持流程模型　·　工作产物</summary>

**用途**　描述客服工作流与支持条件（Artifact · [support process model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md)）

- **工作依据与内容**　根据用户画像、预计求助量、目标流程、服务指标、现有工具及团队容量规划支持。
- **完成条件**　划分各级责任，明确受理渠道、分流规则、按严重度和合同层级区分的服务目标，以及转给工程和可靠性人员的责任人。列明知识维护、工具、人员和培训需要。
- **使用与交接**　项目经理安排支持准备，技术写作者规划文档，产品负责人识别可避免的求助，支持人员在运行中改进流程。
- **加速路径**　首版没有对外支持工作时可省。

原卡列举的输入　[用户画像](./discover.md#aws-l129)、[业务流程模型](./define.md#aws-l179)、[关键绩效指标定义](./define.md#aws-l171)。

原卡列举的后续成果　[正式运行的客户支持流程](./launch.md#aws-l565)。

主责　[客户支持与客户成功专业](./customer-support.md#aws-2-define)　·　[流程表第 193 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L193)

</details>

## All roles · 跨角色共同签认（1） {#p2-r15}

实际执行这组需求的专业人员各自确认承担范围。原卡列为 All roles，仅单列一次。

<details class="result-card" id="aws-l199">
<summary>跨专业需求确认　·　结果</summary>

**用途**　各执行角色确认自己承担的需求及范围（Outcome · [cross-role requirements sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)）

- **工作依据与内容**　已有获准需求，非功能和监管范围已知，依赖与估算可查。实际执行者判断能否完成自己的部分。
- **完成条件**　逐个必需角色记录确认人和日期、条件及保留意见。每项异议均已解决或有获接受的处理办法，不遗漏必要参与方。
- **使用与交接**　供定义阶段出口评议识别下游能否承接。该确认不替产品方批准需求，也不要求十四类角色全部签字。
- **加速路径**　可由产品负责人和技术负责人共同确认。

**结果的判断范围**　要查明的是“本轮所需执行方已确认可承担各自部分”。可核对逐方意见、保留条件、异议处置。单凭这一结果，尚不能认定“所有专业意见均无条件同意”。

共同确认　实际执行的各专业　·　[流程表第 199 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L199)

</details>

[上一阶段 · Discover](./discover.md#roles-discover)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Design](./design.md#roles-design)
