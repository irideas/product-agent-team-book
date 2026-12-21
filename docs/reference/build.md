# Build · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

交出的是可辨认的组合。核实构建与配置、旧入口和本次变化能否一起工作。通过局部检查却无法还原用户路径，仍缺联合行为。

## Outcome · 需要形成的结果 {#outcome}

### L393　unblocked dependencies {#l393}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L393>) Unblock cross-org dependencies　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md>)　·　主责 **Product Sponsor**　·　相关方 Project Manager

他方已经采取真实行动，当前对象所需的跨组织依赖可用；收到承诺不自动解阻。

**进入依据**　Dependency list current

**原卡完成判据**

- Each entry names the dependency, the blocker, and who unblocked it
- Follow-up commitments from the other team are recorded
- Resolution is traceable to a date and decision owner

**出口信号**　Engineering velocity is not limited by external waits for more than the policy's escalation SLA.

**精简情形**　required — blocks still need breaking

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L394　scope-change decisions {#l394}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L394>) Scope discipline / change control　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner

构建期增减范围的取舍归有权方，依影响、理由、对象和何时生效记录。

**进入依据**　Change-control process active (set up in Plan)

**原卡完成判据**

- Every change request links to its impact analysis and decision
- The updated scope boundary is explicit
- Comms to affected stakeholders are recorded per decision

**出口信号**　The scope being built is explicitly different from the original, not accidentally different.

**精简情形**　slim — PO calls on scope changes, captured in the backlog

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L395　business-case reconfirmation or reset {#l395}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L395>) Re-validate business case vs. emerging reality　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md>)　·　主责 **Product Sponsor**　·　相关方 Business Analyst

构建新事实重新检验一开始的商业论证；认可继续、缩小或重设均要留下依据。

**进入依据**　Assumptions & benefits-tracking log current

**原卡完成判据**

- Updated assumptions are compared line-by-line to Define-phase assumptions
- A revised benefits forecast is recorded when the case is reset
- The decision explicitly states continue, adjust scope, or escalate

**出口信号**　The team is either executing the original plan or an explicitly updated one — never a ghost plan.

**精简情形**　slim — a line in the retro noting whether the premise still holds

[P03 投入评估说明可行条件](./practices.md#p03) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L396　committed design partners {#l396}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L396>) Design-partner / early-customer engagement　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md>)　·　主责 **Product Sponsor**　·　相关方 Sales & Marketing

候选先行使用方作出实际参与承诺；不等于已实用或允许对全体用户开放。

**进入依据**　Sponsor/Sales&Marketing engagement underway

**原卡完成判据**

- Each partner is named with a commitment level
- Scope of participation is stated as beta, reference, or co-development
- Expectations in return are recorded for each partner

**出口信号**　Recruitment for UAT/beta in Verify is a named pipeline, not a cold start.

**精简情形**　optional when the MVP has no external design partners

[P01 持续发现留下问题证据与相反解释](./practices.md#p01)

### L398　accepted increments {#l398}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L398>) Progress review & increment acceptance　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md>)　·　主责 **Product Owner**　·　相关方 Project Manager

同一有效候选满足约定接受条件，且由真实有权接收者处理；主责、共同检查和最终效力须查组织授权。

**进入依据**　Increment meets Definition of Done

**原卡完成判据**

- Accepted items list the date and reviewer
- Rejected items cite the reason and return path to backlog
- Stakeholder demo record is attached or linked

**出口信号**　Accepted increments count toward scope complete; rejected items return to the backlog.

**精简情形**　required — someone has to say "this is the MVP, we're done for now"

[P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L417　resolved technical blockers {#l417}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L417>) Resolve technical blockers　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md>)　·　主责 **Architect**

原技术阻碍对应的条件已解决且可继续，保留受影响对象与复验，不凭一条“已处理”。

**进入依据**　Engineering teams raising blockers visibly

**原卡完成判据**

- Every blocker entry identifies the team impacted and the resolution
- Resulting ADR updates are linked
- Pattern reuse opportunities uncovered are recorded

**出口信号**　Engineering experience of architecture is 'helpful' rather than 'gatekeeper'.

**精简情形**　required — blockers are blockers

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P14 增量集成交出可运行组合](./practices.md#p14)

## Artifact · 可以检查的产物 {#artifact}

### L392　executive status update {#l392}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392>) Executive checkpoint review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md>)　·　主责 **Product Sponsor**

**输入示例**　Weekly/biweekly status report and feature/epic status report

**原卡完成判据**

- Headline sentence states on track / at risk / off track with the why
- Progress against committed baseline and major milestones is shown
- Top 2-3 risks are listed with mitigations in flight
- Decisions or air-cover requests are explicitly named
- Material scope, budget, or timeline changes since last update are listed

**下游用途示例**　Board and executive staff — portfolio-level governance

**精简情形**　optional when there is no executive audience

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L397　governance briefing {#l397}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L397>) Steering / board progress briefing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md>)　·　主责 **Product Sponsor**

**输入示例**　Executive status update

**原卡完成判据**

- Strategic recap states the bet, why now, and expected outcome
- Milestones hit and milestones at risk are listed with reasoning
- Investment posture compares burn to commitment
- Each material risk names the decision-owner and the ask
- Explicit recommendations and decisions sought are stated

**下游用途示例**　Board and steering committee — portfolio-level decisions

**精简情形**　optional when there is no governance forum

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L399　process improvement actions {#l399}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L399>) Process improvement review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md>)　·　主责 **Project Manager**

**输入示例**　Retrospective notes from iteration ceremonies

**原卡完成判据**

- Every action item carries an owner, target date, and success signal
- Each entry cites the source retro or observation
- Status and changes since last review are recorded
- Experiments in progress state what they are measuring
- Retired actions capture the outcome

**下游用途示例**　Delivery team — executes the actions

**精简情形**　optional when retros drive improvement directly

[P30 实践改进与收尾保留修订理由与未了责任](./practices.md#p30)

### L400　vulnerability scan report {#l400}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L400>) Security scanning (SAST/SCA)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md>)　·　主责 **Security & Compliance**　·　相关方 Developer

**输入示例**　Working CI/CD pipeline and pipeline security controls

**原卡完成判据**

- Findings inventory lists tool, severity, and confidence
- Trend over time separates new, resolved, and aged counts
- Ownership is assigned by component or team for every finding
- False-positive triage state records a suppression rationale
- SLA status identifies which findings are past the remediation window

**下游用途示例**　Developers — remediate assigned findings

**精简情形**　required — automated scans are free and non-negotiable

[P11 防护设计说明控制效果](./practices.md#p11)

### L401　triaged vulnerabilities {#l401}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L401>) Vulnerability triage & remediation SLA tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md>)　·　主责 **Security & Compliance**

**输入示例**　Vulnerability scan report

**原卡完成判据**

- Every finding has a decision of fix, suppress, or accept and a decision-maker
- Severity, owner, and remediation-by date are captured per entry
- Aging against SLA is shown and overdues are flagged
- Each entry links to a remediation PR or waiver record
- Summary metrics cover counts by severity and SLA compliance

**下游用途示例**　Developers — work remediation against the queue

**精简情形**　required — someone has to decide fix, defer, or accept

[P11 防护设计说明控制效果](./practices.md#p11)

### L402　MVP {#l402}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L402>) MVP delivery　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md>)　·　主责 **Developer**　·　相关方 Product Owner

**输入示例**　MVP scope statement — the agreed boundary of this first iteration

**原卡完成判据**

- Every must-have from the MVP scope statement is implemented end-to-end
- A real user can complete the core journey in a non-local environment without dev assistance
- Telemetry emits the signals the team needs to learn from first-iteration use
- Known limitations are documented so stakeholders can set expectations
- The MVP is tagged or versioned so later iterations can diff against it

**下游用途示例**　Product Owner — accepts the first iteration and sequences what evolves next

**精简情形**　required — this is the artifact the accelerated path delivers

[P14 增量集成交出可运行组合](./practices.md#p14)

### L403　implemented workitems {#l403}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L403>) Review & code workitems　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md>)　·　主责 **Developer**

**输入示例**　Delivery-ready work items and clarified requirements

**原卡完成判据**

- Each closed item links to its commits, PRs, and tests
- Deviations from original acceptance criteria carry a rationale
- DoD checklist is completed per item
- Handoffs to QA, Tech Writer, or other roles are recorded where relevant
- Follow-up items spawned during implementation are captured as new items

**下游用途示例**　QA/Tester — picks up items for verification

**精简情形**　required — these are the MVP

[P14 增量集成交出可运行组合](./practices.md#p14)

### L404　feature code {#l404}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L404>) New feature development　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md>)　·　主责 **Developer**

**输入示例**　Design specification and API specification

**原卡完成判据**

- Production source implements the stated acceptance criteria
- Unit and integration tests accompany the change
- Schema migrations and risky config changes sit behind flags
- Telemetry and structured logging match the telemetry plan
- The commit or PR links to the originating work item

**下游用途示例**　Reviewers — evaluate for correctness, maintainability, and NFR fit

**精简情形**　required — the MVP is code

[P10 兼容性核验界定组合](./practices.md#p10) · [P14 增量集成交出可运行组合](./practices.md#p14)

### L405　reviewed code {#l405}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L405>) Code review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md>)　·　主责 **Developer**　·　相关方 Security & Compliance

**输入示例**　Feature code and supporting tests

**原卡完成判据**

- Every review comment is resolved or carries a deferral rationale
- Required approvers for the change class are evidenced
- Security review outcome is present where risk or classification demands it
- Items intentionally out of scope link to follow-ups
- Merge decision records the approvers

**下游用途示例**　Author — integrates feedback and merges

**精简情形**　required — every change gets a second pair of eyes

[P15 同行评审保留异议及处置](./practices.md#p15)

### L406　merged code in main branch {#l406}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L406>) Merge code　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md>)　·　主责 **Developer**

**输入示例**　Reviewed code

**原卡完成判据**

- Merged commits use conventional messages that survive tooling
- Pipeline record shows green tests, scans, and artifact signing
- Changelog entry references the originating work item
- Branch protection evidence (required reviewers, checks) is present
- A tag or build artifact is produced by the merge

**下游用途示例**　SRE and Release Manager — promote from main to environments

**精简情形**　required — trunk is where the MVP lives

[P14 增量集成交出可运行组合](./practices.md#p14) · [P15 同行评审保留异议及处置](./practices.md#p15) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L407　lint/static-analysis report {#l407}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L407>) Static analysis / linting　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md>)　·　主责 **Developer**

**输入示例**　Working CI/CD pipeline

**原卡完成判据**

- Findings list file, severity, and rule-id
- Delta from previous run distinguishes new from pre-existing
- Every suppression carries a rationale
- Rule-set version and any project-local tuning are recorded
- Metrics cover warning density and trend

**下游用途示例**　Developers — fix findings before merge

**精简情形**　slim — in-CI static analysis is the report

[P15 同行评审保留异议及处置](./practices.md#p15)

### L408　instrumented code {#l408}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L408>) Telemetry implementation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md>)　·　主责 **Developer**

**输入示例**　Telemetry plan and event catalog

**原卡完成判据**

- Structured log statements cover the meaningful events in the telemetry plan
- Metrics are registered and emitted with correct labels and dimensions
- Trace spans wrap cross-service calls and critical units
- PII and classification handling matches policy
- Tests assert emission shape for the key signals

**下游用途示例**　SRE — builds dashboards and alerts from emitted signals

**精简情形**　required — the MVP without telemetry is a prototype

[P04 效果度量给出能推翻预期的观察](./practices.md#p04) · [P14 增量集成交出可运行组合](./practices.md#p14) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L409　generated API docs {#l409}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L409>) Inline / API code documentation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md>)　·　主责 **Developer**

**输入示例**　API specification (design-time source of truth)

**原卡完成判据**

- Every published endpoint or operation has a generated reference entry
- Request and response schemas include examples
- Auth requirements and error model are documented
- Versioning and deprecation markers are present where applicable
- The build artifact is published to the docs portal per commit

**下游用途示例**　Consumers of the API (internal and external developers)

**精简情形**　slim when the API surface is small — generated docs on the endpoints that exist

[P23 技术写作界定说明可依赖的版本](./practices.md#p23)

### L410　automated test suite {#l410}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L410>) Develop tests　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md>)　·　主责 **QA/Tester**

**输入示例**　Test plan and testable acceptance criteria

**原卡完成判据**

- Tests are organized by level and risk area
- Every test file or package has a named owner
- Flaky tests are identified and tracked in a quarantine process
- Runtime budgets are stated per suite and pipeline stage
- Acceptance criteria coverage is traceable via a test-to-requirement map

**下游用途示例**　Developers — get fast local and PR feedback

**精简情形**　required — the MVP's regression safety net

[P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L411　integration test results {#l411}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L411>) Integration testing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md>)　·　主责 **QA/Tester**　·　相关方 Developer

**输入示例**　Automated test suite and test plan

**原卡完成判据**

- Run history shows pass/fail counts per suite
- Failure clusters are grouped by root cause
- Every run is tagged with environment and build
- Flaky tests are identified and their quarantine state is recorded
- Evidence links (logs, traces) are attached for failed runs

**下游用途示例**　Developers — fix regressions and triage flake

**精简情形**　required — the integration points the MVP uses have to work

[P10 兼容性核验界定组合](./practices.md#p10) · [P14 增量集成交出可运行组合](./practices.md#p14) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L412　clarified requirements {#l412}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L412>) Requirements clarification support　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md>)　·　主责 **Business Analyst**

**输入示例**　Requirements questions log (from Developer/QA)

**原卡完成判据**

- Each clarification records the date and asker
- Updated acceptance criteria or requirement text is captured
- Rationale names the approver for each decision
- Impact notes identify tests to update and stakeholders to notify
- Links connect the originating work item to the updated requirement

**下游用途示例**　Developers and QA — build and test to the updated criteria

**精简情形**　slim — questions answered in-thread, linked from the work item

[P06 需求维护确定适用条款](./practices.md#p06)

### L413　change impact report {#l413}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L413>) Scope-change impact analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md>)　·　主责 **Business Analyst**

**输入示例**　Traceability matrix and approved requirements

**原卡完成判据**

- Change statement identifies the requester
- Affected requirements are classified as new, modified, or retired with traceability impact
- Downstream systems, processes, and teams affected are named
- Benefits and risks of approving vs. deferring are both stated
- Recommendation includes written rationale

**下游用途示例**　Product Owner and Sponsor — approve/reject through change control

**精简情形**　optional when the MVP is contained to its own codebase

[P06 需求维护确定适用条款](./practices.md#p06) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L414　assumptions & benefits-tracking log {#l414}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L414>) In-flight benefits & assumptions tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md>)　·　主责 **Business Analyst**

**输入示例**　Approved benefits plan and ROI model

**原卡完成判据**

- Every assumption shows a current status of holds, weakened, or broken
- Each status change cites trigger evidence
- Benefits at risk are named with magnitude
- Recommended actions are listed for every weakened or broken assumption
- Benefit re-baselining entries carry sign-off where needed

**下游用途示例**　Product Sponsor — triggers business-case reconfirmation or reset

**精简情形**　slim — one doc listing "assumptions holding or broken" is enough

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L415　requirements questions log {#l415}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L415>) Raise requirements questions & impediments　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md>)　·　主责 **Developer**　·　相关方 QA/Tester

**输入示例**　Testable acceptance criteria and delivery-ready work items

**原卡完成判据**

- Each entry records question, context, and blocking status
- Raised-by, raised-on, and target-responder are captured
- Current state is tagged open, in discussion, answered, or closed
- Each question links to the work item, design, or requirement in question
- Resolved entries point to the clarified-requirements entry

**下游用途示例**　Business Analyst — works the queue and produces clarified requirements

**精简情形**　slim — threads on the work item or in a shared channel suffice

[P06 需求维护确定适用条款](./practices.md#p06)

### L416　architecture status report {#l416}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L416>) Architecture status input　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md>)　·　主责 **Architect**

**输入示例**　Technical milestone plan and integration map

**原卡完成判据**

- Technical milestone progress is recorded with forecast dates
- NFR trajectory covers perf, scale, and availability with measured values
- Conformance posture names each material deviation from approved architecture
- Technical risks list mitigation state for each entry
- Every decision requested names the specific Sponsor, PO, or steering owner

**下游用途示例**　Project Manager — rolls into weekly status report

**精简情形**　optional when architecture evolves inside the squad

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L418　technical impact analysis {#l418}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L418>) Technical impact of scope changes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md>)　·　主责 **Architect**

**输入示例**　Change impact report from the BA

**原卡完成判据**

- Affected components and services are listed
- NFR exposure across perf, scale, availability, and security is stated with magnitude
- Integration or contract impact on other teams is named
- ADRs to revisit are identified
- Engineering effort estimate includes sequence disruption and mitigation options

**下游用途示例**　Project Manager — includes it in the change control package

**精简情形**　slim — inline in the design guidance, not a separate doc

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L419　design guidance sessions {#l419}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L419>) Technical design guidance & pairing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md>)　·　主责 **Architect**

**输入示例**　Architecture document and ADRs

**原卡完成判据**

- Each session records topic, participants, decision, and rationale
- Sketches, prototypes, or RFC drafts produced are linked
- Follow-up items list ADR updates, enabler items, or pattern write-ups needed
- Open questions parked for broader discussion are captured
- Related work items affected are cross-linked

**下游用途示例**　Developers in the session — implement to the agreed direction

**精简情形**　slim — recorded decisions in ADRs or the work item

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L420　conformance findings {#l420}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L420>) Architecture conformance review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md>)　·　主责 **Architect**

**输入示例**　Architecture document and ADRs

**原卡完成判据**

- Every finding names the component or location affected
- Severity is classified as blocker, major, or minor with the NFR or pattern in question
- Root-cause notes accompany each finding
- Remediation plan lists an owner and target date
- Risk-accepted items carry an expiry and rationale

**下游用途示例**　Developers — remediate findings assigned to them

**精简情形**　optional when the squad owns the architecture it's conforming to

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P15 同行评审保留异议及处置](./practices.md#p15)

### L421　updated ADRs {#l421}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L421>) Update architecture decision records　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md>)　·　主责 **Architect**

**输入示例**　Design guidance sessions and conformance findings

**原卡完成判据**

- Each ADR carries a title, status, and date
- Context that made the decision necessary is documented
- Options considered and their trade-offs are listed
- Chosen option states both positive and negative consequences
- Author and approvers are named

**下游用途示例**　Developers — consult before making aligned decisions

**精简情形**　required — decisions change; ADRs track why

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L422　weekly/biweekly status report {#l422}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L422>) Sponsor/PO status report preparation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md>)　·　主责 **Project Manager**

**输入示例**　Feature/epic status report

**原卡完成判据**

- Overall RAG includes a one-line rationale
- Progress is shown against baseline milestones
- Top 3-5 risks and issues list mitigation state
- Budget and burn position is stated
- Every help-needed ask names a decision owner

**下游用途示例**　Product Sponsor — derives executive status update

**精简情形**　optional when status lives on the board and in demos

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L423　change control package {#l423}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L423>) Scope-change impact coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md>)　·　主责 **Project Manager**

**输入示例**　Change impact report and technical impact analysis

**原卡完成判据**

- Change request summary identifies the requestor
- Change impact report and technical impact analysis are attached
- Schedule, cost, and scope deltas each state a confidence level
- Recommendation is stated with at least one alternative
- Decision record slot is populated with outcome, decider, and date

**下游用途示例**　Product Sponsor and PO — make the call

**精简情形**　optional when change control is the PO's call

[P06 需求维护确定适用条款](./practices.md#p06) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L424　updated RAID log {#l424}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L424>) RAID log maintenance　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md>)　·　主责 **Project Manager**

**输入示例**　Original RAID log from Plan

**原卡完成判据**

- Items updated this cycle show state changes with evidence
- New items list owner, trigger, and mitigation
- Retired items record the outcome
- Aging indicators flag items stuck too long
- Summary metrics cover open, overdue, and aging counts

**下游用途示例**　Product Sponsor — reviews top items in steering and exec updates

**精简情形**　slim — the RAID log itself is already slim

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L425　cross-team sync notes {#l425}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L425>) Cross-team sync facilitation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md>)　·　主责 **Project Manager**

**输入示例**　Dependency list and integration map

**原卡完成判据**

- Meeting date, attendees, and agenda are recorded
- Each commitment names the party, date, and confidence
- Decisions list the alternatives considered
- Every action item carries an owner and due date
- Dependency changes to record in the RAID log are flagged

**下游用途示例**　Project Manager — updates RAID and status based on sync outcomes

**精简情形**　optional when the MVP is single-squad

[P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L426　budget burn report {#l426}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L426>) Budget & burn tracking　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md>)　·　主责 **Project Manager**

**输入示例**　Baselined budget and resource schedule

**原卡完成判据**

- Spend to date is shown by category against plan
- Forecast to completion includes a stated confidence level
- Material variances carry a written explanation
- Commitments and actuals are separated (POs issued vs. invoices received)
- Reserve drawdown status is current

**下游用途示例**　Product Sponsor — uses it in executive updates and steering

**精简情形**　optional when the MVP has no separate budget line

[P03 投入评估说明可行条件](./practices.md#p03)

### L427　managed vendor deliverables {#l427}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L427>) Vendor & contract management　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md>)　·　主责 **Project Manager**

**输入示例**　Vendor SOWs and master agreements

**原卡完成判据**

- Each vendor entry references the SOW and names a primary contact
- Milestone table shows committed date, current forecast, and actuals
- Acceptance status and sign-off evidence are recorded per milestone
- Invoice and PO status is tied to milestones
- Escalation history is current and contractual remedies are identified

**下游用途示例**　Project Manager — decides when to escalate or replace

**精简情形**　optional when no vendor is in scope

[P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L428　reviewed change log {#l428}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L428>) Review incoming changes (changelog)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md>)　·　主责 **Site Reliability Engineer**

**输入示例**　Merged code in main and its commit/PR metadata

**原卡完成判据**

- Changes since previous review are grouped by service or component
- Every change has a risk classification of routine, elevated, or emergency
- Operational notes cover new alerts, migrations, flag toggles, or new dependencies
- Items needing deployment-runbook updates are flagged
- Items requiring stakeholder or customer-visible notice are identified

**下游用途示例**　Release Manager — drafts release notes from the curated log

**精简情形**　slim — PR reviews cover this for the MVP

[P15 同行评审保留异议及处置](./practices.md#p15) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)
