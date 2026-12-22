# Discover　判断机会价值 {#phase-discover}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](../index.md#part-development)　/　[从机会到方案](../index.md#opportunity)　/　Discover

> **本章要点**　用户抱怨同一个步骤，可能有不同成因。先找能区分这些解释的事实，再决定是否值得投入，或只资助下一次调查。

[引言](../introduction.md#intro-choice)里，我们谈到等待给人带来的不同困难。现在设想，你负责一项出行证件办理服务。人们反复来问进度，有人提议做个查询网页。即使知道他们每天来问多少次，也很难据此判断这个网页值不值得做。若只能再问一句，可以请他们讲讲上一次问完以后，自己做了什么。有人听说材料已收到，便不再重复提交。有人听完仍拿不准要不要改签。这条差别会改变我们打算解决的问题。

Discover 从现有做法和实际阻碍出发，比较维持现状、改进既有产品和另行开发的得失。即使目标还没定，也可以先限定调查范围、资料权限和投入上限。调查结束时，Product Owner（产品负责人）要能解释为什么值得投入、为什么还要补查，或为什么应该停下。

本章采用 Amazon Web Services（AWS）公开的产品研发样例。读后面各章时，先看谁要用这一阶段的结果作决定。章末的 **Artifact（工作产物）** 与 **Outcome（结果）** 沿用样例分类。前者侧重团队交出了什么，后者侧重哪些状态或决定已经成立。两类有交集。拿到决定所需的全部材料，仍须查决定本身。详见[四种成果关系](./lifecycle.md#result-relations)。

## 需要、替代办法与可达范围

同一种需要可以有多种解决办法。Product Owner 要把用户的处境和组织的目标联系起来，说明为什么现在值得考虑这项改变。业务分析和用户研究人员核对实际工作、未满足的需要、已经奏效的办法及其代价。提出要求的人、实际使用的人、承担成本的人和最终受益者可能各不相同。若只调查已经进入产品的人，就会漏掉原有条件排除的人。见[使用与受益](./product.md#beneficiaries)。

销售与市场人员比较替代产品、定价、渠道及进入壁垒。估计机会要依次缩小范围。先估有这类需要的人，再看地域、资格、技术和渠道允许服务到谁，最后估计有多少人愿意改变做法。市场很大、现有产品很多、用户切换代价很高，可以同时成立。竞争者少也可能意味着需求弱。

内部服务没有售价，仍要比较继续人工处理、改进现有工具和单独建设的总成本。减少一个部门的录入时间，却把核对和补救转给另一个部门，不能代表整体受益。技术人员应查明关键依赖，估算开发及持续运行成本，安全与合规人员提早辨识敏感资料和监管限制。若只有最乐观的采用率才能支撑投入，应先查那项最可能改变选择的假设。

同一项查询请求可能源于三种需要。先[分辨实际使用目的](./requirements.md#needs-work)，再估计其中哪些人会因为这项改变受益。

## 产品愿景与可被推翻的假设 {#basis-work-discover}

愿景说明想改变什么。要据此投入，还得指出，哪群人目前采取什么办法，改变其中哪一步以后，什么结果应当不同。即使用户频繁求助，若求助都由一次临时中断造成，修复以后困难便消失，长期建设一套新产品的理由就削弱了。业务分析师要把支持与反驳这项解释的材料一并交给 Product Owner。

AWS 样例允许在愿景与结果假设已经说清机会时，省去单独的机会概述。合并文档时仍要保留足以推翻建议的条件。

<details id="booking-discover">
<summary>应用示例　会议室预订（选读） · 出发前还要打电话，究竟缺什么？</summary>

**教学推演**　组织者申请了今天 14:00 至 15:00 的 A 会议室。参会人要在 13:30 出发。日历里已经有了地点，组织者却又给设施方打了电话。有人建议做一个订房页面，省掉这通电话。

**先查电话改变了什么。** 研究人员可以请组织者还原拨号前看到的信息、对方的答复和接下来的安排，再按许可核对同一笔申请的分配记录。假如 13:00 就已分配，只是组织者找不到答复，改善原入口也许就够了。假如设施方到 13:40 才能决定，页面刷新得再快，大家出发时仍拿不准该去哪儿。

再找一次没打电话却白跑的经历，以及一次及时改用其他场地的经历。两边都看，才知道值得争取的是少一次询问，还是让人来得及改计划。若后一项更重要，Product Owner 应先和设施方谈清楚，最迟何时能给出可靠答复。赶不上这个时点，组织者还可以怎样安排？

[下一例　Define](./define.md#booking-define)

</details>

## 受托探索中的专业异议

人可以直接组织调查，也可以和 Personal Agent（个人智能体）共同履行产品责任。后者受任为 Delegate（受托代表）后，可以还原以往选择、识别彼此冲突的意图并[询问只有人能补足的背景](../organization/owner.md#inquiry)。Chief（团队负责人）组织各专业的 Worker（专业工作承担者）独立求证。即使提出愿望的人偏爱某种实现，团队仍有责任带回对它不利的材料。Delegate 可以推动研究，只有获授权的一方才能承诺投入。

例如，用户希望缩短等待。Delegate 小组一名成员查各渠道的等待记录，另一名成员向本人澄清，耽误安排的是办理太久，还是一直不知道何时会有答复。若后者更能解释困难，小组就共同提出先研究进度告知的建议，由获准代表的人说明依据和反例。Chief 可以安排团队分别查证两种解释，保留可能推翻建议的发现。

若希望改变的结果还不清楚，先分开[只由本人知道的背景、可调查的事实与保留取舍](../organization/responsibility.md#discover-responsibility)。三者分别决定该问谁、查什么和把选择交给谁。

## 从推荐到投入决定

Product Owner 的[投入建议](../organization/owner.md#recommendation)应当让接收者看到有证据的问题、可选方向、预期改善、成本范围和仍可能推翻建议的事实。愿景说明希望改善谁的处境，投入建议还要解释为何应优先选择这个机会。两者还须经受可行性与资源约束。

### 多少业务转为自助才值得投入 {#investment-choice}

假设团队考虑把人工代办改成 Web 自助服务。相对维持现状，第一年开发和运行预计多用 600 个工时。每笔真正从代办转为自助的业务，扣除新增支持和返工后，平均能省半个工时。若只看这一年的净工时，至少要转成 1,200 笔才抵得上投入。有人反复打开网页，并不会因此多省几次代办。

若一年只有 800 笔代办业务适合转为自助，靠这项节省无法支持原建议。若有 2,000 笔代办业务适合转为自助，关键就变成其中能否有六成改用自助。可以先查使用者在哪一步仍需他人帮助，再决定投入多少。若真正的价值是让原本无法办理的人获得服务，Product Owner 应把这项收益和成本单独说清，交给有权者取舍。以上数字仅说明比较办法，工时没有涵盖全部价值。见 [Define 怎样设定首期目标](./define.md#first-target)。

**网页上的六成，能说明这笔投入划算吗？** 假设从网页发起办理的十人中，六人自行办成，其余四人的结果待查。我们只知道这十人中至少六成自行办成，不能推算所有渠道的自助比例。六人中可能有人原本就能自己办，另一些需要代办的人可能根本没找到网页。要判断节省的工时能否抵得上新增的 600 个工时，得从那 2,000 笔适合转为自助的代办业务中，查明有多少笔确实改由本人办成。

### 谁能决定继续投入

在 AWS 样例中，Product Sponsor（产品赞助人）决定是否值得进入 [Define](./define.md#basis-work-define)。有些团队此时已经获得初始经费，有些只能在特定条件下继续。若决定继续，Product Owner 要说明各方已同意的方向、尚有争议的人群和待验证的收益假设，逐项明确谁负责补查。若决定暂缓，说明出现什么新证据才值得重议。若决定停止，也要讲清现有办法为何已经够用，或额外收益为何不值得投入。

## 应用边界　谁还没来得及求助 {#example-discover}

一座图书馆想把借阅证续期搬到网上。服务台收到的建议，大多希望延长开放时间。若只访问到馆的人，很容易得出“晚些关门就够了”的结论。轮班工作、长期不能到馆的人，却很少有机会提出建议。

获准查阅的续期记录能帮助团队找到到期后停止借阅的人。再去了解他们的处境，才可能区分没时间来、手续难懂和已经不需要借书。把所有流失的人都当成线上续期的潜在用户，会高估收益。只看服务台的问询，又可能漏掉最需要远程服务的人。回到[实际受阻的工作](./product.md#discovery)，再向负责 Define 的成员说明哪些人值得优先帮助，哪些推断还要补查。

质量人员可以在调查时辨明哪些读者仍须靠原渠道续期。若 Agent 只能看到新入口的记录，就无法据此解释原渠道上的困难。这项限制会一直影响[以后怎样判断改动有没有损害原有服务](../evolution/professional-autonomy.md#regression-duty)。

如果续期记录和访谈都表明，轮班读者确实因为无法到馆而失去借阅资格，团队就有了一个具体的投入理由。图书馆提出“向所有读者提供在线续期”，规定了渠道。“让无法到馆的轮班读者也能保住借阅资格”，说清了谁的什么权益要得到保障。两者可能同时实现，也可能只做到了前一件事。进入 [Define](./define.md#phase-define)，先把这两件事分开。

## Discover 的来源与应用范围 {#basis-discover}

[Discover 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/README.md) · [固定流程原表第 119–139 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119-L139) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（18 项工作产物，3 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 界定机会 | [Product Owner](../organization/team.md#role-product-owner) | [机会概述](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-brief.md) | [119](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119) |
| 说明产品方向 | [Product Owner](../organization/team.md#role-product-owner) | [愿景](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md) | [120](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L120) |
| 提出可检验的改善假设 | [Product Owner](../organization/team.md#role-product-owner) | [预期改变](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/outcome-hypothesis.md) | [121](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L121) |
| 论证投入 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [投入理由](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/business-case.md) | [122](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L122) |
| 梳理并协调各方诉求 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [利益相关方](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/stakeholder-map.md) | [123](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L123) |
| 初判可行性与风险 | [Product Owner](../organization/team.md#role-product-owner)、[Architect](../organization/team.md#role-architect)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [可行性初判](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/feasibility-memo.md) | [124](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L124) |
| 调查市场与客户 | [Business Analyst](../organization/team.md#role-business-analyst) | [市场需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/market-analysis-report.md) | [125](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L125) |
| 向使用者核实问题 | [Business Analyst](../organization/team.md#role-business-analyst)、[UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [问题是否成立](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md) | [126](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L126) |
| 估计机会范围 | [Business Analyst](../organization/team.md#role-business-analyst) | [机会规模](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-sizing.md) | [127](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L127) |
| 比较成本与收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [投入回报模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md) | [128](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L128) |
| 辨认目标使用者 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Business Analyst](../organization/team.md#role-business-analyst) | [典型使用人群](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/user-personas.md) | [129](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L129) |
| 分析竞争者 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [竞争格局](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/competitive-landscape-report.md) | [130](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L130) |
| 调查定价 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [可比价格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/pricing-benchmark-report.md) | [131](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L131) |
| 估算技术代价 | [Architect](../organization/team.md#role-architect) | [技术成本假设](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-technical-inputs.md) | [132](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L132) |
| 初筛监管约束 | [Security & Compliance](../organization/team.md#role-security-compliance) | [监管风险初判](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/regulatory-risk-flag.md) | [133](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L133) |
| 初判数据敏感程度 | [Security & Compliance](../organization/team.md#role-security-compliance) | [数据敏感性初判](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/data-sensitivity-flag.md) | [134](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L134) |
| 准备项目初步说明 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [初始项目概述](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/initial-project-brief.md) | [135](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L135) |
| 核对组合战略 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [方向与战略的关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/strategic-alignment-statement.md) | [137](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L137) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 协调产品方向与投入意见 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [管理方形成共识](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/aligned-leadership-team.md) | [136](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L136) |
| 争取初始资金 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [预算与投入承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md) | [138](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L138) |
| 评议是否继续 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [继续、停止或暂缓](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md) | [139](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L139) |

</details>

接着读　[Define　明确产品承诺](./define.md#phase-define)

<details>
<summary>随书宣讲 · 本章相关页</summary>

[宣讲 07 · 先确认困难，再判断机会](../talks/web.md#slide-07)

[宣讲 08 · 六成自助，分母究竟是谁](../talks/web.md#slide-08)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[产品与阶段术语](../lookup/terms.md#terms-product)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
