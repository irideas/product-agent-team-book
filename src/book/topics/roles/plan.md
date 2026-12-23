# Plan 的专业主责 {#roles-plan}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Plan 阶段正文](../../development/plan.md#phase-plan)

确定资源、人员、工作依赖与实施条件，支持团队可靠开展开发活动。本阶段共 34 项成果。

把设计所需的人力、环境、权限和外部依赖落实到实际日程。环境名已列入计划，团队仍要确认能否使用相应身份取得数据并观察结果。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（6） {#p4-r1}

<details class="result-card" id="aws-l346">
<summary>收益计划获批　·　结果</summary>

**用途**　确认收益计划可作为后续跟踪依据（Outcome · [approved benefits plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-benefits-plan.md)）

- **工作依据与内容**　关键指标已定义，业务分析师已有收益计划草案，提请产品赞助人确认。
- **完成条件**　逐项列出收益指标、目标值、衡量频率和负责人，注明遥测、看板等依赖，记录赞助人对这份计划的批准。
- **使用与交接**　每项收益均有人负责并按约定周期衡量和复查。批准只确立衡量安排，实际收益仍待观察。
- **加速路径**　收益计划本身可省时，此项也可省。

**结果的判断范围**　要查明的是“后续观察与评价办法已获准”。可核对口径、责任人和决定。单凭这一结果，尚不能认定“预期收益已出现”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　[流程表第 346 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L346)

</details>
<details class="result-card" id="aws-l318">
<summary>资源承诺获批　·　结果</summary>

**用途**　确认所需资源获得承诺（Outcome · [approved resource commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md)）

- **工作依据与内容**　按人员与资源计划草案和架构师提出的技能需求，落实交付所需的人、环境和资金。
- **完成条件**　每个已配备角色均列明人员和到岗日期，写清环境与基础设施承诺、附条件资源的触发条件，留存产品赞助人对这份承诺的批准。
- **使用与交接**　团队据实名名单开始入组准备。名单不能证明成员已经能够独立工作。
- **加速路径**　必需。即使只有一个小组也要知道谁已承诺投入。

**结果的判断范围**　要查明的是“交付需要的资源已获承诺”。可核对投入对象、时段及承诺人。单凭这一结果，尚不能认定“每个成员已能独立履职”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　[流程表第 318 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L318)

</details>
<details class="result-card" id="aws-l321">
<summary>进度与预算基线承诺　·　结果</summary>

**用途**　确认进度与预算基线（Outcome · [baselined schedule & budget commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/baselined-schedule-budget-commitment.md)）

- **工作依据与内容**　进度草案已完成、估算可信且资源已确认。把关键路径和预算落实为共同采用的计划基准。
- **完成条件**　记录关键路径进度基线、含支出计划的预算基线、启动变更控制的阈值及处理办法，留存赞助人与项目经理对该版本的签认。
- **使用与交接**　周报将实际进展和开支与基线对比。滚动预测不能悄悄改掉比较基准。
- **加速路径**　可精简到承诺首轮迭代的时间窗口。

**结果的判断范围**　要查明的是“预算与里程碑已成为有效比较基准”。可核对获准的计划版本及变更权限。单凭这一结果，尚不能认定“未来一定按期完成”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　共同承担　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 321 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L321)

</details>
<details class="result-card" id="aws-l323">
<summary>升级处理规则　·　结果</summary>

**用途**　约定问题何时以及向谁升级（Outcome · [escalation policy](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/escalation-policy.md)）

- **工作依据与内容**　已有风险登记和治理安排，结合团队可承受的风险，约定遇到什么情况须请谁介入。
- **完成条件**　定义严重程度和相应响应时限，按角色说明升级路径，列明不必升级的可承受范围，留存产品赞助人的批准。
- **使用与交接**　团队知道何时应请赞助人介入，赞助人能辨认需本人处理的事项。
- **加速路径**　可用一段话说明何时联系谁。

**结果的判断范围**　要查明的是“升级规则获准且责任方知道如何使用”。可核对规则版本、响应时限与确认。单凭这一结果，尚不能认定“异常已被实际发现”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　[流程表第 323 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L323)

</details>
<details class="result-card" id="aws-l324">
<summary>内部启动公告　·　结果</summary>

**用途**　将开工、目标及安排同步给内部团队（Outcome · [internal kickoff announcement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/internal-kickoff-announcement.md)）

- **工作依据与内容**　资源和计划基线已获承诺，已有相关方沟通计划，向组织内有关团队说明工作正式启动。
- **完成条件**　说明要做什么及原因，列出团队、赞助人、产品负责人和核心分工，指明其他团队提出依赖的渠道，附赞助人签署。
- **使用与交接**　其他团队据此了解工作和联络方式，及时提出可能影响双方的依赖。
- **加速路径**　小组已达成共同理解时可省。

**结果的判断范围**　要查明的是“启动信息已发给相关方”。可核对正式公告、范围及实际传播。单凭这一结果，尚不能认定“团队已具备全部开工条件”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　[流程表第 324 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L324)

</details>
<details class="result-card" id="aws-l320">
<summary>项目组合优先次序决定　·　结果</summary>

**用途**　确定产品在组合中的优先级（Outcome · [portfolio priority decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/portfolio-priority-decision.md)）

- **工作依据与内容**　依赖和共享平台需求已经识别，架构师指出多个项目间的争用。由有权者权衡资源与次序。
- **完成条件**　逐项写明冲突、选定方案、对每项相关工作的影响和重新讨论的触发条件，记录产品赞助人的决定与日期。
- **使用与交接**　各项目据此协调计划，避免同时占用同一资源。调整优先级后仍须处理受影响的承诺。
- **加速路径**　不存在组合层面的争用时可省。

**结果的判断范围**　要查明的是“稀缺资源的优先次序已决定”。可核对受影响范围和分配依据。单凭这一结果，尚不能认定“资源已经到位”。

主责　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　共同承担　[架构师](./architect.md#aws-4-plan)　·　[流程表第 320 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L320)

</details>

## Product Owner（2） {#p4-r2}

<details class="result-card" id="aws-l326">
<summary>可承接的交付工作项　·　工作产物</summary>

**用途**　把工作项细化至可执行、可验收（Artifact · [delivery-ready work items](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md)）

- **工作依据与内容**　对优先事项结合可测试的接受条件、设计规格、交互原型、开发估算及技术前提，分解至可执行的故事或任务。
- **完成条件**　每项都有清楚标题、问题、可测试的接受条件、工程量估算以及上游工作、外部团队、数据和设计依赖。链接上级功能或大型需求及原要求，标明就绪条件签认状态。
- **使用与交接**　开发者据此承接实现，测试人员设计用例，项目经理据数量和规模排期，业务分析师追溯并澄清原意。
- **加速路径**　必需。每项都要能够实际着手。

主责　[产品负责人](./product-owner.md#aws-4-plan)　·　共同承担　[业务分析师](./business-analyst.md#aws-4-plan)　·　[流程表第 326 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L326)

</details>
<details class="result-card" id="aws-l325">
<summary>已排序待办事项　·　工作产物</summary>

**用途**　形成按价值、依赖和风险排序的待办（Artifact · [prioritized backlog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/prioritized-backlog.md)）

- **工作依据与内容**　从获准需求和最小可行产品范围出发，结合开发估算、技术准备事项、相关方意见和关键指标，按预期价值安排先后。
- **完成条件**　前列事项有价值理由，近期项有接受条件或链接，就绪项有工程估算。逐项显示依赖和支撑工作、已有承诺与日期、从初提到整理、就绪或在办的状态。
- **使用与交接**　开发者选取近期工作，项目经理编制迭代计划并跟踪功能，业务分析师维护需求追踪，相关方可区分排序与承诺。
- **加速路径**　必需。至少明确下一件要做的事。

主责　[产品负责人](./product-owner.md#aws-4-plan)　·　[流程表第 325 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L325)

</details>

## Business Analyst（2） {#p4-r3}

<details class="result-card" id="aws-l345">
<summary>收益实现计划　·　工作产物</summary>

**用途**　说明预期收益由谁、通过哪些行动实现，如何衡量（Artifact · [benefits plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/benefits-plan.md)）

- **工作依据与内容**　从获准的商业论证与投资回报模型、指标定义和采集安排出发，结合数据访问限制及相关方对成功的约定设计衡量办法。说明预计何时兑现收益，怎样识别由本项工作带来的变化。
- **完成条件**　逐项说明收益口径、基线、目标、归因办法、数据来源和负责人，明确复查周期、签认标准、未达预期的触发条件和重估商业论证的路径。
- **使用与交接**　赞助人批准并用于组合评议，产品负责人调整路线图，业务分析师在运行中跟踪，财务核对实际账务影响。
- **加速路径**　能直接根据关键指标遥测衡量收益时可省。

主责　[业务分析师](./business-analyst.md#aws-4-plan)　·　[流程表第 345 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L345)

</details>
<details class="result-card" id="aws-l347">
<summary>相关方沟通计划　·　工作产物</summary>

**用途**　规划利益相关方沟通对象和节奏（Artifact · [stakeholder comms plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/stakeholder-comms-plan.md)）

- **工作依据与内容**　按相关方分布和受影响群体，结合治理日程、收益指标、风险登记、变更与升级规则，设计沟通内容与时机。
- **完成条件**　逐类列出关注点、影响力、信息需要和沟通目标，指定渠道、格式与频率。每条沟通线有负责人和替补，写清改变频率或接收范围的触发条件，引用常规沟通模板。
- **使用与交接**　项目经理安排并记录执行，产品负责人和赞助人准备说明，业务分析师随范围和风险调整，销售、支持与市场人员了解接收方式。
- **加速路径**　相关方都在小组内时可省。

主责　[业务分析师](./business-analyst.md#aws-4-plan)　·　[流程表第 347 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L347)

</details>

## Architect（5） {#p4-r5}

<details class="result-card" id="aws-l327">
<summary>技术支撑待办事项　·　工作产物</summary>

**用途**　按依赖关系安排后续交付所需的准备工作（Artifact · [enabler backlog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/enabler-backlog.md)）

- **工作依据与内容**　按架构及决策、集成图、数据模型和非功能要求，对照技术债与开发受阻处，找出须先形成的能力。
- **完成条件**　逐项说明问题、目标能力和验收依据，可用开发效率或非功能指标。列明供应商、平台或其他支撑依赖及规模估算，说明先做能释放哪些功能，标出拖延会累积成本的事项。
- **使用与交接**　产品负责人协调功能与支撑工作的次序，开发及可靠性工程人员分别落实，项目经理预留时间与容量。
- **加速路径**　仅保留本次产品实际需要的支撑工作。

主责　[架构师](./architect.md#aws-4-plan)　·　共同承担　[开发人员](./developer.md#aws-4-plan)　·　[流程表第 327 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L327)

</details>
<details class="result-card" id="aws-l329">
<summary>功能开关计划　·　工作产物</summary>

**用途**　规划功能开关与启停策略（Artifact · [feature flag plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md)）

- **工作依据与内容**　结合部署回退手册、遥测维度、权限控制、现有开关工具及实验和试用范围，设计安全启停方式。区分发布、实验、运行和权限开关。
- **完成条件**　定义开关类型与命名、人群、比例、区域或租户等定向规则，规定创建、归属和清理时限。写清平台接入、开关服务故障时的默认行为及变更审计要求。
- **使用与交接**　开发按约定接入，发布经理控制开放与回退，可靠性工程人员监测开关服务，测试人员验证开、关和状态切换边界。
- **加速路径**　必需。试用阶段也要能安全关闭功能。

主责　[架构师](./architect.md#aws-4-plan)　·　共同承担　[开发人员](./developer.md#aws-4-plan)　·　[流程表第 329 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L329)

</details>
<details class="result-card" id="aws-l319">
<summary>技术技能需求　·　工作产物</summary>

**用途**　明确所需能力和缺口（Artifact · [skills requirement input](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md)）

- **工作依据与内容**　按获准的架构及决策、里程碑顺序、性能与安全可靠性目标，对照现有人员技能和外部承诺，推导各组件需要的专长。
- **完成条件**　逐项列出对应组件、人数、熟练程度（主导或参与）和到位时间。为缺口提出招聘、外包、培养或合作方案，标明跨团队争用和关键路径仅一人胜任的风险。
- **使用与交接**　赞助人据此批准资源和预算，项目经理安排投入与迭代，工程管理者和招聘人员落实调配与引进。
- **加速路径**　现有小组已具备所需技能时可省。

主责　[架构师](./architect.md#aws-4-plan)　·　[流程表第 319 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L319)

</details>
<details class="result-card" id="aws-l322">
<summary>技术里程碑计划　·　工作产物</summary>

**用途**　列清技术里程碑及判断条件（Artifact · [technical milestone plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/technical-milestone-plan.md)）

- **工作依据与内容**　结合获准架构、集成图、依赖、技术准备事项、组件估算及供应商承诺，与外部团队路线图对齐。
- **完成条件**　里程碑按依赖排序，逐一给出技术接受条件、外部对接日期、环境与网络及数据就绪要求。列入性能基准、负载和故障切换验证，在承诺锁定前安排高风险技术试探。
- **使用与交接**　项目经理排关键路径，开发负责人安排各轮技术工作，可靠性工程人员配合环境与流水线，赞助人据此了解进度基线。
- **加速路径**　可以各轮迭代本身作为里程碑。

主责　[架构师](./architect.md#aws-4-plan)　·　[流程表第 322 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L322)

</details>
<details class="result-card" id="aws-l328">
<summary>遥测计划　·　工作产物</summary>

**用途**　定义埋点与观测如何支持预期指标（Artifact · [telemetry plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/telemetry-plan.md)）

- **工作依据与内容**　根据上线后要回答的产品问题、关键指标和服务目标，结合数据模型、隐私评估、跨服务集成及日志安全要求规划采集。
- **完成条件**　事件目录列名称、属性、含义和看板、告警、计费等用途。逐流说明采样、留存、个人信息处理，写清链路追踪和关联标识、采集传送与存储结构、成本及增长估计。
- **使用与交接**　开发按目录埋点，可靠性工程人员接入数据和告警，业务分析师把指标对应到事件，测试人员核实实际发出情况。
- **加速路径**　必需。缺少遥测就无从评价试用结果。

主责　[架构师](./architect.md#aws-4-plan)　·　[流程表第 328 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L328)

</details>

## Security & Compliance（4） {#p4-r6}

<details class="result-card" id="aws-l342">
<summary>合规证据采集计划　·　工作产物</summary>

**用途**　规划采集哪些验收或合规证据（Artifact · [evidence collection plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/evidence-collection-plan.md)）

- **工作依据与内容**　对照适用法规、控制要求与审计方案，结合已建环境、流水线控制及现有治理和证据管理工具安排采集。
- **完成条件**　逐项指定证据内容、产生者、频率和源系统，按类型规定保存位置与期限。标出自动化情况及人工缺口处理办法，明确复查与签认安排、审计导出格式和负责人。
- **使用与交接**　开发与可靠性人员保留必要制品，内审核对控制，外审及客户取得成套证据，发布经理确认必需证据是否齐备。
- **加速路径**　受监管时必需，否则可省。

主责　[安全与合规专业](./security-compliance.md#aws-4-plan)　·　[流程表第 342 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L342)

</details>
<details class="result-card" id="aws-l343">
<summary>安全事件响应计划与手册　·　工作产物</summary>

**用途**　准备事件响应计划和操作步骤（Artifact · [IR plan & runbook](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/ir-plan-runbook.md)）

- **工作依据与内容**　根据威胁和法规、架构与数据分级、安全监测能力、运行事件处理方式及法务和沟通安排，制定分级响应办法。
- **完成条件**　说明各级判据、指挥与沟通、法务及管理层的值守通知顺序。各类事件都有操作步骤，列明监管通报时限和模板、证据保全与交接追踪方法、事后复盘和改进办法。
- **使用与交接**　安全和值守人员现场处置，可靠性人员协调技术响应，法务和沟通人员启动通知。样例由赞助人批准一级事件的对外沟通。
- **加速路径**　可用一页说明谁通知谁、到哪里查处置手册。

主责　[安全与合规专业](./security-compliance.md#aws-4-plan)　·　[流程表第 343 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L343)

</details>
<details class="result-card" id="aws-l341">
<summary>流水线安全控制　·　工作产物</summary>

**用途**　在流水线中布置安全控制（Artifact · [pipeline security controls](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/pipeline-security-controls.md)）

- **工作依据与内容**　针对可运行流水线，结合控制要求、适用法规、威胁模型、企业工具政策和证据计划配置安全检查。
- **完成条件**　各控制项追溯到原要求，注明规则、严重程度阈值、允许清单及合入前后或部署前的执行点。规定制品签名和来源证明、例外豁免与复查周期、审计证据留存路径。
- **使用与交接**　开发和可靠性人员按控制执行，发布经理据此判断能否推进，安全人员处理例外，审计人员查取证据。
- **加速路径**　必需。持续集成中应保留静态分析与软件成分分析。

主责　[安全与合规专业](./security-compliance.md#aws-4-plan)　·　[流程表第 341 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L341)

</details>
<details class="result-card" id="aws-l340">
<summary>安全测试计划　·　工作产物</summary>

**用途**　设计安全验证范围与方法（Artifact · [security test plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/security-test-plan.md)）

- **工作依据与内容**　以威胁模型、获准安全方案、法规和控制要求为依据，结合架构、数据分级、总体测试与流水线安排。
- **完成条件**　列出范围和排除项，注明静态、依赖、密钥、容器、动态及交互式扫描的执行点。逐种威胁给出滥用与异常路径，规定渗透测试范围、时机和复测、控制与用例对应关系、漏洞分级与修复时限。
- **使用与交接**　测试人员合并执行和报告，开发修复问题，发布经理依据安全退出条件判断，内审人员取得控制验证证据。
- **加速路径**　有适用法规或已有威胁模型时必需，其余可精简。

主责　[安全与合规专业](./security-compliance.md#aws-4-plan)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-4-plan)　·　[流程表第 340 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L340)

</details>

## Site Reliability Engineer（4） {#p4-r7}

<details class="result-card" id="aws-l351">
<summary>变更记录评议办法　·　工作产物</summary>

**用途**　规定如何审查变更日志（Artifact · [changelog review process](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/changelog-review-process.md)）

- **工作依据与内容**　结合流水线和安全控制、部署手册、发布频率和窗口、适用的组织变更政策及开关风险，规定不同变更怎样评议。
- **完成条件**　明确分类与分派规则，各类评议时限和最少评议人数、合入标准及自动约束、变更记录格式与自动采集办法、紧急处理及事后复查步骤，跟踪评议耗时和漏失率。
- **使用与交接**　开发者按此提交变更，发布经理编写说明，安全人员审计常规与紧急处理，值守人员据近期变更排查事件。
- **加速路径**　可简化为每个合入请求都安排评议人。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-4-plan)　·　[流程表第 351 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L351)

</details>
<details class="result-card" id="aws-l330">
<summary>已配置可用的环境　·　工作产物</summary>

**用途**　提供可以使用的相应工作环境（Artifact · [provisioned environments](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md)）

- **工作依据与内容**　按架构与集成关系、安全和数据分级、非功能要求、平台标准及成本基线，以基础设施代码搭建各环境并接入数据。
- **完成条件**　列全开发、持续集成、测试、预发布、生产及适用的沙箱或演示环境。逐处记录代码库与模块版本、网络、域名解析、身份权限、密钥和配置管理，装好观测、日志和告警，约定临时环境成本限制与自动回收。
- **使用与交接**　开发部署调试，测试人员执行验证，发布经理逐级推进，安全人员审计。预发布规模、数据或网络差异会影响负载测试结论。
- **加速路径**　必需。产品需要实际运行场所。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-4-plan)　·　[流程表第 330 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L330)

</details>
<details class="result-card" id="aws-l332">
<summary>服务水平目标　·　工作产物</summary>

**用途**　建立服务可靠性的量化目标（Artifact · [service-level objectives](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/service-level-objectives.md)）

- **工作依据与内容**　依据关键用户旅程与业务指标、性能和可用性要求、遥测方案、对客承诺及已有运行数据确定服务目标。
- **完成条件**　为每条关键旅程定义服务水平指标，逐项给出目标、时间窗和事件来源。写清错误预算及消耗政策、对外协议承诺与内部目标间的余量、报告和复查周期。
- **使用与交接**　开发依延迟和正确性要求实现，架构师核实可行性，发布经理和产品负责人按预算权衡发布风险、功能与可靠性投入。
- **加速路径**　可精简为一个可用性目标和一个错误率上限。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-4-plan)　·　共同承担　[产品负责人](./product-owner.md#aws-4-plan)　·　[流程表第 332 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L332)

</details>
<details class="result-card" id="aws-l331">
<summary>可运行的持续集成与交付流水线　·　工作产物</summary>

**用途**　建立可工作的持续集成和交付流水线（Artifact · [working CI/CD pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/working-ci-cd-pipeline.md)）

- **工作依据与内容**　针对备妥的环境和部署目标，结合流水线安全控制、测试计划、变更评议及开发反馈周期，配置自动化路径。
- **完成条件**　说明构建、单元和集成测试、静态与依赖扫描、制品发布和部署步骤。按分支和环境约定触发方式、覆盖率及漏洞与测试门槛，配置制品签名、软件物料清单与来源证明，明确跨环境推进、运行观测和故障平均恢复时间。
- **使用与交接**　开发从提交获得反馈，测试人员接入自动化套件，安全人员审计扫描与证据，发布经理据此执行发布。
- **加速路径**　必需。手工部署难以支撑持续交付。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-4-plan)　·　共同承担　[开发人员](./developer.md#aws-4-plan)　·　[流程表第 331 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L331)

</details>

## Project Manager（9） {#p4-r8}

<details class="result-card" id="aws-l335">
<summary>工作项分派与每日状态　·　工作产物</summary>

**用途**　让任务分工和每日状态可追踪（Artifact · [assigned workitems & daily status](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/assigned-workitems-daily-status.md)）

- **工作依据与内容**　依据迭代计划、可承接事项、成员时间表、已知阻碍和例会安排，每日更新分派与进展。跨角色转交或换负责人时附交接说明。
- **完成条件**　每个在办项只有一位直接负责人，标明未开始、进行中、受阻、评议中或完成，停留超期有提示。站会记录阻碍与求助，各项连接相关合入请求、设计和测试成果。
- **使用与交接**　开发和测试人员查看队列，产品负责人了解进度，工程管理者发现负载失衡和延期风险，项目经理汇总功能状态。
- **加速路径**　小组直接用站会和看板协调时可省去单独记录。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 335 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L335)

</details>
<details class="result-card" id="aws-l348">
<summary>按计划开展的沟通记录　·　工作产物</summary>

**用途**　按节奏执行约定沟通（Artifact · [executed comms per cadence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/executed-comms-per-cadence.md)）

- **工作依据与内容**　依据沟通计划和治理日程，汇集功能进展、周报、需披露的风险与依赖变化及产品负责人、赞助人和业务分析师的材料。
- **完成条件**　每次记录日期、对象、渠道、主题、材料链接和对应计划项。纪要留决定与跟进，集中保存演示稿和邮件快照，标出漏项、补救措施及相关反馈。
- **使用与交接**　业务分析师改进沟通，赞助人了解信息传达层次，审计人员追查披露日期，接任项目经理据此接续。
- **加速路径**　沟通计划可省时，此项也可省。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 348 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L348)

</details>
<details class="result-card" id="aws-l336">
<summary>功能与大型需求进度报告　·　工作产物</summary>

**用途**　报告功能或大型工作项（Epic）的交付进度（Artifact · [feature/epic status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-epic-status-report.md)）

- **工作依据与内容**　从迭代计划、分派及每日状态、待办事项、风险与依赖记录汇总进度，对照进度基线和技术里程碑。
- **完成条件**　逐项列负责人、目标迭代或里程碑，解释红黄绿状态，比较预测完成日与基线。说明首要风险和缓解办法、阻断依赖的负责人及预期到位时间、上期以来范围变化。
- **使用与交接**　产品负责人权衡范围和时间，赞助人向管理层说明情况，相关方据此答复客户，发布经理选择有把握交付的功能。
- **加速路径**　现场沟通和看板足以传递状态时可省。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 336 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L336)

</details>
<details class="result-card" id="aws-l350">
<summary>治理日程　·　工作产物</summary>

**用途**　安排治理活动与关键会议（Artifact · [governance calendar](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/governance-calendar.md)）

- **工作依据与内容**　按计划基线、迭代、相关方沟通、升级与变更程序，协调企业安全和架构评议节奏及发布窗口。
- **完成条件**　每类会议写明频率、时长、参加者、主持和决策权限、固定议程、预读材料及输入输出，显式标出准入和批准节点，说明日历同步与时区处理。
- **使用与交接**　各专业安排工作，赞助人知道何时须作决定，治理部门跟踪执行，新成员了解运作节奏。
- **加速路径**　只有小组自身的工作节奏时可省。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 350 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L350)

</details>
<details class="result-card" id="aws-l334">
<summary>迭代计划　·　工作产物</summary>

**用途**　编排当前迭代范围、依赖与责任（Artifact · [iteration plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/iteration-plan.md)）

- **工作依据与内容**　结合进度基线、技术里程碑、就绪和排序待办、实际资源与入组情况、依赖和估算，确定各轮投入与交付。
- **完成条件**　列明迭代日期、时长和例会，按角色或技能给出容量，标出功能、支撑事项和里程碑、演示对象与评议节奏、外部交接或集成日期及假期和容量风险。
- **使用与交接**　设计与开发据此承诺工作，产品负责人核对价值次序，项目经理跟踪基线偏差，相关方了解演示安排。
- **加速路径**　可只细排下一轮，粗排第二轮。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 334 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L334)

</details>
<details class="result-card" id="aws-l333">
<summary>成员完成入组准备　·　工作产物</summary>

**用途**　使团队具备按当前约定开工的条件（Artifact · [onboarded team](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md)）

- **工作依据与内容**　按技能需求和已批准资源，结合架构设计、开发环境、可用流水线及人事与技术支持安排，逐人落实工作条件。
- **完成条件**　名册列角色、到岗日期和投入比例。核实每人代码库、环境、工单、文档、通信与云权限，完成安全、隐私和业务培训，以首个检查通过的合入请求验证本地环境。记录上下游对接及兼职、离岗通知期等风险。
- **使用与交接**　赞助人与工程管理者据此判断实际投入能力，安全人员核实培训，发布及可靠性人员安排值守联系。
- **加速路径**　成员已熟悉业务和工具时可省。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 333 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L333)

</details>
<details class="result-card" id="aws-l349">
<summary>风险、假设、问题与依赖日志　·　工作产物</summary>

**用途**　维护风险、假设、问题及依赖（Artifact · [RAID log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/raid-log.md)）

- **工作依据与内容**　结合风险登记、依赖清单、相关方研讨、站会、跨团队同步及变更材料，区分潜在风险、待验证假设、已发生问题和依赖。
- **完成条件**　风险摘要回指登记册，假设列验证状态和负责人，问题列处置办法和预计解决时间，依赖列方向、对方、承诺日期与可信程度。每项保留变更历史，并关联决定、会议或成果。
- **使用与交接**　赞助人了解重要问题，架构和安全人员跟踪职责范围内事项，治理人员定期评议，接任项目经理据此交接。
- **加速路径**　可只保留风险登记册和未解决问题清单。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 349 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L349)

</details>
<details class="result-card" id="aws-l337">
<summary>资源投入时间表　·　工作产物</summary>

**用途**　排定资源和可用时段（Artifact · [resource schedule](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/resource-schedule.md)）

- **工作依据与内容**　对照资源承诺、技能需求、实际入组情况、迭代与进度基线，纳入休假记录及供应商和合作方约定。
- **完成条件**　矩阵列明每人每轮投入，合并共享专家在其他项目的预订与假期。注明新人与合同人员投入增减过程、技能缺口弥补办法和外部资源兑现日期。
- **使用与交接**　工程管理者查看负载，赞助人判断借调请求，发布与可靠性人员核实值守和上线窗口覆盖，项目经理更新预测。
- **加速路径**　小组专门投入本次产品时可省。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　[流程表第 337 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L337)

</details>
<details class="result-card" id="aws-l338">
<summary>风险登记册　·　工作产物</summary>

**用途**　登记风险、影响、责任和应对（Artifact · [risk register](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/risk-register.md)）

- **工作依据与内容**　从可行性分析、依赖、安全合规事项、同类经验、每日站会与跨团队沟通中识别风险。
- **完成条件**　每项说清成因、可能事件和后果，评估概率及影响，指定负责人、复查周期、缓解方案和升级条件。保留状态历史，适用时关联应急预算或进度余量。
- **使用与交接**　赞助人向管理层说明主要风险，架构师和可靠性人员处理技术风险，安全人员核对合规影响，项目经理纳入状态报告与变更管理。
- **加速路径**　可只列足以使工作失败的主要风险。

主责　[项目经理](./project-manager.md#aws-4-plan)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-4-plan)　·　[流程表第 338 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L338)

</details>

## QA / Tester（1） {#p4-r10}

<details class="result-card" id="aws-l339">
<summary>测试计划　·　工作产物</summary>

**用途**　规划验证范围、环境、数据与判据（Artifact · [test plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md)）

- **工作依据与内容**　以获准需求和可测试的接受条件为依据，对照非功能要求、服务目标、架构与集成图、控制措施与需求测试追踪关系安排覆盖。
- **完成条件**　说明范围、假设、排除项及全面、抽样、探索性测试的风险依据。为单元、集成、契约、端到端、性能、无障碍和安全测试明确分工，列出环境、用数和刷新安排、各类及整体验证的进入退出条件、自动化工具与报告方式。
- **使用与交接**　开发安排随实现进行的自动化测试，测试负责人组织验证，安全人员核实控制覆盖，发布经理按退出条件判断能否推进。
- **加速路径**　可用一页说明各层测什么，其余由测试驱动开发覆盖。

主责　[质量与测试专业](./qa-tester.md#aws-4-plan)　·　[流程表第 339 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L339)

</details>

## Release Manager（1） {#p4-r11}

<details class="result-card" id="aws-l344">
<summary>部署操作手册　·　工作产物</summary>

**用途**　说明上线步骤、检查和回退（Artifact · [deployment runbook](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md)）

- **工作依据与内容**　结合可用流水线与环境、服务目标和看板、功能开关、数据迁移与集成依赖、变更评议或批准程序安排发布。
- **完成条件**　部署前有准备清单和准入条件，每步列时点、负责人和预计耗时。明确小流量试放阈值、扩围标准、健康信号、暂停与回退触发条件，在预发布环境试过回退，覆盖内部和客户通知。
- **使用与交接**　发布经理统筹，可靠性值守人员执行并监测，开发参与处置，高风险发布暂停或不放行时征询产品负责人和赞助人。
- **加速路径**　必需。应能按同一做法重复部署。

主责　[发布经理](./release-manager.md#aws-4-plan)　·　共同承担　[站点可靠性工程师](./site-reliability-engineer.md#aws-4-plan)　·　[流程表第 344 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L344)

</details>

[上一阶段 · Design](./design.md#roles-design)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Build](./build.md#roles-build)
