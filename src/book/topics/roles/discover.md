# Discover 的专业主责 {#roles-discover}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Discover 阶段正文](../../development/discover.md#phase-discover)

识别值得投入的产品机会，形成问题与价值证据，并为后续产品定义提供依据。本阶段共 21 项成果。

先核实问题和受影响的人，再把收益假设、机会成本和主要风险交给有权决定投入的人。问题确实存在，仍可能不值得立项。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（3） {#p1-r1}

<details class="result-card" id="aws-l137">
<summary>战略契合说明　·　工作产物</summary>

**用途**　说明机会怎样服务组织战略（Artifact · [strategic alignment statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/strategic-alignment-statement.md)）

- **工作依据与内容**　结合组织战略和分层目标、产品组合路线图与资金分配、架构师对平台的评估、商业论证和机会规模，估算对组合指标的贡献。
- **完成条件**　明确对应哪项战略重点或目标与关键结果、属于哪一项组合投入。写清为此放弃什么，与邻近工作的关系是促进、中性还是冲突，以及哪些战略或市场变化会触发重评。
- **使用与交接**　管理层据此协调支持，架构师权衡非功能要求和自研采购，项目经理处理扩大范围的要求。
- **加速路径**　无需与其他项目竞争组合资金时可省。

原卡列举的输入　[商业论证](./discover.md#aws-l122)、[机会规模估算](./discover.md#aws-l127)。

主责　[产品赞助人](./product-sponsor.md#aws-1-discover)　·　共同承担　[架构师](./architect.md#aws-1-discover)　·　[流程表第 137 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L137)

</details>
<details class="result-card" id="aws-l138">
<summary>获批预算与投入承诺　·　结果</summary>

**用途**　确认资金及投资资源承诺（Outcome · [approved budget & investment commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md)）

- **工作依据与内容**　商业论证已量化预期回报，可行性说明已指出主要成本，回报测算依据能获得财务方信任。
- **完成条件**　确认并告知人员、设施和外部开支的初步安排。记录获准的运营及资本支出上限、各角色在各阶段的人员分配、资金可支持的期限，以及需要再次批准的偏差阈值或里程碑。
- **使用与交接**　在获准范围内可以发起招聘与采购。实际到岗、采购完成仍需分别确认。
- **加速路径**　即使承诺金额为零也须明确记录。

**结果的判断范围**　要查明的是“初始投入额度已得到承诺并告知相关方”。可核对授权范围、额度及通知。单凭这一结果，尚不能认定“费用已经发生”。

主责　[产品赞助人](./product-sponsor.md#aws-1-discover)　·　[流程表第 138 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L138)

</details>
<details class="result-card" id="aws-l139">
<summary>发现阶段的去留决定　·　结果</summary>

**用途**　判断是否结束机会研究并进入定义（Outcome · [Discover exit decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md)）

- **工作依据与内容**　汇齐本阶段适用的愿景、商业论证、回报和可行性分析、问题与用户证据、市场竞品价格资料、监管与数据提示，领导层已达成共识，资金投入已有明确或附条件承诺。
- **完成条件**　由产品赞助人决定是否值得投入详细定义。记录继续、否决或暂缓的决定及具体依据。继续时列出转入定义阶段需处理的风险、附带条件及负责人，否决或暂缓则写明下一周期如何处置。
- **使用与交接**　按决定启动定义工作或回到机会清单。作出有效的暂缓或否决决定，同样可以完成本阶段判断。
- **加速路径**　样例允许省去正式评审程序，但须明确作出继续建设的决定。下游仍进入 Define，继续投入的决定不授权跳过需求与设计工作或直接上线。

**结果的判断范围**　要查明的是“已决定继续定义、延后或停止”。可核对决定人、理由与适用条件。单凭这一结果，尚不能认定“已批准正式发布”。

主责　[产品赞助人](./product-sponsor.md#aws-1-discover)　·　[流程表第 139 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L139)

</details>

## Product Owner（6） {#p1-r2}

<details class="result-card" id="aws-l122">
<summary>商业论证　·　工作产物</summary>

**用途**　说明投资的成本、回报、假设和战略理由（Artifact · [business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/business-case.md)）

- **工作依据与内容**　综合回报模型及技术成本、机会规模、市场与竞品价格、可行性及风险，按财务口径和最低回报要求，说明战略价值、目标客户及预期采用进程。
- **完成条件**　一段话说明拟投什么和需要什么。收入、节省成本及效率收益各列假设，估算三年建设、运行和机会成本。计算净现值、回收期和至少一项敏感性区间，列主要风险及至少一个重新预测的触发条件。
- **使用与交接**　赞助人在定义阶段确认论证，分析师贯穿全周期跟踪收益，架构师在设计阶段用实际技术选择校核成本。
- **加速路径**　可先粗估谁能获益、幅度多大，扩大投入前须重新评估。

原卡列举的输入　[投资回报模型](./discover.md#aws-l128)、[投资回报的技术成本依据](./discover.md#aws-l132)、[机会规模估算](./discover.md#aws-l127)、[市场分析报告](./discover.md#aws-l125)、[定价基准报告](./discover.md#aws-l131)、[竞争格局报告](./discover.md#aws-l130)、[可行性初评](./discover.md#aws-l124)。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-1-discover)　·　[流程表第 122 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L122)

</details>
<details class="result-card" id="aws-l124">
<summary>可行性初评　·　工作产物</summary>

**用途**　及早判断技术方案可行性与主要风险（Artifact · [feasibility memo](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/feasibility-memo.md)）

- **工作依据与内容**　依据架构师对现有平台的判断、回报测算中的技术成本、法规和数据风险、赞助人的投资意向，选择3 至 5 个关键方面评估可行性。
- **完成条件**　从技术、运行、监管、商业和数据中评估至少三方面，逐项给出红黄绿等级及依据。写明解除阻碍的条件，至少考虑一种替代做法，如不做、采购、合作或缩小范围。建议如何优先调查高风险和未明事项。
- **使用与交接**　赞助人决定继续投入调查、停止或暂缓，架构师在定义阶段深化待证条件，分析师针对风险验证问题。
- **加速路径**　可先列未知项及短期技术探索安排，扩大投入前补完整评估。

原卡列举的输入　[投资回报的技术成本依据](./discover.md#aws-l132)、[初步监管风险提示](./discover.md#aws-l133)、[数据敏感性初判](./discover.md#aws-l134)。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-1-discover)、[架构师](./architect.md#aws-1-discover)　·　[流程表第 124 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L124)

</details>
<details class="result-card" id="aws-l119">
<summary>机会说明　·　工作产物</summary>

**用途**　把机会证据、价值和下一决定交给决策方（Artifact · [opportunity brief](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-brief.md)）

- **工作依据与内容**　用一至两页界定机会。从工单、失单、客户反馈和一线观察入手，对照产品组合战略、市场竞争及内部能力和约束，粗估潜在价值和战略意义，提出后续调查及其负责人。
- **完成条件**　用一句话交代客户、痛点和期望结果，说明现状及不行动的代价。至少指出一类可能的目标客户，用具体市场、监管或内部变化解释时机，写明未知事项和至少一条应当放弃的条件。
- **使用与交接**　赞助人判断是否继续资助调查，业务分析师界定市场和问题研究范围，设计师与架构师初判用户与可行性。
- **加速路径**　愿景与结果假设合起来已说清机会时可省单独文稿。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　[流程表第 119 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119)

</details>
<details class="result-card" id="aws-l121">
<summary>预期结果假设　·　工作产物</summary>

**用途**　提出可检验的结果假设（Artifact · [outcome hypothesis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/outcome-hypothesis.md)）

- **工作依据与内容**　结合愿景、机会、初步用户画像、行为基线和客服趋势，提出可以检验的改变，并选择最终结果显现前可观察的早期信号。
- **完成条件**　说明目标用户、当前行为、拟提供的能力或改变及预期行为变化，定义可量化的结果和成功阈值，说明哪些证据会推翻假设。
- **使用与交接**　分析师选择研究范围和指标，设计师用调研及早期方案检验假设，赞助人关注反证，测试人员追溯接受条件所服务的结果。
- **加速路径**　必须保留，首个可用产品要检验这一假设。

原卡列举的输入　[产品愿景](./discover.md#aws-l120)、[机会说明](./discover.md#aws-l119)。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　[流程表第 121 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L121)

</details>
<details class="result-card" id="aws-l123">
<summary>利益相关者分布　·　工作产物</summary>

**用途**　识别利益相关方及各自关切（Artifact · [stakeholder map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/stakeholder-map.md)）

- **工作依据与内容**　根据机会和战略说明、赞助人的判断、以往项目及已知监管方、伙伴和客户代表，识别相关人员，以及决策人无法直接联系时已知的代理安排。
- **完成条件**　逐人写明姓名和实际角色，按影响力与关注程度定位。用证据说明支持、中立、存疑或阻碍等立场，记录各自有权决定或否决的事项、沟通频率及渠道。
- **使用与交接**　项目经理据此制定沟通计划，赞助人安排管理层沟通并协调障碍，分析师邀请合适的人参加访谈和研讨。
- **加速路径**　单一小组承担且没有外部依赖时可省。

原卡列举的输入　[机会说明](./discover.md#aws-l119)、[战略契合说明](./discover.md#aws-l137)。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　共同承担　[产品赞助人](./product-sponsor.md#aws-1-discover)　·　[流程表第 123 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L123)

</details>
<details class="result-card" id="aws-l120">
<summary>产品愿景　·　工作产物</summary>

**用途**　说明想实现的产品方向与变化（Artifact · [vision statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md)）

- **工作依据与内容**　依据机会说明、产品组合战略、赞助人的长期投入方向、早期客户访谈与相邻市场情况，展望未来 3 至 5 年，描述产品出现后用户的工作将怎样变化。
- **完成条件**　用目标用户或客户自己的语言说明服务对象，描绘未来工作情形，明确至少一件产品不会做的事。指出市场地位、品类或规模上的追求，列出可衡量的进展信号。
- **使用与交接**　赞助人判断战略契合度，分析师与设计师选择优先研究的用户和任务。需求或范围冲突时，各专业据此权衡。
- **加速路径**　必须明确后续演进方向。

原卡列举的输入　[机会说明](./discover.md#aws-l119)。

主责　[产品负责人](./product-owner.md#aws-1-discover)　·　[流程表第 120 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L120)

</details>

## Business Analyst（4） {#p1-r3}

<details class="result-card" id="aws-l125">
<summary>市场分析报告　·　工作产物</summary>

**用途**　估计市场结构、受众与机会（Artifact · [market analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/market-analysis-report.md)）

- **工作依据与内容**　综合一手访谈与问卷、行业统计、公开披露、分析报告、相邻产品反馈及初步画像，考虑人工替代、地域、渠道和政策时机。
- **完成条件**　注明数据日期，交代总潜在市场、可服务市场、预期可获取市场的测算方法和来源。解释取舍哪些客群，区分采购人、使用者及掌握预算的人各自的任务。至少列出一项需求驱动因素及一项制约，说明影响方向和量级。
- **使用与交接**　赞助人判断进入价值，产品负责人选择首批用户，市场团队研究定价和渠道，业务分析师日后回看收益。
- **加速路径**　面向团队已在服务的熟悉群体时可省。

原卡列举的输入　[用户画像](./discover.md#aws-l129)。

原卡列举的后续成果　[定价基准报告](./discover.md#aws-l131)。

主责　[业务分析师](./business-analyst.md#aws-1-discover)　·　[流程表第 125 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L125)

</details>
<details class="result-card" id="aws-l127">
<summary>机会规模估算　·　工作产物</summary>

**用途**　估算机会规模与投入价值（Artifact · [opportunity sizing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-sizing.md)）

- **工作依据与内容**　综合市场分析、问题证据、用户数量与行为、价格参照及财务认可的折现和采用口径，并与同等投入的现实替代用途比较。
- **完成条件**　量化可触及人群并说明触达方式，用赞助人认可的单位表示单个客户收入、单次节省工时或减少的工单量。写明三年采用与渗透假设，列出乐观、预期、悲观三种结果及驱动因素，至少指出一项限制上限的依赖。
- **使用与交接**　业务分析师建立回报模型及商业论证，赞助人与组合内其他机会比较，产品负责人决定优先服务哪些人。
- **加速路径**　主要为取得认识、无需申请资金时可省。

原卡列举的输入　[市场分析报告](./discover.md#aws-l125)、[有证据的问题陈述](./discover.md#aws-l126)、[用户画像](./discover.md#aws-l129)、[定价基准报告](./discover.md#aws-l131)。

原卡列举的后续成果　[投资回报模型](./discover.md#aws-l128)、[商业论证](./discover.md#aws-l122)。

主责　[业务分析师](./business-analyst.md#aws-1-discover)　·　[流程表第 127 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L127)

</details>
<details class="result-card" id="aws-l128">
<summary>投资回报模型　·　工作产物</summary>

**用途**　用假设和情景估算投资回报（Artifact · [ROI model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md)）

- **工作依据与内容**　依据机会规模、技术成本、价格基准和财务认可的折现及内部成本口径，说明采用增长曲线、测算期限和期末价值处理办法。
- **完成条件**　成本区分一次建设、持续运行、机会与变更管理，收益区分新增收入、避免支出和效率提升。明确折现率，按预期、乐观、悲观三种情形计算净现值、内部收益率、回收期及盈亏平衡点，用敏感性排序图展示最重要的 3 至 5 项驱动因素。
- **使用与交接**　赞助人据此说明资金需求，产品负责人识别关键取舍，分析师在设计阶段细化估算，在运行和迭代阶段跟踪实绩。
- **加速路径**　资金决策无需正式模型时可省。

原卡列举的输入　[机会规模估算](./discover.md#aws-l127)、[投资回报的技术成本依据](./discover.md#aws-l132)、[定价基准报告](./discover.md#aws-l131)。

原卡列举的后续成果　[更新后的投资回报模型](./design.md#aws-l271)。

主责　[业务分析师](./business-analyst.md#aws-1-discover)　·　[流程表第 128 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L128)

</details>
<details class="result-card" id="aws-l126">
<summary>有证据的问题陈述　·　工作产物</summary>

**用途**　用证据确认要解决的用户问题（Artifact · [validated problem statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md)）

- **工作依据与内容**　依据访谈、用户日记、画像、结果假设和市场资料，结合相邻产品工单、失单与内部访谈，对照用户目前采取的变通、替代或放弃做法。
- **完成条件**　用用户原话说明谁在什么情况下遇到问题、发生频率及当前代价。记录现有应对，列出访谈人数、问卷样本量和数据来源，按画像评估严重性与频率，明确排除的问题。
- **使用与交接**　产品负责人据此界定首版范围，设计师规划旅程研究与可用性研究，架构师避免为未经证实的问题先定方案。
- **加速路径**　可先与 5 位客户交谈，团队已在该领域开展业务时原卡允许省去此项。原卡还提醒，单个客群少于 8 位受访者往往难以看出规律，人数本身也不能保证代表性。

原卡列举的输入　[用户画像](./discover.md#aws-l129)、[预期结果假设](./discover.md#aws-l121)、[市场分析报告](./discover.md#aws-l125)。

主责　[业务分析师](./business-analyst.md#aws-1-discover)　·　共同承担　[界面与用户体验设计师](./ui-ux-designer.md#aws-1-discover)　·　[流程表第 126 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L126)

</details>

## UI/UX Designer（1） {#p1-r4}

<details class="result-card" id="aws-l129">
<summary>用户画像　·　工作产物</summary>

**用途**　描述代表性用户的目标、情境与障碍（Artifact · [user personas](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/user-personas.md)）

- **工作依据与内容**　从访谈、现场观察、问题证据、市场分群及已有产品的支持和使用数据中提炼用户类型，说明用户自己的目标、成功标准、痛点、替代做法及排除条件。
- **完成条件**　完整稿集中于 3 至 5 个主要画像。每个画像有称呼、角色、情境、现有工具，标明任务频率和重要性、无障碍或辅助技术需要，并用至少一条代表性研究原话支撑。
- **使用与交接**　分析师写明需求和接受条件服务谁，产品负责人安排任务优先级，测试人员按关键路径风险设计覆盖，市场人员据此分群。
- **加速路径**　可先明确一位具体目标用户，取得真实使用数据后再扩展。

原卡列举的输入　[有证据的问题陈述](./discover.md#aws-l126)、[市场分析报告](./discover.md#aws-l125)。

主责　[界面与用户体验设计师](./ui-ux-designer.md#aws-1-discover)　·　共同承担　[业务分析师](./business-analyst.md#aws-1-discover)　·　[流程表第 129 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L129)

</details>

## Architect（1） {#p1-r5}

<details class="result-card" id="aws-l132">
<summary>投资回报的技术成本依据　·　工作产物</summary>

**用途**　为回报估算提供工程成本等技术输入（Artifact · [ROI technical inputs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-technical-inputs.md)）

- **工作依据与内容**　依据机会和初步范围、可行性约束、平台费率、设施单位成本及供应商报价，比较自研和采购选项及大致价位。
- **完成条件**　按量级估算建设投入并分解主要成本，运行费用覆盖设施、许可、可靠性工程、值班及合规。逐个估算上下游系统集成费用，列出可用性、数据驻留、恢复和规模带来的成本，以及可能使估算变化超过 30% 的技术风险。
- **使用与交接**　分析师纳入回报和商业论证，赞助人判断预算承受能力，架构师在定义及设计阶段继续校正估算。
- **加速路径**　无正式回报模型时可省。

原卡列举的输入　[机会说明](./discover.md#aws-l119)、[可行性初评](./discover.md#aws-l124)。

原卡列举的后续成果　[投资回报模型](./discover.md#aws-l128)、[商业论证](./discover.md#aws-l122)、[技术可行性结论](./define.md#aws-l183)、[更新后的投资回报模型](./design.md#aws-l271)。

主责　[架构师](./architect.md#aws-1-discover)　·　[流程表第 132 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L132)

</details>

## Security & Compliance（2） {#p1-r6}

<details class="result-card" id="aws-l134">
<summary>数据敏感性初判　·　工作产物</summary>

**用途**　标记数据敏感性以启动数据保护判断（Artifact · [data-sensitivity flag](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/data-sensitivity-flag.md)）

- **工作依据与内容**　结合候选用户旅程、监管提示、组织数据分级规则和系统边界草图，梳理产品拟处理的数据，已知时说明数量和流入速度。
- **完成条件**　列明个人、健康、支付卡、财务、凭据或商业秘密等数据类别，指出数据主体、管辖区及跨产品边界的来源和去向。按组织规则初步定级，至少明确一类不予处理的数据。
- **使用与交接**　架构师筛选技术与部署方式，赞助人了解监管影响，安全合规人员据此建立数据清单、正式分级和开展隐私影响评估。
- **加速路径**　必须作出初判，据此确定哪些后续工作不能省去。

原卡列举的输入　[机会说明](./discover.md#aws-l119)、[初步监管风险提示](./discover.md#aws-l133)。

原卡列举的后续成果　[数据清单与分级](./define.md#aws-l176)、[隐私影响评估](./define.md#aws-l189)。

主责　[安全与合规专业](./security-compliance.md#aws-1-discover)　·　[流程表第 134 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L134)

</details>
<details class="result-card" id="aws-l133">
<summary>初步监管风险提示　·　工作产物</summary>

**用途**　提前暴露监管风险与待核事项（Artifact · [regulatory risk flag](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/regulatory-risk-flag.md)）

- **工作依据与内容**　从机会和市场范围识别地区与客群，初查数据保护、出口限制和无障碍等要求，结合数据敏感性、合规清单及类似项目经验，对不明确的适用条件征询法务意见。
- **完成条件**　列出产品触及的管辖区，逐项标明确定、很可能或可能适用的制度，指出个人、健康、金融、儿童等数据及触发条件。记录适用的行业规则、认证和变化监测需要，列出定义阶段需正式法律评审的问题。
- **使用与交接**　赞助人考虑取舍，架构师初判可行性和非功能要求，安全与合规人员进一步编制适用法规清单。
- **加速路径**　必须查明可能适用的监管要求。

原卡列举的输入　[机会说明](./discover.md#aws-l119)、[市场分析报告](./discover.md#aws-l125)、[数据敏感性初判](./discover.md#aws-l134)。

原卡列举的后续成果　[适用法规清单](./define.md#aws-l186)。

主责　[安全与合规专业](./security-compliance.md#aws-1-discover)　·　[流程表第 133 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L133)

</details>

## Project Manager（2） {#p1-r8}

<details class="result-card" id="aws-l135">
<summary>初始项目说明　·　工作产物</summary>

**用途**　概述机会、边界与项目启动所需共识（Artifact · [initial project brief](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/initial-project-brief.md)）

- **工作依据与内容**　对照机会、赞助人的要求、相关人员、分析设计架构与合规人员的可投入时间及其他项目安排，商定发现阶段的协作方式和决策权限。
- **完成条件**　列出成员姓名及分工、里程碑和阶段决策日期，给最重要的 3 至 5 项风险各指定负责人。写明需要赞助人、客户或伙伴提供的信息和访问条件，明确本阶段自己的预算和时限。
- **使用与交接**　赞助人协调资源和障碍，参与者安排工作并及时提出阻碍，项目经理据此编制定义阶段的进度初稿。
- **加速路径**　可用一页说明目的、人员、工作和时间。

原卡列举的输入　[机会说明](./discover.md#aws-l119)、[利益相关者分布](./discover.md#aws-l123)。

主责　[项目经理](./project-manager.md#aws-1-discover)　·　[流程表第 135 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L135)

</details>
<details class="result-card" id="aws-l136">
<summary>领导层对问题与目标的共识　·　结果</summary>

**用途**　形成领导团队对方向和投入的共同立场（Outcome · [aligned leadership team](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/aligned-leadership-team.md)）

- **工作依据与内容**　产品赞助人与产品负责人均已阅读机会说明和愿景，利益相关者分布已指出还应咨询哪些人员。
- **完成条件**　记录双方对问题和成功标准的共同理解，约定发现阶段范围，明确保留未解决的分歧，分配后续预期决定的权限。
- **使用与交接**　赞助人与产品负责人能向其他相关方一致说明工作依据，同时如实指出仍待解决之处。
- **加速路径**　决策权仅在小组产品负责人一人时可省。

**结果的判断范围**　要查明的是“发起方和产品负责人对机会、用户与投入意图形成共同理解”。可核对各自可核对的表达、已解决的分歧。单凭这一结果，尚不能认定“项目已获经费”。

主责　[项目经理](./project-manager.md#aws-1-discover)　·　[流程表第 136 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L136)

</details>

## Sales & Marketing（2） {#p1-r13}

<details class="result-card" id="aws-l130">
<summary>竞争格局报告　·　工作产物</summary>

**用途**　识别竞品特点与空白（Artifact · [competitive landscape report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/competitive-landscape-report.md)）

- **工作依据与内容**　综合访谈、相邻产品成交得失、分析报告、评价网站和公开报价，深入研究最重要的 2 至 3 个竞品，找出现有替代方案令用户不满之处。
- **完成条件**　逐个记录直接竞品的产品、价格、目标客群、近期变化、定位和优劣。至少列一种间接替代，如自制工具或表格。指出至少一个未满足的市场机会，说明为何能守住优势，注明调查日期和来源。
- **使用与交接**　赞助人判断市场空间，产品负责人选择差异化方向，分析师修订商业论证和市场分析，销售与市场团队形成对比材料。
- **加速路径**　尚未针对具体竞品定位时可省。

原卡列举的后续成果　[商业论证](./discover.md#aws-l122)、[市场分析报告](./discover.md#aws-l125)。

主责　[销售与市场专业](./sales-marketing.md#aws-1-discover)　·　[流程表第 130 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L130)

</details>
<details class="result-card" id="aws-l131">
<summary>定价基准报告　·　工作产物</summary>

**用途**　以可比价格支持定价判断（Artifact · [pricing benchmark report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/pricing-benchmark-report.md)）

- **工作依据与内容**　结合竞品、用户画像、实际问题、财务毛利底线与组合定价习惯，酌情开展价格访谈或价格敏感度调查。
- **完成条件**　标明竞品标价、折后价、实际价格及各自日期和来源。比较按席位、用量、档次或结果收费的普及程度。至少提出一种对应客户所得的计价依据，记录付费意愿或分群价格敏感性，建议待检验的价格区间。
- **使用与交接**　业务分析师估算单位价值，产品负责人和赞助人判断商业可行性，销售与市场团队到发布阶段再据此制定价格和套餐。
- **加速路径**　产品尚未变现时可省。

原卡列举的输入　[竞争格局报告](./discover.md#aws-l130)、[用户画像](./discover.md#aws-l129)、[有证据的问题陈述](./discover.md#aws-l126)。

原卡列举的后续成果　[投资回报模型](./discover.md#aws-l128)、[定价与套餐方案](./launch.md#aws-l558)。

主责　[销售与市场专业](./sales-marketing.md#aws-1-discover)　·　[流程表第 131 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L131)

</details>

[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Define](./define.md#roles-define)
