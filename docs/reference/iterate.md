# Iterate · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

变化需要解释上一轮哪里判断错了。原目标未变可以调整方法，扩大受益人或接受范围需要重新取得决定。下一轮机会可以从这里提出，证据不会自动沿用。

## Outcome · 需要形成的结果 {#outcome}

### L684　portfolio investment decision {#l684}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684>) Kill / pivot / double-down decision　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md>)　·　主责 **Product Sponsor**

以实际成效和旧承诺为依据，对后续投资作继续、转向或停止决定；不自动清除产品余责。

**进入依据**　Commercial performance review complete

**原卡完成判据**

- A kill, pivot, or double-down decision is stated with rationale
- The decision cites referenced evidence (performance vs. business case)
- Updated roadmap and funding posture are captured
- A communication plan for affected teams and customers is included

**出口信号**　The next Discover cycle begins with a clear mandate — or the product sunsets gracefully.

**精简情形**　required — "iterate, pivot, double-down, or sunset" is the Iterate decision

[P03 投入评估说明可行条件](./practices.md#p03) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L711　reforecast decision {#l711}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L711>) Approve reforecast decision　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md>)　·　主责 **Product Sponsor**

表现偏离时选择新的预测、范围或投入；把实际发生、未来假设和生效决定分开。

**进入依据**　Benefits shortfall report in hand

**原卡完成判据**

- A decision (accept reforecast, adjust scope, or kill) is recorded
- The new baseline is defined if the reforecast is accepted
- Any scope or investment changes triggered by the decision are documented

**出口信号**　The team operates against a truthful plan — original or updated.

**精简情形**　optional when there was no formal forecast

[P03 投入评估说明可行条件](./practices.md#p03) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

## Artifact · 可以检查的产物 {#artifact}

### L685　profitability assessment vs. business case {#l685}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L685>) Commercial performance review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md>)　·　主责 **Product Sponsor**　·　相关方 Business Analyst, Architect

**输入示例**　Revenue report and margin & CAC/LTV report from Operate

**原卡完成判据**

- Revenue actual vs. forecast is broken down by segment and plan
- Margin actual vs. target is reported with COGS decomposition
- CAC, LTV, and payback are compared to business-case assumptions
- Commercial-model validity (pricing, packaging, channels) is assessed
- A scenario view and recommendation feeding the portfolio investment decision are included

**下游用途示例**　Sponsor — feeds portfolio investment decision

**精简情形**　optional when the MVP isn't monetized

[P03 投入评估说明可行条件](./practices.md#p03)

### L686　benefits-realization report {#l686}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L686>) Benefits realization review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md>)　·　主责 **Product Sponsor**　·　相关方 Business Analyst

**输入示例**　Approved benefits plan and ongoing benefits tracking

**原卡完成判据**

- Every committed benefit from the approved benefits plan has a realized/partial/shortfall verdict with cited evidence
- Attribution model and confidence are stated for each verdict
- Confounders (positive and negative) affecting outcomes are identified
- Sustainability of realized benefits is assessed
- Shortfall items link to the benefits-shortfall analysis

**下游用途示例**　Sponsor — input to portfolio investment decision

**精简情形**　slim — did the MVP move the KPI: yes, no, or unclear

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L687　updated roadmap {#l687}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L687>) Roadmap refresh　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md>)　·　主责 **Product Owner**　·　相关方 Product Sponsor

**输入示例**　KPI performance report and adoption metrics

**原卡完成判据**

- Themes and outcomes for the next 1-3 cycles are articulated
- Bets are sequenced with dependencies and fit within the per-quarter budget
- Killed or deferred items are listed with rationale
- Items reference the benefits-realization and feedback-insights evidence that drove changes
- A communication plan and target review cadence are included

**下游用途示例**　Sponsor — alignment with portfolio posture

**精简情形**　required — the MVP's evolution has to be planned

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02)

### L688　updated architecture roadmap {#l688}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L688>) Architecture roadmap refresh　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md>)　·　主责 **Architect**

**输入示例**　Architectural health report and scale-readiness report

**原卡完成判据**

- Themes for architectural evolution (scale, modernization, consolidation) are defined
- Initiatives are sequenced with stated business value
- Cost and risk of inaction are quantified
- A retirement list for deprecated patterns, platforms, or services is included
- Dependencies on the product roadmap are explicit

**下游用途示例**　Sponsor — input to investment decisions on architecture work

**精简情形**　slim — ADRs covering the next moves are enough

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L689　modernization plan {#l689}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L689>) Technology refresh / modernization planning　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md>)　·　主责 **Architect**

**输入示例**　Updated architecture roadmap

**原卡完成判据**

- Items nearing end-of-life or support sunset are listed
- Replacement target and migration approach are specified for each
- Sequencing and dependencies across items are documented
- Cost, risk, and business impact per item are quantified
- Success criteria and cutover plan are defined

**下游用途示例**　Sponsor — funds the work

**精简情形**　optional when the MVP is new code in a new space

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L690　security posture report {#l690}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L690>) Security posture review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md>)　·　主责 **Security & Compliance**

**输入示例**　Audit evidence and audit report / attestation

**原卡完成判据**

- Control maturity is scored against the chosen framework
- Residual risk heatmap with top risks is included
- Incident and vulnerability trend is reported
- Audit findings and remediation status are listed
- Investment asks are stated with business impact framing

**下游用途示例**　Sponsor and CISO — investment and risk-acceptance decisions

**精简情形**　slim — the MVP's threat-model check-in is enough

[P11 防护设计说明控制效果](./practices.md#p11)

### L691　regulatory change impact {#l691}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L691>) Regulatory change monitoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md>)　·　主责 **Security & Compliance**

**输入示例**　Applicable-regulations list from Define

**原卡完成判据**

- Each regulation or guidance is named with its effective date
- Jurisdiction and applicability to this product are assessed
- Impact on controls, data flows, and features is specified
- Required work is described with a rough effort estimate
- Options and a recommended posture are stated, with tracking until compliant

**下游用途示例**　Sponsor — prioritization vs. feature work

**精简情形**　required when regulated; otherwise skip

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L692　lessons-learned repository {#l692}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L692>) Lessons-learned facilitation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md>)　·　主责 **Project Manager**

**输入示例**　Retrospective report from this project

**原卡完成判据**

- Each lesson is tagged by phase, role, and topic
- Context (what was attempted, what happened) is captured per lesson
- A recommendation for future projects is stated
- Status (adopted into standards, still open) is tracked
- Source retrospective or RCA is linked for each entry

**下游用途示例**　Future project teams — check before key decisions

**精简情形**　slim — a retro doc per iteration is enough

[P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L693　closed project & archive {#l693}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L693>) Project closure　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md>)　·　主责 **Project Manager**

**输入示例**　Budget burn report and final project schedule

**原卡完成判据**

- Final budget and schedule reconciliation is included
- Outstanding items are listed with named steady-state owners
- Artifact and repository archive location and retention are recorded
- Closure sign-off from Sponsor and PMO is captured
- Final status communication is attached

**下游用途示例**　PMO and Finance — close the books

**精简情形**　optional when the MVP is ongoing work rather than a closed project

[P27 岗位接续辨认能力缺口](./practices.md#p27) · [P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L694　scheduled benefits reviews {#l694}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L694>) Benefits realization coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md>)　·　主责 **Project Manager**

**输入示例**　Approved benefits plan

**原卡完成判据**

- Review calendar lists dates and named owners
- Inputs required per review (KPIs, telemetry, BA analysis) are specified
- Attendees and decision rights are defined
- Escalation path when targets are missed is documented
- Exit criteria for the last scheduled review are stated

**下游用途示例**　Sponsor — attends the reviews and exercises decision rights

**精简情形**　optional when benefits review happens in the KPI cadence

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L695　KPI performance report {#l695}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L695>) KPI / success-metric tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md>)　·　主责 **Product Owner**　·　相关方 Business Analyst

**输入示例**　KPI definitions and approved business case

**原卡完成判据**

- KPI actuals are reported against the targets set in Define
- Segment and cohort breakdowns are included
- Trend and inflection points are identified
- Drivers, confounders, and qualitative context (releases, market, campaigns) are narrated
- Recommended actions for the roadmap are stated

**下游用途示例**　Sponsor — portfolio decisions

**精简情形**　required — this is the primary MVP learning

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L696　adoption metrics {#l696}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L696>) Feature adoption analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md>)　·　主责 **Business Analyst**　·　相关方 Product Owner

**输入示例**　Telemetry plan and instrumented events

**原卡完成判据**

- Active-user counts and trend are reported per feature
- Adoption funnel stages (discovery, first use, repeat use) are quantified
- Cohort curves and retention of adopters are included
- Actuals are compared to the adoption targets set in Define
- Each low-adoption feature has an attached hypothesis for the cause

**下游用途示例**　Product Owner — prune, promote, or promote-in-UI decisions

**精简情形**　required — adoption is the MVP's signal

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L697　experiment results {#l697}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L697>) A/B testing / experimentation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md>)　·　主责 **Product Owner**　·　相关方 Developer

**输入示例**　Telemetry plan and instrumented code

**原卡完成判据**

- Each experiment records hypothesis and success metric
- Design, sample size, and duration are captured
- Results report effect size and confidence, including segment-level outcomes
- Decision (ship, kill, iterate) and rationale are stated
- Linked feature flags and release changes are referenced

**下游用途示例**　Product Owner — prioritization and roadmap

**精简情形**　slim — a short writeup of what shipped and what moved is enough

[P01 持续发现留下问题证据与相反解释](./practices.md#p01) · [P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L698　feedback insights report {#l698}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L698>) Aggregate & analyze feedback　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md>)　·　主责 **Business Analyst**　·　相关方 Product Owner

**输入示例**　Tagged support-ticket dataset and support/VoC trend analysis

**原卡完成判据**

- Themes include frequency, severity, and segment weighting
- Representative verbatims accompany each theme
- Quantitative signal (CSAT, NPS) is presented alongside qualitative themes
- Recommendations are tied to specific roadmap themes
- Trend versus the prior period is reported

**下游用途示例**　Product Owner — feeds updated roadmap and next-cycle opportunity backlog

**精简情形**　slim — categorized user feedback is enough

[P01 持续发现留下问题证据与相反解释](./practices.md#p01)

### L699　ongoing insights feed {#l699}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L699>) Continuous discovery　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md>)　·　主责 **Business Analyst**　·　相关方 UI/UX Designer

**输入示例**　Scheduled interview cadence

**原卡完成判据**

- Research sessions are logged with summaries
- User observations and quotes are captured
- Emerging hypotheses are recorded with their supporting evidence
- Surprises (expectation-vs-reality gaps) are called out
- Entries are tagged by theme and persona and list proposed follow-up experiments or interviews

**下游用途示例**　Product Owner — seeds the next-cycle opportunity backlog

**精简情形**　slim — a shared channel or doc is enough

[P01 持续发现留下问题证据与相反解释](./practices.md#p01)

### L700　next-cycle opportunity backlog {#l700}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L700>) Hand off insights to Discover　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md>)　·　主责 **Product Owner**　·　相关方 Business Analyst

**输入示例**　Feedback insights report and ongoing insights feed

**原卡完成判据**

- Each opportunity has a statement with supporting evidence attached
- Persona, segment, and estimated value are included
- Confidence in problem-solution fit is stated
- Prior experiments or user research are referenced
- A recommended Discover posture (investigate, fast-track, defer) is assigned per opportunity

**下游用途示例**　Next Discover cycle — becomes opportunity briefs

**精简情形**　required — learning has to feed the next iteration

[P01 持续发现留下问题证据与相反解释](./practices.md#p01)

### L701　prioritized bug list {#l701}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L701>) Prioritize bug fixes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md>)　·　主责 **Product Owner**

**输入示例**　Bug reports from QA/Tester

**原卡完成判据**

- Each entry has a bug description and reproduction reference
- Customer impact is scored (severity x reach)
- Suggested priority and target release are assigned
- Workaround status is noted
- Age and SLA compliance are tracked against each item

**下游用途示例**　Developer — work queue

**精简情形**　required — bugs are the first iteration's debt

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P21 异常处置核实影响及复发条件](./practices.md#p21)

### L702　prioritized tech-debt list {#l702}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L702>) Technical debt backlog grooming　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md>)　·　主责 **Architect**　·　相关方 Developer

**输入示例**　Architectural health report and conformance findings

**原卡完成判据**

- Each debt item describes where it lives in the system
- A cost signal (velocity drag, incident correlation, security risk, cost) is cited with evidence
- Rough effort and fix risk are estimated
- Dependencies on other roadmap items are listed
- Proposed sequencing and an owner are assigned per item

**下游用途示例**　Developer — picks up during debt sprints

**精简情形**　slim — a short list kept in the backlog tool is enough

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L703　deprecation plan {#l703}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L703>) Sunset / deprecation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md>)　·　主责 **Product Owner**　·　相关方 Product Sponsor

**输入示例**　Adoption metrics (low usage evidence)

**原卡完成判据**

- Scope of what is being deprecated is explicitly defined
- Rationale ties to adoption, margin, or strategy evidence
- Timeline specifies announce, soft sunset, and end-of-life dates
- Migration path and tooling offered to customers are described
- Legal, compliance, and contract implications plus exception policy are addressed

**下游用途示例**　Affected customers — migrate

**精简情形**　optional when nothing is being deprecated yet

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L704　patched application release {#l704}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L704>) Bugfix application updates　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md>)　·　主责 **Developer**

**输入示例**　Prioritized bug list and known-issues list

**原卡完成判据**

- Fix list references specific issue IDs
- Dependency upgrades included in the release are listed
- Test coverage evidence is attached
- Release notes and changelog entry are published
- Rollback plan and deployment record are included

**下游用途示例**　Customers — receive the fixes

**精简情形**　required when patches are being shipped

[P14 增量集成交出可运行组合](./practices.md#p14) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L705　bug reports {#l705}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L705>) Document bugs with reproduction details　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md>)　·　主责 **QA/Tester**

**输入示例**　Exploratory and regression test sessions

**原卡完成判据**

- Each report has a title, summary, and observed behavior
- Expected behavior is documented alongside observed
- Reproduction steps include environment and test data
- Severity and suggested priority are assigned
- Affected version, device/config, and related tickets/logs/recordings are linked

**下游用途示例**　Product Owner — feeds prioritized bug list

**精简情形**　slim — in-tool bug entries with repro steps are enough

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P21 异常处置核实影响及复发条件](./practices.md#p21)

### L706　user feedback log {#l706}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L706>) Document user feedback　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md>)　·　主责 **Customer Support**　·　相关方 Sales & Marketing

**输入示例**　Customer calls, emails, and chat

**原卡完成判据**

- Each feedback item has context and a source noted
- Customer account and segment are recorded
- Sentiment and intensity are captured
- Entry is classified as ask, complaint, or observation and tagged by theme/feature area
- Follow-up status (resolved, escalated, monitored) is tracked

**下游用途示例**　Business Analyst — feedback insights report

**精简情形**　slim — a shared doc or channel collecting feedback is enough

[P01 持续发现留下问题证据与相反解释](./practices.md#p01) · [P22 用户支持查明个案是否解决](./practices.md#p22)

### L707　NPS & health scores {#l707}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L707>) Customer success check-ins / NPS　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md>)　·　主责 **Customer Support**　·　相关方 Sales & Marketing

**输入示例**　NPS survey results

**原卡完成判据**

- NPS score and distribution by segment are reported
- Promoter and detractor verbatims are included
- Change versus the prior period is shown
- Per-account health score and tier are assigned
- Save-play and advocacy candidate lists are produced

**下游用途示例**　CSM and Support leadership — intervention targeting

**精简情形**　optional when the MVP cohort is too small for NPS to signal

[P01 持续发现留下问题证据与相反解释](./practices.md#p01) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L708　retrospective report {#l708}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L708>) Post-launch review / retrospective　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md>)　·　主责 **Project Manager**　·　相关方 Product Sponsor

**输入示例**　Benefits-realization report and KPI performance report

**原卡完成判据**

- What went well is documented with evidence
- What didn't work is documented with contributing causes
- Surprises and unknowns are captured
- Specific actions carry owners and delivery dates
- Lessons are contributed to the organization-wide lessons-learned repository

**下游用途示例**　Sponsor — prioritizes cross-initiative improvements

**精简情形**　required — every iteration should retro

[P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L709　benefits-shortfall report {#l709}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L709>) Benefits shortfall root-cause analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Benefits-realization report and ongoing benefits tracking

**原卡完成判据**

- Shortfall magnitude is quantified per benefit
- Contributing causes are categorized (discovery, execution, market, architecture)
- Specific business-case assumptions that failed are named
- Options to close the gap are listed with trade-offs
- A clear recommended posture (continue, pivot, sunset) is stated

**下游用途示例**　Sponsor — input to portfolio investment decision

**精简情形**　optional when the benefits realization report already names the shortfalls

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L710　updated business case {#l710}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L710>) Business-case reforecast　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md>)　·　主责 **Business Analyst**

**输入示例**　Approved (prior) business case

**原卡完成判据**

- Revenue and margin projections are revised with actuals-grounded inputs
- CAC, LTV, and payback are updated
- Cost and resource plan, and the benefits plan, are refreshed consistently
- Sensitivity analysis and scenarios are included
- A change log captures what moved since the prior business case and why

**下游用途示例**　Sponsor — feeds reforecast decision and portfolio investment decision

**精简情形**　optional when the business case itself was accelerated away

[P03 投入评估说明可行条件](./practices.md#p03)
