# Launch · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

先分清决策所需的资料与决定本身，再核实际执行。附条件同意可能仍须等待，部署成功也可能尚未将流量切至目标批次。交接要看到运行方取得并使用有效输入。

## Outcome · 需要形成的结果 {#outcome}

### L538　live launch-day status {#l538}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L538>) Real-time launch metrics monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md>)　·　主责 **Product Sponsor**

投放窗口内关键运行证据可实时读到；被观察的信号及缺失范围可能不同于实际受影响者。

**进入依据**　KPI dashboard wired

**原卡完成判据**

- Connected KPI dashboard is live and visible to the Sponsor and launch team.
- Operational health view shows SLOs, errors, and latency in real time.
- Customer adoption signal view is accessible during the go-live window.

**出口信号**　The team can make live decisions rather than relying on post-hoc analysis.

**精简情形**　required — someone has to watch it go out

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L539　continue/rollback decision {#l539}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L539>) Launch rollback decision authority　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md>)　·　主责 **Product Sponsor**　·　相关方 Release Manager

依据实际投放信号作继续或回退取舍；回退命令发出、实际恢复和既有影响处理应分别核验。

**进入依据**　Deploy executed

**原卡完成判据**

- Decision is recorded with timestamp and the trigger signals that drove it.
- Communication issued to teams and customers is captured or linked.
- Follow-up actions for rollforward or recovery are assigned to named owners.

**出口信号**　The product either moves into hypercare or rollback, with no ambiguity in between.

**精简情形**　required — even the accelerated path needs a fallback call

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P21 异常处置核实影响及复发条件](./practices.md#p21) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L541　recognized team & captured wins {#l541}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L541>) Team recognition & celebration　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md>)　·　主责 **Product Sponsor**

确认有效贡献及保留可复用经验，不把一次顺利包装为方法普遍有效。

**进入依据**　Launch executed

**原卡完成判据**

- Recognition artifact (email, ceremony, or award) is produced and delivered.
- Brief capture of what worked is written down for reuse on future launches.
- Contributing teams and individuals are explicitly named in the recognition.

**出口信号**　The team moves into Operate and the next cycle with morale intact.

**精简情形**　optional when the squad celebrates in-squad

[P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L542　rollback safety sign-off {#l542}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L542>) Architectural rollback safety review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md>)　·　主责 **Architect**

对同版数据、在途义务及下游影响核回退是否会造成破坏；还需验证真实恢复能力。

**进入依据**　Migration dress rehearsal complete

**原卡完成判据**

- Rollback scenarios are validated end-to-end with results recorded.
- Data-migration reversibility is attested by the Architect in writing.
- Any non-reversible changes are named with an accompanying mitigation.

**出口信号**　The Sponsor can exercise rollback authority without uncertainty.

**精简情形**　required — rollback is a first-iteration safety net

[P10 兼容性核验界定组合](./practices.md#p10) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L546　go/no-go decision package {#l546}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L546>) Launch stage-gate coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md>)　·　主责 **Project Manager**

Project Manager 汇集同一候选的就绪、遗留、风险和回退依据，供有权者作决定。这里的 Outcome 是材料已足供评议。它以 L499 状态包 就绪等为进入条件，不能替代 L547 放行决定。

**进入依据**　Verify phase complete

**原卡完成判据**

- Readiness summary enumerates open items with owners.
- Risk posture is documented alongside the mitigation for each risk.
- Support, ops, and comms readiness attestations are captured from each function.

**出口信号**　The go/no-go meeting can make a crisp decision.

**精简情形**　optional when the go-no-go is a PO and tech-lead conversation

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L547　go/no-go decision {#l547}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L547>) Launch readiness review / go-no-go　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md>)　·　主责 **Product Owner**　·　相关方 Release Manager, Product Sponsor

决定值是 go（放行）、no-go（不放行）或 conditional（附条件）。出口信号记载部署实际执行、延后或取消。二者没有固定的一一对应关系。即使已放行，部署也可能因窗口变化而延后。附条件决定还要查清条件满足即生效，还是只允许重新提交。即使部署完成，也须在指定人群的实际入口证明已经开放。

**进入依据**　Decision package complete

**原卡完成判据**

- Decision is recorded with its rationale.
- Conditions or caveats attached to the decision are written down.
- Communications triggered by each outcome are specified.

**出口信号**　Deploy executes, slips, or cancels — explicitly.

**精简情形**　required — the explicit call to ship is needed

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L548　legal approval {#l548}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L548>) Legal & compliance final sign-off　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md>)　·　主责 **Security & Compliance**　·　相关方 Product Owner

具备法律专业授权的主体就特定投放范围确认适用义务；相关资料仍不足以作全面法律结论。

**进入依据**　Compliance readiness review complete

**原卡完成判据**

- Approval scope and limitations are stated explicitly.
- Every launch-blocking item is listed with its resolution status.
- Open legal items name owners and deadlines.

**出口信号**　The product can be sold and used without legal surprise.

**精简情形**　required when regulated or contracted; otherwise skip

[P12 隐私与合规评价界定用途与限制](./practices.md#p12) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L553　stabilized launch window {#l553}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L553>) Launch war room / hypercare　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md>)　·　主责 **Release Manager**　·　相关方 Site Reliability Engineer

实地信号支持逐步解除投放加强值守；应有接续方和残余问题处理。

**进入依据**　Deploy executed

**原卡完成判据**

- SLO performance across the launch window is captured against target.
- Incident summary lists each incident with severity and resolution status.
- Transition-to-steady-state criteria are documented and confirmed met.

**出口信号**　Operate becomes the home phase; hypercare wraps.

**精简情形**　slim — a short hypercare window with an on-call person is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20) · [P21 异常处置核实影响及复发条件](./practices.md#p21)

### L562　live launch KPI dashboard {#l562}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L562>) Launch KPI dashboard setup　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md>)　·　主责 **Business Analyst**

正式环境的收益指标有有效定义、数据与访问入口；看板绿灯不能代替人实际取到结果。

**进入依据**　KPI definitions approved

**原卡完成判据**

- Every KPI from the approved KPI definitions is rendered live on the dashboard.
- Segmentation by cohort is available wherever the KPI definition calls for it.
- Pre-launch baseline snapshot is displayed alongside the live value for comparison.

**出口信号**　Anyone in the org can see whether the launch is succeeding.

**精简情形**　required — MVP evaluation happens here

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

## Artifact · 可以检查的产物 {#artifact}

### L536　board/investor launch narrative {#l536}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536>) Board / investor launch briefing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md>)　·　主责 **Product Sponsor**

**输入示例**　Approved business case and any in-flight reforecast

**原卡完成判据**

- Thesis restatement names the problem, the bet, and the strategic fit in plain language.
- Launch scope summary separates what is live, what is deferred, and what is next.
- KPIs to watch are listed with the cadence of future board updates.
- Commercial model, pricing, and ramp expectations are stated with reference to business-case assumptions.
- Top risks and mitigations — including rollback posture — are documented.

**下游用途示例**　Board members and investors — approve continued investment posture

**精简情形**　optional when the MVP is not a board event

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L537　internal launch announcement {#l537}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L537>) Internal all-hands launch communication　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md>)　·　主责 **Product Sponsor**

**输入示例**　Released product in production and production validation result

**原卡完成判据**

- Plain-language summary names what is now live and the audiences it serves.
- Teams and individuals who delivered the launch are named in the recognition section.
- Each affected function has a stated action to take starting today.
- Links to customer-facing assets, release notes, and support playbooks are embedded.
- KPIs the company will watch and where to follow them are identified.

**下游用途示例**　All employees — know what launched and what they owe the product

**精简情形**　slim — a short Slack or email to the company is enough

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L540　analyst/press coverage {#l540}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L540>) External analyst & press engagement　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md>)　·　主责 **Product Sponsor**　·　相关方 Sales & Marketing

**输入示例**　Warmed market & analyst briefings from Verify

**原卡完成判据**

- Analyst briefing attendee list names every participant and lists the takeaway themes recorded from each briefing.
- Every quote carries explicit clearance status for reuse in sales and marketing assets.
- Press hits are logged with outlet, reach figure, and sentiment assessment.
- Embargo status and scheduled publication date are stated for each piece.
- Correction log captures every inaccurate coverage item and the correction status.

**下游用途示例**　Sales & Marketing — weave quotes into decks, battlecards, and website

**精简情形**　optional when the MVP is not publicly announced

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L543　architectural launch signals {#l543}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L543>) Architectural launch signals monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md>)　·　主责 **Architect**

**输入示例**　Architecture document and NFR targets

**原卡完成判据**

- Watchlist names each architectural SLI tracked (latency percentiles, queue lag, DB contention, cache hit rates, partner API error rates).
- Every signal has a threshold tied to a specific NFR or capacity model assumption.
- Dashboard link and alert route are recorded for each signal on the watchlist.
- Escalation path identifies the named owner and next step when a signal trips.
- Known-unknowns being watched for the first time in production are explicitly listed.

**下游用途示例**　Release Manager and SRE — use signals as inputs to continue/rollback calls

**精简情形**　slim — the KPI and telemetry dashboard covers this

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L544　launch run-of-show {#l544}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L544>) Launch day coordination / command center　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md>)　·　主责 **Project Manager**

**输入示例**　Deployment runbook and rollback plan from Release Manager

**原卡完成判据**

- Timeline lists T-minus and T-plus steps with a named owner for each.
- Command center roster documents shift coverage and communication channels.
- Gated decision points (go/no-go, continue/rollback) are called out with the decider named.
- Rollback procedure is documented and the authorizing role is identified.
- Exit criteria for hypercare standdown are stated.

**下游用途示例**　Release Manager — executes deploy steps per the timeline

**精简情形**　slim — a one-page timeline is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L545　executed launch comms {#l545}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L545>) Launch comms execution　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md>)　·　主责 **Project Manager**

**输入示例**　Stakeholder comms plan and cadence from Plan phase

**原卡完成判据**

- Comms schedule lists owner, channel, audience, and send time for every planned item.
- Approval status and legal or PMM sign-off are recorded per item.
- Actual send timestamps are captured and any delta from plan is noted.
- Content snapshots or links to canonical versions are attached for every sent message.
- Amendments and corrections shipped during the day are logged.

**下游用途示例**　Sponsor — confirms message discipline for the board

**精简情形**　optional when the MVP is a private beta

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L549　pre-launch metrics baseline {#l549}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L549>) Launch baseline snapshot　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md>)　·　主责 **Business Analyst**　·　相关方 Product Owner

**输入示例**　KPI definitions from Define phase

**原卡完成判据**

- Each KPI is captured with its precise definition, formula, and source system.
- Baseline value, measurement window, and sample size are recorded per KPI.
- Segmentation baselines exist for every cohort, geo, or plan the business case cares about.
- Known data caveats and exclusions are documented alongside the baseline.
- Target trajectory from the approved business case is stated and linked.

**下游用途示例**　Product Owner and Sponsor — anchor the board narrative and reforecast in Iterate

**精简情形**　required — MVP impact can't be measured without a baseline

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L550　release notes {#l550}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L550>) Write release notes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md>)　·　主责 **Release Manager**

**输入示例**　Feature documentation and user guides from Technical Writer

**原卡完成判据**

- Version, release date, and deployment scope are stated at the top.
- New features and enhancements link to corresponding documentation.
- Bug fixes are mapped to issue IDs.
- Breaking changes are called out with migration guidance.
- Known issues are listed with workarounds and ETA.

**下游用途示例**　Customers and channel partners — decide whether and how to upgrade

**精简情形**　required — even a one-line "v0.1: this exists" note

[P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L551　released product in production {#l551}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L551>) Deploy / release execution　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md>)　·　主责 **Release Manager**

**输入示例**　Deployment runbook and rollback plan

**原卡完成判据**

- Release version and full bill-of-materials (services, images, migrations) are recorded.
- Deployment timestamps are captured per environment and per wave.
- Feature flag state at launch is documented.
- Database migrations applied are listed with reversible or irreversible status.
- Sign-off from Release Manager, SRE, and on-call engineer is captured.

**下游用途示例**　SRE and on-call — authoritative "what is running" for incident response

**精简情形**　required — the deploy is the point

[P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L552　production validation {#l552}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L552>) Post-deploy production smoke tests　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md>)　·　主责 **QA/Tester**　·　相关方 Release Manager

**输入示例**　Released product in production (BOM and deploy confirmation)

**原卡完成判据**

- Smoke suite coverage is mapped to every critical user journey.
- Integration health checks executed against each upstream and downstream partner.
- KPI telemetry emission was spot-checked and the result recorded.
- Pass/fail result per scenario is recorded with timestamp.
- QA lead sign-off is captured.

**下游用途示例**　Release Manager — input to stabilized launch window decision

**精简情形**　required — the MVP has to actually work in prod

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L554　feature documentation {#l554}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L554>) Create feature documentation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md>)　·　主责 **Technical Writer**

**输入示例**　Design specification and API specification

**原卡完成判据**

- Every launching feature has its own page covering purpose, prerequisites, and outcomes.
- Setup and configuration steps include screenshots or code samples per page.
- Permissions and role requirements are stated on every page.
- Limits, quotas, and edge-case behavior are documented for each feature.
- Worked examples and common recipes appear on each feature page.

**下游用途示例**　End users and administrators — resolve their own tasks

**精简情形**　slim — what it does and how to use it, in one place

[P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L555　user guides {#l555}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L555>) Draft user guides　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md>)　·　主责 **Technical Writer**

**输入示例**　User personas and journey maps from Discover and Design

**原卡完成判据**

- Getting started / quickstart path is published and linked from the product entry point.
- End-to-end workflow guides exist for the top 3–7 jobs-to-be-done.
- Troubleshooting decision trees cover the common failure modes.
- Glossary of product-specific terms is included.
- Headings and anchor links are structured for search discoverability.

**下游用途示例**　New users and trial evaluators — self-serve onboarding

**精简情形**　optional when the MVP is self-explanatory or internal

[P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L556　marketing collateral {#l556}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L556>) Create marketing resources & battlecards　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md>)　·　主责 **Sales & Marketing**

**输入示例**　Pricing & packaging plan

**原卡完成判据**

- Positioning and messaging framework answers who, what, and why us in writing.
- Pitch deck and modular slide library are published and accessible to the field.
- Customer-facing one-pagers exist for each target persona or use case.
- Battlecards cover each named key competitor.
- Objection handlers and pricing-pushback responses are documented.

**下游用途示例**　Account executives and SEs — run the sales motion

**精简情形**　optional when the MVP is not externally marketed

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L557　launch announcement {#l557}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L557>) Launch event　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md>)　·　主责 **Sales & Marketing**

**输入示例**　Pricing & packaging plan (analysts will ask)

**原卡完成判据**

- Hero message is stated with its supporting proof points listed.
- Press release includes quotes from customer, partner, and internal spokespeople.
- Blog post or hub page links out to deeper assets.
- Launch event plan names the format (live stream, webinar, keynote) and schedule.
- Every claim carries Legal and Security & Compliance review status.

**下游用途示例**　Prospective customers — top-of-funnel demand signal

**精简情形**　optional when the MVP is private

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L558　pricing & packaging plan {#l558}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L558>) Pricing & packaging decision　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md>)　·　主责 **Sales & Marketing**　·　相关方 Product Owner, Product Sponsor

**输入示例**　Pricing benchmark report from Discover

**原卡完成判据**

- Tiers and bundles list included capabilities and limits for each.
- List price, floor price, and discount matrix by segment are documented.
- Billing unit and metering approach are specified for every SKU.
- Trial, PLG, and freemium rules are written down.
- Legal review status is recorded for terms and disclosures.

**下游用途示例**　Sales — quote and negotiate with confidence

**精简情形**　optional when the MVP isn't monetized

[P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L559　trained sales & support teams {#l559}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L559>) Internal enablement / training　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md>)　·　主责 **Sales & Marketing**　·　相关方 Customer Support

**输入示例**　Marketing collateral and demo assets

**原卡完成判据**

- Curriculum is defined by role (AE, SE, SDR, CSM, support tiers).
- Training completion rosters with scores are recorded.
- Demo certification pass-offs are captured for every seller required to demo.
- Battlecard and objection-handling quiz results are logged.
- Remediation plan is documented for anyone not yet certified.

**下游用途示例**　Sales leadership — confirm bench readiness before launch gate

**精简情形**　optional when no sales or support motion exists yet

[P22 用户支持查明个案是否解决](./practices.md#p22) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L560　launch announcement emails/notices {#l560}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L560>) Customer communications　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md>)　·　主责 **Sales & Marketing**

**输入示例**　Release notes and known-issues list

**原卡完成判据**

- Segmented email templates exist with variants per persona or plan.
- In-product announcement banners or modals are authored and ready to publish.
- Status page and change-window notices are drafted for each affected surface.
- Migration or action-required messages name the affected customer segments and the required action.
- Send schedule and suppression rules are specified per audience.

**下游用途示例**　Existing customers — discover and adopt new capability

**精简情形**　optional when the MVP is private

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L561　demo assets {#l561}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L561>) Create sample data & demos　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md>)　·　主责 **Developer**

**输入示例**　Pitch deck and demo script from Sales & Marketing

**原卡完成判据**

- Demo tenant(s) are provisioned with representative data and permissions in place.
- Reset and re-seed scripts return the environment to a named, known state.
- Sample datasets cover each key persona and use case on the pitch story.
- Scripted demo flows align step-by-step with the pitch deck.
- Ownership and refresh cadence are named for the demo environment.

**下游用途示例**　Sales engineers — live demos in deals

**精简情形**　optional when no external demos are planned

[P23 技术写作界定说明可依赖的版本](./practices.md#p23) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L563　connected KPI data pipeline {#l563}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L563>) Wire KPI events into dashboard　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Developer

**输入示例**　KPI definitions and verified KPI telemetry from Verify

**原卡完成判据**

- Event schema and contract are defined for every KPI the pipeline delivers.
- Pipeline topology documents each ingestion and transformation stage end-to-end.
- Freshness, completeness, and latency SLIs are stated with target values.
- Backfill and replay procedures are documented and runnable.
- Access controls on raw and aggregated data are specified.

**下游用途示例**　Business Analyst — trusts the dashboard as source for benefits tracking

**精简情形**　required — the dashboard has to be fed

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L564　rolled-out process changes {#l564}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L564>) Process change rollout to impacted business teams　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md>)　·　主责 **Business Analyst**

**输入示例**　Process models (as-is / to-be) from Define

**原卡完成判据**

- Each impacted function has an updated SOP with a change summary.
- Training completion is recorded per team and role.
- New system access and permissions are verified in place.
- Cutover dates and any parallel-run windows are documented.
- Steady-state owner is named for every rolled-out process.

**下游用途示例**　Impacted internal teams — operate the new way from day one

**精简情形**　optional when the MVP doesn't change business processes

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L565　live support processes {#l565}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L565>) Execute support process cutover　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md>)　·　主责 **Customer Support**

**输入示例**　Support process model from Define

**原卡完成判据**

- Routing and priority rules for the new product are configured in the ticketing system.
- Tagging taxonomy is documented so tickets can be analyzed later.
- SLA targets are stated by severity and channel.
- Escalation paths into engineering and the hypercare war room are named.
- Knowledge base articles and macros are published and linked from day one.

**下游用途示例**　Support agents — execute triage and resolution

**精简情形**　optional when there is no formal support motion

[P22 用户支持查明个案是否解决](./practices.md#p22) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L566　live sales processes {#l566}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L566>) Execute sales process cutover　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md>)　·　主责 **Sales & Marketing**

**输入示例**　Pricing & packaging plan

**原卡完成判据**

- Product, SKU, and pricing catalog entries exist and are live in CRM/CPQ.
- Quote templates and approval workflows are configured end-to-end.
- Deal-desk rules and the discount authority matrix are published.
- Compensation plan covering the new SKUs is signed and in effect.
- Pipeline reports and dashboards isolate the new product.

**下游用途示例**　Account executives and managers — run the new motion

**精简情形**　optional when there is no sales motion

[P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)
