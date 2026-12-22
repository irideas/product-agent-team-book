# Build　交付可用增量 {#phase-build}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](../index.md#part-development)　/　[从计划到可交付结果](../index.md#implementation)　/　Build

> **本章要点**　各部件单独可用，组合后仍可能出错。要让下一位验证者知道交出了哪一组实现、配置与依赖，怎样重现它的行为。

网店刚显示“已为你保留”，仓库却仍能把同一件货分给另一位顾客。检查发现，网店保存的是自提请求，仓库尚未答应保留库存。两个部件都按自己的约定工作，顾客收到的承诺却已经落空。

如果仓库接口只返回“已收到请求”，网店凭什么显示“已保留”？先找出仓库真正锁定库存时会留下的记录，再把它和顾客看到的提示对起来。

进入 Build，团队先挑选已在 Plan 落实条件的工作，一边实现一边集成和测试，把能与原有产品共同工作的改变交给后续使用者。这样一份可以实际使用的改变称为 Increment（产品增量）。交付时还要说明怎样观察它的行为。

## 从设计假设到实际行为

开发人员实现业务规则和接口，维护代码、依赖与生成说明，通过同行评议、自动化检查和集成试验辨认偏差。质量人员把典型任务、边界和过去失效条件变成能重复观察的测试。可靠性岗位核对日后能否查明故障范围，安全人员持续评估组件和变更带来的风险，根据影响范围处理问题。美国国家标准与技术研究院（NIST）的 [Secure Software Development Framework（安全软件开发框架，SSDF）](../lookup/sources.md#discipline-sources)强调把防护融入开发过程。本章据此把问题的发现和修复安排在每次变更中。

当两个部件都符合各自接口、合起来却做不成一件事，先查接口有没有写清同一对象、状态和时点。业务分析人员解决规则歧义，架构人员评估设计偏差，必要时更新设计决定。若新解释会改变用户权益，须重开 Define 的取舍。实现者无权靠默认值替人作出这种选择。

### 从改期原型到票务记录 {#ticket-evidence}

[接手设计方案](./architecture.md#design-handoff)时，要分清本地可以证明的行为和依赖外方才能证实的条件。以 [Design 选定的改期方案](./design.md#prototype-to-build)为例，旅客查看差价后可以退出，确认改期前原票应当仍能使用。原型能让人试着退出，却不能证明票务方保留了乘车资格。

开发人员要把同一张测试票的初始状态、询价时实际调用的接口、退出后的票务记录对应起来，注明使用的构建和环境。若联调时用模拟服务代替票务方，就要告诉[后续核验人员](./verify.md#return-paths)哪一步仍需向票务方求证。

## 从合入记录到接受增量 {#basis-work-build}

一个接口可以通过自身检查，却让调用方把“排队成功”解释为“业务完成”。开发人员要能从合入记录找回实际组合，质量人员从集成结果辨认哪些调用走到终点，架构人员解释接口行为是否仍符合当初的选择。前端也要区分[交互有反馈和业务已完成](./fields.md#web-response)。若只是说明遗漏，补清响应语义即可。若调用方已经据此触发不可撤回的动作，就要修复组合并追查影响。

[测试预期的来源](../organization/responsibility.md#post-work)也会改变结论。实现和自动检查若沿用同一份错误示例，集成成功也可能掩盖对外方规则的误解。

**Definition of Done（完成定义）** 规定一项增量必须满足的质量条件。代码已合入，只说明共同代码发生变化。要交付可用改变，还要能在实际组合里从入口完成任务，并说明对[已有用户和约定](./product.md#change)的影响。测试结果、关键观测、实际构建与配置、使用说明和限制，使下游能够重现判断。交出增量和允许正式使用，需要分别判断。

在 Amazon Web Services（AWS）的[增量接受示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)中，Product Owner（产品负责人）负主责，与 [Project Manager (Delivery)（项目经理）](../organization/team.md#role-project-manager)按接受条件共同确认哪些工作可以接纳，哪些要说明原因、退回待办。在自己的项目中，先查明谁有权接受这项交付。

**能独立兑现的部分，才可以单独接纳。** 如果顾客可以单独查询自提地点，且这项服务已经满足约定，就可以先接纳它。若要接纳的是“下单后为你保留最后一件货”，只交出下单页面还不够。让两位顾客同时下单，核对仓库把货锁给了谁、两人各自看到了什么。若只有一笔库存锁定记录，两人却都收到成功提示，这项承诺就没有兑现。

<details id="booking-build">
<summary>应用示例　会议室预订（选读） · 同一笔申请重试，设施方收到了几笔？</summary>

**教学推演**　组织者申请今天 14:00 至 15:00 的 A 会议室。设施方已经收件，回复却在途中丢失。组织者点了“重试”。即使页面只显示一条申请，设施方也可能收到两笔。

开发人员把提交、重试和查询接通。产品在首次发出前保存申请编号，重试沿用原编号。假设设施方支持按申请编号去重，对同一申请的两次请求即使同时到达，也只登记一笔。若对方没有这项保证，超时后应先核实原申请，查不清就提示“当前状态待核实”，不能直接再交一笔。

**把这次丢失回复的情形交给下一位验证者。** 在获准的联调环境中，等设施方登记后截住首次回复，再从原入口重试。交给 Verify 的材料应包括可运行的版本、接口配置和重现步骤。附上两次请求的编号和设施方对应的收件记录。验证者据此可以重做试验，核对两次请求是否只产生一笔申请。

再换一个条件。设施方已撤销原预约 R1，组织者决定为同一时段重新申请。这次要用新的申请编号。设施方若再次分配，才有新预约 R2。只按房间和时段去重，会把这次新申请挡掉。

[上一例　Plan](./plan.md#booking-plan)　·　[下一例　Verify](./verify.md#booking-verify)

</details>

## 投入改变与交给 Verify 的依据

出现跨团队依赖、供方交付或成本偏差时，项目负责人组织解决并更新投入估计。若为了达到最小范围已经需要大幅增加投入，Product Sponsor（产品赞助人）须重议投入理由。产品可以缩小外围功能，但不能在仍称原承诺成立的同时删去必要保证。迭代中形成的改进动作和实际接受结果也要反馈到后续安排。

Chief（团队负责人）组织各专业检查增量能否[共同使用](./lifecycle.md#joint)，向 Verify 说明实际运行了哪个版本、使用了什么配置和依赖、观察到什么、哪些条件尚未试过。若 Personal Agent（个人智能体）受托追查遗漏的旧入口，可以指出哪些原承诺尚未覆盖，不能把隔离环境里的成功转述成外部服务已履行。工作结果与采用后的收益仍需分别观察。

## 应用边界　一次付款，两次请求 {#example-build}

顾客付款后网页没有回应，便又按了一次按钮。第一笔付款可能没有发出，也可能已扣款，只是回复没能送达。把支付按钮、订单服务和银行返回的结果接起来，才能判断重试该做什么。若界面只会让顾客重新付款，订单页即使显示正常，也还缺一项必要的保护。

让两笔金额相同的订单同时打开。一笔付款回执迟到，不能把另一笔订单改成已支付。对同一付款的重试，服务要能识别原操作、查明结果，避免重复扣款。顾客随后确实要付另一笔同额订单时，又不能仅凭金额和账户相同就把它当成重复请求。把[写入和重试](./fields.md#review-implementation)放在一起看，才知道哪些信息必须跨部件保留下来。

交给 Agent 跑测试时，注意谁判断了需要覆盖哪些旧路径。若工程师每次还须指出共享依赖，自动产出报告只说明执行方便了。[能独立选出受影响路径并解释结果](../evolution/autonomy.md#complete-work)，才改变了专业分工。

## 集成测试覆盖了哪些版本组合 {#integration-coverage}

新版客户端配新服务、旧版客户端配旧服务，付款测试都通过了。分批升级时，新版客户端还可能连到旧服务。旧订单在新客户端上再次打开时，还要能查到原来的付款记录。

先查[过渡期承诺支持哪些组合](./delivery.md#compatibility-window)，再核对集成报告中每次测试对应的[构建、配置和环境](./fields.md#configuration)。要判断[这次增量是否可用](#basis-work-build)，得看新客户端连到旧服务时重试会不会重复扣款。**没测过的组合，结果未知，不能据此宣称不支持。** 若承诺覆盖它，交给 [Verify](./verify.md#phase-verify) 时就要指出这项[尚未排除的回归风险](../evolution/professional-autonomy.md#regression-duty)，说明还需在该组合上模拟回执丢失并重试。

AWS 流程表同时列出 [QA / Tester（质量与测试人员）](../organization/team.md#role-qa-tester) 和 [Developer（开发人员）](../organization/team.md#role-developer)。[集成测试结果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)进一步明确，QA / Tester 对这份结果负主责，Developer 参与测试和排查。

例如，Developer 根据调用记录定位接口差异，交出修复和复现条件。QA / Tester 对照预期与实测结果，说明哪些新旧组合仍未覆盖。Chief 据此组织补测，或提出缩小本轮交付范围。即使交期迫近，Chief 也不能把专业人员标明的“未测”改成“通过”。

## Build 的来源与应用范围 {#basis-build}

[Build 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/README.md) · [固定流程原表第 392–428 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392-L428) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（31 项工作产物，6 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 评议进展 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [进度摘要](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md) | [392](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392) |
| 汇报治理进展 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [治理说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md) | [397](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L397) |
| 评估工作方法 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [工作方式改进](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md) | [399](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L399) |
| 执行防御性检查 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Developer](../organization/team.md#role-developer) | [防御性检查报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md) | [400](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L400) |
| 分流风险并跟踪处置 | [Security & Compliance](../organization/team.md#role-security-compliance) | [风险分流](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md) | [401](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L401) |
| 交付最小产品 | [Developer](../organization/team.md#role-developer)、[Product Owner](../organization/team.md#role-product-owner) | [最小可用产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) | [402](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L402) |
| 落实已分配事项 | [Developer](../organization/team.md#role-developer) | [已实现任务](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md) | [403](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L403) |
| 实现产品功能 | [Developer](../organization/team.md#role-developer) | [功能实现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md) | [404](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L404) |
| 评议代码 | [Developer](../organization/team.md#role-developer)、[Security & Compliance](../organization/team.md#role-security-compliance) | [代码评议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md) | [405](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L405) |
| 合并实现 | [Developer](../organization/team.md#role-developer) | [合入记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md) | [406](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L406) |
| 静态分析代码质量 | [Developer](../organization/team.md#role-developer) | [静态检查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md) | [407](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L407) |
| 实现运行监测 | [Developer](../organization/team.md#role-developer) | [运行观测](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md) | [408](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L408) |
| 随实现更新接口说明 | [Developer](../organization/team.md#role-developer) | [接口说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md) | [409](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L409) |
| 编写自动化测试 | [QA / Tester](../organization/team.md#role-qa-tester) | [自动化测试](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md) | [410](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L410) |
| 核验集成行为 | [QA / Tester](../organization/team.md#role-qa-tester)、[Developer](../organization/team.md#role-developer) | [集成结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md) | [411](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L411) |
| 澄清要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [澄清后的要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md) | [412](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L412) |
| 判断范围变化的后果 | [Business Analyst](../organization/team.md#role-business-analyst) | [范围变更影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md) | [413](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L413) |
| 跟踪假设与收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [假设与预期收益](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md) | [414](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L414) |
| 提出要求疑点 | [Developer](../organization/team.md#role-developer)、[QA / Tester](../organization/team.md#role-qa-tester) | [待澄清问题](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md) | [415](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L415) |
| 汇集架构状态 | [Architect](../organization/team.md#role-architect) | [架构现状](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md) | [416](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L416) |
| 判断技术影响 | [Architect](../organization/team.md#role-architect) | [技术影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md) | [418](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L418) |
| 协同解决设计问题 | [Architect](../organization/team.md#role-architect) | [设计指导](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md) | [419](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L419) |
| 核对实现与架构 | [Architect](../organization/team.md#role-architect) | [符合性发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md) | [420](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L420) |
| 修订架构决定 | [Architect](../organization/team.md#role-architect) | [架构决定修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md) | [421](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L421) |
| 整理周期进展 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [阶段进展报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md) | [422](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L422) |
| 协调变更影响 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [变更申请依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md) | [423](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L423) |
| 更新风险与依赖 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [依赖与问题更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md) | [424](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L424) |
| 协调跨队工作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [跨队协作](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md) | [425](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L425) |
| 追踪预算消耗 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [经费使用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md) | [426](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L426) |
| 管理合同与供方 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [供方交件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md) | [427](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L427) |
| 评阅实际变更 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [变更记录评阅](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md) | [428](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L428) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 解除跨组织阻碍 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [解除外部依赖](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md) | [393](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L393) |
| 控制范围改变 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [范围决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md) | [394](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L394) |
| 用新事实复核投入 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst) | [重议投入依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md) | [395](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L395) |
| 争取早期用户参与 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [设计伙伴承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md) | [396](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L396) |
| 评议并接纳增量 | [Product Owner](../organization/team.md#role-product-owner)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [增量被接受](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md) | [398](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L398) |
| 排除技术阻碍 | [Architect](../organization/team.md#role-architect) | [技术阻塞解决](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md) | [417](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L417) |

</details>

前一阶段　[Plan　落实执行与服务条件](./plan.md#phase-plan)　·　接着读　[Verify　核实开放条件](./verify.md#phase-verify)

[宣讲 32 · 部件部署后，用户能否办完一件事](../talks/web.md#slide-32)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
