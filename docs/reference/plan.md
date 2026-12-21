# Plan · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

计划应当暴露不具备的工程条件。比较承诺的资源、实际到位的人与可以重验的环境。已获准的并行工作可继续，缺少关键依赖时不可把排期当开工。

## Outcome · 需要形成的结果 {#outcome}

### L318　approved resource commitment {#l318}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L318>) Approve staffing & resourcing plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md>)　·　主责 **Product Sponsor**

相关人员、环境和资金真的按约可用；计划写到了不说明已可开始。

**进入依据**　Staffing & resourcing plan drafted

**原卡完成判据**

- Every staffed role lists a named person and start date
- Environment and infrastructure commitments are recorded
- Conditional resources are paired with an explicit trigger
- Sponsor approval is captured against the commitment

**出口信号**　Team onboarding can begin against a real roster.

**精简情形**　required — knowing who is committed matters even for a squad

[P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L320　portfolio priority decision {#l320}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L320>) Resolve cross-portfolio priority conflicts　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/portfolio-priority-decision.md>)　·　主责 **Product Sponsor**　·　相关方 Architect

有权者取舍多个举措争用的资源与先后；其他原有义务仍要另行结清。

**进入依据**　Dependencies and shared-platform needs identified

**原卡完成判据**

- Each conflict is named with the chosen resolution
- Impact to each affected initiative is documented
- Re-visit triggers are specified in case circumstances change
- Sponsor decision is recorded with date

**出口信号**　The project plan is consistent with the rest of the portfolio, not competing with it.

**精简情形**　optional when there is no portfolio-level contention

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L321　baselined schedule & budget commitment {#l321}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L321>) Approve delivery baseline　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/baselined-schedule-budget-commitment.md>)　·　主责 **Product Sponsor**　·　相关方 Project Manager

形成当前有效的范围、里程碑与投入比较依据；后续偏差按有权变更判断。

**进入依据**　Draft schedule complete

**原卡完成判据**

- Critical-path schedule is baselined and recorded
- Budget baseline includes a spend plan
- Change-control thresholds and process are documented
- Sponsor and PM sign-off are captured against the baseline

**出口信号**　Every weekly status report compares actual to baseline, not to a moving target.

**精简情形**　slim — a committed first-iteration window is enough

[P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L323　escalation policy {#l323}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L323>) Set risk appetite & escalation thresholds　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/escalation-policy.md>)　·　主责 **Product Sponsor**

具备哪些事实需要谁在多长时间内干预的可执行条件；通知不等于解决。

**进入依据**　Risk register exists

**原卡完成判据**

- Severity levels are defined with response SLAs
- Escalation path is specified by role
- Risk appetite statement names what's acceptable without escalating
- Sponsor approval is recorded against the policy

**出口信号**　The team knows exactly when to involve the Sponsor, and the Sponsor knows what demands their attention.

**精简情形**　slim — "who to call when" in one paragraph is enough

[P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L324　internal kickoff announcement {#l324}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L324>) Initiative kickoff & internal announcement　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/internal-kickoff-announcement.md>)　·　主责 **Product Sponsor**

已按内部治理通知目标、安排和实际承担者；不从一份公告推断团队完成接任。

**进入依据**　Resources approved

**原卡完成判据**

- Announcement states what is being built and why
- Team, Sponsor, PO, and core roles are named
- Engagement path for other teams to raise dependencies is specified
- Sponsor signature is captured on the announcement

**出口信号**　Other teams know the initiative exists and where to go with questions.

**精简情形**　optional when the squad is already aligned

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L346　approved benefits plan {#l346}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L346>) Approve benefits realization plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-benefits-plan.md>)　·　主责 **Product Sponsor**

有权者认可预期收益、如何测量、何时查和由谁持续负责；不能报为收益已实现。

**进入依据**　KPI definitions in place

**原卡完成判据**

- Benefits list records metrics and target values for each benefit
- Measurement cadence and owner are named per benefit
- Dependencies on upstream activities (telemetry, dashboards) are captured
- Sponsor approval is recorded against the plan

**出口信号**　Every benefit is owned, measured, and tied to a review cadence.

**精简情形**　optional when the benefits plan itself is optional

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

## Artifact · 可以检查的产物 {#artifact}

### L319　skills requirement input {#l319}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L319>) Technical skills & roles requirement　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md>)　·　主责 **Architect**

**输入示例**　Approved architecture document and ADRs from Design

**原卡完成判据**

- Skill taxonomy is tied to the architectural components that need it
- Quantity and proficiency level (lead vs. contributor) are specified per skill
- Timing is captured for when each skill must be on-seat
- Current-bench gaps are listed with a proposed remedy (hire, contract, upskill, partner)
- Cross-team dependencies on scarce skills are called out
- Risks where single-threaded skills threaten the critical path are flagged

**下游用途示例**　Product Sponsor — uses it to approve resource commitment and unlock budget

**精简情形**　optional when the existing squad covers the MVP

[P27 岗位接续辨认能力缺口](./practices.md#p27)

### L322　technical milestone plan {#l322}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L322>) Technical milestone sequencing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/technical-milestone-plan.md>)　·　主责 **Architect**

**输入示例**　Approved architecture document and integration map

**原卡完成判据**

- Milestones are ordered with clear technical acceptance criteria
- Dependencies between milestones show what blocks what
- Integration/handshake dates with external teams or vendors are captured
- Infrastructure-readiness gates (environments, networking, data) are listed
- NFR verification milestones (perf baseline, load, failover drill) are included
- Risk-reduction spikes are timed before commitments lock

**下游用途示例**　Project Manager — lays it into the iteration plan and critical path

**精简情形**　slim — the MVP milestones are the iterations themselves

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L325　prioritized backlog {#l325}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L325>) Manage product backlog　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/prioritized-backlog.md>)　·　主责 **Product Owner**

**输入示例**　Approved requirements and MVP scope statement

**原卡完成判据**

- Items are ordered with value rationale captured for the top slice
- Acceptance criteria (or links to them) exist for near-term items
- Sizing/estimates from engineering are attached to ready items
- Dependencies and enablers are flagged inline
- Stakeholder commitments and dates are recorded where they exist
- Each item's refinement state (raw, groomed, ready, in progress) is visible

**下游用途示例**　Developers — pull top items into iteration planning

**精简情形**　required — there has to be a "next thing"

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02)

### L326　delivery-ready work items {#l326}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L326>) Backlog decomposition (features → work items)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md>)　·　主责 **Product Owner**　·　相关方 Business Analyst

**输入示例**　Prioritized backlog (what to decompose next)

**原卡完成判据**

- Every item has a clear title and problem statement at story/task grain
- Each item lists testable acceptance criteria
- Each item carries an engineering size estimate
- Dependencies (upstream items, external teams, data, design) are called out
- Each item links back to parent feature/epic and source requirement
- Definition-of-ready signoff state is recorded

**下游用途示例**　Developers — pull these into iterations and implement

**精简情形**　required — items must be actionable

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P06 需求维护确定适用条款](./practices.md#p06)

### L327　enabler backlog {#l327}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L327>) Architecture runway / technical enablers　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/enabler-backlog.md>)　·　主责 **Architect**　·　相关方 Developer

**输入示例**　Approved architecture document and ADRs

**原卡完成判据**

- Each enabler has a problem statement and target capability
- Acceptance criteria are stated (via developer-velocity or NFR signals where applicable)
- Dependencies on vendors, platform teams, or other enablers are listed
- Each enabler carries an engineering size estimate
- Sequencing rationale names the feature work each enabler unblocks
- Risk flags mark enablers with compounding cost if deferred

**下游用途示例**　Product Owner — interleaves enablers with feature stories in the prioritized backlog

**精简情形**　slim — only the enablers the MVP actually needs

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L328　telemetry plan {#l328}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L328>) Analytics & telemetry instrumentation planning　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/telemetry-plan.md>)　·　主责 **Architect**

**输入示例**　KPI definitions and SLOs

**原卡完成判据**

- Event catalog lists names, properties, and semantic definitions
- Events are mapped to consumers (KPI dashboard, SLO alerts, billing, analytics)
- Sampling rates, retention, and PII handling are specified per stream
- Trace propagation and correlation ID strategy are documented
- Ingestion architecture (collectors, pipelines, sinks) is described
- Cost estimate and growth model are captured

**下游用途示例**　Developers — implement instrumentation per the catalog during Build

**精简情形**　required — the MVP cannot be evaluated without telemetry

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L329　feature flag plan {#l329}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L329>) Feature flag strategy　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md>)　·　主责 **Architect**　·　相关方 Developer

**输入示例**　Deployment runbook — flags are a rollback lever

**原卡完成判据**

- Flag types and naming conventions are defined
- Targeting-rule dimensions (cohort, percentage, geography, tenant) are specified
- Lifecycle rules cover creation, ownership, and cleanup SLAs
- Platform choice and integration pattern are documented
- Default behavior on flag-service outage is specified
- Audit and change-logging requirements are stated

**下游用途示例**　Developers — build to the pattern when adding flags

**精简情形**　required — MVPs need a safe way to turn things off

[P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L330　provisioned environments {#l330}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L330>) Infrastructure / environment provisioning　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Architecture document and integration map

**原卡完成判据**

- Environment inventory lists every tier (dev, CI, staging, prod, sandbox/demo)
- IaC repo links and module versions are captured per environment
- Network, DNS, and IAM posture are documented per environment
- Secrets and config management approach is specified
- Observability agents, log routing, and alert endpoints are installed
- Cost guardrails and auto-teardown policies are defined for ephemeral environments

**下游用途示例**　Developers — deploy to dev/CI and debug against staging

**精简情形**　required — the MVP has to run somewhere

[P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L331　working CI/CD pipeline {#l331}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L331>) CI/CD pipeline setup　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/working-ci-cd-pipeline.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Developer

**输入示例**　Provisioned environments and deployment targets

**原卡完成判据**

- Stage definitions (build, unit, integration, SAST/SCA, artifact publish, deploy) are documented
- Trigger model per branch/environment (PR, merge, tag, scheduled) is specified
- Quality gates (coverage thresholds, vuln severity, test results) are defined
- Artifact signing and provenance (SBOM, attestations) are configured
- Promotion strategy across environments is described
- Pipeline observability and MTTR for pipeline failures are captured

**下游用途示例**　Developers — push code and consume pipeline feedback hundreds of times a week

**精简情形**　required — manual deploys scale to about one MVP

[P14 增量集成交出可运行组合](./practices.md#p14) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L332　service-level objectives {#l332}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L332>) SLA / SLO definition　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/service-level-objectives.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Product Owner

**输入示例**　KPI definitions and critical user journeys from the PO

**原卡完成判据**

- SLIs are defined per critical user journey
- Each SLI has an SLO target and time window
- Error budget and burn policy are specified
- External SLA commitments and margin to SLO are documented
- Measurement source (telemetry events per SLI) is named
- Reporting cadence and review cycle are defined

**下游用途示例**　Developers — build to the latency and correctness targets

**精简情形**　slim — a single availability target plus an error-rate ceiling is enough

[P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L333　onboarded team {#l333}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L333>) Team onboarding & ramp-up　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md>)　·　主责 **Project Manager**

**输入示例**　Skills requirement input and approved resource commitment

**原卡完成判据**

- Roster lists roles, start dates, and allocation percentage for every member
- Access checklist (repos, environments, ticketing, docs, comms, cloud) is complete per person
- Required trainings (security, privacy, domain) are recorded as completed
- Each member's local dev environment is verified by a first green PR
- Introductions to upstream and downstream teams are logged
- Known risks on specific members (partial allocation, notice periods) are called out

**下游用途示例**　Product Sponsor — sees team is materially ready before committing to baseline

**精简情形**　optional when the team already knows the domain and tools

[P27 岗位接续辨认能力缺口](./practices.md#p27)

### L334　iteration plan {#l334}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L334>) Iteration / milestone planning　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/iteration-plan.md>)　·　主责 **Project Manager**

**输入示例**　Baselined schedule and technical milestone plan

**原卡完成判据**

- Iteration dates, length, and ceremonies are documented
- Capacity per iteration is listed by role or skill
- Target scope per iteration names features, enablers, and milestones
- Demo audience and review cadence are specified
- External hand-off or integration dates in-scope are captured
- Known time-off, holidays, and capacity risks are flagged

**下游用途示例**　Developers and Designers — plan work commitments in each iteration

**精简情形**　slim — a next-iteration plan plus a rough second is enough

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L335　assigned workitems & daily status {#l335}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L335>) Assign & manage workitems　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/assigned-workitems-daily-status.md>)　·　主责 **Project Manager**

**输入示例**　Iteration plan and delivery-ready work items

**原卡完成判据**

- Every in-flight item lists exactly one owner
- Each item records a current state (not started, in progress, blocked, in review, done)
- Items exceeding expected time in a state carry an aging indicator
- Daily standup notes capture blockers and help-needed items
- Each item links to associated PRs, designs, and test artifacts

**下游用途示例**　Developers and QA — see their queue and surface blockers

**精简情形**　optional when the squad uses a standup and a board directly

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L336　feature/epic status report {#l336}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L336>) Track features & epics　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-epic-status-report.md>)　·　主责 **Project Manager**

**输入示例**　Iteration plan and assigned workitems & daily status

**原卡完成判据**

- Each feature/epic lists an owner and target iteration/milestone
- RAG status is accompanied by reasoning, not just a color
- A forecast completion date is compared against baseline per feature
- Top risks and mitigations are named per feature
- Blocking dependencies list owners and ETAs
- Scope changes since the last report are captured

**下游用途示例**　Product Owner — trades scope vs. time when a feature is at risk

**精简情形**　optional when status lives on the board and in-person

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L337　resource schedule {#l337}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L337>) Resource tracking & scheduling　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/resource-schedule.md>)　·　主责 **Project Manager**

**输入示例**　Approved resource commitment and skills requirement input

**原卡完成判据**

- Allocation matrix covers each person across each iteration
- Specialist and shared-resource bookings with other programs are captured
- Time-off and holiday calendar is merged in
- Ramp-up/ramp-down curves are noted for new hires and contractors
- Gaps vs. skills requirement list a planned remedy
- Vendor and partner resource commitments include dates

**下游用途示例**　Engineering Manager — sees their team's committed load

**精简情形**　optional when the squad is dedicated to the MVP

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L338　risk register {#l338}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L338>) Risk identification & escalation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/risk-register.md>)　·　主责 **Project Manager**　·　相关方 Product Sponsor

**输入示例**　Feasibility memo and technical feasibility findings

**原卡完成判据**

- Each risk is stated in "because X, there's a chance of Y, leading to Z" form
- Probability and impact are scored per risk
- Owner and review cadence are assigned per risk
- Mitigation plan and escalation trigger are specified
- Status history is preserved so the trend is visible
- Risks tie to contingency budget or schedule reserve where applicable

**下游用途示例**　Product Sponsor — uses top risks in executive updates and steering reviews

**精简情形**　slim — a short list of "what could kill this" is enough

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L339　test plan {#l339}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L339>) Test strategy　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md>)　·　主责 **QA/Tester**

**输入示例**　Approved requirements and testable acceptance criteria

**原卡完成判据**

- Scope, assumptions, and out-of-scope items are documented
- Risk-based coverage strategy differentiates exhaustive, sampled, and exploratory areas
- Test levels (unit, integration, contract, E2E, perf, a11y, sec) list ownership per level
- Environment needs, test data strategy, and refresh cadence are specified
- Entry/exit criteria are defined per test type and for the overall verify stage
- Automation strategy, tooling, and reporting approach are captured

**下游用途示例**　Developers — build automation and in-stream tests aligned to the plan

**精简情形**　slim — a one-page "what we test at which layer" is enough; TDD covers the rest

[P10 兼容性核验界定组合](./practices.md#p10) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L340　security test plan {#l340}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L340>) Security test plan contribution　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/security-test-plan.md>)　·　主责 **Security & Compliance**　·　相关方 QA/Tester

**输入示例**　Threat model and approved security patterns from Design

**原卡完成判据**

- Security test scope and out-of-scope items are explicit
- Tool inventory (SAST, SCA, secrets, container, DAST, IAST) names run points
- Abuse-case and negative-path catalogs exist per threat
- Pen-test engagement scope, timing, and retest plan are defined
- Compliance controls are mapped to verification tests
- Vulnerability severity rubric and remediation SLAs are stated

**下游用途示例**　QA/Tester — executes joint campaigns and integrates with main test reporting

**精简情形**　required when applicable regulations or a threat model exist; otherwise slim

[P11 防护设计说明控制效果](./practices.md#p11) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L341　pipeline security controls {#l341}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L341>) Define security & compliance controls in pipeline　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/pipeline-security-controls.md>)　·　主责 **Security & Compliance**

**输入示例**　Working CI/CD pipeline from SRE

**原卡完成判据**

- Control catalog maps each control back to its source requirement
- Tool configuration (rules, severity thresholds, allowlists) is specified per control
- Pipeline enforcement points (pre-merge, post-merge, pre-deploy) are named
- Artifact signing and provenance attestation requirements are stated
- Exception/waiver process and review cadence are defined
- Evidence-capture path for audit is documented

**下游用途示例**　SRE and Developers — operate in the pipeline these controls govern

**精简情形**　required — SAST and SCA in CI are cheap insurance

[P11 防护设计说明控制效果](./practices.md#p11)

### L342　evidence collection plan {#l342}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L342>) Compliance evidence plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/evidence-collection-plan.md>)　·　主责 **Security & Compliance**

**输入示例**　Applicable regulations list and security control requirements

**原卡完成判据**

- Each control lists evidence requirements (what, how often, who produces)
- Source system is named per evidence stream
- Retention period and storage location are specified per evidence type
- Automation status is marked per control, with a gap plan where manual
- Evidence review cadence and sign-off are defined
- Audit-export format and responsible party are captured

**下游用途示例**　Internal auditors — map evidence to controls during audits

**精简情形**　required when regulated; otherwise skip

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L343　IR plan & runbook {#l343}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L343>) Incident response plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/ir-plan-runbook.md>)　·　主责 **Security & Compliance**

**输入示例**　Threat model and applicable regulations

**原卡完成判据**

- Severity taxonomy defines criteria for each level
- Roles and paging tree (incident commander, comms, legal, exec) are named
- Runbooks cover each incident class with step-by-step procedures
- Regulatory notification clocks and templates are captured
- Evidence-preservation and chain-of-custody guidance are documented
- Post-incident review and learning-loop procedure is defined

**下游用途示例**　Security operators and on-call responders — follow the runbook live

**精简情形**　slim — "who pages whom, where the runbook lives" in one page is enough

[P21 异常处置核实影响及复发条件](./practices.md#p21)

### L344　deployment runbook {#l344}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L344>) Rollout & rollback plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md>)　·　主责 **Release Manager**　·　相关方 Site Reliability Engineer

**输入示例**　Working CI/CD pipeline and provisioned environments

**原卡完成判据**

- Pre-deploy checklist and readiness gates are documented
- Deploy sequence lists timing, owner, and expected duration per step
- Progressive rollout plan specifies canary thresholds and promotion criteria
- Health signals and stop/rollback triggers are defined
- Rollback procedure has been tested in staging
- Comms plan covers internal and customer-facing notifications

**下游用途示例**　SRE on-call — executes deploy and monitors health

**精简情形**　required — the MVP has to ship the same way twice

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L345　benefits plan {#l345}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L345>) Benefits realization plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/benefits-plan.md>)　·　主责 **Business Analyst**

**输入示例**　Approved business case and ROI model

**原卡完成判据**

- Each benefit has a measurement definition with baseline and target values
- Attribution method is stated per benefit
- Measurement source and data owner are named per benefit
- Review cadence and sign-off rubric are defined
- A shortfall trigger and path to business-case reforecast are specified

**下游用途示例**　Product Sponsor — approves the plan and uses it in portfolio reviews

**精简情形**　optional when benefits are measured directly from KPI telemetry

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L347　stakeholder comms plan {#l347}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L347>) Stakeholder communication plan　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/stakeholder-comms-plan.md>)　·　主责 **Business Analyst**

**输入示例**　Stakeholder map and affected-audiences list

**原卡完成判据**

- Audience segments list interest, influence, and information needs
- Message objectives are stated per audience
- Channel, format, and frequency are specified per audience
- Each comms thread has an owner and backup
- Escalation triggers that change cadence or audience are defined
- Templates for recurring comms are referenced

**下游用途示例**　Project Manager — executes the cadence and logs executed comms

**精简情形**　optional when stakeholders are inside the squad

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L348　executed comms per cadence {#l348}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L348>) Execute stakeholder communication cadence　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/executed-comms-per-cadence.md>)　·　主责 **Project Manager**

**输入示例**　Stakeholder comms plan

**原卡完成判据**

- Log entries record date, audience, channel, topic, and artifact link for each comm
- Meeting minutes capture decisions and follow-ups
- Deck and email snapshots are retained in a central location
- Gaps against planned comms are marked with a recovery note
- Stakeholder feedback is captured against the relevant entries
- Each entry links back to the stakeholder comms plan item it fulfills

**下游用途示例**　Business Analyst — refines the comms plan based on what worked

**精简情形**　optional when the comms plan itself is optional

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L349　RAID log {#l349}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L349>) Dependency / RAID management setup　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/raid-log.md>)　·　主责 **Project Manager**

**输入示例**　Risk register and dependency list

**原卡完成判据**

- Risks section summarizes entries traced to the risk register
- Assumptions list validation status and owner per entry
- Issues record remediation plan and ETA
- Dependencies capture direction, counterparty, committed date, and confidence
- Each entry has a change history
- Entries link to the decisions, meetings, or artifacts they tie to

**下游用途示例**　Product Sponsor — sees top issues and cross-team dependencies

**精简情形**　slim — the risk register plus an open-issues list is enough

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L350　governance calendar {#l350}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L350>) Governance cadence setup　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/governance-calendar.md>)　·　主责 **Project Manager**

**输入示例**　Baselined schedule and iteration plan

**原卡完成判据**

- Every ceremony lists cadence and duration
- Attendees, chair, and decision authority are named per ceremony
- Standing agenda and required pre-reads are specified
- Input and output artifacts are listed per ceremony
- Gates and approval checkpoints are called out explicitly
- Calendar integration and timezone handling are documented

**下游用途示例**　All delivery roles — schedule their work around the cadence

**精简情形**　optional when the squad's own cadence is the only cadence

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L351　changelog review process {#l351}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L351>) Change-review process setup　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/changelog-review-process.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Working CI/CD pipeline and pipeline security controls

**原卡完成判据**

- Change classifications and routing rules are defined
- Review SLAs and minimum-reviewer requirements are specified per class
- Merge-gate criteria and pipeline enforcement mechanisms are documented
- Changelog format and capture automation are specified
- Emergency-change procedure and post-hoc review steps are captured
- Process-health metrics (review time, escape rate) are named

**下游用途示例**　Developers — operate within the process on every PR

**精简情形**　slim — "every PR gets a reviewer" is the review process

[P15 同行评审保留异议及处置](./practices.md#p15) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)
