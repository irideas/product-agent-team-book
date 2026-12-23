# Verify 的专业主责 {#roles-verify}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Verify 阶段正文](../../development/verify.md#phase-verify)

根据适用要求、预期用途和实际候选，形成验证与确认的专业结论，说明缺陷及剩余风险。本阶段共 29 项成果。

把需求追溯到受检版本、测试条件和业务结果。技术符合、业务用户能够完成任务、运行方能够接手，各自需要直接依据。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（5） {#p6-r1}

<details class="result-card" id="aws-l472">
<summary>面向开放的综合就绪评估　·　工作产物</summary>

**用途**　判断发布前的总体准备程度（Artifact · [launch-readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md)）

- **工作依据与内容**　汇合测试和安全评估、生产就绪评议签认、用户验收或试用签认、合规决定、性能与无障碍报告，以及项目经理的进展材料。
- **完成条件**　从功能、非功能要求、安全、运行、文档、市场推出和支持逐项量化状态并引证。列明已知问题、已接受风险、未结事项的负责人和期限，说明对首批人群和推广策略的把握，明确建议继续、调整或推迟。
- **使用与交接**　赞助人和治理机构据此权衡，产品负责人及发布经理确认计划，销售与市场协调对外安排。综合建议仍待有权者决定。
- **加速路径**　可用一页红黄绿分级说明各方面状态。

主责　[产品赞助人](./product-sponsor.md#aws-6-verify)　·　[流程表第 472 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472)

</details>
<details class="result-card" id="aws-l475">
<summary>已知问题与风险接受决定　·　结果</summary>

**用途**　确认已知问题和剩余风险可接受（Outcome · [approved known-issues & risk acceptance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md)）

- **工作依据与内容**　验证测试已完成，已有缺陷分类处置结果。逐项判断带着哪些已知问题开放、影响由谁接受。
- **完成条件**　列明每项严重程度、客户影响、已落实的绕行办法、沟通或监测措施以及计划修复时间。记录产品赞助人、产品负责人和安全合规方的接受决定。
- **使用与交接**　开放决策者明确残余风险，客户支持能应对具体问题。接受风险不表示缺陷已修。
- **加速路径**　必需。带已知问题开放仍需明确决定。

**结果的判断范围**　要查明的是“有权者已接受特定遗留风险及缓解办法”。可核对风险项、适用版本、补偿条件和批准。单凭这一结果，尚不能认定“缺陷已修复”。

主责　[产品赞助人](./product-sponsor.md#aws-6-verify)　·　共同承担　[产品负责人](./product-owner.md#aws-6-verify)、[安全与合规专业](./security-compliance.md#aws-6-verify)　·　[流程表第 475 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L475)

</details>
<details class="result-card" id="aws-l473">
<summary>首批开放人群获批　·　结果</summary>

**用途**　确认发布目标群体（Outcome · [approved launch cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md)）

- **工作依据与内容**　用户验收或试用结果支持开放，销售与客户支持已能服务这批对象。
- **完成条件**　写清首批人群与选择理由、扩展至下一批的条件、退出和回退方案，记录产品赞助人及产品负责人的批准。
- **使用与交接**　执行团队明确向谁开放、如何沟通。获批范围不能证明这些人已经获得访问。
- **加速路径**　可精简为明确列出试用用户。

**结果的判断范围**　要查明的是“初次开放对象和扩展条件已确定”。可核对对象范围、选择理由和退出办法。单凭这一结果，尚不能认定“已向该人群开放”。

主责　[产品赞助人](./product-sponsor.md#aws-6-verify)　·　共同承担　[产品负责人](./product-owner.md#aws-6-verify)　·　[流程表第 473 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L473)

</details>
<details class="result-card" id="aws-l474">
<summary>开放日期承诺　·　结果</summary>

**用途**　确认本次正式发布日期（Outcome · [committed launch date](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md)）

- **工作依据与内容**　综合就绪评估结果积极，运行就绪评议正在进行或已完成，协调各方确定正式开放窗口。
- **完成条件**　写明日期、时区、具体生效窗口、允许延期的条件和有权决定延期的人，记录产品赞助人与发布经理的承诺。
- **使用与交接**　所有开放当日安排据同一日期协调。日期承诺本身不能代替实际就绪或开放操作。
- **加速路径**　必需。用明确日期协调收尾。

**结果的判断范围**　要查明的是“有关各方承诺了发布时间”。可核对窗口和适用承诺。单凭这一结果，尚不能认定“已满足放行要求”。

主责　[产品赞助人](./product-sponsor.md#aws-6-verify)　·　共同承担　[发布经理](./release-manager.md#aws-6-verify)　·　[流程表第 474 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L474)

</details>
<details class="result-card" id="aws-l476">
<summary>面向市场和分析师的预先说明　·　结果</summary>

**用途**　提前向市场与分析师说明发布方向（Outcome · [warmed market & analyst briefings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md)）

- **工作依据与内容**　产品定位和发布说明已备，对外口径已获法务认可。按约定的公开时限提前沟通。
- **完成条件**　记录已听取说明的分析师、媒体和可供引用的客户名单，保留意见及据此作出的表述调整。确认赞助人和销售与市场人员在约定解禁条件下完成说明。
- **使用与交接**　市场团队可在开放当天接续已有沟通，提前说明不等于准许立即公开。
- **加速路径**　仅私下试用时可省。

**结果的判断范围**　要查明的是“相关外部人士已获事前说明”。可核对沟通对象、范围与记录。单凭这一结果，尚不能认定“已经公开发布”。

主责　[产品赞助人](./product-sponsor.md#aws-6-verify)　·　共同承担　[销售与市场专业](./sales-marketing.md#aws-6-verify)　·　[流程表第 476 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L476)

</details>

## Business Analyst（2） {#p6-r3}

<details class="result-card" id="aws-l494">
<summary>收益衡量就绪报告　·　工作产物</summary>

**用途**　评估是否具备实现可衡量收益的条件（Artifact · [benefits-readiness report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md)）

- **工作依据与内容**　依据已获准收益计划、关键指标定义和遥测验证结果，结合采集管道安排、已有开放前基线及数据负责人约定，判断投用后能否衡量。
- **完成条件**　逐项标记指标接入、基线采集和复查安排，附指标事件发出证据和开放前基线值。与财务和指定数据负责人确认归因方法，说明缺口、补救及运行期复查节奏。
- **使用与交接**　赞助人在开放前确认，项目经理收尾协调，业务分析师在运行阶段继续执行，财务核对归因和口径。尚不能据此宣称收益已经实现。
- **加速路径**　运行阶段可直接实时衡量收益时可省报告。

主责　[业务分析师](./business-analyst.md#aws-6-verify)　·　[流程表第 494 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L494)

</details>
<details class="result-card" id="aws-l491">
<summary>用户验收组织与结果　·　工作产物</summary>

**用途**　组织用户验收并留下检验结论（Artifact · [UAT coordination & results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md)）

- **工作依据与内容**　已有参与人员、预发布环境和数据，依可测试条件与追踪关系、收益计划和关键指标、支持流程组织用户执行任务。
- **完成条件**　明确范围和名单，将场景关联到收益及指标。保留各场次过程、观察和问题，记录哪些纳入范围、哪些排除及运行团队需要调整的流程，按参与群体列出签认状态。
- **使用与交接**　验收或试用签认使用实测结果，产品负责人决定范围，支持、市场和文档人员从用户困惑处改进说明。
- **加速路径**　试用用户可自行开展时，可省单独协调记录。

主责　[业务分析师](./business-analyst.md#aws-6-verify)　·　[流程表第 491 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L491)

</details>

## UI/UX Designer（1） {#p6-r4}

<details class="result-card" id="aws-l477">
<summary>界面视觉质量报告　·　工作产物</summary>

**用途**　核对实现画面与视觉要求（Artifact · [visual QA report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md)）

- **工作依据与内容**　在已确认的预发布环境中，对照视觉稿、设计规格、交互原型、设计系统样式参数及无障碍发现，检查实际界面。
- **完成条件**　逐屏或逐组件列预期、实际、严重程度和证据，注明加载、出错、空内容等状态及响应式断点。记录颜色、间距等偏差，检查动效与交互还原度，适用时检查本地化及文案长度，列整改事项和负责人。
- **使用与交接**　开发修复，发布经理把关阻断项，产品负责人决定接受或推迟处理其他偏差，设计者可据此识别常见问题。
- **加速路径**　工具型、纯接口或仅内部使用的产品可省此报告。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-6-verify)　·　[流程表第 477 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L477)

</details>

## Architect（2） {#p6-r5}

<details class="result-card" id="aws-l497">
<summary>架构风险报告　·　工作产物</summary>

**用途**　说明架构未决风险与影响（Artifact · [architectural risk report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md)）

- **工作依据与内容**　综合架构验证、性能和韧性测试、构建期偏差、事件响应计划、技术支撑待办与技术债，识别剩余风险。
- **完成条件**　逐项说明情境，对影响范围与概率评分。记录缓解办法、应急预案、观察条件及对应告警，列出开放后整改待办和对外部团队或供应商的依赖。
- **使用与交接**　赞助人据此判断是否接受风险，可靠性人员更新监测与手册，产品负责人在后续迭代安排整改。
- **加速路径**　风险登记册已包含这些风险时可省独立报告。

主责　[架构师](./architect.md#aws-6-verify)　·　[流程表第 497 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L497)

</details>
<details class="result-card" id="aws-l496">
<summary>架构验证报告　·　工作产物</summary>

**用途**　以证据评估实现是否满足架构约定（Artifact · [architecture validation report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md)）

- **工作依据与内容**　对照架构、集成图和架构决定，结合构建期偏差、预发布实况、性能、韧性、安全和遥测验证证据，判断实际实现。
- **完成条件**　逐组件记录与架构的符合情况，按集成图核实对接点。用实测支持性能、规模、可用性和安全结论，确认数据模型及结构，列出偏离架构决定之处、风险接受状态和开放前必须整改的事项。
- **使用与交接**　生产就绪评议与综合开放评估采用报告，架构同行了解整体状况，开发落实整改。
- **加速路径**　小组自行开展架构评议时可省独立报告。

主责　[架构师](./architect.md#aws-6-verify)　·　[流程表第 496 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L496)

</details>

## Security & Compliance（2） {#p6-r6}

<details class="result-card" id="aws-l478">
<summary>安全测试报告　·　工作产物</summary>

**用途**　记录安全验证结果和剩余风险（Artifact · [security test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md)）

- **工作依据与内容**　在经确认的预发布环境中，依据安全测试计划、威胁模型、控制要求、构建期扫描结果和适用法规执行测试。
- **完成条件**　说明范围、方法和日期。逐项列严重程度、通用漏洞评分或自定评分及可利用性证据，交代威胁覆盖与对应要求的控制验证结果，注明已修、已接受或推迟，附修复后复测结果。
- **使用与交接**　开发落实修复，发布经理按严重程度检查退出标准，赞助人据此判断风险，审计人员核实开放前安全验证。
- **加速路径**　面向外部或涉及敏感数据时必需，其余可使用平台扫描。

主责　[安全与合规专业](./security-compliance.md#aws-6-verify)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　[流程表第 478 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L478)

</details>
<details class="result-card" id="aws-l483">
<summary>合规放行或暂缓决定　·　结果</summary>

**用途**　裁定合规条件是否允许发布（Outcome · [compliance go/no-go](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md)）

- **工作依据与内容**　已按计划采集合规证据，安全测试及审计证据齐备。针对适用控制作出合规判断。
- **完成条件**　明确决定并引用对应控制项与证据，列明尚未完成的合规行动的负责人和期限，记录安全合规方签署或暂不签署的意见。
- **使用与交接**　合规人员可向审计人员提供正式记录。合规放行仅回答其职责范围内的问题。
- **加速路径**　受监管时必需，否则可省。

**结果的判断范围**　要查明的是“合规方已明确签认或拒绝签认”。可核对审查对象、依据、限制和决定。单凭这一结果，尚不能认定“整体发布获准”。

主责　[安全与合规专业](./security-compliance.md#aws-6-verify)　·　[流程表第 483 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L483)

</details>

## Site Reliability Engineer（3） {#p6-r7}

<details class="result-card" id="aws-l479">
<summary>韧性测试结果　·　工作产物</summary>

**用途**　记录系统面对故障时的试验结果（Artifact · [resilience test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md)）

- **工作依据与内容**　在接近生产且已确认的环境中，依据架构、集成图、服务目标、灾难恢复承诺、威胁模型和运行部署手册选择故障场景。
- **完成条件**　场景逐项对应架构失效方式。保留故障前、中、后的观测信号，核实自动降级与告警，将实际恢复耗时与目标比较。记录缺陷整改状态及剩余风险的负责人和缓解办法。
- **使用与交接**　生产就绪评议采用这些结果，发布经理把关阻断项，架构师修订失效假设，赞助人判断剩余风险。
- **加速路径**　可选择一个代表最坏情况的故障注入或负载场景。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-6-verify)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　[流程表第 479 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L479)

</details>
<details class="result-card" id="aws-l495">
<summary>经验证的关键指标遥测　·　工作产物</summary>

**用途**　核实指标观测能反映预期行为（Artifact · [verified KPI telemetry](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md)）

- **工作依据与内容**　以遥测计划、指标定义和收益重点为准，在预发布环境测试已埋点的代码，对照数据模型与隐私分级要求。
- **完成条件**　逐指标比较预期和观测到的事件结构。核实发出、采集、转换、存储全过程及采样、留存和个人信息处理。在代表性负载下检查数据量与成本是否合理，记录缺陷及整改状态。
- **使用与交接**　业务分析师判断能否据此制作看板和衡量收益，生产就绪评议使用遥测证据，架构师核实负载下的采集能力。
- **加速路径**　必需。首轮产品评价依赖实际采集的数据。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-6-verify)　·　共同承担　[开发人员](./developer.md#aws-6-verify)　·　[流程表第 495 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L495)

</details>
<details class="result-card" id="aws-l481">
<summary>生产就绪评议签认　·　结果</summary>

**用途**　确认生产准备评审结果（Outcome · [PRR sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)）

- **工作依据与内容**　已核实预发布部署并进行故障注入或韧性测试，服务水平目标与操作手册已备。
- **完成条件**　记录评议清单结果及未结行动，确认服务目标、手册、值守和可观测性，核实回退与故障应对准备，留存可靠性工程人员、发布经理和架构师的签认。
- **使用与交接**　服务正式开放时，运行人员能够立即承担运行责任。该判断聚焦运行准备。
- **加速路径**　可精简为可靠性工程人员和架构师对手册的确认。

**结果的判断范围**　要查明的是“生产运行准备已有专业签认”。可核对就绪意见、恢复办法和遗留事项。单凭这一结果，尚不能认定“实际接管完成”。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-6-verify)　·　共同承担　[架构师](./architect.md#aws-6-verify)、[发布经理](./release-manager.md#aws-6-verify)　·　[流程表第 481 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L481)

</details>

## Project Manager（3） {#p6-r8}

<details class="result-card" id="aws-l500">
<summary>缺陷状态与分类处置安排　·　工作产物</summary>

**用途**　维持缺陷状态与分流节奏（Artifact · [defect status & triage cadence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md)）

- **工作依据与内容**　基于测试分级规则、验收缺陷、回归结果、漏洞处置、就绪评估和变更升级规则，安排缺陷的持续处理。
- **完成条件**　明确分类会议频率和主持，定义严重程度与升级规则。按角色规定立即修复、延期或接受的决定权，按严重程度规定时限。跟踪流入量、关闭率和积压时长，明确哪些已知问题可带入开放及其条件。
- **使用与交接**　开发和测试共同处理，发布经理从队列变化判断准备情况，产品负责人协调范围，安全合规人员按相容规则处理漏洞。
- **加速路径**　可共用一块缺陷看板。

主责　[项目经理](./project-manager.md#aws-6-verify)　·　[流程表第 500 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L500)

</details>
<details class="result-card" id="aws-l499">
<summary>开放准备进展材料　·　工作产物</summary>

**用途**　汇总发布准备证据、风险及未决事项（Artifact · [launch-readiness status pack](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md)）

- **工作依据与内容**　按验证执行计划汇集测试就绪评估、安全与性能报告、生产评议和合规决定、用户验收签认、缺陷处置与回归结果。
- **完成条件**　分功能、性能、安全、运行、文档、市场和支持标示红黄绿状态。列各项签认负责人及日期、主要缺陷与风险负责人、决策时间及预期成果，明确本轮需各角色提供什么、总体建议和对开放日期的把握。
- **使用与交接**　赞助人据此向管理层汇报，各专业了解相互阻碍，发布经理跟踪能否承诺窗口，相邻项目经理协调影响。
- **加速路径**　没有相应治理受众时可省。

主责　[项目经理](./project-manager.md#aws-6-verify)　·　[流程表第 499 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L499)

</details>
<details class="result-card" id="aws-l498">
<summary>验证执行计划　·　工作产物</summary>

**用途**　组织验证顺序、责任和进入条件（Artifact · [verify execution plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md)）

- **工作依据与内容**　把测试与安全测试计划、非功能要求、进度基线和迭代安排落实到可用的验证环境，纳入外部依赖。
- **完成条件**　排定功能、性能、安全、用户验收、无障碍和韧性测试，明确环境分配及争用处理、修复窗口和复测轮次。排入就绪评估、生产评议、合规决定、是否放行与日期决定的时间点，列各项责任人及升级路径。
- **使用与交接**　各专业照此执行，发布经理协调开放窗口，赞助人了解决定前的依赖，业务分析师安排用户验收。
- **加速路径**　可用一张按时间列明测试内容的清单。

主责　[项目经理](./project-manager.md#aws-6-verify)　·　[流程表第 498 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L498)

</details>

## Developer（1） {#p6-r9}

<details class="result-card" id="aws-l480">
<summary>迁移手册演练结果　·　工作产物</summary>

**用途**　验证迁移步骤与恢复安排是否可用（Artifact · [migration runbook validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md)）

- **工作依据与内容**　依据部署手册、迁移计划、数据模型及集成关系，在已确认的预发布环境使用代表性数据，按变更控制要求开展带监测的演练。
- **完成条件**　记录演练范围和数据集特征，逐步留执行日志和耗时。附正确性核验查询及结果，说明回退演练、性能和资源用量，列出生产迁移前必须修订的步骤。
- **使用与交接**　可靠性工程人员安排正式迁移，发布经理确认演练是否成功，架构师复核数据形态与规模假设，测试人员核查迁移后的功能。
- **加速路径**　涉及数据迁移时必需，否则可省。

主责　[开发人员](./developer.md#aws-6-verify)　·　共同承担　[站点可靠性工程师](./site-reliability-engineer.md#aws-6-verify)　·　[流程表第 480 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L480)

</details>

## QA / Tester（6） {#p6-r10}

<details class="result-card" id="aws-l486">
<summary>无障碍审查报告　·　工作产物</summary>

**用途**　记录无障碍审计覆盖和发现（Artifact · [accessibility audit report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md)）

- **工作依据与内容**　在已确认的预发布环境中，根据适用法规、设计期无障碍报告、设计规格和视觉稿检查实际功能。
- **完成条件**　写清范围和符合目标，如 WCAG 2.2 AA。逐项注明严重程度、对应成功准则、责任人和整改状态。列出实际测试的读屏软件与设备、纯键盘和缩放使用结果、遗留差距和无障碍声明草案。
- **使用与交接**　设计与开发分别修复设计和代码问题，发布经理按严重程度核对退出条件，法务和合规人员核实声明依据。
- **加速路径**　公开可访问时必需，其他场景可按适用要求推迟。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　共同承担　[界面与用户体验设计师](./ui-ux-designer.md#aws-6-verify)　·　[流程表第 486 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L486)

</details>
<details class="result-card" id="aws-l485">
<summary>性能测试报告　·　工作产物</summary>

**用途**　报告性能测试目标及实测结果（Artifact · [performance test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md)）

- **工作依据与内容**　在规模接近生产的已确认环境，结合非功能要求、服务目标、监测、预期流量、测试计划和脚本施加负载。
- **完成条件**　解释从生产流量预测推导负载模型的过程，按关键旅程报告延迟分位数，给出吞吐与饱和曲线。记录到达极限时的失效方式，比较实测与目标，注明各瓶颈的整改状态。
- **使用与交接**　架构师验证容量假设，可靠性人员校准扩缩容和告警，发布经理判断是否满足要求，赞助人权衡风险。
- **加速路径**　可集中验证能否承受首批人群的实际负载。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　共同承担　[架构师](./architect.md#aws-6-verify)、[站点可靠性工程师](./site-reliability-engineer.md#aws-6-verify)　·　[流程表第 485 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L485)

</details>
<details class="result-card" id="aws-l482">
<summary>功能就绪评估　·　工作产物</summary>

**用途**　形成跨专业准备度判断（Artifact · [readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md)）

- **工作依据与内容**　对照测试计划、需求与控制覆盖关系，汇总回归、性能、无障碍和安全结果、用户验收缺陷处置及自动化套件状态。
- **完成条件**　按现有测试结果逐项判断功能能否交付，报告覆盖和通过率，按严重度列未结缺陷、状态和责任人。说明需求覆盖完成度、空白、剩余风险和修复后复测情况，明确建议就绪、有条件就绪或未就绪。
- **使用与交接**　综合评估和用户验收签认采用此依据，产品负责人取舍未就绪功能，发布经理确定发布组合。
- **加速路径**　可用完成定义清单加测试方同意推进的意见。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　共同承担　[安全与合规专业](./security-compliance.md#aws-6-verify)　·　[流程表第 482 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L482)

</details>
<details class="result-card" id="aws-l487">
<summary>回归测试结果　·　工作产物</summary>

**用途**　记录回归检验结果与未覆盖范围（Artifact · [regression test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)）

- **工作依据与内容**　在经确认且接近生产的预发布环境中，针对确切发布候选运行完整回归套件。依据测试计划、需求覆盖表和用户验收后的修复补查相关风险。只测改动部分不满足本卡要求。
- **完成条件**　记录构建标识，分领域报告通过、失败及趋势。本轮引入的回归有负责人和状态，不稳定用例有隔离决定。逐项证实接受条件均被触及，附日志、截图或追踪证据。
- **使用与交接**　测试人员汇入就绪评估，开发者处理新增回归，产品负责人了解各功能情况，发布经理判断回归稳定性。覆盖到不代表已通过。
- **加速路径**　必需。测试套件须通过。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　[流程表第 487 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L487)

</details>
<details class="result-card" id="aws-l493">
<summary>已分类处置的用户验收缺陷　·　工作产物</summary>

**用途**　分流用户验收发现的缺陷（Artifact · [triaged UAT defects](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md)）

- **工作依据与内容**　依据用户验收结果和测试分级规则，结合漏洞处置、集成测试中的重复项及产品负责人的范围取舍判断优先级。
- **完成条件**　每项列现象、步骤、环境、严重度、可复现情况和证据。说明修复、推迟、接受或不修的决定及理由，范围内事项有负责人和目标修复日，已修项有复测状态，延期项链接待办。
- **使用与交接**　开发修复，发布经理参考严重度分布，产品负责人权衡范围。价值受影响时业务分析师更新收益和假设记录。
- **加速路径**　可只保留标明优先次序的未结缺陷清单。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　共同承担　[开发人员](./developer.md#aws-6-verify)　·　[流程表第 493 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L493)

</details>
<details class="result-card" id="aws-l484">
<summary>用户验收或试用签认　·　结果</summary>

**用途**　确认用户验收或测试发布的结论（Outcome · [UAT/beta sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md)）

- **工作依据与内容**　已招募用户并完成参与准备，实际开展开放前验证。将用户验收或试用观察与接受条件逐项比较。
- **完成条件**　按条件记录结果，区分缺陷已修复、推迟处理或作为已知问题接受，保留有权的测试方与产品负责人签认。
- **使用与交接**　产品赞助人据真实用户证据决定首批范围与风险。智能体可以整理证据和准备材料，不能据此取得签认权。
- **加速路径**　可由有权的产品负责人确认试用结果。

**结果的判断范围**　要查明的是“用户验收或试用有了指定签认”。可核对适用条件、试用结果、遗留问题和签认。单凭这一结果，尚不能认定“所有用户均能使用”。

主责　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　共同承担　[产品负责人](./product-owner.md#aws-6-verify)　·　[流程表第 484 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L484)

</details>

## Release Manager（2） {#p6-r11}

<details class="result-card" id="aws-l489">
<summary>稳定的构建部署流水线　·　工作产物</summary>

**用途**　确认构建及部署流水线达到稳定要求（Artifact · [stable build/deploy pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md)）

- **工作依据与内容**　在计划阶段建成的流水线上，结合变更评议、安全控制、预发布实况、部署手册与迁移演练，检验可重复交付能力。
- **完成条件**　报告近期成功率、平均耗时及异常。确认推进条件能取得安全、回归和生产就绪证据，端到端演练回退并计时，证明候选可重复构建。保留事件和修复摘要，列明开放窗口负责人及值守安排。
- **使用与交接**　生产就绪评议据此判断，开放当天可靠性人员使用同一流水线并在生产验证，架构师核实连续变更下的供应链控制。
- **加速路径**　必需。首次开放也需要可重复部署。

主责　[发布经理](./release-manager.md#aws-6-verify)　·　[流程表第 489 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L489)

</details>
<details class="result-card" id="aws-l488">
<summary>经确认的预发布环境　·　工作产物</summary>

**用途**　确认预发布环境与检验需要相符（Artifact · [validated staging environment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md)）

- **工作依据与内容**　依既有环境和稳定的构建部署流水线，按集成图、测试数据方案及迁移演练结果实际部署候选。
- **完成条件**　记下构建标识和相对生产目标的配置差异，逐个接通并验证集成端点。记录冒烟测试结果和代表性数据装载情况，确认监测、告警已启动且到达正确渠道。
- **使用与交接**　测试人员执行验证，可靠性人员核实告警链路，安全人员开展渗透和动态测试，相关方在此进行用户验收。
- **加速路径**　必需。正式投产前要实际部署候选。

主责　[发布经理](./release-manager.md#aws-6-verify)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　[流程表第 488 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L488)

</details>

## Technical Writer（1） {#p6-r12}

<details class="result-card" id="aws-l490">
<summary>实测核对过的文档　·　工作产物</summary>

**用途**　核实产品文档准确、齐备且同版（Artifact · [verified docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md)）

- **工作依据与内容**　带着功能文档、用户指南、接口参考和发布说明草稿，在预发布环境按说明操作，对照设计规格核实界面用语。
- **完成条件**　逐份注明评议状态，附截图、步骤和观察结果。列出错误文字、走不通的操作和过期引用，记录产品内提示与报错文案的核对结果、适用的本地化进度及各缺陷整改办法和负责人。
- **使用与交接**　文档状态进入综合就绪评估，客户支持更新知识库，市场人员准备演示和材料，开发处理走读中发现的产品问题。
- **加速路径**　可精简为一份项目说明和简短用户提示。

主责　[技术写作者](./technical-writer.md#aws-6-verify)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-6-verify)　·　[流程表第 490 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L490)

</details>

## Customer Support / Success（1） {#p6-r14}

<details class="result-card" id="aws-l492">
<summary>已招募的用户验收群体　·　工作产物</summary>

**用途**　招募适合用户验收的参与群体（Artifact · [recruited UAT cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md)）

- **工作依据与内容**　按赞助人和产品负责人认可的招募方向，结合画像、受影响群体、支持安排、法务认可的参与条款及销售与市场协调招募。
- **完成条件**　名册体现细分群体与画像构成，签妥试用、保密和数据处理协议。逐人登记访问与资源开通，附培训、文档、频道邀请等准备证据，说明参与预期、问题升级渠道和支持覆盖。
- **使用与交接**　业务分析师组织验收，客户支持负责试用期间的问题，销售与市场联系可能提供反馈的客户，产品负责人结合群体构成权衡意见。
- **加速路径**　参与人群已明确时可省招募环节。

主责　[客户支持与客户成功专业](./customer-support.md#aws-6-verify)　·　共同承担　[销售与市场专业](./sales-marketing.md#aws-6-verify)　·　[流程表第 492 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L492)

</details>

[上一阶段 · Build](./build.md#roles-build)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Launch](./launch.md#roles-launch)
