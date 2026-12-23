# Design 的专业主责 {#roles-design}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Design 阶段正文](../../development/design.md#phase-design)

由有效需求发展专业方案，形成体验、架构、数据和接口等工作成果。本阶段共 35 项成果。

从同一项产品承诺出发，比较交互、架构、数据、控制和运行条件。原型支持体验取舍，技术方案还要交代实现与验证的依据。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（7） {#p3-r1}

<details class="result-card" id="aws-l243">
<summary>设计与商业价值的一致性复核　·　工作产物</summary>

**用途**　确认设计仍支持预期业务价值（Artifact · [validated business-value alignment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md)）

- **工作依据与内容**　以获准商业论证为准，结合最新回报模型、需求追踪、范围预算及其变更请求、技术方案成本判断，重新衡量设计价值。列明设计后成本与时间的变化及其成因。
- **完成条件**　将当前范围与获准的首轮范围或项目章程对照，解释回报预测变化的原因，确认或调整关键指标及成功阈值。列出定义阶段后成真或消退的风险，记录继续、调整规模、重定基线或终止的决定。
- **使用与交接**　组合负责人和其他赞助人重新配置投入，产品负责人和业务分析师调整范围与收益计划，项目经理更新后续计划基准。
- **加速路径**　小组在工作讨论中已确认一致时可省单独成果。

原卡列举的输入　[获批的投入理由](./define.md#aws-l167)、[更新后的投资回报模型](./design.md#aws-l271)、[更新后的需求追溯矩阵](./design.md#aws-l268)、[范围与预算确认或变更请求](./design.md#aws-l245)、[技术选项评估](./design.md#aws-l249)。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　共同承担　[产品负责人](./product-owner.md#aws-3-design)、[业务分析师](./business-analyst.md#aws-3-design)　·　[流程表第 243 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L243)

</details>
<details class="result-card" id="aws-l244">
<summary>管理层对架构的批准　·　结果</summary>

**用途**　取得架构层面的高管决定（Outcome · [architecture executive approval](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md)）

- **工作依据与内容**　方案架构已有草案，集成图和数据模型已具备，威胁模型揭示的问题已有处理安排。提请相应治理层确认架构选择。
- **完成条件**　架构文档及决定记录已获批准并锁定版本，附规模扩大后的成本模型，明确确认符合企业架构标准，逐项注明例外豁免的到期日。
- **使用与交接**　工程团队据获准版本实施。管理层批准针对治理要求，具体技术判断仍由相应专业承担。
- **加速路径**　没有管理层架构评议层级时可省。

**结果的判断范围**　要查明的是“方案在战略、成本和整体架构上获得认可”。可核对受审方案和有权者意见。单凭这一结果，尚不能认定“代码已符合设计”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)　·　[流程表第 244 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L244)

</details>
<details class="result-card" id="aws-l242">
<summary>自研、采购、合作或复用决定　·　结果</summary>

**用途**　确定自研还是采购（Outcome · [build-vs-buy decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md)）

- **工作依据与内容**　供应商评估及安全合规评估已完成，更新后的投资回报模型包含自研和采购两种情形。按重要能力逐项选择取得方式。
- **完成条件**　逐项记录决定并从总拥有成本、战略控制和投放速度解释取舍。采购项写明供应商锁定与退出考量，保留产品赞助人对决定的核准。
- **使用与交接**　采购方可据此启动合同工作，研发方可着手内部建设。确定方向与已经签约是两件事。
- **加速路径**　必需。记录可短，实质选择仍须作出。

**结果的判断范围**　要查明的是“自研、采购、合作或复用已有选择”。可核对选项比较、理由和选定范围。单凭这一结果，尚不能认定“合同已经签订”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)　·　[流程表第 242 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242)

</details>
<details class="result-card" id="aws-l245">
<summary>范围与预算确认或变更请求　·　结果</summary>

**用途**　确认范围与预算或发起变更（Outcome · [confirmed scope/budget or change request](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)）

- **工作依据与内容**　已有架构和设计阶段的成本模型，已更新估算并按新数据重算商业论证。判断原范围与预算能否维持。
- **完成条件**　明确确认原约定还是提出变更。变更时附新范围、新预算和理由，说明向受影响各方沟通的计划，记录产品赞助人的签认。
- **使用与交接**　计划阶段据确认结果安排现实可行的基线。尚待批准的变更请求不能当成已生效的追加预算。
- **加速路径**　可精简为产品负责人确认范围。

**结果的判断范围**　要查明的是“原范围与预算获确认，或已正式提出变更”。可核对原约、设计影响及处置分支。单凭这一结果，尚不能认定“提出的变更已获准”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　共同承担　[产品负责人](./product-owner.md#aws-3-design)、[项目经理](./project-manager.md#aws-3-design)　·　[流程表第 245 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245)

</details>
<details class="result-card" id="aws-l246">
<summary>风险处置决定获核准　·　结果</summary>

**用途**　确认接受、缓解或转移风险的决定（Outcome · [ratified risk decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md)）

- **工作依据与内容**　风险登记册已建立，安全与合规人员已提出关注事项，逐项确定应对方式。
- **完成条件**　各项均有分类和接受、缓解、转移或规避的选择，必要时指定缓解负责人和期限。管理层明确接受剩余风险，保留赞助人核准。
- **使用与交接**　团队据此区别需持续关注、采取措施和已获接受的风险。
- **加速路径**　必需。决定接受风险也要留下依据。

**结果的判断范围**　要查明的是“具体风险的接受、规避或缓解方式已定”。可核对风险条目、处理决定和条件。单凭这一结果，尚不能认定“风险已经消失”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　共同承担　[安全与合规专业](./security-compliance.md#aws-3-design)　·　[流程表第 246 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L246)

</details>
<details class="result-card" id="aws-l248">
<summary>指导委员会阶段决定　·　结果</summary>

**用途**　向项目治理方报告决策及需升级事项（Outcome · [steering checkpoint](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md)）

- **工作依据与内容**　已汇总设计进度和风险，识别跨项目组合的依赖，从组合角度评议是否继续当前方向。
- **完成条件**　对照计划呈现进展，记下委员会已作的决定和需上提处理的事项，排定下次复议日期，明确继续还是调整方向。
- **使用与交接**　各方据此执行明确的延续或调整决定，不能凭会议召开推定获准继续。
- **加速路径**　未设指导委员会时可省。

**结果的判断范围**　要查明的是“重大议题已得到继续或调整方向的意见”。可核对评议决定与遗留事项。单凭这一结果，尚不能认定“每项遗留问题均已解决”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　[流程表第 248 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L248)

</details>
<details class="result-card" id="aws-l247">
<summary>供应商合作协议　·　结果</summary>

**用途**　形成供应关系的明确约定（Outcome · [vendor partnership agreement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md)）

- **工作依据与内容**　自研或采购等方向已定，供应商风险评估及法务审查已完成，落实双方的商务和履约条件。
- **完成条件**　列明价格、服务水平协议、退出和数据条款，写明供应商安全与合规承诺，指定双方集成及支持联系人。协议已签署或有正式承诺，不能只凭口头意向。
- **使用与交接**　团队可把对方作为实际合作伙伴安排集成与支持。
- **加速路径**　没有供应商参与时可省。

**结果的判断范围**　要查明的是“外部合作关系已有相应承诺”。可核对协议、范围及生效条件。单凭这一结果，尚不能认定“外部成果已验收”。

主责　[产品赞助人](./product-sponsor.md#aws-3-design)　·　[流程表第 247 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L247)

</details>

## Business Analyst（5） {#p3-r3}

<details class="result-card" id="aws-l270">
<summary>业务规则目录　·　工作产物</summary>

**用途**　把业务规则集中为可追踪条目（Artifact · [business-rules catalog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md)）

- **工作依据与内容**　从需求和流程中识别规则生效位置，查阅适用法规，与法务、财务或运营等实际制定者核实规则。用表格、公式或决策逻辑表达规则，标明依赖的数据项和其他规则。
- **完成条件**　每条有唯一编号、通俗说明和精确表达，列明法律、合同、政策或定价依据、负责人及变更批准途径。保存生效日期和版本历史，配正向、反向和边界测试。
- **使用与交接**　开发采用便于维护的实现，适用时将规则作为数据配置。测试人员设计反例与边界，业务分析师在运行中维护规则，客户支持解释结果。
- **加速路径**　规则已直接体现在测试和代码中时可省独立目录。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[业务流程模型](./define.md#aws-l179)、[适用法规清单](./define.md#aws-l186)。

主责　[业务分析师](./business-analyst.md#aws-3-design)　·　[流程表第 270 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L270)

</details>
<details class="result-card" id="aws-l267">
<summary>设计对需求的覆盖核对　·　工作产物</summary>

**用途**　核对设计是否满足需求（Artifact · [design-requirements validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md)）

- **工作依据与内容**　将需求、非功能要求、法规及安全控制要求与架构、交互、接口规格和威胁模型逐项对照。列出承诺实施前尚须解决的问题。
- **完成条件**　记录每项已承诺需求及监管控制的覆盖状态，指出每个非功能要求由哪份架构或设计成果满足。超出需求的设计有理由或移除决定，遗漏的要求逐项明确处置。
- **使用与交接**　产品负责人确认设计范围，业务分析师更新追踪，安全人员核实控制覆盖，项目经理将未结问题落实为开工前要兑现的条件。
- **加速路径**　现有接受条件足以完成这项核对时可省单独成果。

原卡列举的输入　[需求文档](./define.md#aws-l173)、[非功能需求文档](./define.md#aws-l184)、[适用法规清单](./define.md#aws-l186)、[安全控制要求](./define.md#aws-l187)、[架构文档](./design.md#aws-l250)、[交互与界面设计规格](./design.md#aws-l260)、[接口规格](./design.md#aws-l254)、[威胁模型](./design.md#aws-l255)。

原卡列举的后续成果　[更新后的需求追溯矩阵](./design.md#aws-l268)。

主责　[业务分析师](./business-analyst.md#aws-3-design)　·　共同承担　[安全与合规专业](./security-compliance.md#aws-3-design)　·　[流程表第 267 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L267)

</details>
<details class="result-card" id="aws-l271">
<summary>更新后的投资回报模型　·　工作产物</summary>

**用途**　以设计发现更新回报预测（Artifact · [updated ROI model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md)）

- **工作依据与内容**　以原回报模型和已获准商业论证为基准，结合架构选择、供应商比较、最新工作量及可用性研究，修订成本和采用预期。按人群调整采用曲线，重算净现值、回收期和盈亏平衡点。
- **完成条件**　按新估算计算建设成本，按选定架构计算运行成本，已知成交条件时用议定价格计算供应商及许可费用。重新绘制敏感性龙卷风图，说明与原论证的差距及原因。
- **使用与交接**　赞助人决定继续、调整规模或重定基线，财务复核核算和折旧，产品负责人解释范围选择，业务分析师持续更新。
- **加速路径**　原回报模型本身可省时可省此更新。

原卡列举的输入　[投资回报模型](./discover.md#aws-l128)、[获批的投入理由](./define.md#aws-l167)、[架构文档](./design.md#aws-l250)、[供应商评估表](./design.md#aws-l269)、[工作量估算](./define.md#aws-l191)、[可用性研究发现](./design.md#aws-l263)。

原卡列举的后续成果　[设计与商业价值的一致性复核](./design.md#aws-l243)。

主责　[业务分析师](./business-analyst.md#aws-3-design)　·　[流程表第 271 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L271)

</details>
<details class="result-card" id="aws-l268">
<summary>更新后的需求追溯矩阵　·　工作产物</summary>

**用途**　同步需求、设计和验证之间的追踪（Artifact · [updated traceability matrix](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md)）

- **工作依据与内容**　在原矩阵上结合架构、设计与接口规格、覆盖核对结果和正在形成的测试设计，补上从要求到实现与验证的路径。
- **完成条件**　每项要求指向具体设计资料和章节，写明对应组件、接口或界面，并关联可供实施的测试设计。涉安全要求链接威胁模型条目，覆盖缺口标明严重程度。
- **使用与交接**　安全人员支持审计和数据保护影响评估，架构师核实完整性，项目经理分析实施中变更，测试人员校准覆盖。
- **加速路径**　追溯矩阵本身可省时可省此更新。

原卡列举的输入　[需求追溯矩阵](./define.md#aws-l177)、[架构文档](./design.md#aws-l250)、[交互与界面设计规格](./design.md#aws-l260)、[接口规格](./design.md#aws-l254)、[设计对需求的覆盖核对](./design.md#aws-l267)、[与设计对应的测试设计](./design.md#aws-l272)。

主责　[业务分析师](./business-analyst.md#aws-3-design)　·　[流程表第 268 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L268)

</details>
<details class="result-card" id="aws-l269">
<summary>供应商评估表　·　工作产物</summary>

**用途**　按同一判据比较供应商（Artifact · [vendor evaluation scorecard](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md)）

- **工作依据与内容**　综合技术选项、非功能要求、安全控制与风险评估进展、客户和分析师意见及采购对条款的预期，比较候选方。逐家注明风险和退出成本。
- **完成条件**　交代候选入围来源，评分前确定功能、非功能、安全、合规、商务、支持和持续经营能力的权重。每个分值引演示、客户反馈或自有数据试验等证据。计算含退出成本的三至五年总拥有成本，推荐时说明条件和次优选择。
- **使用与交接**　赞助人据此决定是否采购，采购和财务谈判，项目经理安排供应商活动，安全合规人员完成风险评估。
- **加速路径**　没有供应商参与时可省。

原卡列举的输入　[技术选项评估](./design.md#aws-l249)、[非功能需求文档](./define.md#aws-l184)、[安全控制要求](./define.md#aws-l187)、[供应商风险评估](./design.md#aws-l273)。

原卡列举的后续成果　[自研、采购、合作或复用决定](./design.md#aws-l242)、[供应商选型过程记录](./design.md#aws-l275)、[供应商风险评估](./design.md#aws-l273)。

主责　[业务分析师](./business-analyst.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)　·　[流程表第 269 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L269)

</details>

## UI/UX Designer（9） {#p3-r4}

<details class="result-card" id="aws-l264">
<summary>无障碍设计报告　·　工作产物</summary>

**用途**　记录无障碍设计判据与问题（Artifact · [accessibility design report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md)）

- **工作依据与内容**　依据设计规格、视觉稿、含辅助技术试用在内的研究发现、组件标注、组织标准与法律义务，评议设计能否被不同用户使用。逐屏或逐组件检查对比度、字体、键盘与焦点顺序、动效及认知负担。
- **完成条件**　说明所承诺的标准和符合等级，逐项引用对应的 WCAG 成功准则。记录使用辅助技术实际走读的结果及各项修改负责人，未消除的缺口给出缓解方案和复测日期。
- **使用与交接**　开发落实标注，测试人员设计无障碍验证，产品负责人处理剩余差距，安全与合规人员将适用义务纳入评估。
- **加速路径**　公开可访问时必需，其他情形可在验证阶段处理。

原卡列举的输入　[交互与界面设计规格](./design.md#aws-l260)、[视觉设计稿](./design.md#aws-l261)、[可用性研究发现](./design.md#aws-l263)。

原卡列举的后续成果　[无障碍审查报告](./verify.md#aws-l486)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 264 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L264)

</details>
<details class="result-card" id="aws-l266">
<summary>供实施使用的设计资料　·　工作产物</summary>

**用途**　汇总代码实现所需的可用设计输入（Artifact · [build-ready package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md)）

- **工作依据与内容**　汇集各项体验设计成果、可测试的接受条件、无障碍设计报告及架构师对可行性的确认，整理工程团队能够实际使用的材料。附无障碍标注和测试用例，说明偏离设计系统之处及理由。
- **完成条件**　设计规格、视觉稿和信息架构均指向当前权威版本。组件清单关联设计系统，样式参数、素材和图标可直接使用，各界面与流程附接受条件，未决问题逐一指定变更联系人。
- **使用与交接**　开发据此实现，架构师核实与架构的配合，测试人员安排覆盖，产品负责人据此评议和签认设计。
- **加速路径**　可共用一个文件夹，收录界面、接口规格与架构决定记录。

原卡列举的输入　[可测试的接受条件](./define.md#aws-l175)、[无障碍设计报告](./design.md#aws-l264)。

原卡列举的后续成果　[获准的体验设计成果](./design.md#aws-l265)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)、[开发人员](./developer.md#aws-3-design)　·　[流程表第 266 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L266)

</details>
<details class="result-card" id="aws-l260">
<summary>交互与界面设计规格　·　工作产物</summary>

**用途**　记录可实施的设计细节与约束（Artifact · [design specification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md)）

- **工作依据与内容**　对照信息架构、视觉稿、需求及接受条件，按设计系统、组件库和约定的无障碍等级细化每条流程。注明动效适用条件及色彩、字体、间距、圆角与层次等样式参数。
- **完成条件**　组件逐一引用设计系统原件。覆盖默认、悬停、焦点、禁用、加载、空、错误和成功状态，写全校验规则及界面短文案，定义响应式行为和断点，逐流程标明角色、标签、键盘、对比度与焦点顺序。
- **使用与交接**　开发据此实现，测试人员设计视觉和交互用例，技术写作者明确文案分工，设计人员整理实施依据。
- **加速路径**　可只为首轮界面编制组件级规格。

原卡列举的输入　[信息架构规格](./design.md#aws-l259)、[视觉设计稿](./design.md#aws-l261)、[需求文档](./define.md#aws-l173)、[可测试的接受条件](./define.md#aws-l175)。

原卡列举的后续成果　[供实施使用的设计资料](./design.md#aws-l266)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 260 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L260)

</details>
<details class="result-card" id="aws-l259">
<summary>信息架构规格　·　工作产物</summary>

**用途**　定义导航和内容组织（Artifact · [IA spec](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md)）

- **工作依据与内容**　依据用户旅程、服务蓝图和画像，参考目标用户的卡片分类与树形查找测试、已有信息架构和品牌用语，组织内容和入口。盘点内容，并在导航设计中明确焦点顺序。
- **完成条件**　说明顶层导航选择和各分类标签的理由，统一用词，覆盖首轮所有页面或界面层级。规定搜索范围、筛选维度、排序、网址与路由结构，以及无障碍地标和跳转链接。
- **使用与交接**　设计人员据此细化界面，开发实现导航和路由，技术写作者和客户支持让文档与知识库分类贴合产品。
- **加速路径**　导航极少时可省。

原卡列举的输入　[用户旅程图与服务蓝图](./design.md#aws-l258)、[用户画像](./discover.md#aws-l129)。

原卡列举的后续成果　[交互与界面设计规格](./design.md#aws-l260)、[视觉设计稿](./design.md#aws-l261)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 259 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L259)

</details>
<details class="result-card" id="aws-l262">
<summary>交互原型　·　工作产物</summary>

**用途**　让目标用户试用原型，检验关键交互假设（Artifact · [interactive prototype](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md)）

- **工作依据与内容**　按用户旅程或服务蓝图选择待试流程，把设计规格草稿和视觉稿做成可操作的样例，结合可用性试验计划和招募条件确定本轮要验证的内容。向主持人或异步试用者提供操作说明。
- **完成条件**　核心顺利路径可以从头点到尾，另含若干关键分支和出错状态。使用贴近实际的内容，列明尚未做出的流程，在原型上标记版本和每轮试验目的。
- **使用与交接**　目标用户试用后暴露可用性问题，负责人和赞助人在投入前预览，开发理解交互动效，市场人员核对表述。试用结论不等于功能已经交付。
- **加速路径**　工程人员能更快用代码搭出试用界面时，可省独立原型。

原卡列举的输入　[交互与界面设计规格](./design.md#aws-l260)、[视觉设计稿](./design.md#aws-l261)、[用户旅程图与服务蓝图](./design.md#aws-l258)。

原卡列举的后续成果　[可用性研究发现](./design.md#aws-l263)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 262 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L262)

</details>
<details class="result-card" id="aws-l258">
<summary>用户旅程图与服务蓝图　·　工作产物</summary>

**用途**　展示用户旅程以及前台与后台衔接（Artifact · [journey map / service blueprint](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md)）

- **工作依据与内容**　依据主要用户画像、已核实的问题、业务和支持流程，结合发现阶段的可用性研究及相近产品已有分析与支持数据还原使用过程。标出主要困难、左右体验的关键时刻和各环节需要的支持流程。
- **完成条件**　开头标明主要画像及情境，逐阶段展示用户目标和情绪、跨渠道接触点、前台服务与后台动作，并为每一阶段给出成功指标。
- **使用与交接**　产品负责人识别缺口并安排首轮顺序，业务分析师检查覆盖，支持人员对齐服务安排，设计人员据此细化信息架构和交互。
- **加速路径**　仅有单一顺利路径的首轮产品可省。

原卡列举的输入　[用户画像](./discover.md#aws-l129)、[有证据的问题陈述](./discover.md#aws-l126)、[业务流程模型](./define.md#aws-l179)、[支持流程模型](./define.md#aws-l193)。

原卡列举的后续成果　[信息架构规格](./design.md#aws-l259)、[交互与界面设计规格](./design.md#aws-l260)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 258 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L258)

</details>
<details class="result-card" id="aws-l263">
<summary>可用性研究发现　·　工作产物</summary>

**用途**　记录用户试用暴露的可用性问题及证据（Artifact · [usability findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md)）

- **工作依据与内容**　结合交互原型和测试脚本，按画像招募、按旅程选取任务。涉及辅助技术时邀请合适的测试参与者。标出尚未覆盖的人群或任务和后续测试安排。
- **完成条件**　交代任务、实际招募画像及各组人数，报告任务成功、错误、耗时和系统可用性量表或同类指标。归纳观察主题并引用用户原话，逐项定严重度，按优先级提出设计调整。
- **使用与交接**　设计人员修订规格与视觉稿，产品负责人权衡首轮范围，业务分析师修订要求或接受条件，开发者了解必须保留的交互依据。
- **加速路径**　首轮产品的真实使用本身承担可用性试验时，可省独立实验室研究。

原卡列举的输入　[交互原型](./design.md#aws-l262)、[用户画像](./discover.md#aws-l129)、[用户旅程图与服务蓝图](./design.md#aws-l258)。

原卡列举的后续成果　[交互与界面设计规格](./design.md#aws-l260)、[视觉设计稿](./design.md#aws-l261)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 263 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L263)

</details>
<details class="result-card" id="aws-l261">
<summary>视觉设计稿　·　工作产物</summary>

**用途**　呈现可评审的界面视觉方案（Artifact · [visual design mockups](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md)）

- **工作依据与内容**　结合设计及信息架构规格，按品牌和设计系统要求吸收原型试用发现与无障碍意见，呈现实际使用界面。用标注区分交互意图和纯视觉装饰。
- **完成条件**　主界面和关键变体齐备，颜色、字体与间距取自统一设计参数，图像、图标和内容贴近实际。适用时包含浅色、深色及不同窗口宽度的版本，能看到版本标识与修改历史。
- **使用与交接**　开发结合规格实现，产品负责人和业务分析师确认意图，市场人员准备预览材料，测试人员对照检查视觉回归。
- **加速路径**　首轮可采用中等保真度。

原卡列举的输入　[交互与界面设计规格](./design.md#aws-l260)、[信息架构规格](./design.md#aws-l259)、[交互原型](./design.md#aws-l262)、[无障碍设计报告](./design.md#aws-l264)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　[流程表第 261 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L261)

</details>
<details class="result-card" id="aws-l265">
<summary>获准的体验设计成果　·　结果</summary>

**用途**　确立可交给实施的设计包（Outcome · [approved design package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md)）

- **工作依据与内容**　设计规格、视觉稿与原型已完成，可用性发现已纳入设计，无障碍设计评议已结束。
- **完成条件**　全部体验设计成果已达到正式评议所需质量，附无障碍符合情况。每个未结问题都有责任人和解决计划，设计负责人和产品负责人已书面签认。
- **使用与交接**　工程人员据此确认界面和交互的有效定义，未结事项仍需按计划处理。
- **加速路径**　可由产品负责人与设计人员共同确认。

**结果的判断范围**　要查明的是“体验设计已获准作为实施依据”。可核对设计组合、异议及适用签认。单凭这一结果，尚不能认定“完整技术方案已交给开发”。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-3-design)　·　共同承担　[产品负责人](./product-owner.md#aws-3-design)　·　[流程表第 265 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L265)

</details>

## Architect（6） {#p3-r5}

<details class="result-card" id="aws-l254">
<summary>接口规格　·　工作产物</summary>

**用途**　明确接口请求、响应与行为（Artifact · [API specification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md)）

- **工作依据与内容**　根据数据模型、集成关系、非功能与安全要求、平台规范及内部和合作方调用需求，定义机器可读的接口契约。列出资源和操作的含义、延迟与可用性及吞吐目标，逐字段说明合规和个人信息处理要求。
- **完成条件**　采用 OpenAPI、AsyncAPI 等格式。每个操作给出请求、响应和错误结构，至少各有一个正常、异常示例能按结构往返验证。写明认证授权、租户隔离、限流、幂等、分页、版本及弃用规则。
- **使用与交接**　开发实现或模拟接口，测试人员生成契约和集成用例，安全人员评估威胁，技术写作者生成参考文档。
- **加速路径**　可只用 OpenAPI 等描述首轮端点，完整注册目录后置。

原卡列举的输入　[数据模型](./design.md#aws-l253)、[系统集成关系图](./design.md#aws-l252)、[非功能需求文档](./define.md#aws-l184)、[安全控制要求](./define.md#aws-l187)。

原卡列举的后续成果　[威胁模型](./design.md#aws-l255)、[自动生成的接口参考文档](./build.md#aws-l409)。

主责　[架构师](./architect.md#aws-3-design)　·　共同承担　[开发人员](./developer.md#aws-3-design)　·　[流程表第 254 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L254)

</details>
<details class="result-card" id="aws-l250">
<summary>架构文档　·　工作产物</summary>

**用途**　记录体系结构及关键技术决定（Artifact · [architecture document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md)）

- **工作依据与内容**　依据技术选项、集成图、数据模型、接口规格、非功能与安全要求，参照平台标准和参考架构设计方案。标出组件技术选择、敏感数据流向、已知限制和放弃其他选项的理由。
- **完成条件**　系统上下文、容器和组件视图均标明职责。逐项指出非功能要求由何处满足，说明部署拓扑、环境策略、认证授权、可观测性、配置与错误处理。每项重要决定链接含替代方案和取舍的记录。
- **使用与交接**　开发据此实现和评议，安全人员建立威胁模型，可靠性人员规划容量、观测与部署，架构师根据实施发现持续修订。
- **加速路径**　可采用一页概览配架构决定记录。

原卡列举的输入　[技术选项评估](./design.md#aws-l249)、[系统集成关系图](./design.md#aws-l252)、[非功能需求文档](./define.md#aws-l184)、[安全控制要求](./define.md#aws-l187)、[数据模型](./design.md#aws-l253)、[接口规格](./design.md#aws-l254)。

原卡列举的后续成果　[威胁模型](./design.md#aws-l255)、[已更新的架构决定记录](./build.md#aws-l421)。

主责　[架构师](./architect.md#aws-3-design)　·　[流程表第 250 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L250)

</details>
<details class="result-card" id="aws-l253">
<summary>数据模型　·　工作产物</summary>

**用途**　定义数据实体、关系和约束（Artifact · [data model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md)）

- **工作依据与内容**　依据数据清单与分级、隐私影响、需求和流程，结合规模、延迟、数据驻留要求、企业标准和主数据决定，设计数据结构。定义属性类型，说明持久化选择依据、索引、分区与驻留方式。
- **完成条件**　逐实体说明键、关系基数、约束、权威记录系统和归属。按属性标注个人及受保护健康信息，按实体说明保存、归档和清除政策，写明迁移与版本演进办法。
- **使用与交接**　开发实现数据结构、迁移和访问，安全人员核查分级存取，架构师跟踪变更，可靠性人员估算存储、备份和灾难恢复资源。
- **加速路径**　可先定义首轮实际创建和读取的数据结构，随规模扩大完善。

原卡列举的输入　[数据清单与分级](./define.md#aws-l176)、[隐私影响评估](./define.md#aws-l189)、[需求文档](./define.md#aws-l173)、[业务流程模型](./define.md#aws-l179)、[非功能需求文档](./define.md#aws-l184)。

主责　[架构师](./architect.md#aws-3-design)　·　[流程表第 253 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L253)

</details>
<details class="result-card" id="aws-l252">
<summary>系统集成关系图　·　工作产物</summary>

**用途**　明确各系统之间集成的边界、方向和接口（Artifact · [integration map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md)）

- **工作依据与内容**　从系统与流程映射、依赖清单、数据分类和对方接口契约与服务承诺出发，对照平台及网关标准逐条描绘连接。对每条连接补明数据分级、对错误预算的影响及上游变更或弃用日程。
- **完成条件**　每条连接写清端点、协议、传输内容和方向，列双方责任团队与升级联系人、合同服务水平、身份验证、限流和幂等规则，说明失效方式及备用或降级策略。
- **使用与交接**　开发处理对接与失败情形，可靠性人员评估外部承诺对整体目标的影响，安全人员划定信任边界，测试人员设计集成和韧性测试。
- **加速路径**　可只画出首轮产品实际交互的系统。

原卡列举的输入　[系统与流程映射](./define.md#aws-l180)、[依赖清单](./define.md#aws-l185)、[数据清单与分级](./define.md#aws-l176)。

原卡列举的后续成果　[威胁模型](./design.md#aws-l255)。

主责　[架构师](./architect.md#aws-3-design)　·　[流程表第 252 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L252)

</details>
<details class="result-card" id="aws-l249">
<summary>技术选项评估　·　工作产物</summary>

**用途**　比较技术选项及权衡（Artifact · [technical options assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md)）

- **工作依据与内容**　结合推荐方案、非功能要求、可行性发现及平台与安全模式库筛选选项。采购候选还要参考报价和已有客户意见。概述各方案，从非功能适配、成本、风险、时机和战略控制等方面评估，说明次优方案及与首选的差距。
- **完成条件**　比较至少三个有现实可行性的方案。评分前确定准则和权重，每个分值都有证据。对风险最高的选项记录技术试探或概念验证结果，给出推荐条件和伴随风险。
- **使用与交接**　赞助人核准取得方式，架构师形成架构和决定记录，业务分析师更新采购评分，安全人员对照控制要求检视方案。
- **加速路径**　可在一份架构决定记录中比较入围选项。

原卡列举的输入　[解决方案建议](./define.md#aws-l178)、[非功能需求文档](./define.md#aws-l184)、[技术可行性结论](./define.md#aws-l183)。

原卡列举的后续成果　[自研、采购、合作或复用决定](./design.md#aws-l242)、[架构文档](./design.md#aws-l250)、[架构决策日志](./design.md#aws-l251)、[供应商评估表](./design.md#aws-l269)、[安全控制要求](./define.md#aws-l187)。

主责　[架构师](./architect.md#aws-3-design)　·　[流程表第 249 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L249)

</details>
<details class="result-card" id="aws-l251">
<summary>架构决策日志　·　结果</summary>

**用途**　记录决策及其理由、状态（Outcome · [decision log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md)）

- **工作依据与内容**　架构师开始记录解决方案时，为每项重要架构选择保留独立的架构决定记录（ADR）。日志把各项选择及其状态联系起来，便于查明哪一项决定仍适用于当前实现。
- **完成条件**　每份记录说明背景、决定及后果。旧决定被替代时注明状态并保留原件，从架构文档能找到日志。
- **使用与交接**　开发和维护人员能沿每项重要选择追溯采用原因，识别当前适用决定和历史取舍。
- **加速路径**　必需。首轮产品也要能解释设计缘由。

**结果的判断范围**　要查明的是“关键架构取舍及其缘由可以追溯”。可核对架构决定记录、替代关系及来源。单凭这一结果，尚不能认定“每条历史决定都仍有效”。

主责　[架构师](./architect.md#aws-3-design)　·　[流程表第 251 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L251)

</details>

## Security & Compliance（4） {#p3-r6}

<details class="result-card" id="aws-l255">
<summary>威胁模型　·　工作产物</summary>

**用途**　识别威胁与相应防护（Artifact · [threat model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md)）

- **工作依据与内容**　综合架构、数据、集成及接口设计，结合控制要求、隐私评估、组织威胁情报、历史事件和安全设计模式，分析风险。交代假设与排除范围，标出入口、参与者（含内部人员）和可能受攻击的部分。
- **完成条件**　逐项列资产和保护目标，数据流图显示信任边界。按类别列威胁并为可能性和影响评分。每项都有缓解措施或明确接受决定，每项剩余风险有负责人。
- **使用与交接**　架构师修改设计，开发落实并说明措施，安全人员选择模式和评议方案，测试人员据威胁设计用例。
- **加速路径**　对外开放或处理敏感数据时必需，其余可按平台默认做法精简。

原卡列举的输入　[架构文档](./design.md#aws-l250)、[数据模型](./design.md#aws-l253)、[系统集成关系图](./design.md#aws-l252)、[接口规格](./design.md#aws-l254)、[安全控制要求](./define.md#aws-l187)、[隐私影响评估](./define.md#aws-l189)。

原卡列举的后续成果　[获准采用的安全模式](./design.md#aws-l256)、[设计安全与合规批准](./design.md#aws-l257)。

主责　[安全与合规专业](./security-compliance.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)　·　[流程表第 255 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L255)

</details>
<details class="result-card" id="aws-l273">
<summary>供应商风险评估　·　工作产物</summary>

**用途**　评估供应商带来的风险（Artifact · [vendor risk assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md)）

- **工作依据与内容**　依据供应商评估表、数据分级、适用法规、供应商问卷与证明和项目安全控制要求，审视外部处理环节。核实对方声明的控制措施及其证据、过往事件和泄露通知安排。
- **完成条件**　逐家列出认证及最近审计日期，说明处理的数据类别和驻留地点，列出转委托处理链及各方证明。明确数据处理协议、义务传递、审计权、服务水平和退出条款，写出剩余风险与接受建议。
- **使用与交接**　采购和法务落实条款，架构师更新信任边界，赞助人据此核准合作协议，安全与合规人员在运行中持续关注。
- **加速路径**　有供应商参与时必需，否则可省。

原卡列举的输入　[供应商评估表](./design.md#aws-l269)、[数据清单与分级](./define.md#aws-l176)、[适用法规清单](./define.md#aws-l186)、[安全控制要求](./define.md#aws-l187)。

原卡列举的后续成果　[威胁模型](./design.md#aws-l255)、[供应商合作协议](./design.md#aws-l247)。

主责　[安全与合规专业](./security-compliance.md#aws-3-design)　·　[流程表第 273 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L273)

</details>
<details class="result-card" id="aws-l256">
<summary>获准采用的安全模式　·　结果</summary>

**用途**　认可适用的安全设计模式（Outcome · [approved security patterns](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md)）

- **工作依据与内容**　已有威胁模型草稿，确认数据分级并识别适用法规，选择项目采用的安全实现方式。
- **完成条件**　列明模式名称并链接企业目录。每处偏离或自定模式均书面说明理由，逐项写清预期控制与证据形式，由安全合规和架构双方签认。
- **使用与交接**　开发与可靠性人员据此选择模板和库，明确流水线将执行哪些约束。
- **加速路径**　可明确采用经认可的平台默认模式。

**结果的判断范围**　要查明的是“适用的安全设计模式已获认可”。可核对所选模式及适用约束。单凭这一结果，尚不能认定“实现已正确采用”。

主责　[安全与合规专业](./security-compliance.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)　·　[流程表第 256 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L256)

</details>
<details class="result-card" id="aws-l257">
<summary>设计安全与合规批准　·　结果</summary>

**用途**　形成安全与合规准备判断（Outcome · [security/compliance approval](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md)）

- **工作依据与内容**　威胁模型已完成，安全模式已选定，法规范围与数据分级已确认。对具体设计开展安全合规评议。
- **完成条件**　写明评议对象、批准条件、开放前必须落实的缓解措施，链接审计证据计划，记录安全与合规方签认。
- **使用与交接**　工程人员可依据通过评议的设计继续实现，开放前仍须落实所附条件。
- **加速路径**　存在适用法规时必需，否则可精简。

**结果的判断范围**　要查明的是“方案已取得适用的安全与合规批准”。可核对受审设计、条件与签认。单凭这一结果，尚不能认定“正式环境已通过合规判断”。

主责　[安全与合规专业](./security-compliance.md#aws-3-design)　·　共同承担　[架构师](./architect.md#aws-3-design)、[站点可靠性工程师](./site-reliability-engineer.md#aws-3-design)　·　[流程表第 257 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L257)

</details>

## Project Manager（3） {#p3-r8}

<details class="result-card" id="aws-l274">
<summary>设计阶段计划　·　工作产物</summary>

**用途**　组织设计工作、参与者及时间（Artifact · [design-phase plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md)）

- **工作依据与内容**　从项目进度草案和依赖出发，考虑成员可用时间、项目组合日程及评议所需相关方，协调并行设计工作。汇集资源日历，约定决定时机和升级路径。
- **完成条件**　体验、架构、数据、接口、安全和供应商各线均有负责人。里程碑有目标日和跨线依赖，排定设计、架构与阶段评议，逐项列设计特有风险及负责人，明确本阶段退出条件。
- **使用与交接**　各专业据此排周计划和协调交接，赞助人了解关键日期，项目经理将有关安排纳入后续计划基线。
- **加速路径**　设计与实现安排在同一迭代时可省独立计划。

原卡列举的输入　[项目日程草案](./define.md#aws-l197)、[依赖清单](./define.md#aws-l185)、[利益相关者分布](./discover.md#aws-l123)。

主责　[项目经理](./project-manager.md#aws-3-design)　·　[流程表第 274 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L274)

</details>
<details class="result-card" id="aws-l275">
<summary>供应商选型过程记录　·　工作产物</summary>

**用途**　留存供应商遴选过程与依据（Artifact · [vendor selection process outputs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md)）

- **工作依据与内容**　根据供应商评分与风险、技术方案评估、采购规范和法务对合同的意见组织选型。附评分对照和合同谈判记录。
- **完成条件**　开始时写清决定范围和成功标准。保留初选名单和缩选理由、征询信息与方案的文件及答复、演示与概念验证笔记、客户访谈及独立了解的结果，记录最终选择、理由和异议。
- **使用与交接**　赞助人核准合作，采购与法务谈判存档，开支达到政策阈值时内部审计查阅，项目经理在实施中据此跟踪交付。
- **加速路径**　没有供应商参与时可省。

原卡列举的输入　[供应商评估表](./design.md#aws-l269)、[供应商风险评估](./design.md#aws-l273)、[技术选项评估](./design.md#aws-l249)。

原卡列举的后续成果　[供应商合作协议](./design.md#aws-l247)。

主责　[项目经理](./project-manager.md#aws-3-design)　·　[流程表第 275 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L275)

</details>
<details class="result-card" id="aws-l276">
<summary>设计评议决策日志　·　结果</summary>

**用途**　记录各项设计评审的结论和依据（Outcome · [decision log from design reviews](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md)）

- **工作依据与内容**　设计评议节奏已确定，会议记录采用统一格式。将评议作出的实质决定集中到同一处。
- **完成条件**　每项注明唯一编号、日期、负责人和背景，说明比较过的选项及采纳理由，链接受影响成果和后续行动。以统一日志为准，避免结论散落在各次纪要里。
- **使用与交接**　接任成员与后续阶段可以直接追溯设计选择的理由，区分讨论过程与已作决定。
- **加速路径**　可由更新后的架构决定记录覆盖。

**结果的判断范围**　要查明的是“评审取舍及责任人已明确并可查”。可核对日期、决定、选项及后果。单凭这一结果，尚不能认定“决定都已落实”。

主责　[项目经理](./project-manager.md#aws-3-design)　·　[流程表第 276 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L276)

</details>

## QA / Tester（1） {#p3-r10}

<details class="result-card" id="aws-l272">
<summary>与设计对应的测试设计　·　工作产物</summary>

**用途**　将设计判据转为可执行的测试设计（Artifact · [design-aligned test designs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md)）

- **工作依据与内容**　对照交互和接口规格、数据模型、可测试的接受条件、非功能要求及控制与测试对应表，结合现有自动化和流水线能力设计验证。注明优先级、风险等级、所需数据和环境。
- **完成条件**　覆盖设计中的全部流程、接口和非功能要求。逐项注明单元、集成、契约、端到端、性能、安全或无障碍等类型，确定是否自动化及所用工具，关联需求、设计与控制，写明退出条件和通过或失败阈值。
- **使用与交接**　开发将实现与测试配套安排，测试人员实施维护，架构师确认设计可验证，发布经理据此判断发布条件。
- **加速路径**　可直接把可测试的接受条件作为测试。

原卡列举的输入　[交互与界面设计规格](./design.md#aws-l260)、[接口规格](./design.md#aws-l254)、[数据模型](./design.md#aws-l253)、[可测试的接受条件](./define.md#aws-l175)、[非功能需求文档](./define.md#aws-l184)、[控制与测试覆盖关系](./define.md#aws-l188)。

主责　[质量与测试专业](./qa-tester.md#aws-3-design)　·　[流程表第 272 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L272)

</details>

[上一阶段 · Define](./define.md#roles-define)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Plan](./plan.md#roles-plan)
