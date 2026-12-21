# Verify · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

沿证据反查候选与条件。一份指出失败的报告可以合格。周期状态包的阶段概览偏发布侧，具体卡列项目管理编发、发布管理跟踪，本书保留后者解释这一件。样例中的倍数和时间只属其情境。

## Outcome · 需要形成的结果 {#outcome}

### L473　approved launch cohort {#l473}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L473>) Approve beta / early-access cohort　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner

批准实际首批接收者和可覆盖条件；扩到其他人群须重新查授权与证据。

**进入依据**　UAT/beta results indicate readiness

**原卡完成判据**

- Named cohort is listed with rationale
- Criteria for expansion to the next wave are defined
- Opt-out / rollback plan for the cohort is documented
- Sponsor and Product Owner approval is recorded

**出口信号**　Launch execution targets a known audience with a known communication plan.

**精简情形**　slim — naming the beta users is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L474　committed launch date {#l474}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L474>) Approve launch window / date　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md>)　·　主责 **Product Sponsor**　·　相关方 Release Manager

时间已由有权人承诺，可用于安排后续通知或承接；候选是否就绪另有条件。

**进入依据**　Launch-readiness assessment positive

**原卡完成判据**

- Date is stated with time zone and go-live window
- Conditions under which the date can slip are specified
- Authority to slip names who decides
- Sponsor and Release Manager commitment is recorded

**出口信号**　All launch-day plans are coordinated against a single date.

**精简情形**　required — a date forces completion

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L475　approved known-issues & risk acceptance {#l475}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L475>) Approve launch risk posture　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner, Security & Compliance

有权主体明确接受要带入发布的已知问题，代偿条件与受影响人可核；非一揽子免责。

**进入依据**　Verify testing complete

**原卡完成判据**

- Known-issue list records severity and customer impact for each item
- Mitigations in place (workarounds, comms, monitoring) are documented per issue
- Planned fix timeline is assigned to every issue
- Sponsor, Product Owner, and Security & Compliance acceptance is recorded

**出口信号**　Launch can proceed with eyes open; Support is prepared for the named issues.

**精简情形**　required — shipping with known issues is a decision

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L476　warmed market & analyst briefings {#l476}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L476>) Analyst / press / reference pre-briefing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md>)　·　主责 **Product Sponsor**　·　相关方 Sales & Marketing

在约定保密与授权范围内进行外部预沟通；沟通与正式发布是不同动作。

**进入依据**　Launch narrative and positioning ready

**原卡完成判据**

- List of briefed analysts, press, and reference customers is recorded
- Feedback from briefings and resulting narrative adjustments are documented
- Sponsor and Sales & Marketing delivery of briefings under embargo is confirmed

**出口信号**　Launch-day coverage starts on the right foot, not from scratch.

**精简情形**　optional when the MVP is private

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L481　PRR sign-off {#l481}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L481>) Operational readiness review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Release Manager, Architect

运行与发布专业确认可操作的生产组合、值守、信号和恢复准备；并非发布动作本身。

**进入依据**　Staging deployment validated

**原卡完成判据**

- PRR checklist outcome is recorded with any open actions
- SLOs, runbooks, on-call, and observability are attested
- Rollback and failure-mode readiness is confirmed
- SRE, Release Manager, and Architect sign-offs are captured

**出口信号**　Operations is ready to own the service the moment it goes live.

**精简情形**　slim — SRE plus Architect thumbs-up on the runbook is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L483　compliance go/no-go {#l483}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L483>) Compliance readiness review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md>)　·　主责 **Security & Compliance**

专业合规方对实际用途、数据及适用义务给出是否就绪的判断；不能替替代商业或运行决定。

**进入依据**　Compliance evidence collected per plan

**原卡完成判据**

- Compliance decision is stated with referenced controls and evidence
- Any open compliance actions list owners and deadlines
- Security & Compliance sign-off (or withhold) is recorded

**出口信号**　Compliance has a standing record it can hand to auditors.

**精简情形**　required when regulated; otherwise skip

[P12 隐私与合规评价界定用途与限制](./practices.md#p12) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L484　UAT/beta sign-off {#l484}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L484>) Pre-launch validation — UAT / beta　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md>)　·　主责 **QA/Tester**　·　相关方 Product Owner

指定场景下用户验收或试用证据支持候选预期用途；样本与正式覆盖范围不可互推。

**进入依据**　UAT/beta cohort recruited and onboarded

**原卡完成判据**

- UAT / beta results are documented against acceptance criteria
- Defects found are classified as fixed, deferred, or accepted as known issues
- QA and Product Owner sign-offs are recorded

**出口信号**　The Sponsor can approve the launch cohort and risk posture with real-user evidence behind it.

**精简情形**　slim — PO accepting the beta is enough

[P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

## Artifact · 可以检查的产物 {#artifact}

### L472　launch-readiness assessment {#l472}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472>) Review launch-readiness metrics　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md>)　·　主责 **Product Sponsor**

**输入示例**　Readiness assessment from QA and Security

**原卡完成判据**

- Readiness is stated across functional, NFR, security, ops, docs, GTM, and support dimensions
- Each dimension has quantified status with source evidence cited
- Known issues and accepted risks are enumerated
- Open items list owners and required-by dates
- Launch-cohort and rollout strategy confidence is recorded alongside an explicit recommendation (proceed, adjust, or delay)

**下游用途示例**　Product Sponsor peers and executive committee

**精简情形**　slim — a one-pager of green, yellow, red is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L477　visual QA report {#l477}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L477>) Validate visual fidelity to design　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md>)　·　主责 **UI/UX Designer**

**输入示例**　Visual design mockups and design specification

**原卡完成判据**

- Findings per screen/component include expected vs. actual, severity, and evidence
- States and breakpoints covered (loading, error, empty, responsive) are documented
- Design-system deviation notes (off-palette colors, off-token spacing) are captured
- Motion and interaction fidelity checks are recorded
- Localization/copy-length checks (where applicable) and a remediation list with owners are included

**下游用途示例**　Developers — fix flagged items

**精简情形**　optional when the MVP is utility, API, or internal-only

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L478　security test report {#l478}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L478>) Security testing / pen test　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md>)　·　主责 **Security & Compliance**　·　相关方 QA/Tester

**输入示例**　Security test plan

**原卡完成判据**

- Scope, methodology, and dates of testing are stated
- Findings list severity, CVSS/custom scoring, and exploitability evidence
- Threat-model coverage check and control-verification outcomes tied to requirements are recorded
- Remediation state per finding (fixed, accepted, deferred) is documented
- Retest results after fixes are attached

**下游用途示例**　Product Sponsor — uses it in launch-risk acceptance

**精简情形**　required when the MVP is external-facing or data-sensitive; otherwise platform scans suffice

[P11 防护设计说明控制效果](./practices.md#p11)

### L479　resilience test results {#l479}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L479>) Chaos / resilience testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md>)　·　主责 **Site Reliability Engineer**　·　相关方 QA/Tester

**输入示例**　Architecture document and integration map

**原卡完成判据**

- Scenario list maps directly to architecture failure modes
- Before/during/after signals are captured as execution evidence
- Automated fallback and alert verification outcomes are recorded
- Recovery-time observations are compared to targets
- Defects found have remediation state, and residual risks list owner and mitigation

**下游用途示例**　PRR sign-off artifact consumes this as a key input

**精简情形**　slim — one chaos or load scenario representing the MVP's worst case is enough

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L480　migration runbook validation {#l480}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L480>) Data migration dress rehearsal　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md>)　·　主责 **Developer**　·　相关方 Site Reliability Engineer

**输入示例**　Deployment runbook and data-migration plan

**原卡完成判据**

- Rehearsal scope and data-set characterization are recorded
- Step-by-step execution log with timings is captured
- Correctness verification queries and their results are attached
- Rollback rehearsal outcome and observed performance/resource usage are documented
- Required runbook updates prior to production execution are listed

**下游用途示例**　SRE — operates the production migration window

**精简情形**　required when the MVP migrates data; otherwise skip

[P10 兼容性核验界定组合](./practices.md#p10) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L482　readiness assessment {#l482}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L482>) Assess feature readiness　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md>)　·　主责 **QA/Tester**　·　相关方 Security & Compliance

**输入示例**　Test plan and test-to-requirement coverage map

**原卡完成判据**

- Feature-by-feature coverage and pass rate are reported
- Open defects are listed by severity with status and owner
- Test-to-requirement coverage completion is shown
- Known gaps, residual risks, and retest completion after remediation are recorded
- Each feature has an explicit recommendation: ready / ready with caveats / not ready

**下游用途示例**　Launch-readiness assessment consumes this directly

**精简情形**　slim — a DoD checklist plus a go-ahead from QA is enough

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L485　performance test report {#l485}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L485>) Performance / load testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md>)　·　主责 **QA/Tester**　·　相关方 Site Reliability Engineer, Architect

**输入示例**　NFR document and service-level objectives

**原卡完成判据**

- Workload model is described with its derivation from expected production traffic
- Latency percentiles are reported per critical journey
- Throughput and saturation curves are included
- Observed failure modes at breaking point and comparison to NFR/SLO targets are documented
- Bottlenecks identified have remediation state recorded

**下游用途示例**　Architect — validates architectural assumptions and sizing

**精简情形**　slim — "can it handle the MVP cohort" is the test

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L486　accessibility audit report {#l486}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L486>) Accessibility testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md>)　·　主责 **QA/Tester**　·　相关方 UI/UX Designer

**输入示例**　Accessibility design report from Design

**原卡完成判据**

- Audit scope and conformance target (e.g., WCAG 2.2 AA) are stated
- Every finding lists severity and the specific WCAG criterion
- Assistive-tech coverage names screen readers and devices tested
- Keyboard-only and zoom-path results are documented
- Remediation state and owner are recorded per finding, with residual gaps and accessibility-statement draft captured

**下游用途示例**　UI/UX Designer — fixes design-level defects

**精简情形**　required when the MVP is publicly accessible; otherwise defer

[P08 可访问性评价指出哪些使用条件仍受阻](./practices.md#p08) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L487　regression test results {#l487}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L487>) Regression testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md>)　·　主责 **QA/Tester**

**输入示例**　Automated test suite and test plan

**原卡完成判据**

- Suite was executed against the exact release candidate and the build ID is recorded
- Pass/fail is reported by test area with trend
- Regressions introduced during the Verify window list owner and state
- Flake isolation and quarantine decisions are documented
- Coverage verification confirms every acceptance criterion was reached, with evidence artifacts (logs, screenshots, traces) attached

**下游用途示例**　Readiness assessment aggregates these results

**精简情形**　required — the test suite has to pass

[P10 兼容性核验界定组合](./practices.md#p10) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L488　validated staging environment {#l488}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L488>) Staging deployment & smoke tests　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md>)　·　主责 **Release Manager**　·　相关方 QA/Tester

**输入示例**　Provisioned environments and working CI/CD pipeline

**原卡完成判据**

- Release candidate is deployed with build identifiers recorded
- Configuration diff vs. the production target is captured
- Integration endpoints are connected and verified
- Smoke test suite outcome and representative data load are documented
- Monitoring and alerting are active and wired to the correct channels

**下游用途示例**　QA/Tester — runs campaigns against this env

**精简情形**　required — the MVP has to survive a real deploy before prod

[P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L489　stable build/deploy pipeline {#l489}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L489>) Troubleshoot build & deploy activities　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md>)　·　主责 **Release Manager**

**输入示例**　Working CI/CD pipeline from Plan

**原卡完成判据**

- Recent pipeline run stability is reported (success rate, mean duration, anomalies)
- Promotion gate verification confirms security, regression, and PRR evidence is captured
- Rollback path has been rehearsed end-to-end with timings recorded
- Release-candidate build reproducibility is demonstrated
- Pipeline incident log, fix summary, and launch-window owners/on-call plan are documented

**下游用途示例**　PRR sign-off artifact uses this as a key input

**精简情形**　required — repeatable deploys matter from day one

[P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19)

### L490　verified docs {#l490}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L490>) Documentation review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md>)　·　主责 **Technical Writer**　·　相关方 QA/Tester

**输入示例**　Feature documentation and user guides drafts

**原卡完成判据**

- Doc inventory lists review status per piece
- Walk-through evidence (screenshots, steps, observed results) is attached
- Defects found (incorrect UI text, broken flows, stale references) are listed
- In-product copy and error-message review outcomes are recorded
- Localization status is recorded where applicable, with remediation list and owner per defect

**下游用途示例**　Launch-readiness assessment — docs readiness is a dimension

**精简情形**　slim — a README plus a short user note is enough for an MVP

[P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L491　UAT coordination & results {#l491}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L491>) UAT coordination with business users　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md>)　·　主责 **Business Analyst**

**输入示例**　Testable acceptance criteria and traceability matrix

**原卡完成判据**

- UAT scope and participant roster are documented
- Scenario catalog is tied to benefits and KPIs
- Session logs, issues raised, and observations are recorded
- Decisions on in/out-of-scope findings and process-change items for operate teams are captured
- Sign-off status is recorded by participant segment

**下游用途示例**　UAT/beta sign-off artifact consumes these results

**精简情形**　optional when beta users self-serve

[P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18)

### L492　recruited UAT cohort {#l492}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L492>) Recruit & onboard UAT / beta users　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md>)　·　主责 **Customer Support**　·　相关方 Sales & Marketing

**输入示例**　Approved launch cohort direction from Sponsor/PO

**原卡完成判据**

- Cohort roster shows segment/persona mix
- Legal agreements (beta terms, NDA, data handling) are signed
- Access and provisioning status is recorded per participant
- Onboarding completion evidence (training, docs, channel invites) is attached
- Expectations-setting summary and escalation channels/support coverage for beta issues are documented

**下游用途示例**　Business Analyst — plans UAT coordination with this cohort

**精简情形**　optional when the MVP audience is pre-defined

[P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18)

### L493　triaged UAT defects {#l493}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L493>) UAT defect triage　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md>)　·　主责 **QA/Tester**　·　相关方 Developer

**输入示例**　UAT coordination & results

**原卡完成判据**

- Each finding includes description, steps, environment, and severity
- Reproducibility state and attached evidence are recorded
- Disposition (fix, defer, accept, won't-fix) is stated with rationale
- Owner and target fix date are listed for in-scope items
- Retest status after fix and links to backlog items for deferred defects are captured

**下游用途示例**　Developers — fix assigned defects

**精简情形**　slim — an open-bug list with priorities is enough

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18)

### L494　benefits-readiness report {#l494}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L494>) Benefits-readiness assessment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md>)　·　主责 **Business Analyst**

**输入示例**　Benefits plan and approved benefits plan

**原卡完成判据**

- Each benefit has a readiness state (KPI wired, baseline captured, reviews scheduled)
- Evidence of KPI telemetry emission is attached
- Pre-launch baseline values are captured
- Attribution method is confirmed with Finance and the named data owner
- Gaps with mitigation plan and an Operate cadence plan are documented

**下游用途示例**　Product Sponsor — confirms before approving launch

**精简情形**　optional when benefits are measured live in Operate

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L495　verified KPI telemetry {#l495}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L495>) Verify KPI telemetry emission　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md>)　·　主责 **Site Reliability Engineer**　·　相关方 Developer

**输入示例**　Telemetry plan and KPI definitions

**原卡完成判据**

- Every KPI has an emission check comparing expected vs. observed event shape
- Pipeline path is confirmed end-to-end (emit → collect → transform → store)
- Sampling and retention behavior are validated
- PII/classification handling is verified
- Volume and cost sanity-check at representative load is captured, with defects and remediation state documented

**下游用途示例**　Benefits-readiness report consumes this directly

**精简情形**　required — MVP evaluation depends on it

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L496　architecture validation report {#l496}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L496>) Architecture validation in verify env　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md>)　·　主责 **Architect**

**输入示例**　Architecture document, integration map, and ADRs

**原卡完成判据**

- Component-by-component conformance is documented against the architecture document
- Integration-point verification references the integration map
- NFR attainment is supported by measured evidence (perf, scale, availability, security)
- Data model and schema confirmation is captured
- Deviations from ADRs list accepted-risk status, and required pre-launch remediation items are identified

**下游用途示例**　PRR sign-off — architectural fitness is a key input

**精简情形**　optional when the squad is its own architecture reviewer

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L497　architectural risk report {#l497}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L497>) Architectural risk assessment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md>)　·　主责 **Architect**

**输入示例**　Architecture validation report

**原卡完成判据**

- Residual risks are inventoried with description and context
- Each risk has a blast-radius and probability score
- Mitigation, contingency plans, and watch conditions (with alert tie-ins) are recorded per risk
- Remediation backlog for Iterate/post-launch is listed
- Dependencies on external teams or vendors are identified

**下游用途示例**　Approved known-issues & risk acceptance outcome consumes this

**精简情形**　optional when risks are in the risk register already

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L498　verify execution plan {#l498}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L498>) Verify-phase coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md>)　·　主责 **Project Manager**

**输入示例**　Test plan, security test plan, and NFR document

**原卡完成判据**

- Campaign calendar covers functional, perf, security, UAT, a11y, and resilience
- Environment allocation and contention plan are documented
- Defect-fix windows and retest cycles are scheduled
- Readiness checkpoint dates (readiness assessment, PRR, compliance go/no-go) and go/no-go and launch-date decision checkpoints are calendared
- Owners per activity and escalation paths are named

**下游用途示例**　All Verify-phase role owners — execute to it

**精简情形**　slim — a checklist of what gets tested when is enough

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L499　launch-readiness status pack {#l499}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L499>) Launch-readiness status reporting　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md>)　·　主责 **Project Manager**

**输入示例**　Readiness assessment, security test report, performance test report

**原卡完成判据**

- Readiness RAG is reported per dimension (functional, perf, sec, ops, docs, GTM, support)
- Sign-off tracker shows owners and dates for each gate
- Top defects and risks are listed with owners
- Decision checkpoint dates and expected deliverables at each are documented
- Per-role asks for the cycle and an overall recommendation with launch-date confidence are stated

**下游用途示例**　Product Sponsor — uses it to prep executive and board briefings

**精简情形**　optional when there is no governance audience

[P19 发布准备与受控开放区别允许范围、实况和恢复条件](./practices.md#p19) · [P28 依赖管理判明何时仍能补救](./practices.md#p28) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L500　defect status & triage cadence {#l500}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L500>) Issue / defect governance　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md>)　·　主责 **Project Manager**

**输入示例**　Test plan severity rubric

**原卡完成判据**

- Triage meeting cadence and chair are named
- Severity rubric and escalation rules are defined
- Decision rights (fix-now, defer, accept) are assigned by role, with SLA by severity
- Queue health metrics (inflow, close rate, aging) are specified
- Escape policy for launch known-issues is documented

**下游用途示例**　QA/Tester and Developers — operate within the cadence

**精简情形**　slim — a shared bug board is enough

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)
