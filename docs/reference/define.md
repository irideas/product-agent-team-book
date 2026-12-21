# Define · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

需要清楚到足以区分合格、失败和未知。确认需求的责任与承担实现的责任分开。跨角色确认中的所有角色限于适用且必要的执行者，不能照人数全签。

## Outcome · 需要形成的结果 {#outcome}

### L167　approved business case {#l167}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167>) Ratify business case　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md>)　·　主责 **Product Sponsor**

初步商业论证成为后续取舍与效果比较的依据；变动须有现行批准。

**进入依据**　ROI model refined with Discover-era evidence

**原卡完成判据**

- ROI model lists its assumptions and sensitivity ranges
- Continue / pivot / kill thresholds are stated with numeric values
- A named owner is assigned for tracking actuals against the plan
- Sponsor ratification is recorded against the ratified version

**出口信号**　Benefits realization tracking can begin, and any scope change now triggers business-case impact review.

**精简情形**　slim — re-confirming the back-of-napkin case is enough

[P03 投入评估说明可行条件](./practices.md#p03) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L169　commercial model decision {#l169}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L169>) Commercial / delivery model decision　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner, Architect

决定采用何种服务供给、计价和销售关系；不能从技术架构反推商业取舍已经批准。

**进入依据**　Pricing benchmark and competitive landscape reviewed

**原卡完成判据**

- Deployment model is selected (SaaS / self-hosted / hybrid)
- Pricing model family is selected (per-seat / per-unit / tiered / outcome-based)
- Channel strategy is named (direct / partner / marketplace)
- Commercial assumptions feeding the business case are documented
- Sponsor, Product Owner, and Architect are recorded as aligned on the decision

**出口信号**　Architecture, pricing, GTM, and legal all work against a single commercial target.

**精简情形**　optional when the MVP isn't commercialized

[P03 投入评估说明可行条件](./practices.md#p03) · [P25 定价、销售与客户关系核对商业约定和持续履行条件](./practices.md#p25)

### L174　approved requirements {#l174}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L174>) Review & iterate on requirements　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md>)　·　主责 **Business Analyst**

经相关方质疑和有权批准后，此版要求成为规定对象、义务与范围的依据。

**进入依据**　Requirements draft exists

**原卡完成判据**

- Every functional requirement has at least one linked acceptance criterion
- NFRs are linked back to the NFR document and covered
- An explicit out-of-scope list is published alongside the approved set
- A change-control procedure specifies how requirements may be modified after approval
- Approval sign-off is recorded against a specific version of the document

**出口信号**　Design can begin with confidence about what it must satisfy.

**精简情形**　slim — PO acceptance of the backlog is enough

[P06 需求维护确定适用条款](./practices.md#p06) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L190　confirmed data classification {#l190}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L190>) Data classification confirmation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md>)　·　主责 **Security & Compliance**

有依据核定实际处理的数据种类和敏感等级，供后续保护要求和环境选择使用。

**进入依据**　BA has drafted data requirements & classification

**原卡完成判据**

- Every element in the data inventory has a confirmed classification tier
- Regulatory triggers are named per tier (GDPR / HIPAA / PCI / etc.)
- Handling, retention, and residency requirements are specified per tier
- Security & Compliance sign-off is recorded against the confirmed classification

**出口信号**　Architect can design storage, access, and transfer paths that satisfy the classification.

**精简情形**　required — downstream decisions depend on it

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L199　cross-role requirements sign-off {#l199}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L199>) Review requirements　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md>)　·　主责 **All roles**

实际承担方确认同一组要求能由各自职责接住；不能替代要求本身的批准或下游结果检查。

**进入依据**　Approved requirements exist

**原卡完成判据**

- Each executing role has a named sign-off with date
- Caveats or conditions attached to each sign-off are captured
- Concerns raised during review show a resolution or an accepted disposition
- No required role is missing a sign-off entry

**出口信号**　The Define stage-gate can proceed without lingering doubt that 'someone downstream' will push back.

**精简情形**　slim — PO plus tech lead sign-off is enough

[P06 需求维护确定适用条款](./practices.md#p06) · [P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18) · [P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L200　Define exit decision {#l200}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L200>) Define stage-gate review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md>)　·　主责 **Product Sponsor**　·　相关方 Architect

决定当前定义是否足以投入后续设计及计划；不等于方案已存在或全部实施获准。

**进入依据**　All Define artifacts complete

**原卡完成判据**

- Decision is recorded as go / no-go / defer with rationale
- Any pre-conditions for Design to begin are listed
- Risk and dependency view is refreshed as of the gate date
- Sponsor and Architect are recorded as decision participants

**出口信号**　Design work is authorized with scope, budget, and constraints understood.

**精简情形**　slim — an explicit "ready to build" is enough

[P26 决策治理确定保留权与有效范围](./practices.md#p26)

## Artifact · 可以检查的产物 {#artifact}

### L168　signed product charter {#l168}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L168>) Approve product charter　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner

**输入示例**　Charter draft prepared by the PM

**原卡完成判据**

- Charter names the initiative, sponsor, product owner, and core team
- Business outcome, success metrics, and explicit non-goals are stated
- Scope boundaries and out-of-scope items are listed
- Decision rights for scope, budget, and trade-offs are assigned to named roles
- Budget envelope, schedule envelope, and governance cadence are specified

**下游用途示例**　Product Owner and Project Manager — the daily authority reference

**精简情形**　optional when the team is a single squad without cross-org commitments

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L170　product roadmap {#l170}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L170>) Create & manage product roadmap　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md>)　·　主责 **Product Owner**

**输入示例**　Signed product charter and MVP scope statement

**原卡完成判据**

- Roadmap is organized into Now / Next / Later (or named quarters) by theme
- Each theme states a problem, a hypothesis, and a target KPI movement
- Each theme carries a confidence level and what would change its sequence
- An explicit "not on the roadmap" list with rationale is included
- Document carries a version number and last-updated stamp

**下游用途示例**　Product Sponsor — uses it for portfolio-level sequencing conversations

**精简情形**　slim — the MVP itself plus the next one-to-two iterations is enough

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02)

### L171　KPI definitions {#l171}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L171>) Success metrics / KPI definition　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md>)　·　主责 **Product Owner**　·　相关方 Product Sponsor

**输入示例**　Outcome hypothesis and business case

**原卡完成判据**

- Each KPI has a name, plain-language description, and exact formula with numerator, denominator, and filters
- Data source and required events are named per KPI
- Cadence and refresh-latency tolerance are specified
- Targets and green/yellow/red thresholds are stated
- Each KPI names an owner and a sign-off authority for definition changes

**下游用途示例**　Architect and Developer — drive telemetry planning (in Plan) and instrumentation (in Build)

**精简情形**　required — the MVP cannot be evaluated without named metrics

[P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L172　MVP scope statement {#l172}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L172>) MVP / scope decision　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md>)　·　主责 **Product Owner**　·　相关方 Product Sponsor

**输入示例**　Signed product charter and outcome hypothesis

**原卡完成判据**

- Statement names the outcome hypothesis the MVP will test
- Statement identifies the primary persona and the one or two journeys that must work
- Included capabilities are distinguished from explicit exclusions with rationale
- Quality bar specifies performance, reliability, and accessibility thresholds
- Success criteria define the keep-building / pivot / kill decision

**下游用途示例**　Business Analyst — authors requirements inside this scope, not beyond it

**精简情形**　required — this is the spec the accelerated path delivers against

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02)

### L173　requirements document {#l173}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L173>) Draft requirements　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md>)　·　主责 **Business Analyst**

**输入示例**　MVP scope statement for inclusion boundaries

**原卡完成判据**

- Every requirement has a unique ID, title, and outcome-language statement
- Each requirement names an originating persona and job-to-be-done
- Each requirement carries a priority (MoSCoW or equivalent) and an MVP-inclusion flag
- Assumptions, dependencies, and constraints are captured per requirement
- Each requirement links to its acceptance criteria, relevant NFRs, and source evidence

**下游用途示例**　Architect — derives design decisions and NFR responses

**精简情形**　slim — user stories or acceptance criteria in the backlog suffice

[P06 需求维护确定适用条款](./practices.md#p06)

### L175　testable acceptance criteria {#l175}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L175>) Acceptance criteria authoring　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md>)　·　主责 **Business Analyst**　·　相关方 QA/Tester

**输入示例**　Requirements document and process models

**原卡完成判据**

- Every acceptance criterion links to a requirement ID and has its own ID
- Each criterion is phrased in Given / When / Then (or equivalent) observable form
- Positive, negative, and edge cases are covered per requirement
- Data conditions, personas, and pre-state are specified
- Expected outcome includes a tolerance or threshold where performance is involved

**下游用途示例**　QA/Tester — builds test designs and automation against these

**精简情形**　required — "done" needs to be verifiable even for an MVP

[P06 需求维护确定适用条款](./practices.md#p06) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18)

### L176　data inventory & classification {#l176}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L176>) Data requirements & classification　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Data-sensitivity flag from Discover

**原卡完成判据**

- Each data element has a name, source, purpose, and named owner
- Every element carries a classification tier per org policy
- Personal-data flags (PII / PHI / PCI / children's data / biometrics) are set where applicable
- Lawful basis and retention period are stated per element
- Residency and cross-border transfer constraints are captured

**下游用途示例**　Architect — drives data model and residency decisions

**精简情形**　slim — list the personal/sensitive data the MVP touches; full inventory comes with scale

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L177　traceability matrix {#l177}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L177>) Requirements traceability matrix　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md>)　·　主责 **Business Analyst**

**输入示例**　Requirements document and testable acceptance criteria

**原卡完成判据**

- Matrix includes columns for source, requirement ID, NFR links, design artifact, acceptance criteria, test case, release, and benefit
- Every requirement ID appears as a row with upstream source populated
- Links are navigable in both directions (requirement to test and test to requirement)
- Compliance-critical rows are flagged for coverage
- An exceptions register captures deferred, rejected, or out-of-scope requirements with rationale

**下游用途示例**　Security & Compliance — uses it for audit evidence and PIA support

**精简情形**　optional when the squad keeps traceability in the backlog tool itself

[P06 需求维护确定适用条款](./practices.md#p06) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L178　solution recommendation {#l178}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L178>) Solution options evaluation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Capability gap report and technical feasibility findings

**原卡完成判据**

- At least three options (including "do nothing") are evaluated with elimination rationale for rejects
- Evaluation criteria and weights are stated
- Each option has evidence-backed scores against the criteria
- Total cost of ownership is estimated per viable option
- Recommendation states the reasoning, a dissenting view, and attached conditions or risks

**下游用途示例**　Product Sponsor — ratifies the build-vs-buy decision in Design

**精简情形**　slim — a one-paragraph "we chose X because Y" is enough

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L179　process models {#l179}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L179>) Business process modeling (as-is / to-be)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md>)　·　主责 **Business Analyst**

**输入示例**　Process interviews and observation sessions with operators

**原卡完成判据**

- Both as-is and to-be diagrams exist for each in-scope process
- As-is includes current pain points, cycle times, and error paths
- To-be shows measurable improvements against the as-is
- Swim lanes are drawn for each actor (user, system, integration partner)
- Happy path, alternate paths, and exception handling are each depicted

**下游用途示例**　Architect — derives the system-to-process map from these

**精简情形**　optional when the MVP doesn't change existing business processes

[P05 领域建模区分业务事实](./practices.md#p05)

### L180　system-to-process map {#l180}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L180>) System context overlay on processes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md>)　·　主责 **Architect**

**输入示例**　Process models as-is and to-be

**原卡完成判据**

- Every process step is mapped to the system(s) that enact it
- Data entering and leaving each system at each step is shown
- Each step is classified manual or automated
- System ownership (our org / partner / vendor) and SLA reality are captured
- Systems are labelled in-scope for change versus out-of-scope

**下游用途示例**　Architect (future you) — evolves this into the Design-phase integration map

**精简情形**　optional when there is no process change to map

[P05 领域建模区分业务事实](./practices.md#p05)

### L181　change impact assessment {#l181}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L181>) Change impact analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Process models and system-to-process map

**原卡完成判据**

- Assessment names affected groups with the nature of impact for each
- Process changes show an explicit as-is to to-be delta
- System changes are classified as new / changed / retired
- Training and enablement needs are identified per affected group
- Residual risks of un-absorbed change are listed with owners

**下游用途示例**　Project Manager — uses it to shape the change / comms plan in Plan

**精简情形**　optional when the MVP has no downstream-system impact

[P06 需求维护确定适用条款](./practices.md#p06)

### L182　capability gap report {#l182}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L182>) Gap analysis　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Requirements document and NFR document

**原卡完成判据**

- Required capabilities are derived from specific requirements or to-be process steps
- Each capability carries a gap classification (missing / partial / duplicative / undersized)
- Each gap has a disposition (build / buy / partner / defer / reuse-with-extension)
- Each gap carries an effort and time-to-capability estimate
- Dependencies on other initiatives' capability work are named

**下游用途示例**　Architect — drives solution recommendation and build-vs-buy

**精简情形**　optional when the MVP lives within existing capability

[P05 领域建模区分业务事实](./practices.md#p05)

### L183　technical feasibility findings {#l183}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L183>) Requirements technical feasibility review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md>)　·　主责 **Architect**

**输入示例**　Requirements document and NFR document

**原卡完成判据**

- Each requirement or NFR carries a feasibility rating with rationale
- Findings name the specific platform, integration, or data constraints that drive them
- Spike results or prototypes are cited for items that were de-risked
- Where a requirement is infeasible as written, a recommended edit is proposed
- Remaining amber or red risks list their mitigation posture

**下游用途示例**　Business Analyst — edits requirements and acceptance criteria where needed

**精简情形**　slim — name the riskiest assumption and how the MVP tests it

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L184　NFR document {#l184}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L184>) Non-functional requirements definition　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md>)　·　主责 **Architect**　·　相关方 Business Analyst

**输入示例**　Requirements document for functional context

**原卡完成判据**

- Each NFR has a unique ID, category, and quantified target with tolerance
- Each NFR specifies a measurement method and data source
- Each NFR ties its target to a business need or regulatory obligation
- Applicability scope (services / tiers / personas / geographies) is stated per NFR
- Trade-offs between competing NFRs are captured

**下游用途示例**　Architect (future you) — derives architecture, API, and data-model decisions

**精简情形**　slim — define only the NFRs the MVP's traffic and data sensitivity actually stress

[P06 需求维护确定适用条款](./practices.md#p06) · [P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17) · [P20 运行观测辨认服务状态和测量盲区](./practices.md#p20)

### L185　dependency list {#l185}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L185>) Dependency mapping　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md>)　·　主责 **Architect**　·　相关方 Project Manager

**输入示例**　System-to-process map and capability gap report

**原卡完成判据**

- Each dependency has an ID, title, and type
- Every dependency names a specific internal owner and counterpart, not a team
- Each entry states a need-by date with current confidence
- Each dependency specifies what the initiative cannot progress past without it
- Each dependency carries a fallback or contingency statement

**下游用途示例**　Project Manager — drives it into the RAID log and escalation in Plan and Build

**精简情形**　required — unknown dependencies kill MVPs

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P10 兼容性核验界定组合](./practices.md#p10) · [P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L186　applicable-regulations list {#l186}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L186>) Regulatory / compliance scope assessment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md>)　·　主责 **Security & Compliance**　·　相关方 Business Analyst

**输入示例**　Regulatory risk flag and data-sensitivity flag

**原卡完成判据**

- Each entry names the regulation or standard, its jurisdiction, and the applicability trigger
- Specific clauses or controls that apply are distinguished from those that do not
- Attestation or audit requirements include a cadence
- Third-party and vendor flow-down obligations are captured
- Open questions and pending legal determinations are listed with the required decision

**下游用途示例**　Security & Compliance (future you) — derives security control requirements and the privacy impact assessment

**精简情形**　required — compliance scope doesn't get to be accelerated

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L187　security control requirements {#l187}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L187>) Security & compliance requirements derivation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md>)　·　主责 **Security & Compliance**

**输入示例**　Applicable-regulations list and data inventory & classification

**原卡完成判据**

- Each control has an ID, title, and a testable statement
- Each control identifies its source (regulation / standard / internal policy / threat)
- Implementation guidance (pattern, library, or standard) is named per control
- Evidence required to prove the control and its verification method are specified
- Each control names an owner role and a residual-risk statement if weakened

**下游用途示例**　Architect — selects patterns and stack choices to meet controls

**精简情形**　required when the data-sensitivity flag fires; otherwise slim to "standard platform controls"

[P11 防护设计说明控制效果](./practices.md#p11)

### L188　control-to-test coverage map {#l188}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L188>) Map security controls to test cases　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md>)　·　主责 **Security & Compliance**　·　相关方 QA/Tester

**输入示例**　Security control requirements

**原卡完成判据**

- Every control ID traces to a control in the security control requirements
- Each control row names at least one test case with its type (unit / integration / SAST / DAST / manual / attestation)
- Each test row has an execution cadence stated
- Evidence artifact location is specified per control
- Coverage gaps are flagged with a named remediation plan

**下游用途示例**　QA/Tester — authors or automates the tests and maintains the coverage view

**精简情形**　optional when security controls reduce to platform defaults

[P11 防护设计说明控制效果](./practices.md#p11) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L189　privacy impact assessment {#l189}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L189>) Privacy / DPIA assessment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md>)　·　主责 **Security & Compliance**

**输入示例**　Data inventory & classification and applicable-regulations list

**原卡完成判据**

- Processing description covers data categories, subjects, purposes, and lawful basis
- Data flow diagram highlights cross-border transfers
- Necessity and proportionality are assessed, not just asserted
- Risks to data subjects are listed with severity and mitigations mapped to controls
- Residual risk statement is signed off by a named risk owner

**下游用途示例**　Security & Compliance (future you) — drives the threat model and carries DPIA into audit evidence

**精简情形**　required when the MVP processes personal data

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L191　effort estimates {#l191}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L191>) Estimation / sizing　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md>)　·　主责 **Developer**　·　相关方 Project Manager

**输入示例**　Requirements document and NFR document

**原卡完成判据**

- Each requirement or epic has an estimate with a confidence band, not a single point
- Assumptions behind each estimate are documented
- Explicit exclusions (integration, migration, enablement, hardening) are listed
- Spike candidates are named where uncertainty is too high to size
- Total envelope rolls up with a stated contingency rationale

**下游用途示例**　Project Manager — baselines schedule and budget from it

**精简情形**　slim — t-shirt sizing on the MVP scope items is enough

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L192　test-to-requirement coverage map {#l192}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L192>) Map test cases to requirements　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md>)　·　主责 **QA/Tester**

**输入示例**　Requirements document and testable acceptance criteria

**原卡完成判据**

- Every requirement ID and acceptance criterion ID appears in the map
- Each row lists covering test case IDs with test type
- Each row carries a coverage status (covered / partial / uncovered / exempt)
- Uncovered rows have a risk rating
- Environment and data requirements are stated per test

**下游用途示例**　Business Analyst — feeds it into the traceability matrix

**精简情形**　optional when acceptance criteria are embedded in the tests themselves

[P06 需求维护确定适用条款](./practices.md#p06) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L193　support process model {#l193}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L193>) Support process definition　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md>)　·　主责 **Customer Support**

**输入示例**　User personas and expected support volume

**原卡完成判据**

- Support tiers (T1/T2/T3) are defined with responsibility boundaries
- Intake channels and triage rules are specified
- SLA targets are listed by severity and contract tier
- Escalation path includes named hand-offs to Engineering and SRE
- Staffing model and training implications are stated

**下游用途示例**　Project Manager — includes support readiness in Plan and launch readiness

**精简情形**　optional when the MVP has no external support motion

[P05 领域建模区分业务事实](./practices.md#p05) · [P22 用户支持查明个案是否解决](./practices.md#p22)

### L194　affected-audiences list {#l194}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L194>) Identify affected internal audiences　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md>)　·　主责 **Project Manager**

**输入示例**　Change impact assessment

**原卡完成判据**

- Each audience entry includes name, function, and approximate size
- Every audience has a nature-of-impact label (tool / process / comp / policy change)
- Each audience carries a sentiment-risk rating (welcome / neutral / resist)
- Each audience has a first-draft cadence (inform / consult / involve / partner)
- Each audience names a specific liaison or sponsor, not a team placeholder

**下游用途示例**　Project Manager (future you) — develops the stakeholder comms plan

**精简情形**　optional when the MVP's audience is a defined design-partner cohort

[P06 需求维护确定适用条款](./practices.md#p06) · [P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)

### L195　charter draft {#l195}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L195>) Charter development facilitation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md>)　·　主责 **Project Manager**

**输入示例**　Business case and strategic alignment statement

**原卡完成判据**

- Draft names the initiative, sponsor, owner, and core team
- Scope statement includes explicit non-goals
- Success metrics and business outcome are stated
- Budget and schedule envelope are included
- Pre-sign stakeholder consultation log identifies who was walked through the draft

**下游用途示例**　Product Sponsor — reviews and signs (or sends back with edits)

**精简情形**　optional when the product charter itself is optional

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02)

### L196　stakeholder workshop outcomes {#l196}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L196>) Define-phase stakeholder workshops　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md>)　·　主责 **Project Manager**

**输入示例**　Workshop agendas and pre-reads

**原卡完成判据**

- Workshop date, attendees, and absentees are recorded
- Decisions are listed with owner and effective date
- Unresolved disagreements are captured with parking-lot dispositions
- Action items name an owner and due date
- Artifact delta list specifies which charter, requirements, or plan changes follow

**下游用途示例**　Business Analyst and Architect — apply artifact deltas to their docs

**精简情形**　optional when stakeholder alignment happens in working sessions with the squad

[P06 需求维护确定适用条款](./practices.md#p06) · [P29 转达与更正核实谁仍在使用失真结论](./practices.md#p29)

### L197　draft project schedule {#l197}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L197>) Baseline schedule draft　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md>)　·　主责 **Project Manager**

**输入示例**　Effort estimates and capability gap report

**原卡完成判据**

- Schedule lists phases with expected durations
- Major milestones have rough target dates
- Critical path through the work is identified
- Dependency-driven handoffs name owners
- Schedule risks and their drivers are listed

**下游用途示例**　Product Sponsor — tests "is this achievable in the desired window?"

**精简情形**　slim — a next-two-iterations sequence is enough

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L198　draft GTM plan {#l198}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L198>) GTM planning — initial　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md>)　·　主责 **Sales & Marketing**

**输入示例**　Pricing benchmark report and competitive landscape report

**原卡完成判据**

- Draft includes a positioning statement and primary messaging pillars
- Target segments are named with sequencing (early adopters first)
- Channel strategy specifies direct / partner / self-serve / hybrid
- Pricing hypothesis and packaging approach are stated
- Assumptions and items to validate before final GTM are listed

**下游用途示例**　Product Owner — shapes MVP and packaging choices around GTM

**精简情形**　optional when the MVP is a private beta or internal release

[P24 发布沟通与采用支持发现使用障碍](./practices.md#p24)
