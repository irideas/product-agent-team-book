# Launch　开放服务与初期稳定 {#phase-launch}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](../index.md#part-development)　/　[从开放到持续改进](../index.md#improvement)　/　Launch

> **本章要点**　把获准开放、实际可达、用户能办成事和服务有人接手分开查证。发现其中一步落空，就要决定是否暂停扩大范围。

只把新版入口给新用户，能保护还在使用旧版的人吗？假设新程序改变了付款记录的写法，旧程序再也读不出“已经付过”。老用户从来没有打开过新页面，也可能收到第二次付款提示。

在 [Verify](./verify.md#release-boundary)，团队说明现有证据支持哪些人使用哪一版。即使有权者已经选定首批用户，到了 Launch，发布人员仍要查清切换会改变哪些共用数据、规则和渠道。若影响超出预定人群，先解决兼容问题或改变投放办法，再由有权者决定是否开放。获准后，团队要查清用户能否从平常的入口办完事情，遇到困难时谁能接手。

## 放行决定的依据与权限

在 Amazon Web Services（AWS）的样例中，Project Manager (Delivery)（项目经理）汇集就绪依据、已知问题、风险和回退办法。样例把这份材料归为 Outcome（结果），另列一项结果记录是否开放的决定。Product Owner（产品负责人）在这项决定中负主责，Release Manager（发布负责人）和 Product Sponsor（产品赞助人）参与。

有权者可以同意开放、不同意开放或附条件同意。执行方要确认决定适用哪一批用户、先决条件是否满足、谁能发起切换或回退。到预定时点，可能实际执行，也可能延后或取消。要判断真实进展，应查执行记录和正式入口。

Product Owner 要把允许开放的人群、渠道和已有义务讲给负责执行的人。假设本轮只授权 [Delegate](../organization/team.md#posts)（Product Owner 一侧的代表岗位）整理反馈和提出建议。即使发现另一批用户也需要这项服务，Delegate 仍须把扩围建议交给有权者决定。能否批准扩围取决于具体授权。

发布负责人协调时序与部署，架构人员判断回退对数据和依赖是否安全，可靠性人员观察真实流量、容量与异常。Chief（团队负责人）综合实际风险，给出继续、收窄或退回的专业意见。若变更已产生外部后果，退回旧程序也不会自动撤销它们。

遇到局部未就绪时，[限制开放会影响谁](../organization/responsibility.md#release-responsibility)由 Product Owner 说明。发布人员据此明确本次切换所涉及的用户和渠道。

## 用户、市场与支持同时进入新安排

产品已经运行，用户还可能不知道怎么进入，销售人员可能仍按旧价格承诺，支持人员也可能只能查看过期规则。商业发布要让价格和服务组合、销售受理、用户通知、使用指南、演示、人员培训和支持方式与开放范围相符。对外声明还须满足相应的法律和合规条件。内部产品可以不做媒体活动，仍要让受影响者知道新旧渠道的关系，谁接手尚未办完的工作。

## 从开放范围到实际流量 {#basis-work-launch}

分批开放时，执行方既要查首批用户能否进入新服务，也要查其余用户能否继续按原约定使用旧服务。若看板仍统计旧流量，指标再稳定也没有依据扩大开放。

开放前保留可比较的原有表现，开放后确认指标确实从正式入口产生，比较受益、失败与求助在不同人群中的分布。发现偏差时，先弄清待发布的版本本身是否有缺陷，实际开放的人群是否超出批准范围，或用户的设备和访问条件是否发生了变化。只看选中的新入口容易漏掉仍在支持期内的旧路径。见[小范围开放的比较条件](./fields.md#canary)。

架构人员能判断旧程序是否还读得懂新写入的数据。即使技术上能退，回退是否会中断已开始的用户工作，还要由有权者权衡。本次实际选择、所依据的信号、已通知的范围与待恢复事项，要随[日常服务责任](./operate.md#basis-work-operate)交给接手方。

<details id="booking-launch">
<summary>应用示例　会议室预订（选读） · 首批用户走的是哪条路？</summary>

**教学推演**　假设团队已能核对设施方的同笔记录，受测版本通过了相应验证，有权者也同意先向一组会议组织者开放。设施方已经把 14:00 的 A 会议室重新分配给申请人。发布人员用管理账号能查到有效预约 R2。首批员工从日历点进去，却只能看到“申请已收到”。

先核对员工实际进入的地址、所用身份和查询的数据来源。若日历仍把员工带到只记录申请的旧页面，设施方的分配依然有效，但产品还没有把结果交到员工手里。发布人员应暂缓扩大范围，修正入口，并请首批用户从原来的日历链接重新进入。

距 13:30 出发还有多久？若来不及修复，支持人员应在授权内请设施方核实并及时告知组织者。若仍查不清，就直说结果待核实，让组织者来得及另作安排。把靠人工才取得的结果单独记下，免得团队误以为新入口已经可用。

[上一例　Verify](./verify.md#booking-verify)　·　[下一例　Operate](./operate.md#booking-operate)

</details>

## 初期稳定和常态承接

AWS 的[初期稳定示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md)要求 Release Manager 核对开放期间的服务表现是否达到目标，逐项说明事件的严重程度和处置进展，确认转入日常值守的条件已经满足。

主要入口按约工作，关键异常受到控制，值守人员也能接手未结事项，团队才可以撤出初期的集中支持。进入 [Operate](./operate.md#phase-operate)，日常值守人员要知道哪个版本和配置正在提供服务、哪些用户仍依赖过渡措施、出现偏差时该与谁联系、谁有权处置。若值守人员能收工单却无权暂停错误操作，就要先补齐[接手条件](../organization/team.md#handoff)，或让能够处置的人继续负责。

即使前后由同一支团队负责，撤走临时人员和权限后，仍要确认[接收方能否从自己的环境处理遗留工作](./delivery.md#operational-transfer)。

## 应用边界　试点怎样影响范围外的人 {#example-launch}

交通服务只准备让一条线路的乘客试用新票价。手机购票显示正确，换乘时闸机却对其他线路的乘客也用了新折扣。试点限定了界面上的入口，底层计费规则却由多条线路共用。

发布人员先暂停扩大试点，按授权恢复受影响的计费路径。若无法隔离其他线路，就要重议这次开放的边界。

**规则何时生效，闸机何时切换？** 假设试点线路按进站时间计价，新价九点生效，闸机九点十分才切换。八点五十分进站的乘客即使九点二十分才出站，仍适用旧价。九点零五分进站的乘客已经适用新价。发布人员沿[实际配置](./fields.md#review-build)查明各闸机的切换时间，计费人员再根据进站记录，逐笔核对应扣金额与实扣金额，把差额交给有权者处置。仅凭这十分钟的延迟，无法断定哪张票扣错了钱。

对同一次自动切换，专业建议可以由人形成，也可以由 Agent 形成。若切换前才发现目标配置已换，先暂停受影响动作。[原来的批准和现在的操作权限](../evolution/professional-autonomy.md#release-advice)都不能说明新配置符合原条件。

在负责上线的人撤出之前，不妨找一张乘客已经进站、还没出站的车票。接班的人能否查明适用的票价、已经扣过的钱和补救期限？如果差额还没有退到乘客手里，这笔业务就得有人继续负责。带着这些未结事项进入 [Operate](./operate.md#phase-operate)。

## Launch 的来源与应用范围 {#basis-launch}

[Launch 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/README.md) · [固定流程原表第 536–566 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536-L566) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（22 项工作产物，9 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 向投资相关方说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [投资相关方沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md) | [536](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536) |
| 向组织内部说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [内部通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md) | [537](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L537) |
| 与媒体及分析方沟通 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [外部报道](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md) | [540](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L540) |
| 监测架构信号 | [Architect](../organization/team.md#role-architect) | [架构信号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md) | [543](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L543) |
| 协调发布现场 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [发布日安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md) | [544](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L544) |
| 执行发布沟通 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [实际发布沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md) | [545](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L545) |
| 保存切换前对照 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [上线前基线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md) | [549](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L549) |
| 编写版本说明 | [Release Manager](../organization/team.md#role-release-manager) | [版本说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md) | [550](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L550) |
| 部署产品并开放服务 | [Release Manager](../organization/team.md#role-release-manager) | [正式提供的产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md) | [551](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L551) |
| 核实生产关键行为 | [QA / Tester](../organization/team.md#role-qa-tester)、[Release Manager](../organization/team.md#role-release-manager) | [现场核实](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md) | [552](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L552) |
| 说明功能边界 | [Technical Writer](../organization/team.md#role-technical-writer) | [功能说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md) | [554](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L554) |
| 编写用户指南 | [Technical Writer](../organization/team.md#role-technical-writer) | [使用指南](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md) | [555](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L555) |
| 准备市场沟通材料 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [市场材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md) | [556](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L556) |
| 组织发布活动 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [发布公告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md) | [557](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L557) |
| 确定定价与组合 | [Sales & Marketing](../organization/team.md#role-sales-marketing)、[Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [价格与服务组合](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md) | [558](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L558) |
| 帮助内部人员掌握产品 | [Sales & Marketing](../organization/team.md#role-sales-marketing)、[Customer Support / Success](../organization/team.md#role-customer-support) | [销售与支持人员准备情况](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md) | [559](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L559) |
| 通知客户 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [用户通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md) | [560](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L560) |
| 准备演示 | [Developer](../organization/team.md#role-developer) | [演示资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md) | [561](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L561) |
| 接入实际事件 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer) | [指标采集接通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md) | [563](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L563) |
| 切换业务做法 | [Business Analyst](../organization/team.md#role-business-analyst) | [工作方式切换](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md) | [564](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L564) |
| 切换支持流程 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md) | [565](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L565) |
| 切换销售流程 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [销售过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md) | [566](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L566) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 观察发布实时指标 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [当天实际状态](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md) | [538](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L538) |
| 决定继续或回退 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Release Manager](../organization/team.md#role-release-manager) | [继续或回退](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md) | [539](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L539) |
| 确认团队贡献 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [经验与贡献](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md) | [541](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L541) |
| 判断回退是否安全 | [Architect](../organization/team.md#role-architect) | [回退安全认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md) | [542](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L542) |
| 组织放行评议 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [决定所需材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md) | [546](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L546) |
| 决定是否开放 | [Product Owner](../organization/team.md#role-product-owner)、[Release Manager](../organization/team.md#role-release-manager)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [放行决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md) | [547](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L547) |
| 取得法律合规意见 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Product Owner](../organization/team.md#role-product-owner) | [法律认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md) | [548](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L548) |
| 集中处理初期问题 | [Release Manager](../organization/team.md#role-release-manager)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [初期运行稳定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md) | [553](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L553) |
| 建立指标看板 | [Business Analyst](../organization/team.md#role-business-analyst) | [实时指标看板](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md) | [562](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L562) |

</details>

前一阶段　[Verify　核实开放条件](./verify.md#phase-verify)　·　接着读　[Operate　维持服务与价值](./operate.md#phase-operate)

[宣讲 43 · 从验证到用户取得结果，要核对四件事](../talks/web.md#slide-43)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
