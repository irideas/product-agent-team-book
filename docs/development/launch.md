# Launch　使用户取得服务并稳定初期运行 {#phase-launch}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Launch

[全书目录](../index.md#contents) · [按领域查术语](../lookup/terms.md#terms) · [随书宣讲](../talks/web.md#talk-web)

> **本章要点**　把获准开放、实际可达、用户能办成事和服务有人接手分开查证。发现其中一步落空，就要决定是否暂停扩大范围。

Verify 能说明产品准备到了哪一步。Launch 要把这些意见和剩余风险交给有权者决定，再按获准的范围向用户开放服务。团队要查清谁实际用上了产品、支持人员能否处理困难、哪些遗留事项需要继续照管。日常运行从这些事实接手。

[宣讲 43 · 从验证到用户取得，要找四种事实](../talks/web.md#slide-43)

## 放行决定的依据与权限

AWS 样例将项目负责人汇集的决定材料归在 Outcome，另列一项是否开放的决定。前者可以包含就绪依据、已知问题、风险和回退办法。后者才表达继续、暂不开放或带条件同意。原卡将 Product Owner 列为主责，发布负责人、赞助人参与。实际组织须查谁获权作决定、条件是否满足、谁能发起切换或回退。决定可能导致执行、延后或取消。已排日期和批准记录都不能证明切换已经发生。

Product Owner 要把允许开放的人群、渠道和已有义务讲给负责执行的人。Delegate（受托代表）可以指出遗漏的群体，不能自行同意扩大范围。发布负责人协调时序与部署，架构人员判断回退对数据和依赖是否安全，可靠性人员观察真实流量、容量与异常。Chief（团队负责人）综合实际风险，给出继续、收窄或退回的专业意见。若变更已产生外部后果，退回旧程序也不会自动撤销它们。

## 用户、市场与支持同时进入新安排

产品已经运行，用户还可能不知道怎么进入，销售人员可能仍按旧价格承诺，支持人员也可能只能查看过期规则。商业发布要让价格和包装、销售受理、用户通知、使用指南、演示、人员培训和支持方式与开放范围相符。对外声明还须满足相应的法律和合规条件。内部产品可以不做媒体活动，仍要让受影响者知道新旧渠道的关系，谁接手尚未办完的工作。

开放前保留可比较的原有表现，开放后确认指标确实从正式入口产生，比较受益、失败与求助在不同人群中的分布。初期集中支持期间，发现偏差要区分候选问题、投放不符与使用条件变化。只看选中的新入口容易漏掉仍在支持期内的旧路径。见[小范围开放的比较条件](./fields.md#canary)。

## 初期稳定和常态承接

当主要入口按约工作、关键异常受到控制、常态团队能够辨认并接手未结事项，集中支持才可以退出。Operate 接收真实组合、初始基线、有效的沟通与处置权限，以及仍依赖过渡措施的人。若接收方能收工单却无权暂停不当提供，应先落实[接手条件](../organization/team.md#handoff)，或保留有能力的承担者。即使是同一支团队，也要辨明临时资源撤走后谁仍能处置。

遇到局部未就绪时，[限制开放会影响谁](../organization/responsibility.md#release-responsibility)由 Product Owner 说明。发布人员另须核实真实路由遵守已经决定的限制。

能否从初期支持转入常态，还要看[接收方能否从自己的环境处理遗留工作](./delivery.md#operational-transfer)。

## 放行材料、决定和现场变化 {#basis-work-launch}

在 AWS 样例中，Project Manager 组织就绪材料，Product Owner 决定是否开放。若允许先向一个群体开放，执行方既要核该群体能进入，也要核其余群体仍按原约定得到服务。切换前保留可比较的表现，切换后查指标是否真正接入新入口。若图表仍在显示旧流量，就缺少继续扩大的依据。

架构人员能判断旧程序是否还读得懂新写入的数据。即使技术上能退，回退是否会中断已开始的用户工作，还要由有权者权衡。本次实际选择、所依据的信号、已通知的范围与待恢复事项，要随[日常服务责任](./operate.md#basis-work-operate)交给接手方。

## 应用边界　旧邀请仍指向最新稿 {#example-launch}

一款送审服务获准在某部门试用。新入口返回固定修订，旧邀请却仍取最新版。先查旧邀请是否在本次切换范围、是否仍受旧承诺保护，再沿[实际配置](./fields.md#review-build)查路由和开关。试点之外的旧服务仍可能负有义务。此时可以暂停扩大，继续支持旧用户，并把受影响的意见交给获准处置的人。新入口稳定并没有解决旧邀请上的争议。

同样一次批准后的自动切换，专业建议可以由人形成，也可以由 Agent 形成。若切换前才发现目标配置已换，先暂停受影响动作。[原来的批准和现在的操作权限](../evolution/professional-autonomy.md#release-advice)都不能说明新配置符合原条件。

## Launch 的来源与应用范围 {#basis-launch}

[Launch 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/README.md) · [固定流程原表第 536–566 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536-L566) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（22 项工作产物，9 项结果）</summary>

表内是活动和成果的中文简述及样例主责。英文 Role 名链接到书内的中文释义和跨阶段分工。成果名链接到外部原卡，行号链接到原流程表。具体完成条件、参与人和裁剪说明请查原卡。主责不授予决定权。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 样例主责 | 成果卡 | 原表行号 |
|---|---|---|---|
| 向投资相关方说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [投资相关方沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md) | [536](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536) |
| 向组织内部说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [内部通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md) | [537](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L537) |
| 与媒体及分析方沟通 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [外部报道](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md) | [540](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L540) |
| 监测架构信号 | [Architect](../organization/team.md#role-architect) | [架构信号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md) | [543](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L543) |
| 协调发布现场 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [发布日安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md) | [544](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L544) |
| 执行发布沟通 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [实际发布沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md) | [545](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L545) |
| 保存切换前对照 | [Business Analyst](../organization/team.md#role-business-analyst) | [上线前基线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md) | [549](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L549) |
| 编写版本说明 | [Release Manager](../organization/team.md#role-release-manager) | [版本说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md) | [550](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L550) |
| 执行部署开放 | [Release Manager](../organization/team.md#role-release-manager) | [正式提供的产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md) | [551](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L551) |
| 核实生产关键行为 | [QA / Tester](../organization/team.md#role-qa-tester) | [现场核实](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md) | [552](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L552) |
| 说明功能边界 | [Technical Writer](../organization/team.md#role-technical-writer) | [功能说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md) | [554](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L554) |
| 编写用户指南 | [Technical Writer](../organization/team.md#role-technical-writer) | [使用指南](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md) | [555](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L555) |
| 准备市场沟通材料 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [市场材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md) | [556](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L556) |
| 组织发布活动 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [发布公告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md) | [557](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L557) |
| 确定定价与组合 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [价格与服务组合](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md) | [558](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L558) |
| 帮助内部人员掌握产品 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [销售支持人员已准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md) | [559](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L559) |
| 通知客户 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [用户通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md) | [560](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L560) |
| 准备演示 | [Developer](../organization/team.md#role-developer) | [演示资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md) | [561](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L561) |
| 接入实际事件 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [指标采集接通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md) | [563](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L563) |
| 切换业务做法 | [Business Analyst](../organization/team.md#role-business-analyst) | [工作方式切换](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md) | [564](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L564) |
| 切换支持流程 | [客户支持](../organization/team.md#role-customer-support) | [支持过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md) | [565](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L565) |
| 切换销售流程 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [销售过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md) | [566](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L566) |

**Outcome · 决定与状态等结果**

| 专业活动 | 样例主责 | 成果卡 | 原表行号 |
|---|---|---|---|
| 观察发布实时指标 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [当天实际状态](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md) | [538](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L538) |
| 决定继续或回退 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [继续或回退](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md) | [539](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L539) |
| 确认团队贡献 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [经验与贡献](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md) | [541](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L541) |
| 判断回退是否安全 | [Architect](../organization/team.md#role-architect) | [回退安全认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md) | [542](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L542) |
| 组织放行评议 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [决定所需材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md) | [546](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L546) |
| 决定是否开放 | [Product Owner](../organization/team.md#role-product-owner) | [放行决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md) | [547](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L547) |
| 取得法律合规意见 | [Security & Compliance](../organization/team.md#role-security-compliance) | [法律认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md) | [548](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L548) |
| 集中处理初期问题 | [Release Manager](../organization/team.md#role-release-manager) | [初期运行稳定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md) | [553](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L553) |
| 建立指标看板 | [Business Analyst](../organization/team.md#role-business-analyst) | [实时指标看板](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md) | [562](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L562) |

</details>

前一阶段　[Verify　判断准备开放的范围](./verify.md#phase-verify)　·　接着读　[Operate　维持服务与持续价值](./operate.md#phase-operate)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
