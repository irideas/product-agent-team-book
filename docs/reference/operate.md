# Operate · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

可用性要同时看实际有需要的人、进入失败的人和未能观察的人。服务恢复仍要找回中断时的在途工作，不能仅按恢复后的请求计算影响。

## Outcome · 需要形成的结果 {#outcome}

### L605　approved incident comms {#l605}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L605>) Approve Sev-1 external comms　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md>)　·　主责 **Product Sponsor**

针对重大事故的外部说明由有权人针对内容、对象及时间批准；不能替事故调查与受影响人补救。

**进入依据**　Incident response underway

**原卡完成判据**

- Draft and approved comm versions are both recorded.
- A delivery record confirms the comm reached customers within the stated SLA.
- Regulatory or legal notifications triggered are listed with status.
- Sponsor approval is captured before delivery.

**出口信号**　Customers receive accurate, approved communication within the stated SLA.

**精简情形**　required when a customer-impacting incident occurs; otherwise skip

[P21 异常处置核实影响及复发条件](./practices.md#p21) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L632　business review decisions {#l632}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L632>) Business review meeting　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner

基于经营与实际使用证据确认继续投资、价格、扩展或纠偏；产出日报不等于做了此取舍。

**进入依据**　Business performance report current

**原卡完成判据**

- Each decision has a named owner and a follow-up action.
- Any resulting forecast or plan update is recorded alongside the decision.
- Decisions are dated and attributable to a specific business review.
- Decisions deferred or escalated are captured explicitly, not left implicit.

**出口信号**　The product evolves through deliberate decisions, not default inertia.

**精简情形**　optional when decisions happen in-squad

[P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L639　steady-state operating handoff {#l639}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L639>) Hypercare transition to steady-state　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md>)　·　主责 **Project Manager**

常态运行方实际接到原件、权限、值守与未了事项，能正确开始；结项与移交可以不同步。

**进入依据**　Launch stabilized

**原卡完成判据**

- Steady-state owners are named for each operational area.
- The operating cadence (meetings, reports, escalations) is documented and running.
- Project-era artifacts (RAID log, change control, governance) are archived, not active.
- The PM has a recorded sign-off closing the project.

**出口信号**　The PM can close the project and the product runs on operational rhythms.

**精简情形**　optional when the squad never stops operating the MVP

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20) · [P27 岗位接续辨认能力缺口](./practices.md#p27) · [P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

## Artifact · 可以检查的产物 {#artifact}

### L604　operational performance review {#l604}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604>) Review operational KPIs & SLO performance　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md>)　·　主责 **Product Sponsor**

**输入示例**　Monitoring dashboards & alerts from SRE

**原卡完成判据**

- SLO attainment is reported by service with error-budget status.
- Incident count, severity mix, and MTTR trend are shown.
- Cost and capacity trajectory is compared to plan.
- Top reliability risks include current remediation status.
- Decisions required from the Sponsor are explicitly listed.

**下游用途示例**　Sponsor and exec peers — resource and prioritization calls

**精简情形**　optional when the MVP is reviewed inside the squad cadence

[P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L606　revenue report {#l606}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L606>) Revenue / ARR tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md>)　·　主责 **Product Sponsor**　·　相关方 Sales & Marketing

**输入示例**　Live sales processes CRM data

**原卡完成判据**

- ARR/MRR, bookings, and revenue are broken down by segment and plan.
- Net retention is stated with both gross retention and expansion components.
- Pipeline coverage is reported against target.
- Billing-to-revenue reconciliation is documented.
- Variance is measured vs. both the business case and the current plan.

**下游用途示例**　Sponsor and CEO/CFO — portfolio and resource decisions

**精简情形**　optional when the MVP isn't monetized

[P03 投入评估说明可行条件](./practices.md#p03) · [P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L607　margin & CAC/LTV report {#l607}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L607>) Unit-economics / margin review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md>)　·　主责 **Product Sponsor**　·　相关方 Business Analyst, Architect

**输入示例**　Revenue report and renewal & expansion bookings

**原卡完成判据**

- Gross margin is broken down by plan and segment.
- COGS is decomposed across infra, support, licensing, and payment processing.
- CAC is shown by channel with a trend; LTV and payback period are calculated.
- Variance is measured against the original business-case assumptions.
- Top margin-improvement levers each have a named owner.

**下游用途示例**　Sponsor and CFO — profitability and investment posture

**精简情形**　optional when the MVP isn't monetized

[P03 投入评估说明可行条件](./practices.md#p03)

### L608　monitoring dashboards & alerts {#l608}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L608>) Application monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Service-level objectives and NFRs

**原卡完成判据**

- Every service has SLI dashboards covering latency, availability, saturation, and correctness.
- Error-budget burn-rate views are present and tied to SLO targets.
- Each alert rule has severity, routing, and a linked runbook.
- Dependency and partner health panels cover the external services named in the architecture.
- Quiet-hours, dedup, and escalation policies are documented.

**下游用途示例**　On-call engineers — respond to alerts, investigate incidents

**精简情形**　required — you don't get to skip "is it up"

[P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L609　incident investigation report {#l609}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L609>) Investigate production errors　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Monitoring dashboards & alerts data during the incident

**原卡完成判据**

- Timeline entries carry UTC timestamps and the actor responsible.
- Detection source is identified (alert, user report, monitoring).
- Customer impact is measured: who, what, and for how long.
- Every mitigation attempt and its effect is documented.
- Final resolution state and any open follow-ups for the postmortem are recorded.

**下游用途示例**　Root cause analysis and postmortem writers

**精简情形**　required when incidents occur; otherwise skip

[P21 异常处置核实影响及复发条件](./practices.md#p21)

### L610　root cause analysis report {#l610}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L610>) Root cause analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Developer, Architect

**输入示例**　Incident investigation report(s)

**原卡完成判据**

- Contributing causes are enumerated across technical, process, and organisational dimensions.
- Latent conditions that enabled the incident are traced on a timeline.
- Detection and mitigation delays are explained, not just described.
- Action items have owners and deadlines.
- Incident class and recurrence history are identified.

**下游用途示例**　Architect — inputs to architecture updates and scale-readiness report

**精简情形**　required for Sev-1 postmortems; otherwise skip

[P21 异常处置核实影响及复发条件](./practices.md#p21)

### L611　incident postmortem {#l611}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L611>) Incident response / on-call　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Incident investigation report and RCA

**原卡完成判据**

- Summary is written for a wide engineering audience (blameless, shareable).
- Customer impact and incident duration are stated.
- Contributing causes and detection/response analysis are documented.
- "What went well" is called out alongside what didn't.
- Action items carry owners, due dates, and status; the investigation report and RCA are linked.

**下游用途示例**　Engineering org — learning and onboarding material

**精简情形**　required for incidents above the team's bar; otherwise skip

[P21 异常处置核实影响及复发条件](./practices.md#p21) · [P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L612　DR test results {#l612}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L612>) Backup & disaster-recovery testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　IR plan & runbook

**原卡完成判据**

- Test scope (service, region, dataset) is explicitly stated.
- Measured RTO and RPO are reported against target.
- Step-by-step observations and any deviations from the runbook are logged.
- Data integrity is verified after restore.
- Defects found have a remediation plan and the next test is scheduled.

**下游用途示例**　Security & Compliance — audit evidence

**精简情形**　optional when the MVP's data-loss risk is acceptable for the first iteration

[P20 运行观测辨认服务状态和测量盲区](./practices.md#p20) · [P21 异常处置核实影响及复发条件](./practices.md#p21)

### L613　cost & capacity report {#l613}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L613>) Cost / capacity monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Architect

**输入示例**　Monitoring dashboards & alerts (utilization data)

**原卡完成判据**

- Spend is broken down by service, environment, and cost type.
- Unit-cost trend is reported against at least one KPI (e.g. cost per user or per transaction).
- Capacity headroom is stated at both current and projected growth.
- Top drivers of cost increase are named with supporting data.
- Optimization candidates list estimated savings and an owner.

**下游用途示例**　Architect — targets architecture updates and modernization plan

**精简情形**　slim — a weekly glance at the cloud bill is enough

[P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L614　prioritized prod issue log {#l614}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L614>) Triage & log production issues for developer fixes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Incident investigation and RCA reports

**原卡完成判据**

- Every entry has a description, severity, and customer-impact note.
- Source (incident, RCA, alert, support, scan) is identified.
- A proposed owner and target release are assigned.
- Current status is set (open, in-flight, done, or deferred with rationale).
- Related incidents and postmortems are linked for traceability.

**下游用途示例**　Developer — next work to pull

**精简情形**　slim — a shared bug board suffices

[P21 异常处置核实影响及复发条件](./practices.md#p21) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L615　audit evidence {#l615}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L615>) Compliance audit evidence collection　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md>)　·　主责 **Security & Compliance**

**输入示例**　Evidence collection plan from Plan phase

**原卡完成判据**

- Each evidence item is mapped to at least one control and framework.
- Access reviews, change approvals, and patch records are captured for the period.
- Backup/DR test results and vulnerability scan/remediation records are included.
- Training and awareness completion rates are recorded.
- Incident response documentation is linked for every in-scope incident.

**下游用途示例**　External auditors — validate control operation

**精简情形**　required when audits apply; otherwise skip

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L616　patched dependencies {#l616}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L616>) Security patching　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md>)　·　主责 **Security & Compliance**　·　相关方 Developer, Site Reliability Engineer

**输入示例**　Vulnerability scan reports (SCA, SAST, container)

**原卡完成判据**

- Each CVE is recorded with severity and the affected components.
- Patch status, production version, and deploy date are captured per item.
- Remediation-SLA compliance is measured, not just set.
- Exceptions include rationale and compensating controls.
- Pending items have named owners and due dates.

**下游用途示例**　Security & Compliance — audit evidence

**精简情形**　required — known CVEs don't get a pass

[P11 防护设计说明控制效果](./practices.md#p11) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L617　security monitoring alerts {#l617}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L617>) Security monitoring & SIEM operations　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md>)　·　主责 **Security & Compliance**　·　相关方 Site Reliability Engineer

**输入示例**　Threat model and applicable-regulations list

**原卡完成判据**

- Every alert rule has severity and routing defined.
- Active alerts carry a current triage state.
- False-positive rate and tuning history are tracked per rule.
- Detection coverage is mapped against the threat model.
- Each alert class has a playbook and integration status is recorded for SIEM/EDR/identity/WAF.

**下游用途示例**　Security on-call — investigates alerts

**精简情形**　required when data-sensitive; otherwise slim to platform defaults

[P11 防护设计说明控制效果](./practices.md#p11)

### L618　security incident postmortems {#l618}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L618>) Security incident response　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md>)　·　主责 **Security & Compliance**

**输入示例**　IR plan & runbook

**原卡完成判据**

- Incident classification and affected data scope are recorded.
- Detection, containment, eradication, and recovery milestones are timestamped.
- Affected data subjects and regulators are identified.
- Notification obligations and their current status are documented.
- Failed or missing controls are named with remediation owners and deadlines.

**下游用途示例**　Security leadership and CISO

**精简情形**　required when a security incident occurs

[P11 防护设计说明控制效果](./practices.md#p11) · [P21 异常处置核实影响及复发条件](./practices.md#p21)

### L619　audit report / attestation {#l619}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L619>) Periodic compliance audit　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md>)　·　主责 **Security & Compliance**

**输入示例**　Audit evidence pool

**原卡完成判据**

- Scope (systems, services, locations, time period) is explicitly stated.
- Controls tested and the testing methodology are documented.
- Every exception has a management response and a dated remediation commitment.
- The auditor's opinion is clearly recorded.
- Period-over-period trend is shown against the prior attestation.

**下游用途示例**　Enterprise customers under NDA — vendor due diligence

**精简情形**　optional when no formal audit applies

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L620　access review results {#l620}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L620>) Access reviews　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md>)　·　主责 **Security & Compliance**

**输入示例**　Identity provider and access management system exports

**原卡完成判据**

- Every in-scope system lists current access roster and review frequency.
- Each account has a manager attestation recorded as kept, modified, or revoked.
- Orphaned or anomalous access findings are identified with disposition.
- Privileged access usage is summarised for the review period.
- Completion rate and any exceptions (with rationale) are captured.

**下游用途示例**　Security & Compliance — feeds audit evidence

**精简情形**　slim — quarterly access review is enough

[P11 防护设计说明控制效果](./practices.md#p11)

### L621　activated customers {#l621}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L621>) Customer onboarding / activation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md>)　·　主责 **Customer Support**

**输入示例**　User personas and journey maps

**原卡完成判据**

- Activation milestones are defined per persona or plan with meaningful first-value criteria.
- Time-to-value is reported per cohort, not as a single aggregate.
- Onboarding touchpoints delivered are logged against each account.
- Stuck accounts are listed with the reason they stalled.
- Handoffs to Customer Success and feedback loops to Product are documented.

**下游用途示例**　Customer Success — identifies accounts needing intervention

**精简情形**　slim — a list of users who actually logged in and used it is enough

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L622　health scores & at-risk list {#l622}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L622>) Customer health scoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md>)　·　主责 **Customer Support**

**输入示例**　Product usage telemetry and activation events

**原卡完成判据**

- Score components and their weights are documented.
- Every account in scope has a current health score and trend direction.
- At-risk accounts have a named CSM and action owner.
- Each at-risk account has a save-play status and next step.
- Renewals within the next two quarters are flagged on the list.

**下游用途示例**　CSM team — prioritize outreach and save-plays

**精简情形**　optional when the cohort is small enough to track in-head

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L623　renewal & expansion pipeline {#l623}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L623>) QBRs / customer check-ins　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md>)　·　主责 **Customer Support**

**输入示例**　Health scores & at-risk list

**原卡完成判据**

- Every account lists renewal date and amount.
- Expansion opportunities have estimated ARR and a confidence weighting.
- QBR cadence and next QBR date are recorded per account.
- Executive sponsors on both sides are named.
- Blockers, product asks, and a single owner are captured per opportunity.

**下游用途示例**　Sales & Marketing — expansion bookings

**精简情形**　optional when there is no commercial motion

[P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L624　renewal & expansion bookings {#l624}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L624>) Renewal & expansion management　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md>)　·　主责 **Customer Support**　·　相关方 Sales & Marketing

**输入示例**　Renewal & expansion pipeline

**原卡完成判据**

- Renewed contracts include realized amount and term length.
- Expansions and upsells record realized ARR.
- Discounts granted have a documented reason.
- Churn (non-renewals) has a reason code captured.
- Forecast vs. actual variance is reported by CSM and segment.

**下游用途示例**　Sponsor and CEO/CFO — net retention and revenue forecast

**精简情形**　optional when there is no commercial motion

[P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L625　win-loss insights {#l625}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L625>) Win/loss analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md>)　·　主责 **Sales & Marketing**

**输入示例**　CRM closed-opportunity data

**原卡完成判据**

- Win/loss rate trend is reported by segment and deal size.
- Top reasons to win and to lose are ranked with supporting evidence.
- Competitor presence and win rate against each is captured.
- Product gaps cited in losses are listed with frequency.
- Verbatim customer quotes are included, not just narrative summaries.

**下游用途示例**　Sales & Marketing — refresh messaging and battlecards

**精简情形**　optional when there is no sales motion

[P03 投入评估说明可行条件](./practices.md#p03) · [P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L626　triaged ticket queue {#l626}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L626>) Triage customer support issues　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md>)　·　主责 **Customer Support**

**输入示例**　Support process model and live support processes

**原卡完成判据**

- Every ticket shows severity, priority, and SLA clock.
- Categorisation tags are applied against the canonical taxonomy.
- Each ticket is assigned to a tier or agent.
- Aging and escalation flags surface breaches before they age out.
- Known-issue matches and workarounds applied are linked per ticket.

**下游用途示例**　Support agents — work the queue

**精简情形**　slim — a shared channel for early-user issues is enough

[P22 用户支持查明个案是否解决](./practices.md#p22)

### L627　customer resolution {#l627}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L627>) Troubleshoot customer issues　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md>)　·　主责 **Customer Support**

**输入示例**　Triaged ticket queue entry

**原卡完成判据**

- The problem is described in the customer's own terms.
- Diagnostic steps and findings are recorded, not just the final answer.
- Resolution (or workaround with limits) is documented.
- Time to first response and total resolution are captured.
- Customer confirmation, CSAT, and tags for KB/product-feedback are recorded.

**下游用途示例**　Tech Writer — knowledge-base updates

**精简情形**　slim — answering users directly is the resolution

[P22 用户支持查明个案是否解决](./practices.md#p22)

### L628　known-issues list {#l628}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L628>) Identify known issues　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md>)　·　主责 **Customer Support**

**输入示例**　Customer resolutions and tagged support-ticket dataset

**原卡完成判据**

- Each issue has a customer-facing description with symptoms.
- Affected versions, plans, or regions are scoped.
- Workaround (with any limits) and fix ETA are captured.
- Status reflects current investigation state and links to the ticket or PR.
- First-seen and last-updated dates are recorded; fixed items are retired.

**下游用途示例**　Customers — self-serve before filing tickets

**精简情形**　slim — a short shared doc of "what doesn't work yet" is enough

[P22 用户支持查明个案是否解决](./practices.md#p22)

### L629　escalated issue ticket {#l629}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L629>) Escalate user issues　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md>)　·　主责 **Customer Support**

**输入示例**　Triaged ticket queue and support playbooks

**原卡完成判据**

- Customer and account context are captured, including revenue implication if any.
- Reproduction steps include environment and product version.
- Observed vs. expected behaviour is stated explicitly.
- Support steps already tried are listed so engineering does not repeat them.
- Recommended receiving team and severity are named.

**下游用途示例**　Developer and SRE — receive and investigate

**精简情形**　optional when escalation equals Slacking the squad

[P21 异常处置核实影响及复发条件](./practices.md#p21) · [P22 用户支持查明个案是否解决](./practices.md#p22)

### L630　customer-facing knowledge base {#l630}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L630>) Curate documentation for customers　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md>)　·　主责 **Technical Writer**

**输入示例**　Feature documentation and user guides

**原卡完成判据**

- How-to articles cover the common tasks for each persona or plan.
- Troubleshooting content is structured as decision trees, not flat prose.
- FAQs are grouped by topic or persona with a consistent taxonomy.
- Search and navigation are tuned against the content taxonomy.
- Per-article analytics (views, helpful-rating, deflection) are recorded.

**下游用途示例**　Customers — self-serve resolution

**精简情形**　optional when the MVP's user base is small enough for direct help

[P22 用户支持查明个案是否解决](./practices.md#p22) · [P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L631　business performance report {#l631}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L631>) Business-metric reporting cadence　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md>)　·　主责 **Business Analyst**

**输入示例**　Connected KPI data pipeline and dashboards

**原卡完成判据**

- Every KPI on the scorecard has an actual vs. target value.
- Trend analysis compares the current period to at least one prior period.
- Results are broken down by segment or cohort, not just headline aggregate.
- Anomalies are surfaced with a suspected driver.
- Data-quality caveats and open questions for leadership are stated explicitly.

**下游用途示例**　Sponsor — input to operational performance review

**精简情形**　optional when business performance is the KPI dashboard

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L633　ongoing benefits tracking {#l633}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L633>) Value-realization tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md>)　·　主责 **Business Analyst**

**输入示例**　Approved benefits plan and business case

**原卡完成判据**

- Every committed benefit has a baseline, target, and current actual.
- An attribution model is stated with known confounders called out.
- Variance analysis and trend are shown per benefit.
- An "assumptions still valid?" check is documented for the underlying premises.
- Risks to realization and the benefits-review schedule are recorded.

**下游用途示例**　Sponsor — input to operational performance review

**精简情形**　slim — the KPI dashboard is the benefits tracker

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L634　support/VoC trend analysis {#l634}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L634>) Support data analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md>)　·　主责 **Business Analyst**

**输入示例**　Tagged support-ticket dataset

**原卡完成判据**

- Ticket-volume trends are reported by category and release.
- Top drivers of new tickets are named with supporting numbers.
- Deflection rate and KB effectiveness are measured.
- Severity distribution and escalation rate are included.
- Thematic analysis of verbatims ends in recommendations with named owners.

**下游用途示例**　Product Owner — iteration priorities and next-cycle opportunity backlog

**精简情形**　optional when VoC volume is low enough to read

[P01 持续发现留下问题证据与相反解释](./practices.md#p01) · [P22 用户支持查明个案是否解决](./practices.md#p22)

### L635　tagged support-ticket dataset {#l635}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L635>) Tag / categorize support tickets　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md>)　·　主责 **Customer Support**

**输入示例**　Triaged ticket queue and customer resolutions

**原卡完成判据**

- A canonical tag taxonomy with definitions is documented.
- Tickets carry version, plan, and segment fields.
- Tagging QA and inter-agent consistency are measured.
- Sentiment or CSAT is recorded per ticket.
- Root-cause classification and a link to customer account for revenue weighting are present.

**下游用途示例**　Business Analyst — support/VoC trend analysis

**精简情形**　optional when ticket volume is low

[P01 持续发现留下问题证据与相反解释](./practices.md#p01) · [P22 用户支持查明个案是否解决](./practices.md#p22)

### L636　architectural health report {#l636}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L636>) Architectural health monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md>)　·　主责 **Architect**

**输入示例**　Monitoring dashboards & alerts and SLIs

**原卡完成判据**

- NFR attainment is reported with specific numbers for latency, availability, throughput, and cost.
- Drift from intended architectural patterns is identified with evidence.
- Coupling, fan-out, and dependency health are characterised per service.
- Hot spots and technical debt accumulation are named with supporting telemetry.
- Recommendations include rough sizing so prioritisation conversations can start.

**下游用途示例**　Sponsor — input to operational performance review

**精简情形**　optional when the squad is its own architect

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L637　scale-readiness report {#l637}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L637>) Capacity & scale architecture review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md>)　·　主责 **Architect**

**输入示例**　Cost & capacity report

**原卡完成判据**

- Growth is projected for customers, RPS, and data volume.
- Current and projected saturation are stated per tier.
- Each identified bottleneck has a ceiling and timing estimate.
- Options analysis includes cost/benefit, not just options.
- Recommended investments are sequenced and paired with risk-of-inaction.

**下游用途示例**　Sponsor — investment decisions on scale work

**精简情形**　optional when the MVP isn't near scale

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L638　architecture updates {#l638}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L638>) Evolve architecture from production learnings　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md>)　·　主责 **Architect**

**输入示例**　Architectural health report

**原卡完成判据**

- Every architectural change lands as a new or superseding ADR.
- Architecture document sections are updated to reflect the changes.
- Revised NFR targets are stated with measurable thresholds.
- Deprecated patterns have a migration plan with sequencing.
- Each change cross-references the RCA, incident, or report that prompted it.

**下游用途示例**　Developer — new guardrails and patterns to follow

**精简情形**　slim — ADR updates as learnings arrive

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L640　operating review meetings {#l640}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L640>) Operating cadence coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md>)　·　主责 **Project Manager**

**输入示例**　Operational performance review and business performance report

**原卡完成判据**

- The meeting calendar lists purpose, frequency, and attendees per meeting.
- Each meeting has a standard agenda and named required inputs.
- A decision-log template and archive are in place.
- Action items are tracked across meetings with owners.
- Escalation triggers between meetings and links to performance reports are documented.

**下游用途示例**　Sponsor, PO, and role leads — participate and decide

**精简情形**　optional when ops reviews happen in the squad's own cadence

[P28 依赖管理判明何时仍能补救](./practices.md#p28)
