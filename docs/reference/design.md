# Design · 责任、输入与结果

[参照读法](./guide.md) · [角色反查](./owners.md) · [实践反查](./practices.md)

方案应当解释如何共同满足目标和限制。引入外部依赖若改变业务权源或带来无法兑现的条件，先退回相应选择；设计获得接受不会让供方立即履约。

## Outcome · 需要形成的结果 {#outcome}

### L242　build-vs-buy decision {#l242}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242>) Approve build-vs-buy & vendor decisions　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md>)　·　主责 **Product Sponsor**　·　相关方 Architect

在内部构建、外采、合作或复用之间有依据作出选择；供应关系是否真实成立另证。

**进入依据**　Vendor evaluation scorecard complete

**原卡完成判据**

- A build / buy / partner / reuse decision is recorded for every material capability.
- Rationale cites TCO, strategic control, and speed-to-market.
- Any "buy" choice names the lock-in and exit considerations.
- Sponsor ratification is recorded alongside the decision.

**出口信号**　Vendor contracting or internal build can begin without further debate about direction.

**精简情形**　required — the decision is real even when the write-up is slim

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L244　architecture executive approval {#l244}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L244>) Architecture strategic review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md>)　·　主责 **Product Sponsor**　·　相关方 Architect

架构经过相应治理取舍，能服务战略、成本和组织生态；技术判断与投资权仍应分开。

**进入依据**　Solution architecture drafted

**原卡完成判据**

- Architecture document and ADRs are approved and version-locked.
- Cost-at-scale model is attached.
- Alignment with enterprise architecture standards is explicitly confirmed.
- Any waivers carry an expiration date.

**出口信号**　Engineering can build against the approved architecture without fearing executive reversal.

**精简情形**　optional when there is no executive review layer

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L245　confirmed scope/budget or change request {#l245}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245>) Budget & scope reality check　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner, Project Manager

设计揭示新增复杂性后确认原投入与范围仍成立，或提出受控变更；提案不自动生效。

**进入依据**　Architecture and design-era cost model available

**原卡完成判据**

- The document states clearly whether scope/budget are confirmed or changed.
- If changed, a new scope, new budget, and decision rationale are attached.
- A communication plan for affected stakeholders is included.
- Sponsor sign-off is recorded on the outcome.

**出口信号**　Plan begins with a realistic baseline — not an aspirational one.

**精简情形**　slim — PO-confirmed scope is enough

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L246　ratified risk decisions {#l246}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L246>) Risk appetite ratification　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md>)　·　主责 **Product Sponsor**　·　相关方 Security & Compliance

明确接受、缓解、转移或回避何种风险，分别留下专业意见和承担决定。

**进入依据**　Risk register exists

**原卡完成判据**

- Every risk has a classification and chosen response (accept / mitigate / transfer / avoid).
- Mitigations have named owners and deadlines where relevant.
- Residual risk is explicitly accepted at the executive level.
- Sponsor ratification is recorded on the outcome.

**出口信号**　Teams execute knowing which risks are watched, mitigated, or accepted.

**精简情形**　required — accepting a risk is a decision to record

[P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L247　vendor partnership agreement {#l247}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L247>) Vendor / partner executive alignment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md>)　·　主责 **Product Sponsor**

外部供应关系已通过有效承诺建立，商业、法律和实际接续条件可确认，不只是选定供应者。

**进入依据**　Build-vs-buy decision made

**原卡完成判据**

- Commercial terms (price, SLA, exit, data) are captured.
- Vendor's security and compliance commitments are documented.
- Integration and support touchpoints are named on both sides.
- The agreement is signed or formally committed, not verbal.

**出口信号**　The team can engage the vendor as a working partner, not just a sales prospect.

**精简情形**　optional when there is no vendor in scope

[P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L248　steering checkpoint {#l248}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L248>) Steering committee review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md>)　·　主责 **Product Sponsor**

有权协调方已审真实进展、跨项目约束及支持条件；会议时间不证明已解除阻碍。

**进入依据**　Design-phase status and risks summarized

**原卡完成判据**

- Portfolio view shows status against plan.
- Decisions made or escalated at the steering level are recorded.
- Next-review date is scheduled.
- Continuation (or redirection) of the initiative is stated explicitly.

**出口信号**　The initiative has explicit steering continuation (or redirection).

**精简情形**　optional when there is no steering committee

[P26 决策治理确定保留权与有效范围](./practices.md#p26) · [P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L251　decision log {#l251}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L251>) Architecture decision records　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md>)　·　主责 **Architect**

关键架构决定的理由、约束与替换条件可复原；一条历史记录不必仍为现行依据。

**进入依据**　Architect has begun documenting solution architecture

**原卡完成判据**

- Every significant architecture decision has its own ADR entry.
- Each ADR captures context, decision, and consequences.
- Superseded ADRs are retained (not deleted) and marked as superseded.
- The log is discoverable from the architecture document.

**出口信号**　Every meaningful design choice is traceable to an ADR.

**精简情形**　required — future-you needs to know why the MVP looks the way it does

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

### L256　approved security patterns {#l256}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L256>) Secure design pattern selection　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md>)　·　主责 **Security & Compliance**　·　相关方 Architect

安全与架构确认适用的保护方式和具体边界；有模式名称不意味着实际控制已经落实。

**进入依据**　Threat model drafted

**原卡完成判据**

- Selected patterns are named and linked to the enterprise catalog.
- Every deviation or custom pattern has a written justification.
- Expected controls and the evidence shape are listed per pattern.
- Security & Compliance and Architecture have both signed off.

**出口信号**　Developers and SREs know which templates and libraries to use and what the pipeline will enforce.

**精简情形**　slim — "we're using the platform's defaults" is a valid approved pattern

[P11 防护设计说明控制效果](./practices.md#p11)

### L257　security/compliance approval {#l257}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L257>) Security & compliance review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md>)　·　主责 **Security & Compliance**　·　相关方 Architect, Site Reliability Engineer

在明确适用规范与范围内对设计保护做专业批准；不能提前证明生产环境实际履行。

**进入依据**　Threat model complete

**原卡完成判据**

- The approval states explicitly what was reviewed.
- Conditions and required mitigations before launch are listed.
- Audit-evidence plan is linked.
- Security & Compliance sign-off is recorded on the outcome.

**出口信号**　Engineering can proceed knowing the design passes security review.

**精简情形**　required when the applicable-regulations list is non-empty; otherwise slim

[P12 隐私与合规评价界定用途与限制](./practices.md#p12)

### L265　approved design package {#l265}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L265>) Design review & sign-off　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md>)　·　主责 **UI/UX Designer**　·　相关方 Product Owner

体验方案足以交给工程并经有权人认定；保留未决项与责任，不等于实现已合格。

**进入依据**　Design specs, visual design, prototype complete

**原卡完成判据**

- All UX artifacts are at review-ready quality, not draft.
- Accessibility conformance notes are attached.
- Every open issue has a named owner and resolution plan.
- Design leadership and the Product Owner have signed off in writing.

**出口信号**　Engineering can reference the design package as the definition of the UI/UX surface.

**精简情形**　slim — PO plus designer thumbs-up is enough

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07) · [P18 用户评价与成果接收限定谁接受了什么](./practices.md#p18)

### L276　decision log from design reviews {#l276}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L276>) Design review scheduling & minutes　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md>)　·　主责 **Project Manager**

设计中多专业决定的实际取舍、权源、备选和触发条件可回查；不是有会便有决定。

**进入依据**　Design review cadence established

**原卡完成判据**

- Each entry has a unique ID, date, owner, and context recorded.
- Options considered and why the chosen option won are documented.
- Affected artifacts and follow-up actions are linked.
- The log is kept as a single canonical source, not scattered across minutes.

**出口信号**　New team members and future phases can trust the log as the canonical 'why' for the design.

**精简情形**　slim — ADR updates cover this

[P09 架构取舍保留方案成立的前提](./practices.md#p09) · [P26 决策治理确定保留权与有效范围](./practices.md#p26)

## Artifact · 可以检查的产物 {#artifact}

### L243　validated business-value alignment {#l243}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L243>) Design-to-business-case alignment review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md>)　·　主责 **Product Sponsor**　·　相关方 Product Owner, Business Analyst

**输入示例**　Approved business case

**原卡完成判据**

- Current scope is compared explicitly to the approved MVP / charter.
- Updated ROI model is compared to the original with delta drivers called out.
- Target KPIs and success thresholds are confirmed or revised.
- Risks materialized or retired since Define are listed.
- A decision (continue / resize / re-baseline / kill) is recorded.

**下游用途示例**　Product Sponsor peers and portfolio leadership — for reallocation decisions

**精简情形**　optional when the squad confirms alignment in a working session

[P02 范围取舍明确保留与放弃的承诺](./practices.md#p02) · [P04 效果度量给出能推翻预期的观察](./practices.md#p04)

### L249　technical options assessment {#l249}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L249>) Research technical options　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md>)　·　主责 **Architect**

**输入示例**　Solution recommendation and NFR document

**原卡完成判据**

- At least three credible options are evaluated, not just preferred vs. straw-man.
- Evaluation criteria and weights are set before scoring.
- Each score cites the evidence behind it.
- Spike or POC results are recorded for the riskiest option(s).
- Recommendation states its conditions and attached risks.

**下游用途示例**　Product Sponsor — ratifies via build-vs-buy decision

**精简情形**　slim — an ADR comparing the shortlist suffices

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L250　architecture document {#l250}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L250>) Document solution architecture　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md>)　·　主责 **Architect**

**输入示例**　Technical options assessment and integration map

**原卡完成判据**

- Context, container, and component views are all present with responsibilities named.
- Each NFR has a named location where the design delivers it.
- Deployment topology and environment strategy are documented.
- Cross-cutting concerns (auth, observability, config, error handling) are addressed explicitly.
- Every material decision links out to a decision-log / ADR entry with alternatives and trade-offs.

**下游用途示例**　Developer — builds from it and references it at code review

**精简情形**　slim — a one-page overview plus ADRs is enough

[P09 架构取舍保留方案成立的前提](./practices.md#p09)

### L252　integration map {#l252}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L252>) Integration / system context map　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md>)　·　主责 **Architect**

**输入示例**　System-to-process map and dependency list

**原卡完成判据**

- Every integration lists endpoint, protocol, payload, and directionality.
- Each edge names an owning team and escalation contact on both sides.
- SLA (contractual, not marketed) is recorded per integration.
- Auth, rate-limit, and idempotency posture are stated per edge.
- Failure modes and fallback / degradation strategy are documented per integration.

**下游用途示例**　Developer — builds to it and handles the failure modes

**精简情形**　slim — a sketch of the systems the MVP talks to is enough

[P10 兼容性核验界定组合](./practices.md#p10)

### L253　data model {#l253}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L253>) Data model / schema design　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md>)　·　主责 **Architect**

**输入示例**　Data inventory & classification and privacy impact assessment

**原卡完成判据**

- Every entity has keys, cardinality, and constraints defined.
- PII/PHI classification markers are set at the attribute level.
- Each entity has a named system-of-record and ownership.
- Retention, archival, and purge policy is documented per entity.
- Schema-evolution approach (migrations, versioning) is described.

**下游用途示例**　Developer — implements schemas, migrations, and access patterns

**精简情形**　slim — the schemas the MVP actually creates and reads; formalize as scale grows

[P10 兼容性核验界定组合](./practices.md#p10)

### L254　API specification {#l254}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L254>) API / interface contract design　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md>)　·　主责 **Architect**　·　相关方 Developer

**输入示例**　Data model and integration map

**原卡完成判据**

- Spec is captured in a machine-readable source (OpenAPI / AsyncAPI), not narrative only.
- Every operation has request, response, and error-envelope schemas defined.
- Auth, tenancy, rate-limit, idempotency, and pagination rules are explicit.
- Versioning and deprecation policy is stated, not deferred.
- Every operation has at least one happy-path and one unhappy-path example that round-trips through the schema.

**下游用途示例**　Developer — codes to it and mocks it for client work

**精简情形**　slim — OpenAPI or equivalent for the MVP's endpoints; full registry later

[P10 兼容性核验界定组合](./practices.md#p10)

### L255　threat model {#l255}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L255>) Threat modeling　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md>)　·　主责 **Security & Compliance**　·　相关方 Architect

**输入示例**　Architecture document, data model, integration map, API specification

**原卡完成判据**

- Assets and their protection goals are listed explicitly.
- Data flow diagram shows trust boundaries.
- Threats are enumerated by category with likelihood and impact scores.
- Every threat has a mitigation or an explicit acceptance decision.
- Residual risks each have a named owner.

**下游用途示例**　Architect — updates design to resolve mitigations

**精简情形**　required when the MVP is external-facing or handles sensitive data; otherwise reduce to platform defaults

[P11 防护设计说明控制效果](./practices.md#p11)

### L258　journey map / service blueprint {#l258}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L258>) Customer journey mapping　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md>)　·　主责 **UI/UX Designer**

**输入示例**　User personas and validated problem statement

**原卡完成判据**

- Primary persona and scenario are named up front.
- Every journey stage shows user goals and emotions.
- Touchpoints are mapped across channels at each stage.
- Front-stage and back-stage actions are both represented.
- A success metric is named for each stage.

**下游用途示例**　Product Owner — uses it to sequence MVP and identify gaps

**精简情形**　optional when the MVP journey is a single happy path

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L259　IA spec {#l259}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L259>) Information architecture　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md>)　·　主责 **UI/UX Designer**

**输入示例**　Journey map / service blueprint

**原卡完成判据**

- Top-level navigation model is chosen with explicit rationale.
- Taxonomy uses a controlled vocabulary with rationale per label.
- Sitemap / screen hierarchy is complete for the MVP scope.
- Search model (scope, facets, ranking) is specified.
- URL / route structure is defined and accessibility landmarks / skip-links are covered.

**下游用途示例**　UI/UX Designer (future you) — builds design specification and visual design mockups on it

**精简情形**　optional when the MVP has minimal navigation surface

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L260　design specification {#l260}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L260>) Create design specifications　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md>)　·　主责 **UI/UX Designer**

**输入示例**　IA spec and visual design mockups

**原卡完成判据**

- Component inventory references the design-system source for each item.
- Every flow documents default, hover/focus, disabled, loading, empty, error, and success states.
- Validation rules and every microcopy string are specified (no "TBD").
- Responsive behavior and breakpoints are defined.
- Accessibility annotations (roles, labels, keyboard, contrast, focus order) are present per flow.

**下游用途示例**　Developer — implements against it

**精简情形**　slim — component-level specs for the MVP screens only

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07) · [P08 可访问性评价指出哪些使用条件仍受阻](./practices.md#p08)

### L261　visual design mockups {#l261}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L261>) Create visual design　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md>)　·　主责 **UI/UX Designer**

**输入示例**　Design specification and IA spec

**原卡完成判据**

- Primary screens and their key variants are all present.
- Mockups apply design-system tokens (color, type, spacing) rather than one-off values.
- Imagery, iconography, and content are realistic (no lorem ipsum).
- Light/dark and responsive variants are included where applicable.
- Version stamp and change history are visible on the mockups.

**下游用途示例**　Developer — builds to them; pairs them with the design spec

**精简情形**　slim — mid-fidelity is enough for a first iteration

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L262　interactive prototype {#l262}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L262>) Prototyping　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md>)　·　主责 **UI/UX Designer**

**输入示例**　Design specification drafts and visual design mockups

**原卡完成判据**

- Core happy-path flows are clickable end-to-end.
- At least a few key alternate paths and error states are included.
- Content is realistic, not placeholder / lorem ipsum.
- Known gaps (flows not yet prototyped) are called out.
- Version and what is being tested in each iteration are stamped on the prototype.

**下游用途示例**　Target users — generate usability findings

**精简情形**　optional when engineers can stub the UI in-code faster than a prototype

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L263　usability findings {#l263}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L263>) Usability testing (pre-build)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md>)　·　主责 **UI/UX Designer**

**输入示例**　Interactive prototype and test scripts

**原卡完成判据**

- Test plan names tasks, personas recruited, and n per segment.
- Quantitative metrics (task success, errors, time-on-task, SUS-equivalent) are reported.
- Qualitative themes include supporting user quotes.
- Each issue has a severity rating.
- Recommended design changes are listed with priority.

**下游用途示例**　UI/UX Designer (future you) — applies changes to design specification and visual design mockups

**精简情形**　optional when the MVP is itself the usability test — real use beats lab sessions

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L264　accessibility design report {#l264}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L264>) Accessibility design review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md>)　·　主责 **UI/UX Designer**

**输入示例**　Design specification and visual design mockups

**原卡完成判据**

- Committed accessibility standard and conformance level are named up front.
- Every finding cites the specific WCAG success criterion it relates to.
- Assistive-technology walk-through results are captured, not just automated checks.
- Each required change has a named owner.
- Residual gaps include a mitigation plan and re-test date.

**下游用途示例**　Developer — implements to the annotations

**精简情形**　required when the MVP is publicly accessible; otherwise address during Verify

[P08 可访问性评价指出哪些使用条件仍受阻](./practices.md#p08)

### L266　build-ready package {#l266}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L266>) Design → engineering handoff review　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md>)　·　主责 **UI/UX Designer**　·　相关方 Architect, Developer

**输入示例**　All Design-phase UX artifacts

**原卡完成判据**

- Links point to the canonical, current versions of the design spec, mockups, and IA spec.
- Component list references the design-system entries engineers will consume.
- Design tokens, assets, and icons are present and ready to use.
- Each screen / flow has acceptance criteria attached.
- Open questions list names a change-management contact for each entry.

**下游用途示例**　Developer — implements from it

**精简情形**　slim — a shared folder with the screens, API spec, and ADRs is enough

[P07 交互研究解释用户行为与恢复路径](./practices.md#p07)

### L267　design-requirements validation {#l267}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L267>) Validate design against requirements　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md>)　·　主责 **Business Analyst**　·　相关方 Security & Compliance

**输入示例**　Requirements document and NFR document

**原卡完成判据**

- Every committed requirement has a coverage status in the design.
- Every NFR is traced to the architecture or design artifact that delivers it.
- Every regulatory control has a coverage status recorded.
- Added scope (design beyond requirements) has rationale or a remove-it decision.
- Removed scope (requirement not covered) has an explicit disposition.

**下游用途示例**　Product Owner — signs off on scope at the approved design package

**精简情形**　optional when acceptance criteria are the validation

[P06 需求维护确定适用条款](./practices.md#p06)

### L268　updated traceability matrix {#l268}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L268>) Update traceability (requirements → design)　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md>)　·　主责 **Business Analyst**

**输入示例**　Traceability matrix as the starting point

**原卡完成判据**

- Every requirement links to the specific design artifact / section that realizes it.
- Each requirement names the component, API, or screen that implements it.
- Security-relevant requirements link to their threat-model entry.
- Each requirement points to its Build-ready test design.
- Coverage gaps are flagged with severity.

**下游用途示例**　Security & Compliance — audit evidence and DPIA support

**精简情形**　optional when the traceability matrix itself is optional

[P06 需求维护确定适用条款](./practices.md#p06) · [P16 配置控制说明实际受检对象、差异与去向](./practices.md#p16)

### L269　vendor evaluation scorecard {#l269}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L269>) Vendor / buy option evaluation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md>)　·　主责 **Business Analyst**　·　相关方 Architect

**输入示例**　Technical options assessment and NFR document

**原卡完成判据**

- Candidate vendors are listed with shortlisting provenance.
- Weighted criteria (functional, NFR, security, compliance, commercial, support, viability) are set before scoring.
- Each score cites evidence (demo, reference, POC on your data).
- TCO is computed over a 3–5 year horizon including exit cost.
- Recommendation names a next-best alternative and any conditions.

**下游用途示例**　Product Sponsor — ratifies via build-vs-buy decision

**精简情形**　optional when no vendor is in scope

[P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L270　business-rules catalog {#l270}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L270>) Business rules documentation　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md>)　·　主责 **Business Analyst**

**输入示例**　Requirements document for where rules fire

**原卡完成判据**

- Each rule has a unique ID, plain-language statement, and precise formulation.
- Each rule cites its source (law, contract, policy, pricing plan).
- Each rule has a named owner and change-approval path.
- Effective dates and version history are recorded per rule.
- Each rule has positive, negative, and boundary test cases.

**下游用途示例**　Developer — implements rules in a maintainable way (ideally as data, not code)

**精简情形**　optional when business rules live directly in tests and code

[P05 领域建模区分业务事实](./practices.md#p05) · [P06 需求维护确定适用条款](./practices.md#p06)

### L271　updated ROI model {#l271}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L271>) Refine cost-benefit model with design-era data　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md>)　·　主责 **Business Analyst**

**输入示例**　ROI model and approved business case

**原卡完成判据**

- Build cost is refreshed with design-era effort estimates.
- Run-cost model reflects the chosen architecture decisions.
- Vendor and licensing costs use negotiated (not list) pricing where known.
- Sensitivity tornado is re-run against the updated inputs.
- Delta vs. the approved business case is stated with rationale.

**下游用途示例**　Product Sponsor — decides continue / resize / re-baseline at validated business-value alignment

**精简情形**　optional when the ROI model itself is optional

[P03 投入评估说明可行条件](./practices.md#p03)

### L272　design-aligned test designs {#l272}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L272>) Update test designs against approved design　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md>)　·　主责 **QA/Tester**

**输入示例**　Design specification, API specification, data model

**原卡完成判据**

- Test designs cover every flow, API, and NFR in the design package.
- Each test states its type (unit, integration, contract, E2E, performance, security, accessibility).
- Each test has an automation target (yes/no + tool) recorded.
- Coverage map links each test back to requirements, design, and controls.
- Exit criteria and pass/fail thresholds are named per test.

**下游用途示例**　Developer — pairs implementation and test work

**精简情形**　slim — acceptance-criteria-as-tests is enough

[P08 可访问性评价指出哪些使用条件仍受阻](./practices.md#p08) · [P10 兼容性核验界定组合](./practices.md#p10) · [P17 风险验证与回归说明覆盖、反例及遗留风险](./practices.md#p17)

### L273　vendor risk assessment {#l273}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L273>) Vendor security & compliance assessment　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md>)　·　主责 **Security & Compliance**

**输入示例**　Vendor evaluation scorecard

**原卡完成判据**

- Certifications and last-audit dates are recorded per vendor.
- Data categories handled and residency are documented.
- Sub-processor chain is enumerated with each party's attestations.
- Required contract clauses (DPA, flow-down, audit rights, SLA, exit) are listed.
- Residual risk and acceptance recommendation are stated.

**下游用途示例**　Procurement / Legal — negotiates DPA and contract clauses

**精简情形**　required when a vendor is in scope; otherwise skip

[P13 供方评价辨认外部保证与缺口](./practices.md#p13)

### L274　design-phase plan {#l274}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L274>) Design-phase schedule & resource coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md>)　·　主责 **Project Manager**

**输入示例**　Draft project schedule and dependency list

**原卡完成判据**

- Every design track (UX, architecture, data, API, security, vendor) has a named lead.
- Milestones have target dates and cross-stream dependencies mapped.
- Review cadence (design, architecture, gate) is scheduled.
- Design-specific risks are enumerated with owners.
- Exit criteria for the Design gate are stated unambiguously.

**下游用途示例**　Design-phase contributors — use it to plan their weeks

**精简情形**　optional when design and build happen in the same iteration

[P28 依赖管理判明何时仍能补救](./practices.md#p28)

### L275　vendor selection process outputs {#l275}

[活动](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L275>) Vendor selection process coordination　→　[成果原卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md>)　·　主责 **Project Manager**

**输入示例**　Vendor evaluation scorecard and vendor risk assessment

**原卡完成判据**

- Scope of the decision and success criteria are captured at the start.
- Long-list and shortlisting rationale are recorded.
- RFP/RFI documents and responses are attached along with demo and POC notes.
- Reference-call outcomes are recorded, including any independent back-channels.
- Final decision captures rationale and any dissents.

**下游用途示例**　Product Sponsor — uses it for vendor partnership agreement

**精简情形**　optional when no vendor is in scope

[P13 供方评价辨认外部保证与缺口](./practices.md#p13)
