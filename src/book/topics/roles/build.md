# Build 的专业主责 {#roles-build}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Build 阶段正文](../../development/build.md#phase-build)

落实方案、形成可运行增量及其工程证据，供后续专业判断。本阶段共 37 项成果。

从可重现的构建和配置追到实际可用的增量。区分实现符合质量条件、接受决定已经形成与用户已经取得服务。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（6） {#p5-r1}

<details class="result-card" id="aws-l392">
<summary>管理层进展简报　·　工作产物</summary>

**用途**　向管理层同步决定和风险（Artifact · [executive status update](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md)）

- **工作依据与内容**　综合周报或双周报、功能进度、风险和依赖、预算消耗、范围变更决定及商业论证复核信号。预告下一期的主要工作。
- **完成条件**　首句说明按计划、有风险或已偏离及原因。对照承诺基线和关键里程碑说明进展，列出首要的两到三项风险和缓解行动，点明所需决定或协调支持及上期以来重大的范围、预算和时间变化。
- **使用与交接**　董事会及管理层据此统筹项目组合，其他赞助人协调影响，财务核对投入授权，项目管理部门汇总进展。
- **加速路径**　没有相应管理层受众时可省。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　[流程表第 392 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392)

</details>
<details class="result-card" id="aws-l397">
<summary>治理决策简报　·　工作产物</summary>

**用途**　将需治理的情况及决定整理成简报（Artifact · [governance briefing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md)）

- **工作依据与内容**　结合管理层进展、商业论证复核、预算与功能进展、风险和依赖、设计合作方及潜在商机信号提出建议。说明对组合内其他投入的影响及改变预期的竞争信息。
- **完成条件**　说明投入方向、时机与预期结果，列出已达和有风险的里程碑及原因，对比支出和承诺。每项重大风险都明确谁有权决定、请求什么，写明建议与待决事项。
- **使用与交接**　董事会或指导委员会作组合决策，财务监督投入，其他赞助人协调重叠工作，项目管理部门记录实际决定。
- **加速路径**　没有相应治理会议时可省。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　[流程表第 397 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L397)

</details>
<details class="result-card" id="aws-l395">
<summary>商业论证复核或重估　·　结果</summary>

**用途**　复核原商业依据或重置投资假设（Outcome · [business-case reconfirmation or reset](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md)）

- **工作依据与内容**　假设和收益跟踪记录已更新，实际成本和工期可见。将最新情况与定义阶段的原假设逐条对照。
- **完成条件**　保留逐条比较结果，重估时更新收益预测，明确决定继续、调整范围或向上提请处理。
- **使用与交接**　团队据此执行仍有效的原计划或明确修订的计划，不再沿用已失效的假设。
- **加速路径**　回顾时可用一句话记录原前提是否仍成立。

**结果的判断范围**　要查明的是“原论证继续适用或已明确调整”。可核对复核依据、适用版本和决定。单凭这一结果，尚不能认定“其他范围变化也已获准”。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　共同承担　[业务分析师](./business-analyst.md#aws-5-build)　·　[流程表第 395 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L395)

</details>
<details class="result-card" id="aws-l396">
<summary>设计合作方承诺　·　结果</summary>

**用途**　确认设计合作方承诺（Outcome · [committed design partners](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md)）

- **工作依据与内容**　赞助人或销售与市场人员已开始接洽，产品成熟度足以演示或试用。向各合作方确认参与意愿和条件。
- **完成条件**　逐一列明合作方及投入程度，说明参与试用、提供客户背书或联合开发的范围，记录对方期望的回报。
- **使用与交接**　进入验证阶段后，可据实名名单招募用户验收或试用参与者，仍须确认实际参加情况。
- **加速路径**　没有外部设计合作方时可省。

**结果的判断范围**　要查明的是“早期参与者已承诺参加”。可核对参与对象和所承诺的范围。单凭这一结果，尚不能认定“用户验收已通过”。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　共同承担　[销售与市场专业](./sales-marketing.md#aws-5-build)　·　[流程表第 396 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L396)

</details>
<details class="result-card" id="aws-l394">
<summary>范围变更决定　·　结果</summary>

**用途**　确定范围变更是否批准（Outcome · [scope-change decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md)）

- **工作依据与内容**　计划阶段确定的变更程序正在执行，业务分析师已就每项变更分析影响。由有权者决定是否调整范围。
- **完成条件**　每项请求都链接影响分析和决定，清楚标注调整后的边界，逐项记录向受影响各方通报的情况。
- **使用与交接**　团队可按明确修订的范围实施，避免实际开发内容在无人决定的情况下偏离原范围。
- **加速路径**　可由有权的产品负责人决定，在待办事项中留存结论。

**结果的判断范围**　要查明的是“本次范围处置、有效边界及影响方已明确”。可核对变更分析、决定和通知记录。单凭这一结果，尚不能认定“产品已按新范围交付”。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　共同承担　[产品负责人](./product-owner.md#aws-5-build)　·　[流程表第 394 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L394)

</details>
<details class="result-card" id="aws-l393">
<summary>外部依赖得到疏通　·　结果</summary>

**用途**　提供下游继续工作所缺的条件（Outcome · [unblocked dependencies](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md)）

- **工作依据与内容**　依赖清单已更新，升级规则已生效。找到外部等待的具体阻碍，协调有能力解决的一方处理。
- **完成条件**　逐项记录依赖、阻碍、实际解除者和对方后续承诺，能追溯决定人及日期。外部等待对工程进展的限制未超过升级规则规定的时限。
- **使用与交接**　工程团队据此恢复受阻工作。已发出升级请求仍须与阻碍实际解除区分。
- **加速路径**　必需。仍须解决妨碍推进的依赖。

**结果的判断范围**　要查明的是“所指外部依赖已解除”。可核对依赖方确认和可继续的依据。单凭这一结果，尚不能认定“所有外部风险消失”。

主责　[产品赞助人](./product-sponsor.md#aws-5-build)　·　共同承担　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 393 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L393)

</details>

## Product Owner（1） {#p5-r2}

<details class="result-card" id="aws-l398">
<summary>增量接受决定　·　结果</summary>

**用途**　记录经评议获接受的增量及适用范围（Outcome · [accepted increments](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)）

- **工作依据与内容**　原卡以增量满足完成定义、接受条件可测试且已满足作为进入评议的前提。AWS样例中，产品负责人和项目经理共同开展增量评议和正式接受，项目经理组织评议节奏，产品负责人作出相应产品选择。实际项目中接受者及必要同意条件依具体委托和权源确定。
- **完成条件**　评议记录对接受项逐项列日期与评议人，拒收项写明理由和回到待办的路径，附相关方演示记录或链接。增量的完成条件与本批评议记录的完整条件分别成立。
- **使用与交接**　仅接受项计入已完成范围，拒收项退回待办。通过测试本身不能替代接受决定。
- **加速路径**　必需。须有人确认本轮最小可行产品已达到约定范围。

**结果的判断范围**　要查明的是“逐项查明哪些增量经检查已获接受”。可核对被接受项、退回项、版本及确认人。单凭这一结果，尚不能认定“完整候选已经获准上线”。

主责　[产品负责人](./product-owner.md#aws-5-build)　·　共同承担　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 398 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L398)

</details>

## Business Analyst（3） {#p5-r3}

<details class="result-card" id="aws-l414">
<summary>假设与收益跟踪记录　·　工作产物</summary>

**用途**　跟踪实现过程的假设及已观察收益（Artifact · [assumptions & benefits-tracking log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md)）

- **工作依据与内容**　对照获准收益计划与回报模型，把集成测试、初步遥测、市场和客户信息、技术可行性及范围决定带回原假设。列明开放前仍须验证的假设。
- **完成条件**　逐条标记仍成立、依据减弱或已失效，每次变动引用触发证据。说明受威胁收益及幅度，对减弱或失效项提出行动建议，需要重定收益基线时按要求保留签认。
- **使用与交接**　赞助人启动商业论证复核，产品负责人调整待办，架构师重估影响成本收益的选择，治理会议据此讨论。
- **加速路径**　可用一份简表列出哪些假设成立、哪些已失效。

主责　[业务分析师](./business-analyst.md#aws-5-build)　·　[流程表第 414 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L414)

</details>
<details class="result-card" id="aws-l413">
<summary>变更影响报告　·　工作产物</summary>

**用途**　记录变更对工作和受众的影响（Artifact · [change impact report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md)）

- **工作依据与内容**　对照获准需求和追踪关系，结合技术影响、安全控制、隐私评估、相关方沟通及收益计划，分析变更后果。说明测试覆盖范围须怎样调整。
- **完成条件**　说明请求人和变更内容，分类列出新增、修改或废止的需求及追踪影响，点明受影响的下游系统、流程和团队。比较批准与推迟各自的收益和风险，书面说明建议理由。
- **使用与交接**　产品负责人和赞助人据此取舍，项目经理纳入变更材料，架构与安全人员处理专业影响，测试人员调整计划和覆盖。
- **加速路径**　变化限于本产品自身代码库时可省。

主责　[业务分析师](./business-analyst.md#aws-5-build)　·　[流程表第 413 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L413)

</details>
<details class="result-card" id="aws-l412">
<summary>澄清后的需求　·　工作产物</summary>

**用途**　将澄清后需求交给设计、实现和验证（Artifact · [clarified requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md)）

- **工作依据与内容**　从开发和测试人员提出的问题回查获准需求、接受条件、设计与接口规格，结合产品负责人的优先取舍，范围受影响时征询有关各方。
- **完成条件**　逐项记录日期、提问者、新的需求文字或接受条件、理由和批准者，注明须更新的测试与须通知的对象，连接原工作项和修订后的需求。
- **使用与交接**　开发与测试按新条件工作，产品负责人确认范围影响，维护者更新追踪关系，审计人员可查变更依据。
- **加速路径**　可在讨论串中答复，从工作项链接到该答复。

主责　[业务分析师](./business-analyst.md#aws-5-build)　·　[流程表第 412 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L412)

</details>

## Architect（6） {#p5-r5}

<details class="result-card" id="aws-l416">
<summary>架构进展报告　·　工作产物</summary>

**用途**　报告架构实现状态及偏离（Artifact · [architecture status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md)）

- **工作依据与内容**　对照技术里程碑和集成关系，汇总符合性发现、架构决定修订、集成测试和性能趋势、已解阻碍及设计讨论。说明供应商及平台依赖是否正常。
- **完成条件**　列里程碑进展与预测日期，以实测值说明性能、规模和可用性趋势。逐项写明相对获准架构的重大偏差和风险缓解状态，每项待决问题都指明具体赞助人、产品负责人或治理决策者。
- **使用与交接**　项目经理纳入周报，赞助人向管理层说明，其他架构师汇总技术情况，架构评议机构据此判断。
- **加速路径**　架构由小组内部自行演进时可省。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 416 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L416)

</details>
<details class="result-card" id="aws-l420">
<summary>架构符合性发现　·　工作产物</summary>

**用途**　记录实现对相关规范的符合与偏差（Artifact · [conformance findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md)）

- **工作依据与内容**　将架构和最新决定与已评议代码、合入历史、依赖图、集成测试、性能数据及设计指导记录对照。按领域或团队观察偏差趋势。
- **完成条件**　每项指出组件或位置、涉及的非功能要求或模式，分为阻断、重大或轻微，说明根因。整改计划列负责人和目标日期，接受风险时注明理由与到期日。
- **使用与交接**　开发整改，架构师修订决定或支撑待办，产品负责人按偏差成本排序，发布经理阻止未经处理的高风险偏差进入发布。
- **加速路径**　小组对所遵循的架构本身负责时可省独立记录。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 420 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L420)

</details>
<details class="result-card" id="aws-l419">
<summary>设计指导讨论记录　·　工作产物</summary>

**用途**　就设计实施中的疑问提供指导（Artifact · [design guidance sessions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md)）

- **工作依据与内容**　针对在写代码、近期合入请求和开发者疑问，查阅架构决定、技术影响、阻碍及支撑待办，共同商定实现方向。归纳多次讨论中反复出现的困难。
- **完成条件**　逐次记录主题、参加者、决定和理由，链接草图、原型或征求意见稿。列出需修订的架构记录、支撑项或通用做法，保留待扩大讨论的问题，关联受影响工作项。
- **使用与交接**　开发按约定实现，其他成员从记录中学习，架构师识别需正式决定或培训的问题，同行据条件复用。
- **加速路径**　可把决定记在架构决定记录或工作项中。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 419 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L419)

</details>
<details class="result-card" id="aws-l418">
<summary>技术影响分析　·　工作产物</summary>

**用途**　分析变更的技术影响和受影响边界（Artifact · [technical impact analysis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md)）

- **工作依据与内容**　从业务变更影响出发，结合架构及决定、集成图、技术里程碑、外部依赖与承诺、已有偏差，分析需要改变的技术条件。评定技术风险等级。
- **完成条件**　列明受影响组件和服务，估计性能、规模、可用性与安全影响的幅度，指出其他团队接口或契约变化及需复议的架构决定。工程估算涵盖次序扰动和缓解方案。
- **使用与交接**　项目经理汇入变更材料，赞助人与产品负责人决定取舍，开发负责人安排获准工作，安全人员判断是否需补偿控制。
- **加速路径**　可写在设计指导意见中，无须独立成文。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 418 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L418)

</details>
<details class="result-card" id="aws-l421">
<summary>已更新的架构决定记录　·　工作产物</summary>

**用途**　更新已作出的架构决定记录（Artifact · [updated ADRs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md)）

- **工作依据与内容**　从设计评议、指导讨论、符合性发现与技术影响出发，结合架构和集成关系，复查被测试或生产反馈动摇的决定。关联相关决定和替代旧决定的新记录。
- **完成条件**　每份记录有标题、状态和日期，说明何种背景迫使团队选择、比较过哪些方案及其取舍、采用方案的正负后果，列出作者和批准者。
- **使用与交接**　开发者查阅约束，其他架构师评议并酌情复用，产品负责人了解工期与能力影响，维护者可以追溯选择理由。
- **加速路径**　必需。架构选择改变时要保留演变理由。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 421 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L421)

</details>
<details class="result-card" id="aws-l417">
<summary>技术阻碍得到解决　·　结果</summary>

**用途**　记录技术阻塞如何解除（Outcome · [resolved technical blockers](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md)）

- **工作依据与内容**　工程团队能公开提出阻碍，架构师能在开发期间及时介入，与受影响团队共同解决具体问题。
- **完成条件**　逐项说明受影响团队和解决办法，链接由此修订的架构决定，记录发现的可复用做法。
- **使用与交接**　以工程人员实际获得帮助、能够继续工作为信号。只增加一道架构评议未必解除阻碍。
- **加速路径**　必需。实际阻碍仍须处理。

**结果的判断范围**　要查明的是“指明的技术障碍已排除”。可核对问题、解决依据和受影响者复查。单凭这一结果，尚不能认定“整体交付条件满足”。

主责　[架构师](./architect.md#aws-5-build)　·　[流程表第 417 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L417)

</details>

## Security & Compliance（2） {#p5-r6}

<details class="result-card" id="aws-l401">
<summary>漏洞处置清单　·　工作产物</summary>

**用途**　按风险分流并安排漏洞处置（Artifact · [triaged vulnerabilities](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md)）

- **工作依据与内容**　对照扫描报告、威胁及实际利用条件、开发与架构人员的修复估算、法定补丁时限和已修代码，逐项决定如何处理。曾结案又重开的事项保留重开历史。
- **完成条件**　逐项记录修复、抑制或接受风险的决定及决定人，列严重度、责任人、应修日期、实际等待时长与逾期标记，链接修复请求或豁免记录。按严重度汇总数量和按时处理情况。
- **使用与交接**　开发按清单修复，发布经理判断能否推进，需要风险批准时向赞助人报告，审计人员核对实际处置过程。
- **加速路径**　必需。即使推迟处理，也须明确由谁决定并承担后果。

主责　[安全与合规专业](./security-compliance.md#aws-5-build)　·　[流程表第 401 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L401)

</details>
<details class="result-card" id="aws-l400">
<summary>漏洞扫描报告　·　工作产物</summary>

**用途**　记录漏洞扫描发现及关联版本（Artifact · [vulnerability scan report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md)）

- **工作依据与内容**　在已配置安全控制的流水线上扫描，结合威胁模型、已评议的代码信息、依赖与软件物料清单和安全团队意见校准结果。对已接受风险列明决定和到期时间。
- **完成条件**　每条发现列工具、严重度、可信度和负责组件或团队。区分新增、已解决和久未处理的数量趋势，记录误报处置、抑制理由及超过修复时限的项目。
- **使用与交接**　开发者接收修复事项，安全人员据此分类处置，发布经理核对修复时限，审计人员了解覆盖和跟进情况。
- **加速路径**　必需。保留自动扫描。

主责　[安全与合规专业](./security-compliance.md#aws-5-build)　·　共同承担　[开发人员](./developer.md#aws-5-build)　·　[流程表第 400 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L400)

</details>

## Site Reliability Engineer（1） {#p5-r7}

<details class="result-card" id="aws-l428">
<summary>经过评议的变更记录　·　工作产物</summary>

**用途**　复核本次变更日志及范围（Artifact · [reviewed change log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md)）

- **工作依据与内容**　根据主干合入历史及对应请求、流水线结果、开关状态、架构进展和偏差，依约定评议办法汇总上次以来的变化。有跨分支移植或选取个别提交时，记录去向。
- **完成条件**　按服务或组件分组，每项分为常规、较高风险或紧急。说明新告警、迁移、开关调整及新增依赖，标出须修订部署手册或向相关方和客户通知的事项。
- **使用与交接**　发布经理整理发行说明，值守人员排查近期改动，安全人员审查控制影响，支持与文档人员准备用户说明。
- **加速路径**　可由合入请求评议覆盖。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-5-build)　·　[流程表第 428 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L428)

</details>

## Project Manager（7） {#p5-r8}

<details class="result-card" id="aws-l426">
<summary>预算消耗报告　·　工作产物</summary>

**用途**　报告实际消耗与预算偏差（Artifact · [budget burn report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md)）

- **工作依据与内容**　以预算基线和最新资源计划为准，核对财务实数、云账单、供应商发票、变更决定和外部工作说明及投入承诺。说明正在处理的预算变更申请。
- **完成条件**　分项将累计开支与计划比较，预测完成时总开支并说明可信度，书面解释重大偏差。分列已下采购单等承诺与已收发票等实际情况，更新储备动用额。
- **使用与交接**　赞助人向管理层说明，财务核对授权和应计额，产品负责人权衡范围与开支，采购人员调整外部承诺。
- **加速路径**　没有独立预算科目时可省。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 426 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L426)

</details>
<details class="result-card" id="aws-l423">
<summary>变更决策材料　·　工作产物</summary>

**用途**　把范围变更的依据和影响整理供决策（Artifact · [change control package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md)）

- **工作依据与内容**　汇集业务与技术影响、进度基线、预算消耗、风险依赖和功能状态，涉及控制时补入安全要求，依沟通计划安排决定后的通知。评估风险变化和安全合规影响。
- **完成条件**　概述请求及提出者，附两类影响分析，分别说明进度、费用、范围差额及估计可信度。建议至少配一个备选方案，作出决定后填明结果、决定人及日期。
- **使用与交接**　赞助人和产品负责人取舍，架构与安全人员确认影响，财务调整支出授权，项目经理更新基线及下游计划。
- **加速路径**　变更由产品负责人在授权内直接决定时可省这套材料。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 423 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L423)

</details>
<details class="result-card" id="aws-l425">
<summary>跨团队协调纪要　·　工作产物</summary>

**用途**　记录跨团队依赖及协调事项（Artifact · [cross-team sync notes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md)）

- **工作依据与内容**　对照依赖与集成关系、风险日志、功能进度、技术里程碑及对方时间表和公开承诺，核实双方能兑现的安排。列出需升级处理的问题。
- **完成条件**　记录会议日期、参加者和议题。每项承诺有承担方、日期和可信程度，决定列出考虑过的替代方案，行动项有责任人和期限，标记应回填日志的依赖变化。
- **使用与交接**　其他团队先确认或提出异议，项目经理更新依赖及进度，架构师与开发者履行技术承诺，产品负责人判断延期对范围的影响。
- **加速路径**　仅一个小组且无跨组协调需要时可省。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 425 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L425)

</details>
<details class="result-card" id="aws-l427">
<summary>供应商交付管理记录　·　工作产物</summary>

**用途**　跟踪供应商交件及接收条件（Artifact · [managed vendor deliverables](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md)）

- **工作依据与内容**　依据工作说明和总协议，汇集采购、预算、选型、风险日志以及供应商安全合规评估，跟踪各项交付。关注双方合作关系恶化的信号。
- **完成条件**　每家供应商关联工作说明和主要联系人。逐里程碑列承诺、最新预测和实际日期，记录接受状态与签认证据，关联发票和采购单状态，更新升级历史和可用的合同救济。
- **使用与交接**　项目经理判断何时升级或更换供应商，赞助人必要时介入，架构和安全人员核实技术条件，采购与财务处理商务后果。
- **加速路径**　不涉及供应商时可省。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 427 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L427)

</details>
<details class="result-card" id="aws-l399">
<summary>过程改进行动　·　工作产物</summary>

**用途**　将反馈落实为流程改进动作（Artifact · [process improvement actions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md)）

- **工作依据与内容**　综合迭代回顾、跨团队同步、风险与依赖日志、预算和交付速度变化及团队访谈或调查反馈，挑选可实施的改进。标出须跨团队协调的行动。
- **完成条件**　逐项注明观察或回顾来源、负责人、目标日期、成功信号、当前状态和上次评议后的变化。试验中的事项写明测量对象，结束的事项记录实际结果。
- **使用与交接**　团队执行改进，工程管理者提供必要投入，产品负责人了解交付受阻原因，业务分析师整理可复用经验。
- **加速路径**　回顾本身已直接推动改进时可省单独成果。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 399 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L399)

</details>
<details class="result-card" id="aws-l424">
<summary>更新后的风险、假设、问题与依赖日志　·　工作产物</summary>

**用途**　更新风险、假设、问题及依赖（Artifact · [updated RAID log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md)）

- **工作依据与内容**　沿用计划阶段日志，吸收站会和跨团队沟通、架构与安全发现、事件信号、范围决定和外部依赖变化。关联变更决策材料和风险登记册。
- **完成条件**　本轮更新项说明状态变化与证据，新项列负责人、触发条件和缓解办法，结束项记实际结果。标出停留过久的事项，汇总未结、逾期和久滞数量。
- **使用与交接**　赞助人评议重点，架构与安全人员处理各自事项，治理部门定期复查，相邻项目经理协调跨项目依赖。
- **加速路径**　沿用精简日志即可。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 424 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L424)

</details>
<details class="result-card" id="aws-l422">
<summary>项目周报或双周报　·　工作产物</summary>

**用途**　按周或双周报告进展和卡点（Artifact · [weekly/biweekly status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md)）

- **工作依据与内容**　汇总功能状态、风险与依赖、预算消耗、架构进展及安全与合规意见，对照迭代计划和实际分派。概述各项功能状态及正在处理的范围变更。
- **完成条件**　用一句话解释总体红黄绿状态，按基线列里程碑进展，说明首要三到五项风险和问题的处理进度、预算及消耗。每项求助明确决策人。
- **使用与交接**　赞助人据此整理管理层简报，产品负责人对照待办顺序判断交付状况，治理部门与相邻项目经理协调影响。
- **加速路径**　看板和演示已传达进度时可省。

主责　[项目经理](./project-manager.md#aws-5-build)　·　[流程表第 422 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L422)

</details>

## Developer（9） {#p5-r9}

<details class="result-card" id="aws-l404">
<summary>功能代码　·　工作产物</summary>

**用途**　形成符合约定的功能实现（Artifact · [feature code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md)）

- **工作依据与内容**　依据设计与接口规格、架构决策和技术支撑事项，参照代码库已有做法，按接受条件与测试、遥测和开关计划实现功能。按需更新代码内说明、架构决定和接口文档。
- **完成条件**　生产代码满足接受条件，配套单元和集成测试。数据结构迁移和高风险配置变更受开关控制，遥测及结构化日志符合计划，提交或合入请求回指原工作项。
- **使用与交接**　评议者审查正确性、可维护性和非功能要求，测试人员观察实际行为，可靠性人员负责运行，后续开发者调试和扩展。
- **加速路径**　必需。可用的软件产品须有实际实现。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 404 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L404)

</details>
<details class="result-card" id="aws-l409">
<summary>自动生成的接口参考文档　·　工作产物</summary>

**用途**　随接口实现生成相应文档（Artifact · [generated API docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md)）

- **工作依据与内容**　以设计阶段的接口规格为依据，结合实际代码注释、文档构建工具、命名和示例规则及接口治理要求生成参考资料。
- **完成条件**　每个公开端点或操作都有条目，请求与响应结构附示例，说明认证要求和错误模型，需要时注明版本与弃用状态。每次提交对应的文档制品均发布到文档站。
- **使用与交接**　内外部开发者调用接口，技术写作者补充叙述，测试人员据结构做契约和模糊测试，市场人员向技术客户说明能力。
- **加速路径**　接口少时可仅生成现有端点的说明。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 409 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L409)

</details>
<details class="result-card" id="aws-l403">
<summary>已实现工作项　·　工作产物</summary>

**用途**　实现并交验已承诺的工作项（Artifact · [implemented workitems](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md)）

- **工作依据与内容**　从可承接工作项和澄清后的需求出发，按设计及接口规格实现，结合自动化测试、测试计划、代码评议和完成定义逐项收尾。统计周期、等待评议时长和返工率。
- **完成条件**　每个关闭项都能找到提交、合入请求和测试。偏离原接受条件有理由，逐项完成检查，记录必要的测试或文档交接，把实施中派生的工作另列新项。
- **使用与交接**　测试人员接手验证，产品负责人在迭代评议中决定是否接受，项目经理汇总进度，发布经理组合发布内容。
- **加速路径**　必需。这些工作项共同构成产品。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 403 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L403)

</details>
<details class="result-card" id="aws-l408">
<summary>已接入观测的代码　·　工作产物</summary>

**用途**　在实现中加入可观察的度量或日志（Artifact · [instrumented code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md)）

- **工作依据与内容**　按遥测目录、服务目标和关键指标定义、数据模型与分级要求，使用平台日志和追踪库，遵循关联标识约定。按需配置采样。
- **完成条件**　关键事件有结构化日志，指标已注册并按正确标签与维度发出，跨服务调用和关键操作有追踪区段。个人信息处理符合政策，用测试核对关键信号结构。
- **使用与交接**　可靠性人员配置看板与告警，业务分析师计算指标，客户支持排查问题，验证阶段再核实实际发出的信号。
- **加速路径**　必需。缺少使用信号，首轮难以检验产品假设。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 408 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L408)

</details>
<details class="result-card" id="aws-l407">
<summary>代码规范与静态分析报告　·　工作产物</summary>

**用途**　记录静态检查及偏差（Artifact · [lint/static-analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md)）

- **工作依据与内容**　在流水线上采用约定的风格、格式、类型检查与合入规则，结合架构和接口规格及本地开发工具执行检查。标明各规则是否支持自动修复。
- **完成条件**　每条发现列文件、严重程度和规则编号。对照上次运行区分新增与存量，说明每项抑制理由，记录规则版本和项目调整，报告警告密度及变化趋势。
- **使用与交接**　开发者合入前修复，架构师关注新增架构违规，技术负责人按趋势调整规则，评议者据此判断基础质量。
- **加速路径**　可直接采用持续集成产生的静态分析结果。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 407 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L407)

</details>
<details class="result-card" id="aws-l406">
<summary>已合入主干的代码　·　工作产物</summary>

**用途**　在参照示例的主干上集成已审代码（Artifact · [merged code in main branch](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md)）

- **工作依据与内容**　代码经过评议，流水线可用，已取得静态分析与漏洞扫描结果。按变更规则合入，未完成功能按计划用开关隔离。为合入产生意外影响预备撤销办法。
- **完成条件**　提交信息符合工具可识别的约定，流水线显示测试、扫描和制品签名成功，变更记录关联原工作项，保留分支保护所要求的评议与检查证据，合入产生标签或构建制品。
- **使用与交接**　发布与可靠性人员从主干向各环境推进，测试人员使用主干制品，开发者基于当前主干继续工作，审计工具追踪变更。
- **加速路径**　必需。产品以主干中的实现为准。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 406 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L406)

</details>
<details class="result-card" id="aws-l402">
<summary>最小可行产品　·　工作产物</summary>

**用途**　形成可验证价值的最小产品（Artifact · [MVP](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)）

- **工作依据与内容**　在该AWS样例中，MVP是产品的首轮迭代。以首轮范围、结果假设和关键指标为依据，按可供实现的设计资料组织优先事项，使首批功能连成一条端到端用户路径。配套核心路径的自动化测试与集成结果，说明首轮包含、排除和接下来拟做的内容。
- **完成条件**　范围内每项必需能力均已贯通。真实用户可在非开发者本机的环境中独立完成核心任务，遥测能提供首轮学习所需信号。列明已知局限，标记可供后续比较的版本。
- **使用与交接**　产品负责人接受首轮并安排后续，测试和设计人员验证真实条件下的行为与可用性，业务分析师对照结果假设，赞助人复核投入依据。
- **加速路径**　必需。这正是加速路径要交付的产品。

原卡列举的输入　[最小可行产品范围](./define.md#aws-l172)、[预期结果假设](./discover.md#aws-l121)、[关键绩效指标定义](./define.md#aws-l171)、[供实施使用的设计资料](./design.md#aws-l266)、[已排序待办事项](./plan.md#aws-l325)。

主责　[开发人员](./developer.md#aws-5-build)　·　[流程表第 402 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L402)

</details>
<details class="result-card" id="aws-l415">
<summary>需求问题记录　·　工作产物</summary>

**用途**　跟踪待澄清的需求问题及其结论（Artifact · [requirements questions log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md)）

- **工作依据与内容**　依据接受条件、工作项、设计和接口规格及既往澄清决定，整理站会等场合暴露的疑问。若工作暂按某项假设继续，明确写出该假设。
- **完成条件**　各条列问题、情境、是否阻断、提出者、日期和预期答复者。区分待答、讨论中、已答和关闭，链接涉及的工作项、设计或需求，解决后指向具体澄清结论。
- **使用与交接**　业务分析师组织澄清，产品负责人决定优先级与范围，项目经理从等待时长发现阻碍，测试人员修订用例。
- **加速路径**　可直接使用工作项或共享频道的讨论串。

主责　[开发人员](./developer.md#aws-5-build)　·　共同承担　[质量与测试专业](./qa-tester.md#aws-5-build)　·　[流程表第 415 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L415)

</details>
<details class="result-card" id="aws-l405">
<summary>已评议代码　·　工作产物</summary>

**用途**　完成代码审查并记录处置（Artifact · [reviewed code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md)）

- **工作依据与内容**　依据变更评议与合入规则，对照功能代码、测试、安全方案、架构决策、符合性发现和静态分析结果开展同行评议。附测试覆盖情况及适用的补偿性批准记录。
- **完成条件**　每条意见已处理或写明延期理由，有该类变更所要求的批准证据。按风险或分级需要保留安全评议结论，范围外事项关联后续工作，合入决定列出批准者。
- **使用与交接**　作者落实意见并合入，安全人员核实敏感变更，架构师识别反复出现的偏差，后续维护者可查当时考虑。
- **加速路径**　必需。每项改动都要有另一人评议。

主责　[开发人员](./developer.md#aws-5-build)　·　共同承担　[安全与合规专业](./security-compliance.md#aws-5-build)　·　[流程表第 405 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L405)

</details>

## QA / Tester（2） {#p5-r10}

<details class="result-card" id="aws-l410">
<summary>自动化测试套件　·　工作产物</summary>

**用途**　形成可重复运行的自动化测试（Artifact · [automated test suite](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md)）

- **工作依据与内容**　依据测试计划和可测试的接受条件，结合功能代码、接口与界面规格、安全扫描安排及流水线阶段和耗时预算组织测试。备妥测试固定数据并列出环境前提。
- **完成条件**　按层级与风险领域分组，每个文件或包有负责人。不稳定测试已识别并隔离跟踪，逐套和逐阶段规定运行时间预算，用测试与需求对应表追溯接受条件覆盖情况。
- **使用与交接**　开发者在本地和合入前取得反馈，发布经理据通过情况判断推进，集成结果汇总运行记录，测试负责人跟踪覆盖率与不稳定性。
- **加速路径**　必需。后续改动需要回归保护。

主责　[质量与测试专业](./qa-tester.md#aws-5-build)　·　[流程表第 410 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L410)

</details>
<details class="result-card" id="aws-l411">
<summary>集成测试结果　·　工作产物</summary>

**用途**　记录实际集成组合、测试结果与失败证据（Artifact · [integration test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)）

- **工作依据与内容**　按集成关系、接口规格和测试计划，使用实际环境和流水线对功能代码执行自动化套件，借助遥测定位间歇性失败。跟踪通过率和集成回归的平均修复时间。
- **完成条件**　每次运行标明环境与构建，各套件保留通过和失败数量历史。按根因汇集失败，附日志和追踪证据，标出不稳定用例及隔离状态。
- **使用与交接**　开发修复回归和不稳定问题，测试负责人核对集成点覆盖，发布经理判断稳定性，可靠性人员关注可能影响生产的信号。
- **加速路径**　必需。产品实际使用的集成点要能工作。

主责　[质量与测试专业](./qa-tester.md#aws-5-build)　·　共同承担　[开发人员](./developer.md#aws-5-build)　·　[流程表第 411 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L411)

</details>

[上一阶段 · Plan](./plan.md#roles-plan)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Verify](./verify.md#roles-verify)
