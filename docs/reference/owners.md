# 哪些判断需要同一专业连续参与？

同一列的成果服务于不同决定。主责按成果卡 Primary owner 归入，相关方取明确列名的 Stakeholders，不能把它当作所有参与者或签认者。角色卡中的 A 与 R 还须回查具体义务。空项不表示不能协作。每个角色的九个小节另取该阶段职责卡中的一项工作及交接说明，保留英文以便核对，个别活动只述专业目的。主责与相关项来自成果卡，两种材料的观察单位不同。例如 QA 在 Discover 要留意风险，却还没有可据以承诺测试覆盖的要求。原卡的交接条件只在相应样例中成立。[按专业理解用途](../read/roles.md#scope) · [回到阶段](./guide.md)

## 同一角色在哪些阶段承担成果主责 {#matrix}

横读一个角色，纵读一个阶段。数字只计下方固定样例中 Primary owner 指向该角色的成果卡。零表示没有以此名义列为该件的主责，仍可能贡献输入、复核或交接。共同确认另计一行。不能据件数安排人手、推算工时或授予签认权。

| Role | Discover | Define | Design | Plan | Build | Verify | Launch | Operate | Iterate |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Product Owner | 6 | 3 | 0 | 2 | 1 | 0 | 1 | 0 | 6 |
| Business Analyst | 4 | 9 | 5 | 2 | 3 | 2 | 3 | 3 | 5 |
| UI/UX Designer | 1 | 0 | 9 | 0 | 0 | 1 | 0 | 0 | 0 |
| Sales & Marketing | 2 | 1 | 0 | 0 | 0 | 0 | 6 | 1 | 0 |
| Architect | 1 | 4 | 6 | 5 | 6 | 2 | 2 | 3 | 3 |
| Security & Compliance | 2 | 5 | 4 | 4 | 2 | 2 | 1 | 6 | 2 |
| Project Manager | 2 | 4 | 3 | 9 | 7 | 3 | 3 | 2 | 4 |
| Product Sponsor | 3 | 4 | 7 | 6 | 6 | 5 | 6 | 5 | 4 |
| Developer | 0 | 1 | 0 | 0 | 9 | 1 | 1 | 0 | 1 |
| QA/Tester | 0 | 1 | 1 | 1 | 2 | 6 | 1 | 0 | 1 |
| Customer Support | 0 | 1 | 0 | 0 | 0 | 1 | 1 | 9 | 2 |
| Site Reliability Engineer | 0 | 0 | 0 | 4 | 1 | 3 | 1 | 7 | 0 |
| Release Manager | 0 | 0 | 0 | 1 | 0 | 2 | 3 | 0 | 0 |
| Technical Writer | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 1 | 0 |
| 适用角色共同确认 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 合计 | 21 | 34 | 35 | 34 | 37 | 29 | 31 | 37 | 28 |

### 为什么从角色卡只能数到 284 项 {#counting}

在同一固定版中，把[十四张角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/roles>)的 A 栏按所指成果路径逐一核对，得到 284 项。上表从成果卡反查，合计 286 项，其中 285 项列单一主责，另 1 项列共同确认。两项差异都有具体去处。

- **Define 从 33 到 34。** [跨角色要求确认](./define.md#l199)写作 All roles。完整做法要求实际承担这些要求的各方确认可行并保留条件和分歧。原卡另列简化做法。这里计一项共同结果，不应推成十四项批准，也不能漏掉必要执行方。
- **Build 从 36 到 37。** [Developer 角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md#L53>)的 A 栏在 Build 列八项，未单列 [MVP](./build.md#l402)。该成果卡明确由 Developer 主责，Product Owner 为相关方。所以上表 Developer 在 Build 有九项，跨阶段共十三项。若只读角色卡，就会漏问谁交出能从头用到尾的首个版本。

找某件成果在样例中由谁负责，可查它的原卡。讨论原角色说明列了哪些责任，须保留 A 栏本身的范围。决定本地由谁签认，还要查[实际任职与授权](../read/team.md#organization)。

## Architect {#architect}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md>)

**AI 助手的限制举例**　Does not approve the build-vs-buy decision, architecture executive approval, security/compliance approval, or ratified risk decisions. Does not sign off on the PRR or own the threat model (reads, contributes to).

### Discover {#architect-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/architect.md>)　Technical cost & feasibility inputs — produce the ROI technical inputs that feed the BA's ROI model

**与后续工作的关系**　Your Discover inputs become the starting point for the real architectural work in Define — NFR definition, technical feasibility review, system-to-process mapping. The quality bar is that your cost estimates are honest enough that when Define sharpens them the ROI doesn't collapse. You're done when the Sponsor can fund the initiative knowing roughly what the run cost will look like, and you have a shortlist of the questions Define must answer.

主责　[132 ROI technical inputs](./discover.md#l132)

相关　[124 feasibility memo](./discover.md#l124) · [137 strategic alignment statement](./discover.md#l137)

### Define {#architect-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/architect.md>)　System context overlay on processes — produce the system-to-process map

**与后续工作的关系**　Your Define artifacts are the brief for your own Design work. Design is where you produce the architecture document, data model, APIs, integration map, and decision log — and they all have to satisfy the NFRs you wrote here. The quality bar is that the exit decision is based on evidence, not vibes: every must-have NFR has a measurement method and a rough cost. You're done when Design can begin without needing to renegotiate scope or NFRs.

主责　[180 system-to-process map](./define.md#l180) · [183 technical feasibility findings](./define.md#l183) · [184 NFR document](./define.md#l184) · [185 dependency list](./define.md#l185)

相关　[169 commercial model decision](./define.md#l169) · [176 data inventory & classification](./define.md#l176) · [178 solution recommendation](./define.md#l178) · [181 change impact assessment](./define.md#l181) · [182 capability gap report](./define.md#l182) · [200 Define exit decision](./define.md#l200)

### Design {#architect-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/architect.md>)　Research technical options — publish the technical options assessment

**与后续工作的关系**　Your Design artifacts are the architectural foundation for Plan — technical milestone sequencing, enabler backlog, telemetry plan, feature-flag plan, skills requirement input. The quality bar is that every architecture decision is documented as an ADR, every NFR has a design answer, and every integration has a named owner. You're done when Plan can stand up pipelines and environments, and Build can begin without architectural ambiguity.

主责　[249 technical options assessment](./design.md#l249) · [250 architecture document](./design.md#l250) · [251 decision log](./design.md#l251) · [252 integration map](./design.md#l252) · [253 data model](./design.md#l253) · [254 API specification](./design.md#l254)

相关　[242 build-vs-buy decision](./design.md#l242) · [244 architecture executive approval](./design.md#l244) · [255 threat model](./design.md#l255) · [256 approved security patterns](./design.md#l256) · [257 security/compliance approval](./design.md#l257) · [266 build-ready package](./design.md#l266) · [269 vendor evaluation scorecard](./design.md#l269)

### Plan {#architect-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/architect.md>)　Translate the architecture into skills & roles requirements so staffing matches what the design needs.

**与后续工作的关系**　In Build you stop planning runway and start guarding conformance. You know Plan is done when the enabler backlog is in flight, telemetry and flag plans are wired into the pipeline, and engineers know what patterns to reach for. In Build you shift to design guidance, conformance reviews, and unblocking technical impediments.

主责　[319 skills requirement input](./plan.md#l319) · [322 technical milestone plan](./plan.md#l322) · [327 enabler backlog](./plan.md#l327) · [328 telemetry plan](./plan.md#l328) · [329 feature flag plan](./plan.md#l329)

相关　[320 portfolio priority decision](./plan.md#l320)

### Build {#architect-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/architect.md>)　Produce architecture status input so stakeholders can see the technical picture, not just the feature picture.

**与后续工作的关系**　In Verify you produce architecture validation and architectural risk reports, and co-own PRR sign-off. You know Build is done when conformance findings are resolved or formally accepted as risk, ADRs are current, and the technical blocker queue is empty or time-boxed.

主责　[416 architecture status report](./build.md#l416) · [417 resolved technical blockers](./build.md#l417) · [418 technical impact analysis](./build.md#l418) · [419 design guidance sessions](./build.md#l419) · [420 conformance findings](./build.md#l420) · [421 updated ADRs](./build.md#l421)


### Verify {#architect-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/architect.md>)　Produce the architecture validation report against the verify environment — does the real system match the design.

**与后续工作的关系**　In Launch you sign off rollback safety and monitor architectural launch signals. You know Verify is done when the architecture validation report is clean (or risks are accepted), PRR is signed, and you can defend any architectural risk the Sponsor accepts going into Launch.

主责　[496 architecture validation report](./verify.md#l496) · [497 architectural risk report](./verify.md#l497)

相关　[481 PRR sign-off](./verify.md#l481) · [485 performance test report](./verify.md#l485)

### Launch {#architect-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/architect.md>)　Sign off that the rollback path is architecturally safe — reversible schema changes, feature flags in known state, dependencies compatible either direction.

**与后续工作的关系**　You exit Launch with production-grounded insight the pre-launch environment couldn't give you. Channel that into architectural health monitoring, capacity/scale reviews, and architecture updates in Operate — the first weeks of live traffic are the richest source of signal you'll get for evolution decisions.

主责　[542 rollback safety sign-off](./launch.md#l542) · [543 architectural launch signals](./launch.md#l543)


### Operate {#architect-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/architect.md>)　Monitor architectural health — structural metrics, coupling, drift from approved patterns.

**与后续工作的关系**　You exit Operate with production-grounded architectural evidence. Carry that into Iterate's architecture roadmap refresh, modernization plan, tech-debt prioritization, and benefits-shortfall root-cause — the architecture evolves best when next-cycle investment is informed by what production actually taught you.

主责　[636 architectural health report](./operate.md#l636) · [637 scale-readiness report](./operate.md#l637) · [638 architecture updates](./operate.md#l638)

相关　[607 margin & CAC/LTV report](./operate.md#l607) · [610 root cause analysis report](./operate.md#l610) · [613 cost & capacity report](./operate.md#l613)

### Iterate {#architect-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/architect.md>)　Refresh the architecture roadmap so next-cycle architectural investment is explicit.

**与后续工作的关系**　You exit Iterate with an evidence-backed architecture roadmap and a pressure-tested modernization plan. Carry that into the next Discover cycle's feasibility, ROI technical inputs, and strategic alignment — the architecture that was fit-for-last-cycle rarely is fit-for-next, and your job is to make that transition deliberate.

主责　[688 updated architecture roadmap](./iterate.md#l688) · [689 modernization plan](./iterate.md#l689) · [702 prioritized tech-debt list](./iterate.md#l702)

相关　[685 profitability assessment vs. business case](./iterate.md#l685) · [709 benefits-shortfall report](./iterate.md#l709)

## Business Analyst {#businessanalyst}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md>)

**AI 助手的限制举例**　Does not approve requirements — the approved requirements outcome requires stakeholder sign-off. Does not commit the business case; the Product Sponsor owns that approval. Reads but does not modify the NFR document (Architect-owned) or the applicable-regulations list (Security-owned).

### Discover {#businessanalyst-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/business-analyst.md>)　Market & customer research — publish the market analysis report

**与后续工作的关系**　Your Discover work becomes the floor for Define. The ROI model is refined into the ratified business case; the validated problem statement drives the requirements document; opportunity sizing feeds MVP scope decisions. The quality bar is traceability — every number sourced, every user quote tagged, every assumption flagged so sensitivity can be tested in Define. You're done when the Sponsor can defend your numbers without you in the room.

主责　[125 market analysis report](./discover.md#l125) · [126 validated problem statement](./discover.md#l126) · [127 opportunity sizing](./discover.md#l127) · [128 ROI model](./discover.md#l128)

相关　[129 user personas](./discover.md#l129)

### Define {#businessanalyst-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/business-analyst.md>)　Draft requirements — produce the requirements document

**与后续工作的关系**　Approved requirements, acceptance criteria, and the traceability matrix are what Design builds against and what you'll update when design choices land. The quality bar is that every requirement is unambiguous, sized, owned, testable, and traceable — no "the system shall be fast" language. You're done when Design can quote any requirement number and know exactly what success looks like, and when the all-roles sign-off happens without rework.

主责　[173 requirements document](./define.md#l173) · [174 approved requirements](./define.md#l174) · [175 testable acceptance criteria](./define.md#l175) · [176 data inventory & classification](./define.md#l176) · [177 traceability matrix](./define.md#l177) · [178 solution recommendation](./define.md#l178) · [179 process models](./define.md#l179) · [181 change impact assessment](./define.md#l181) · [182 capability gap report](./define.md#l182)

相关　[184 NFR document](./define.md#l184) · [186 applicable-regulations list](./define.md#l186)

### Design {#businessanalyst-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/business-analyst.md>)　Validate design against requirements — produce the design-requirements validation with Security & Compliance

**与后续工作的关系**　Your updated traceability matrix and business rules catalog become reference material for the Plan-phase backlog decomposition and benefits plan you'll own there. The quality bar is that no requirement is orphaned, no business rule is ambiguous, and the ROI model reflects what the team actually plans to build. You're done when the approved design package can be decomposed into delivery-ready work items without rediscovering requirements or rules.

主责　[267 design-requirements validation](./design.md#l267) · [268 updated traceability matrix](./design.md#l268) · [269 vendor evaluation scorecard](./design.md#l269) · [270 business-rules catalog](./design.md#l270) · [271 updated ROI model](./design.md#l271)

相关　[243 validated business-value alignment](./design.md#l243)

### Plan {#businessanalyst-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/business-analyst.md>)　Partner with the Product Owner to decompose features into delivery-ready work items with acceptance criteria and traceability intact.

**与后续工作的关系**　Your decomposed work items feed directly into the first iteration. In Build you shift from authoring to defending — clarifying requirements mid-flight, tracking benefits assumptions against emerging reality, and impact-analyzing scope changes. You know Plan is done when work items are delivery-ready, the benefits plan is approved, and the comms cadence is running.

主责　[345 benefits plan](./plan.md#l345) · [347 stakeholder comms plan](./plan.md#l347)

相关　[326 delivery-ready work items](./plan.md#l326)

### Build {#businessanalyst-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/business-analyst.md>)　Clarify requirements in-flight as Developers and QA raise questions, keeping acceptance criteria unambiguous.

**与后续工作的关系**　In Verify you coordinate UAT with business users and produce the benefits-readiness assessment that tells the Sponsor whether the KPIs you promised are actually measurable at launch. You know Build is done when the traceability matrix is current, no requirements question is open, and the benefits log either confirms the plan or has triggered a formal reset.

主责　[412 clarified requirements](./build.md#l412) · [413 change impact report](./build.md#l413) · [414 assumptions & benefits-tracking log](./build.md#l414)

相关　[395 business-case reconfirmation or reset](./build.md#l395)

### Verify {#businessanalyst-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/business-analyst.md>)　Coordinate UAT with business users so real workflows get tested against the product, not just scripted cases.

**与后续工作的关系**　In Launch you own the pre-launch metrics baseline and the live launch KPI dashboard, and coordinate process changes rolling out to impacted business teams. You know Verify is done when UAT is signed by business, benefits instrumentation is proven, and the traceability matrix is current.

主责　[491 UAT coordination & results](./verify.md#l491) · [494 benefits-readiness report](./verify.md#l494)


### Launch {#businessanalyst-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/business-analyst.md>)　Capture the pre-launch metrics baseline with Product Owner so lift can be measured against a real starting point.

**与后续工作的关系**　You exit Launch with a working baseline and dashboard. Carry these into Operate as the backbone of the business-performance report, ongoing benefits tracking, and support/VoC trend analysis. Your job in Operate is to turn live telemetry into credible answers about whether the business case is being earned.

主责　[549 pre-launch metrics baseline](./launch.md#l549) · [562 live launch KPI dashboard](./launch.md#l562) · [564 rolled-out process changes](./launch.md#l564)


### Operate {#businessanalyst-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/business-analyst.md>)　Run the business-metric reporting cadence so the Sponsor and PO have a credible scorecard every period.

**与后续工作的关系**　You exit Operate with a live evidence base on benefits, business performance, and VoC. Carry that into Iterate's benefits-realization review, adoption analysis, feedback insights, business-case reforecast, and shortfall root-cause work — evidence-based traceability is your contribution to keeping the next cycle honest.

主责　[631 business performance report](./operate.md#l631) · [633 ongoing benefits tracking](./operate.md#l633) · [634 support/VoC trend analysis](./operate.md#l634)

相关　[607 margin & CAC/LTV report](./operate.md#l607)

### Iterate {#businessanalyst-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/business-analyst.md>)　Analyze feature adoption with Product Owner to see what's being used, by whom, and where.

**与后续工作的关系**　You exit Iterate with a reforecast business case, benefits evidence, and a curated insights feed. Carry that into the next Discover cycle's market analysis, validated problem statement, and opportunity sizing — one full cycle of real evidence beats any amount of re-analyzed greenfield hypothesis.

主责　[696 adoption metrics](./iterate.md#l696) · [698 feedback insights report](./iterate.md#l698) · [699 ongoing insights feed](./iterate.md#l699) · [709 benefits-shortfall report](./iterate.md#l709) · [710 updated business case](./iterate.md#l710)

相关　[685 profitability assessment vs. business case](./iterate.md#l685) · [686 benefits-realization report](./iterate.md#l686) · [695 KPI performance report](./iterate.md#l695) · [700 next-cycle opportunity backlog](./iterate.md#l700)

## Customer Support {#customersupport}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/customer-support.md>)

**AI 助手的限制举例**　Does not negotiate, commit, or close renewals or expansions — contributes to the renewal & expansion pipeline but not the renewal & expansion bookings (Sales-owned). Does not promise product changes, issue goodwill credits, or extend SLAs to customers. Does not send customer-facing responses above the team's confidence/risk threshold without human review.

### Discover {#customersupport-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/customer-support.md>)　Stay aware of the opportunity — skim the vision statement, user personas, and validated problem statement

**与后续工作的关系**　Nothing you produce is a hard handoff into Define, but you own the support process model in Define, so you should arrive already knowing who the customer is and what the renewal/expansion motion is likely to look like. The quality bar is that when the support process conversation starts, you're not playing catch-up. You're done when you could describe the likely cost-to-serve shape of this initiative in a sentence.


### Define {#customersupport-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/customer-support.md>)　Support process definition — own the support process model

**与后续工作的关系**　You don't own artifacts in Design, and you become materially active in Verify when you recruit UAT cohorts and in Launch when support processes go live. The quality bar is that the support process model is costed into the business case rather than discovered at launch. You're done when someone could estimate support staffing for MVP launch from your document.

主责　[193 support process model](./define.md#l193)


### Design {#customersupport-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/customer-support.md>)　Read the journey map / service blueprint, IA spec, and design specification — predict where support tickets will come from

**与后续工作的关系**　You become materially active in Verify (UAT cohort recruitment) and Launch (support cutover). The quality bar in Design is that your support process model anticipates the friction visible in the approved design. You're done when you know what the ticket shape will likely look like and you've flagged high-friction flows for the designer while it's still cheap to change them.


### Plan {#customersupport-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/customer-support.md>)　Track the baselined schedule so support readiness (training, KB seeding, runbooks) tracks to the launch window.

**与后续工作的关系**　In Build you stay aligned as the product takes shape. In Verify you recruit and onboard the UAT / beta cohort with Sales & Marketing — your first real producer moment. In Launch you cut over support processes. You know Plan is done when cohort candidates are identified, the support process model is current, and training scope is understood.


### Build {#customersupport-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/customer-support.md>)　Seed the knowledge base with draft articles against merged features.

**与后续工作的关系**　In Verify you recruit and onboard the UAT / beta cohort with Sales & Marketing — your first producer moment. You know Build is done when KB drafts exist for every accepted increment, cohort pipeline is healthy, and you're confident you can onboard a real user without surprises.


### Verify {#customersupport-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/customer-support.md>)　Recruit and onboard the UAT / beta cohort jointly with Sales & Marketing.

**与后续工作的关系**　In Launch you cut over support processes, train alongside Sales, and go live. You know Verify is done when the cohort is active, your KB deflects the top questions they're asking, and you're confident support can absorb the Launch-day spike without losing service quality.

主责　[492 recruited UAT cohort](./verify.md#l492)


### Launch {#customersupport-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/customer-support.md>)　Execute the support process cutover so the new product is fully supported from go-live.

**与后续工作的关系**　You exit Launch with support live and the first tickets flowing. Carry that forward into Operate's customer onboarding/activation, health scoring, renewal & expansion management, and triage discipline — retention is earned one ticket and one QBR at a time, and Operate is where cost-to-serve is managed against retention goals.

主责　[565 live support processes](./launch.md#l565)

相关　[559 trained sales & support teams](./launch.md#l559)

### Operate {#customersupport-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/customer-support.md>)　Drive customer onboarding and activation so users hit value milestones.

**与后续工作的关系**　You exit Operate with the richest real-customer signal in the company. Carry that into Iterate's user feedback log, NPS work, and the next-cycle opportunity backlog — your customers' unfiltered experience is the single most valuable input to the next discover cycle.

主责　[621 activated customers](./operate.md#l621) · [622 health scores & at-risk list](./operate.md#l622) · [623 renewal & expansion pipeline](./operate.md#l623) · [624 renewal & expansion bookings](./operate.md#l624) · [626 triaged ticket queue](./operate.md#l626) · [627 customer resolution](./operate.md#l627) · [628 known-issues list](./operate.md#l628) · [629 escalated issue ticket](./operate.md#l629) · [635 tagged support-ticket dataset](./operate.md#l635)


### Iterate {#customersupport-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/customer-support.md>)　Document user feedback with Sales & Marketing — the structured VoC record.

**与后续工作的关系**　You exit Iterate with the most honest customer evidence the company has. Carry that into the next Discover cycle's validated problem statement, user personas, and opportunity sizing — next-cycle discovery that's grounded in your evidence is sharper, faster, and less speculative than one that starts from scratch. That's how GRR and NRR compound cycle over cycle.

主责　[706 user feedback log](./iterate.md#l706) · [707 NPS & health scores](./iterate.md#l707)


## Developer {#developer}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md>)

**AI 助手的限制举例**　Does not own the API specification, data model, or architecture document — reads and contributes. Does not approve the security/compliance approval, the PRR sign-off, or the go/no-go decision. Does not merge code that fails policy gates (test, SAST, lint, reviewer).

### Discover {#developer-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/developer.md>)　Stay aware of the opportunity — skim the opportunity brief and vision statement if they cross your team's space

**与后续工作的关系**　Nothing you produce is a hard handoff into Define, but you should expect to be pulled in for estimation as soon as Define opens. The quality bar is awareness — when the team asks you to size work in Define, you already have enough context to do it well. You're done when you know what's coming and can start fast if Discover gets a go.


### Define {#developer-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/developer.md>)　Estimation / sizing — produce the effort estimates with the Project Manager

**与后续工作的关系**　In Design you partner with the Architect on API specs and sign off on the build-ready package. Your Define estimates are what Plan baselines against and what you'll be held to. The quality bar is that your estimates have honest confidence intervals and that every unknown is flagged rather than guessed. You're done when the PM has a schedule that stands up to Sponsor scrutiny and you know what you'll be building.

主责　[191 effort estimates](./define.md#l191)


### Design {#developer-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/developer.md>)　Co-own the API specification with the Architect — the contracts you'll implement

**与后续工作的关系**　Plan is where you co-own the feature flag plan, enabler backlog, and CI/CD pipeline — and then Build is where you deliver. The quality bar in Design is that when you see the build-ready package, you can estimate it and start implementation without re-opening design questions. You're done when you've signed the build-ready package knowing it's buildable and when Plan can decompose it into work items cleanly.

相关　[254 API specification](./design.md#l254) · [266 build-ready package](./design.md#l266)

### Plan {#developer-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/developer.md>)　Co-own the CI/CD pipeline with SRE — you'll be living in it, so build it for fast feedback and loud failures.

**与后续工作的关系**　In Build you become the primary producer — feature code, code review, merges, static analysis, telemetry, inline docs, all flowing through the pipeline you helped stand up. You know Plan is done when you can push a test commit through the full pipeline green, enablers are in flight, and you understand the patterns and flags you're expected to use.

相关　[327 enabler backlog](./plan.md#l327) · [329 feature flag plan](./plan.md#l329) · [331 working CI/CD pipeline](./plan.md#l331)

### Build {#developer-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/developer.md>)　Review and code work items so backlog items become implemented software.

**与后续工作的关系**　In Verify you co-own data migration dress rehearsal with SRE, support UAT defect triage with QA, and help verify KPI telemetry with SRE. You know Build is done when code meets the Definition of Done, integration tests are green, no requirements question is open, and the instrumented feature is visible in staging telemetry.

主责　[402 MVP](./build.md#l402) · [403 implemented workitems](./build.md#l403) · [404 feature code](./build.md#l404) · [405 reviewed code](./build.md#l405) · [406 merged code in main branch](./build.md#l406) · [407 lint/static-analysis report](./build.md#l407) · [408 instrumented code](./build.md#l408) · [409 generated API docs](./build.md#l409) · [415 requirements questions log](./build.md#l415)

相关　[400 vulnerability scan report](./build.md#l400) · [411 integration test results](./build.md#l411)

### Verify {#developer-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/developer.md>)　Co-rehearse data migration with SRE — prove the migration runbook works on real-shaped data.

**与后续工作的关系**　In Launch you create demo assets and wire KPI events into dashboards with SRE. You know Verify is done when migration is rehearsed clean, KPI telemetry is verified, and the UAT defect queue is at acceptable-known-issue level or cleared.

主责　[480 migration runbook validation](./verify.md#l480)

相关　[493 triaged UAT defects](./verify.md#l493) · [495 verified KPI telemetry](./verify.md#l495)

### Launch {#developer-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/developer.md>)　Create sample data and demos so Sales and Support can show the product credibly on day one.

**与后续工作的关系**　You exit Launch with a stabilized product and live signal telling you what users actually do. Carry that into Operate's incident response, root-cause analysis, security patching, and bug-fix cycles — the operate-what-you-build loop starts the moment customers are real.

主责　[561 demo assets](./launch.md#l561)

相关　[563 connected KPI data pipeline](./launch.md#l563)

### Operate {#developer-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/developer.md>)　Investigate production errors with Site Reliability Engineer and drive fixes back into main.

**与后续工作的关系**　You exit Operate with a backlog of real production lessons — what breaks, what's expensive, what needs refactoring. Carry that into Iterate's tech-debt grooming, bug-fix cycles, and A/B experimentation — Operate gives you the evidence; Iterate gives you the room to act on it.

相关　[610 root cause analysis report](./operate.md#l610) · [616 patched dependencies](./operate.md#l616)

### Iterate {#developer-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/developer.md>)　Ship bug-fix application updates so the quality backlog actually drains.

**与后续工作的关系**　You exit Iterate with a cycle's worth of code-level evidence — what broke, what paid off, what needs rework. Carry that into the next Discover cycle's feasibility memo and early technical inputs — the operate-what-you-build loop is how engineering signal compounds into sharper hypotheses next time around.

主责　[704 patched application release](./iterate.md#l704)

相关　[697 experiment results](./iterate.md#l697) · [702 prioritized tech-debt list](./iterate.md#l702)

## Product Owner {#productowner}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md>)

**AI 助手的限制举例**　Does not make the go/no-go decision alone — it's A for PO but is a committed organizational decision with Sponsor and Security/Legal gates. Does not own business case approval, pricing & packaging plan, or legal approval. Does not accept increments (accepted increments) without the evidence that the acceptance criteria were met.

### Discover {#productowner-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/product-owner.md>)　Ideation / opportunity framing — write the opportunity brief that gets this on the portfolio radar

**与后续工作的关系**　Every Discover artifact you own becomes an input to Define. The business case gets ratified; the vision anchors the product charter; the outcome hypothesis decomposes into KPIs and MVP scope. The quality bar is that every claim in your pack is sourced — numbers trace to the ROI model, user pain traces to the validated problem statement, risks trace to the feasibility memo. You're done when the Sponsor can sign the exit decision without caveats you can't answer.

主责　[119 opportunity brief](./discover.md#l119) · [120 vision statement](./discover.md#l120) · [121 outcome hypothesis](./discover.md#l121) · [122 business case](./discover.md#l122) · [123 stakeholder map](./discover.md#l123) · [124 feasibility memo](./discover.md#l124)


### Define {#productowner-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/product-owner.md>)　Create & manage product roadmap — publish the product roadmap

**与后续工作的关系**　Your roadmap, KPIs, MVP scope, and the signed charter anchor every Design decision — what to prototype, what to threat-model, what to defer. The quality bar is that the scope line is sharp enough that when Architect and UI/UX propose options, you can choose between them in minutes instead of weeks. You're done when the charter is signed, the MVP line is defended, and Design has a prioritized roadmap they can plan against.

主责　[170 product roadmap](./define.md#l170) · [171 KPI definitions](./define.md#l171) · [172 MVP scope statement](./define.md#l172)

相关　[168 signed product charter](./define.md#l168) · [169 commercial model decision](./define.md#l169)

### Design {#productowner-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/product-owner.md>)　Sign off on the approved design package with the UI/UX Designer — the formal gate for the design pack

**与后续工作的关系**　Your approved design package and scope-confirmation feed directly into Plan, where you own the prioritized backlog and help set SLOs. The quality bar is that the design package is unambiguous enough for Plan to decompose into work items without you relitigating decisions. You're done when the team can begin backlog decomposition against a design you've personally approved, without scope being re-opened.

相关　[243 validated business-value alignment](./design.md#l243) · [245 confirmed scope/budget or change request](./design.md#l245) · [265 approved design package](./design.md#l265)

### Plan {#productowner-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/product-owner.md>)　Manage the product backlog so it is clear, ordered, and reflective of current strategy and constraints.

**与后续工作的关系**　Build starts with the top of your backlog. You are done with Plan when the first two iterations' worth of work is delivery-ready, SLOs are signed, and the team knows what "next" looks like. In Build you'll switch from planning value to accepting it — progress review and increment acceptance become your primary lever.

主责　[325 prioritized backlog](./plan.md#l325) · [326 delivery-ready work items](./plan.md#l326)

相关　[332 service-level objectives](./plan.md#l332)

### Build {#productowner-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/product-owner.md>)　Review progress and accept increments with the Project Manager so every delivered slice has a clear "done" and "not done."

**与后续工作的关系**　In Verify you co-sign UAT/beta, approve the launch cohort with the Sponsor, and help commit to the launch window. You know Build is done when all in-scope increments are accepted, the business case is still intact, and you're ready to start approving risk (not just features). Your backlog discipline in Build determines whether Verify is validation or rescue.

主责　[398 accepted increments](./build.md#l398)

相关　[394 scope-change decisions](./build.md#l394) · [402 MVP](./build.md#l402)

### Verify {#productowner-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/product-owner.md>)　Co-sign UAT/beta pre-launch validation with QA/Tester so user acceptance is evidence-based, not wishful.

**与后续工作的关系**　In Launch you co-own the go/no-go decision with Release Manager and Sponsor, and co-own the pricing & packaging plan. You know Verify is done when UAT is signed, the cohort is approved, known issues are accepted or fixed, and you're ready to sign go/no-go with confidence — not hope.

相关　[473 approved launch cohort](./verify.md#l473) · [475 approved known-issues & risk acceptance](./verify.md#l475) · [484 UAT/beta sign-off](./verify.md#l484)

### Launch {#productowner-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/product-owner.md>)　Chair the launch readiness review and make the go/no-go call with the Release Manager and Product Sponsor.

**与后续工作的关系**　You exit Launch with the product live, a baselined scorecard, and a backlog ready to absorb real-customer signal. Point the team at KPI performance and support trends so the next sequencing decisions are grounded in Operate-phase evidence, not launch-week enthusiasm.

主责　[547 go/no-go decision](./launch.md#l547)

相关　[548 legal approval](./launch.md#l548) · [549 pre-launch metrics baseline](./launch.md#l549) · [558 pricing & packaging plan](./launch.md#l558)

### Operate {#productowner-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/product-owner.md>)　Co-chair the business review meeting with the Product Sponsor to align portfolio and operational signal.

**与后续工作的关系**　You exit Operate with live customer signal, operational evidence, and a backlog pressure-tested against real usage. Carry that into Iterate's roadmap refresh, KPI performance tracking, experimentation, and the next-cycle opportunity backlog — this is where you translate operating reality into the next wave of sequencing decisions.

相关　[632 business review decisions](./operate.md#l632)

### Iterate {#productowner-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/product-owner.md>)　Refresh the roadmap with the Product Sponsor so next-cycle investment is grounded in real performance.

**与后续工作的关系**　You exit Iterate with a refreshed roadmap and a next-cycle opportunity backlog on record. Carry that into the next Discover cycle — your job there is to re-frame opportunity and re-validate problem-solution fit with the benefit of one full cycle of real-customer evidence. That's how each loop gets cheaper and sharper than the last.

主责　[687 updated roadmap](./iterate.md#l687) · [695 KPI performance report](./iterate.md#l695) · [697 experiment results](./iterate.md#l697) · [700 next-cycle opportunity backlog](./iterate.md#l700) · [701 prioritized bug list](./iterate.md#l701) · [703 deprecation plan](./iterate.md#l703)

相关　[696 adoption metrics](./iterate.md#l696) · [698 feedback insights report](./iterate.md#l698)

## Product Sponsor {#productsponsor}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-sponsor.md>)

**辅助工作**　可比较不同假设下的投入和结果，谁能承诺拨款仍按资金授权判断。

### Discover {#productsponsor-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/product-sponsor.md>)　Align to portfolio strategy — co-author the strategic alignment statement with the Architect so the initiative ladders up to a corporate bet

**与后续工作的关系**　Your exit decision is the single gate between Discover and Define. Define cannot start until funding is committed, leadership is aligned, and the Discover artifacts hang together as a defensible bet. The quality bar is governance-ready: if a board member asked for the one-pager tomorrow, you could send it without flinching. You're done when the PO can kick off Define with certainty about scope of ambition, not just permission to proceed.

主责　[137 strategic alignment statement](./discover.md#l137) · [138 approved budget & investment commitment](./discover.md#l138) · [139 Discover exit decision](./discover.md#l139)

相关　[122 business case](./discover.md#l122) · [123 stakeholder map](./discover.md#l123) · [124 feasibility memo](./discover.md#l124)

### Define {#productsponsor-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/product-sponsor.md>)　Ratify business case — convert the Discover draft into the approved business case

**与后续工作的关系**　Your ratified business case, signed charter, and commercial model decision are the inputs every Design artifact will reference. The quality bar is that when Design proposes architecture, the team can measure trade-offs against KPIs and scope that you've explicitly approved. You're done when the exit decision is logged, Design can start without re-litigating scope, and every downstream commitment can be traced back to a number or decision you personally own.

主责　[167 approved business case](./define.md#l167) · [168 signed product charter](./define.md#l168) · [169 commercial model decision](./define.md#l169) · [200 Define exit decision](./define.md#l200)

相关　[171 KPI definitions](./define.md#l171) · [172 MVP scope statement](./define.md#l172)

### Design {#productsponsor-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/product-sponsor.md>)　Approve build-vs-buy & vendor decisions — produce the build-vs-buy decision with the Architect

**与后续工作的关系**　Your Design-phase signatures are the foundation for Plan — approved resourcing, baselined schedule and budget, portfolio priority decisions, escalation policy, and initiative kickoff. The quality bar is that no major decision requires re-opening in Plan; vendor is chosen, scope is confirmed, risk is accepted, architecture is approved. You're done when Plan can stand up the team, pipeline, and backlog against a design package you've personally ratified.

主责　[242 build-vs-buy decision](./design.md#l242) · [243 validated business-value alignment](./design.md#l243) · [244 architecture executive approval](./design.md#l244) · [245 confirmed scope/budget or change request](./design.md#l245) · [246 ratified risk decisions](./design.md#l246) · [247 vendor partnership agreement](./design.md#l247) · [248 steering checkpoint](./design.md#l248)


### Plan {#productsponsor-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/product-sponsor.md>)　Approve the staffing & resourcing plan so the team exists on paper and in reality.

**与后续工作的关系**　With staffing, baseline, risk appetite, and benefits plan approved, the team has air cover to start building. Your next job is holding scope discipline and re-validating the business case as reality emerges. You know Plan is done when the baseline is signed, the kickoff has landed, and the team is executing against a work-ready backlog.

主责　[318 approved resource commitment](./plan.md#l318) · [320 portfolio priority decision](./plan.md#l320) · [321 baselined schedule & budget commitment](./plan.md#l321) · [323 escalation policy](./plan.md#l323) · [324 internal kickoff announcement](./plan.md#l324) · [346 approved benefits plan](./plan.md#l346)

相关　[338 risk register](./plan.md#l338)

### Build {#productsponsor-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/product-sponsor.md>)　Run the executive checkpoint review so leadership has a current, honest read on progress.

**与后续工作的关系**　In Verify you move from "is this still worth building?" to "is this safe to ship?" — launch-readiness assessment, cohort approval, launch-window commitment, and risk-posture sign-off. You know Build is done when accepted increments meet the Definition of Done, the business case still stands (or has been formally reset), and the team can point at working, tested, instrumented software.

主责　[392 executive status update](./build.md#l392) · [393 unblocked dependencies](./build.md#l393) · [394 scope-change decisions](./build.md#l394) · [395 business-case reconfirmation or reset](./build.md#l395) · [396 committed design partners](./build.md#l396) · [397 governance briefing](./build.md#l397)


### Verify {#productsponsor-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/product-sponsor.md>)　Review launch-readiness metrics so you're making decisions on evidence, not sentiment.

**与后续工作的关系**　In Launch you own the board/investor narrative, live launch-day monitoring, continue/rollback authority, and celebration. You know Verify is done when readiness evidence is green (or known-issue acceptance is signed), the cohort and date are committed, and analysts are warmed. Any surprise on Launch day at this point is a Verify failure.

主责　[472 launch-readiness assessment](./verify.md#l472) · [473 approved launch cohort](./verify.md#l473) · [474 committed launch date](./verify.md#l474) · [475 approved known-issues & risk acceptance](./verify.md#l475) · [476 warmed market & analyst briefings](./verify.md#l476)


### Launch {#productsponsor-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/product-sponsor.md>)　Brief the board and investors on the launch so the narrative matches the business case you committed to.

**与后续工作的关系**　You exit Launch with the product live, an on-record narrative, and a team that knows it shipped. Carry the business-case expectations into Operate so the steady-state performance review you chair has a credible bar to measure against. Your posture shifts from launch-day authority to commercial accountability for revenue, margin, and SLO outcomes.

主责　[536 board/investor launch narrative](./launch.md#l536) · [537 internal launch announcement](./launch.md#l537) · [538 live launch-day status](./launch.md#l538) · [539 continue/rollback decision](./launch.md#l539) · [540 analyst/press coverage](./launch.md#l540) · [541 recognized team & captured wins](./launch.md#l541)

相关　[547 go/no-go decision](./launch.md#l547) · [558 pricing & packaging plan](./launch.md#l558)

### Operate {#productsponsor-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/product-sponsor.md>)　Review operational KPIs and SLO performance so reliability stays tied to commercial expectation.

**与后续工作的关系**　You exit Operate with a hard-evidence read on performance vs. business case. Carry that into the Iterate portfolio investment decision — iterate, pivot, double-down, or sunset when warranted — and bring the reforecast discipline so the next cycle's ask is grounded, not aspirational.

主责　[604 operational performance review](./operate.md#l604) · [605 approved incident comms](./operate.md#l605) · [606 revenue report](./operate.md#l606) · [607 margin & CAC/LTV report](./operate.md#l607) · [632 business review decisions](./operate.md#l632)


### Iterate {#productsponsor-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/product-sponsor.md>)　Make the iterate / pivot / double-down (or sunset) call based on actual performance vs. business case.

**与后续工作的关系**　You exit Iterate with a portfolio decision on record and a reforecast baseline. Carry that into the next Discover cycle as the executive mandate — "keep investing, expand here, or graceful sunset" — so opportunity framing and funding posture align from day one. Evidence-based portfolio discipline is how compound bets actually compound.

主责　[684 portfolio investment decision](./iterate.md#l684) · [685 profitability assessment vs. business case](./iterate.md#l685) · [686 benefits-realization report](./iterate.md#l686) · [711 reforecast decision](./iterate.md#l711)

相关　[687 updated roadmap](./iterate.md#l687) · [703 deprecation plan](./iterate.md#l703) · [708 retrospective report](./iterate.md#l708)

## Project Manager {#projectmanager}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/project-manager.md>)

**AI 助手的限制举例**　Does not approve the baselined schedule & budget commitment, scope-change decisions, go/no-go decision, or escalation policy — Sponsor-owned. Does not accept increments or arbitrate product priority.

### Discover {#projectmanager-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/project-manager.md>)　Project initiation / pre-kickoff coordination — publish the initial project brief so everyone enters Discover with shared context

**与后续工作的关系**　Discover closes with a go/no-go; Define opens with a charter, schedule, and workshop cadence you will drive. The quality bar is that no one arrives at Define wondering who's in, what the scope of ambition is, or when the next decision is due. You're done when the Sponsor's stage-gate runs on time with a complete pack, and leadership leaves the meeting aligned instead of with homework.

主责　[135 initial project brief](./discover.md#l135) · [136 aligned leadership team](./discover.md#l136)


### Define {#projectmanager-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/project-manager.md>)　Identify affected internal audiences — publish the affected-audiences list

**与后续工作的关系**　Your Define outputs become the inputs to the Design-phase plan you'll own there — design reviews, vendor selection coordination, design-phase schedule. The quality bar is that Design opens with a calendar, a dependency list, and a stakeholder map that everyone trusts. You're done when the exit decision runs on time, the charter gets signed, and Design starts without scheduling friction.

主责　[194 affected-audiences list](./define.md#l194) · [195 charter draft](./define.md#l195) · [196 stakeholder workshop outcomes](./define.md#l196) · [197 draft project schedule](./define.md#l197)

相关　[185 dependency list](./define.md#l185) · [191 effort estimates](./define.md#l191)

### Design {#projectmanager-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/project-manager.md>)　Design-phase schedule & resource coordination — own the design-phase plan

**与后续工作的关系**　In Plan you become the operating heart — onboarded team, iteration plan, RAID log, governance calendar, communications cadence. Your Design-phase plan and decision log are the starting inventory. The quality bar is that every Design decision is captured, every review has minutes with owned actions, and no scope drift leaves the phase unlogged. You're done when Plan can kick off with a calendar, RAID log, and clean handoff from vendor selection.

主责　[274 design-phase plan](./design.md#l274) · [275 vendor selection process outputs](./design.md#l275) · [276 decision log from design reviews](./design.md#l276)

相关　[245 confirmed scope/budget or change request](./design.md#l245)

### Plan {#projectmanager-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/project-manager.md>)　Onboard and ramp the team so people know who they are, what they're on, and how the team works.

**与后续工作的关系**　In Build your job shifts from setup to steady-state delivery management — weekly/biweekly status, scope-change impact coordination, RAID maintenance, budget burn tracking, cross-team sync, and vendor management. You know Plan is done when the first iteration is planned and running, RAID is live, the governance calendar is on every leader's calendar, and the baseline is signed.

主责　[333 onboarded team](./plan.md#l333) · [334 iteration plan](./plan.md#l334) · [335 assigned workitems & daily status](./plan.md#l335) · [336 feature/epic status report](./plan.md#l336) · [337 resource schedule](./plan.md#l337) · [338 risk register](./plan.md#l338) · [348 executed comms per cadence](./plan.md#l348) · [349 RAID log](./plan.md#l349) · [350 governance calendar](./plan.md#l350)

相关　[321 baselined schedule & budget commitment](./plan.md#l321)

### Build {#projectmanager-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/project-manager.md>)　Facilitate process improvement reviews so the team actually learns as it goes.

**与后续工作的关系**　In Verify you shift to verify-phase coordination, launch-readiness status reporting, and defect governance. You know Build is done when the RAID is cleared to baseline, budget burn is on plan (or deltas are documented), and you've got an honest status pack that says "ready for Verify" — or doesn't.

主责　[399 process improvement actions](./build.md#l399) · [422 weekly/biweekly status report](./build.md#l422) · [423 change control package](./build.md#l423) · [424 updated RAID log](./build.md#l424) · [425 cross-team sync notes](./build.md#l425) · [426 budget burn report](./build.md#l426) · [427 managed vendor deliverables](./build.md#l427)

相关　[393 unblocked dependencies](./build.md#l393) · [398 accepted increments](./build.md#l398)

### Verify {#projectmanager-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/project-manager.md>)　Coordinate Verify-phase execution across all testing streams so nothing blocks in silence.

**与后续工作的关系**　In Launch you own the run-of-show, launch comms execution, and stage-gate (go/no-go) coordination. You know Verify is done when all streams are green or formally accepted, the status pack tells one coherent story, and defect governance has settled into the known-issues list the Sponsor has approved.

主责　[498 verify execution plan](./verify.md#l498) · [499 launch-readiness status pack](./verify.md#l499) · [500 defect status & triage cadence](./verify.md#l500)


### Launch {#projectmanager-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/project-manager.md>)　Run the launch-day command center and own the run-of-show across all contributors.

**与后续工作的关系**　You exit Launch with a cleanly executed release and a run-of-show that teams can learn from. Hand the team into Operate's steady-state handoff: convert hypercare energy into an operating cadence with predictable reviews, escalation paths, and ownership — closure discipline protects everything you just launched.

主责　[544 launch run-of-show](./launch.md#l544) · [545 executed launch comms](./launch.md#l545) · [546 go/no-go decision package](./launch.md#l546)


### Operate {#projectmanager-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/project-manager.md>)　Drive the hypercare-to-steady-state transition so operational ownership is explicit.

**与后续工作的关系**　You exit Operate with a steady operating rhythm and clean ownership boundaries. Carry that into Iterate's lessons-learned facilitation, project closure, retrospective, and benefits-review coordination — closure discipline is how organizations actually learn, and Iterate is where that becomes institutional.

主责　[639 steady-state operating handoff](./operate.md#l639) · [640 operating review meetings](./operate.md#l640)


### Iterate {#projectmanager-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/project-manager.md>)　Facilitate lessons-learned capture so the organization actually learns from this cycle.

**与后续工作的关系**　You exit Iterate with an archived cycle and captured lessons. Carry that into the next Discover cycle's initial project brief and sponsor/PO alignment facilitation — predictable delivery is how each cycle gets easier, and closure discipline is how each team starts the next cycle with a sharper plan than the last.

主责　[692 lessons-learned repository](./iterate.md#l692) · [693 closed project & archive](./iterate.md#l693) · [694 scheduled benefits reviews](./iterate.md#l694) · [708 retrospective report](./iterate.md#l708)


## QA/Tester {#qatester}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md>)

**AI 助手的限制举例**　Does not own the UAT/beta sign-off outside of aggregating evidence — the human tester signs. Does not set SLOs or approve the PRR sign-off. Does not approve the security test report (Security-owned) or resilience test results (SRE-owned) — contributes evidence.

### Discover {#qatester-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/qa-tester.md>)　Stay aware of the opportunity — skim the opportunity brief, validated problem statement, and regulatory risk flag as they form

**与后续工作的关系**　Nothing you produce is a hard handoff into Define, but as soon as requirements start to take shape you'll be pairing on acceptance criteria and mapping tests to requirements. The quality bar is that you arrive in Define already thinking about risk-based coverage rather than volume. You're done when you know the shape of the bet well enough to propose a testing posture on day one of Define.


### Define {#qatester-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/qa-tester.md>)　Map test cases to requirements — own the test-to-requirement coverage map

**与后续工作的关系**　In Design you'll update test designs against the approved design, and by the time you get there the traceability you're setting up now becomes what you update. The quality bar is that every approved requirement has at least one planned test and no control is orphaned. You're done when a risk-based test strategy is sketch-able from your coverage maps, and when the BA's approved requirements don't include untestable "shoulds".

主责　[192 test-to-requirement coverage map](./define.md#l192)

相关　[175 testable acceptance criteria](./define.md#l175) · [188 control-to-test coverage map](./define.md#l188)

### Design {#qatester-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/qa-tester.md>)　Update test designs against approved design — produce the design-aligned test designs

**与后续工作的关系**　Your design-aligned test designs are the starting point for the Plan-phase test plan you'll own there, and for the security test plan you'll co-author with Security. The quality bar is that when Build starts, the team can write tests directly from your designs. You're done when every element of the approved design has planned coverage and the BA's traceability matrix lights up end-to-end.

主责　[272 design-aligned test designs](./design.md#l272)


### Plan {#qatester-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/qa-tester.md>)　Author the test strategy — scope, approach, environments, tooling, automation boundary, entry/exit criteria.

**与后续工作的关系**　In Build you become a producer — automated test suites, integration testing with Developers, and a live requirements questions log. You know Plan is done when the test plan is signed, the automation harness runs in the pipeline, and every acceptance criterion has a test mapped to it. In Verify you'll run the heavy artillery: UAT, performance, regression, accessibility.

主责　[339 test plan](./plan.md#l339)

相关　[340 security test plan](./plan.md#l340)

### Build {#qatester-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/qa-tester.md>)　Develop automated tests per the test plan — unit, integration, end-to-end where it pays for itself.

**与后续工作的关系**　Verify is your heavy phase — readiness assessment, UAT/beta sign-off, performance testing, accessibility testing, regression testing, defect triage. You know Build is done when integration is green, automation coverage maps cleanly to acceptance criteria, and your regression baseline is trusted enough to gate Verify.

主责　[410 automated test suite](./build.md#l410) · [411 integration test results](./build.md#l411)

相关　[415 requirements questions log](./build.md#l415)

### Verify {#qatester-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/qa-tester.md>)　Assess feature readiness with Security & Compliance so the readiness picture is complete.

**与后续工作的关系**　In Launch you own post-deploy production smoke tests. You know Verify is done when UAT/beta is signed, every test stream has issued its result, and the remaining defects are either fixed or on the approved known-issues list.

主责　[482 readiness assessment](./verify.md#l482) · [484 UAT/beta sign-off](./verify.md#l484) · [485 performance test report](./verify.md#l485) · [486 accessibility audit report](./verify.md#l486) · [487 regression test results](./verify.md#l487) · [493 triaged UAT defects](./verify.md#l493)

相关　[478 security test report](./verify.md#l478) · [479 resilience test results](./verify.md#l479) · [488 validated staging environment](./verify.md#l488) · [490 verified docs](./verify.md#l490)

### Launch {#qatester-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/qa-tester.md>)　Execute post-deploy production smoke tests with the Release Manager to validate the release is healthy.

**与后续工作的关系**　You exit Launch with a validated release and a starting baseline of production quality. Carry that into Iterate's bug-reporting discipline — real-user failures are your highest-leverage source of test-suite improvements, so capture reproduction details cleanly and prioritize coverage for what production actually breaks on.

主责　[552 production validation](./launch.md#l552)


### Operate {#qatester-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/qa-tester.md>)　Monitor live quality signal — incidents, support-identified defects, regression hot spots.

**与后续工作的关系**　You exit Operate with a production-grounded view of what's actually breaking. Carry that into Iterate's bug reporting — your job is to produce reproducible, prioritized, coverage-aware bug records so the tech-debt and bug-fix backlogs aren't guesswork.


### Iterate {#qatester-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/qa-tester.md>)　Document bugs with reproduction details, severity, and reproducibility so fixes can be scoped.

**与后续工作的关系**　You exit Iterate with a cycle of real-world defect evidence. Carry that into the next Discover cycle's feasibility and risk assessment — the bug patterns from this cycle are the highest-signal input you have into next-cycle test strategy, and into the Define-phase acceptance criteria that keep recurring classes of defects from shipping again.

主责　[705 bug reports](./iterate.md#l705)


## Release Manager {#releasemanager}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md>)

**AI 助手的限制举例**　Does not make the go/no-go decision (Sponsor/PO) or the continue/rollback decision (human authority) — assembles the go/no-go decision package and flags signals during the launch window. Does not execute rollback without human authorization for customer-impacting releases. Does not sign the PRR sign-off (SRE-owned).

### Discover {#releasemanager-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/release-manager.md>)　Stay aware of the opportunity — skim the opportunity brief and vision statement if they're in your release train's scope

**与后续工作的关系**　Nothing you produce is a hard handoff into Define; you become materially active in Plan when the deployment runbook and release cadence need to be set. The quality bar is awareness — no surprises later about what this initiative is, who it's for, or how regulated it is. You're done when you could describe the initiative in one sentence to your release-train peers.


### Define {#releasemanager-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/release-manager.md>)　Watch the commercial model decision — note how it shapes cadence, channels, and environments

**与后续工作的关系**　Nothing you produce is a hard handoff into Design; you become materially active in Plan with the deployment runbook and in Verify when staging and smoke tests start. The quality bar is awareness — the release shape being implicitly chosen in Define shouldn't be a surprise to you in Plan. You're done when you can describe the release shape this initiative will have without needing to re-read anything.


### Design {#releasemanager-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/release-manager.md>)　Read the architecture document, integration map, and build-ready package — note release implications

**与后续工作的关系**　In Plan you co-own the deployment runbook with SRE — the release plan for this initiative. Every Design decision is a release problem you'll inherit. The quality bar is that when Plan starts you can sketch the deployment, rollback, and release-cadence strategy for this architecture without reading for a week. You're done when the approved design package is architecturally familiar to you and you have a rough shape of the Plan-phase deployment runbook.


### Plan {#releasemanager-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/release-manager.md>)　Co-author the deployment runbook with SRE — rollout sequence, health checks, rollback triggers, comms.

**与后续工作的关系**　Build is another light phase for you — you observe and keep the runbook current as the system takes shape. Your real work lands in Verify (staging deploy, smoke tests, pipeline stabilization) and Launch (release execution, hypercare). You know Plan is done when the deployment runbook is drafted, reviewed with SRE and Security, and wired to the pipeline.

主责　[344 deployment runbook](./plan.md#l344)


### Build {#releasemanager-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/release-manager.md>)　Keep the deployment runbook current as services, migrations, and dependencies evolve.

**与后续工作的关系**　Verify is where your runbook gets rehearsed — staging deployment & smoke tests, pipeline stabilization, PRR co-sign-off. You know Build is done when the runbook is current, release-notes tooling works, and you're confident a staging deploy will reveal mechanics issues, not expose missing plans.


### Verify {#releasemanager-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/release-manager.md>)　Execute staging deployment with smoke tests jointly with QA/Tester to prove the release path.

**与后续工作的关系**　In Launch you own release notes, deploy/release execution, and hypercare co-ownership. You know Verify is done when staging deploys are repeatable, the pipeline is stable, PRR is signed, and the launch date is committed with confidence.

主责　[488 validated staging environment](./verify.md#l488) · [489 stable build/deploy pipeline](./verify.md#l489)

相关　[474 committed launch date](./verify.md#l474) · [481 PRR sign-off](./verify.md#l481)

### Launch {#releasemanager-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/release-manager.md>)　Write release notes that serve customers, support, sales, and auditors as the single source of truth for what shipped.

**与后续工作的关系**　You exit Launch with a stabilized release, clean notes on record, and rollback capability preserved. Hand operational ownership to SRE and Support for steady-state — your focus shifts to the next release's cadence, readiness, and rollback posture, carrying forward what this launch taught you about release integrity.

主责　[550 release notes](./launch.md#l550) · [551 released product in production](./launch.md#l551) · [553 stabilized launch window](./launch.md#l553)

相关　[539 continue/rollback decision](./launch.md#l539) · [547 go/no-go decision](./launch.md#l547) · [552 production validation](./launch.md#l552)

### Operate {#releasemanager-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/release-manager.md>)　Maintain release cadence for bug-fix, security patch, and minor releases.

**与后续工作的关系**　You exit Operate with a tuned release cadence and real change-failure evidence. Carry that into Iterate's retrospective and lessons-learned work — the Operate-phase release data is the highest-signal input you have for improving release integrity on the next cycle.


### Iterate {#releasemanager-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/release-manager.md>)　Synthesize Operate-phase release data into next-cycle release-integrity recommendations.

**与后续工作的关系**　You exit Iterate with real release-integrity evidence. Carry that into the next Discover cycle's feasibility memo and initial project brief — next-cycle release planning gets sharper every time you hand forward what this cycle taught you about deployability, rollback, and cadence.


## Sales & Marketing {#salesmarketing}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/sales-marketing.md>)

**辅助工作**　可起草和比较定位与发布文案，实际报价和对外承诺须另有权限。

### Discover {#salesmarketing-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/sales-marketing.md>)　Competitor analysis — publish the competitive landscape report

**与后续工作的关系**　Your reports become the foundation for the draft GTM plan you'll own in Define and the pricing and packaging decisions that follow. The quality bar is that the PO can defend pricing assumptions in the business case by pointing to your benchmark rather than to gut feel. You're done when the team can articulate not just "what this is" but "who we beat and how we're priced" — the revenue shape of the bet is visible.

主责　[130 competitive landscape report](./discover.md#l130) · [131 pricing benchmark report](./discover.md#l131)


### Define {#salesmarketing-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/sales-marketing.md>)　GTM planning — initial — publish the draft GTM plan

**与后续工作的关系**　You don't own artifacts in Design, but your draft GTM plan becomes the foundation for the marketing collateral, launch announcement, and pricing/packaging plan you'll produce in Launch. The quality bar is that the GTM plan is specific enough to brief an analyst on, not so generic it could apply to any product. You're done when the commercial model is committed and the team knows what kind of launch this is.

主责　[198 draft GTM plan](./define.md#l198)


### Design {#salesmarketing-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/sales-marketing.md>)　Read the approved design package as it comes together — positioning and demo design start here

**与后续工作的关系**　You're largely off-stage in Plan as well; your heavy work is in Launch. The quality bar is that when Launch starts, the GTM plan reflects the real product rather than the Discover-era framing. You're done when you have a clear view of what will ship and a refreshed GTM direction to work from.


### Plan {#salesmarketing-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/sales-marketing.md>)　Track the baselined schedule so GTM milestones (analyst briefings, battlecards, enablement) align to the launch window.

**与后续工作的关系**　In Build you formally commit design partners with the Sponsor and begin producing launch assets. In Verify you recruit the UAT / beta cohort with Customer Support. In Launch you execute. You know Plan is done when GTM milestones are on the governance calendar, early-partner candidates are identified, and positioning is current.


### Build {#salesmarketing-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/sales-marketing.md>)　Commit design partners / early-access customers with the Sponsor so feedback is real.

**与后续工作的关系**　In Verify you co-recruit the UAT / beta cohort with Customer Support and pre-brief analysts/press with the Sponsor. You know Build is done when design partners are committed, positioning is current against the committed scope, and the Launch asset backlog is in flight.

相关　[396 committed design partners](./build.md#l396)

### Verify {#salesmarketing-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/sales-marketing.md>)　Pre-brief analysts, press, and reference customers jointly with the Sponsor so launch-day coverage is warm.

**与后续工作的关系**　In Launch you own the announcement, marketing collateral, customer communications, training, and sales-process cutover. You know Verify is done when analysts are warmed, the UAT cohort is active, and launch assets are approved and staged for release.

相关　[476 warmed market & analyst briefings](./verify.md#l476) · [492 recruited UAT cohort](./verify.md#l492)

### Launch {#salesmarketing-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/sales-marketing.md>)　Create marketing resources and battlecards so the field can sell from day one.

**与后续工作的关系**　You exit Launch with a certified field, live sales motion, and launched narrative in-market. Carry that into Operate's revenue/ARR tracking, win-loss analysis, and renewal/expansion motion — Launch was the opening; Operate is where pipeline, win rate, and NRR get earned quarter after quarter.

主责　[556 marketing collateral](./launch.md#l556) · [557 launch announcement](./launch.md#l557) · [558 pricing & packaging plan](./launch.md#l558) · [559 trained sales & support teams](./launch.md#l559) · [560 launch announcement emails/notices](./launch.md#l560) · [566 live sales processes](./launch.md#l566)

相关　[540 analyst/press coverage](./launch.md#l540)

### Operate {#salesmarketing-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/sales-marketing.md>)　Drive revenue and ARR tracking with the Product Sponsor so the commercial scorecard is trustworthy.

**与后续工作的关系**　You exit Operate with commercial evidence — revenue trajectory, win/loss patterns, retention posture. Carry that into Iterate's user feedback log, NPS work, and feedback insights — the field signal you carry is high-leverage input into the next cycle's opportunity backlog.

主责　[625 win-loss insights](./operate.md#l625)

相关　[606 revenue report](./operate.md#l606) · [624 renewal & expansion bookings](./operate.md#l624)

### Iterate {#salesmarketing-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/sales-marketing.md>)　Document user feedback with Customer Support — the structured VoC record.

**与后续工作的关系**　You exit Iterate with a cycle of commercial and customer evidence. Carry that into the next Discover cycle's market analysis, competitive landscape, and pricing benchmark work — field signal is where positioning and pricing hypotheses get pressure-tested before the next cycle invests in them.

相关　[706 user feedback log](./iterate.md#l706) · [707 NPS & health scores](./iterate.md#l707)

## Security & Compliance {#securitycompliance}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md>)

**AI 助手的限制举例**　Does not give security/compliance approval, compliance go/no-go, legal approval, ratified risk decisions, or confirmed data classification — these are human sign-off outcomes for which AI prepares the package. Does not accept security risk, decide jurisdiction-specific legal interpretation, or approve approved incident comms.

### Discover {#securitycompliance-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/security-compliance.md>)　Initial regulatory landscape scan — publish the regulatory risk flag

**与后续工作的关系**　Your two flags become the triggers for real work in Define — regulatory scope assessment, control requirements derivation, DPIA, and data classification confirmation. The quality bar is that nothing material surfaces in Define that you didn't flag in Discover. You're done when the Sponsor knows whether this initiative carries regulatory or data risk that changes the funding posture, and the Architect has enough signal to cost the controls correctly.

主责　[133 regulatory risk flag](./discover.md#l133) · [134 data-sensitivity flag](./discover.md#l134)


### Define {#securitycompliance-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/security-compliance.md>)　Regulatory / compliance scope assessment — produce the applicable-regulations list with the BA

**与后续工作的关系**　Your Define outputs drive the Design threat model, security patterns, and security/compliance review you'll co-own with the Architect and SRE. The quality bar is that every control has an owner, a design path, and a test. You're done when the Architect can start architecture with clear guardrails, QA can plan control-validation coverage, and no regulatory ambiguity remains for the Sponsor's exit decision.

主责　[186 applicable-regulations list](./define.md#l186) · [187 security control requirements](./define.md#l187) · [188 control-to-test coverage map](./define.md#l188) · [189 privacy impact assessment](./define.md#l189) · [190 confirmed data classification](./define.md#l190)


### Design {#securitycompliance-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/security-compliance.md>)　Threat modeling — produce the threat model with the Architect

**与后续工作的关系**　Your Design outputs drive the Plan-phase security test plan, pipeline security controls, evidence collection plan, and IR runbook you'll own there. The quality bar is that every control has a design owner, a pattern, and a test path. You're done when Plan can wire security into the pipeline and Build can pick up secure-by-default patterns without re-litigating the controls.

主责　[255 threat model](./design.md#l255) · [256 approved security patterns](./design.md#l256) · [257 security/compliance approval](./design.md#l257) · [273 vendor risk assessment](./design.md#l273)

相关　[246 ratified risk decisions](./design.md#l246) · [267 design-requirements validation](./design.md#l267)

### Plan {#securitycompliance-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/security-compliance.md>)　Contribute to the security test plan so QA coverage includes threat-model-derived cases, not just functional ones.

**与后续工作的关系**　In Build you shift from planning controls to operating them — scanning every build, triaging vulnerabilities against SLA, and reviewing code for security issues. You know Plan is done when pipeline controls are running green on sample commits, IR runbooks are rehearsed at least once, and the evidence collection plan is generating data.

主责　[340 security test plan](./plan.md#l340) · [341 pipeline security controls](./plan.md#l341) · [342 evidence collection plan](./plan.md#l342) · [343 IR plan & runbook](./plan.md#l343)


### Build {#securitycompliance-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/security-compliance.md>)　Run security scanning (SAST/SCA) with Developers so every build produces a current vulnerability picture.

**与后续工作的关系**　In Verify you co-own security testing / pen test with QA and drive the compliance go/no-go. You know Build is done when open vulnerabilities are within policy, the evidence log is current, and no critical/high is heading into Verify without a decision.

主责　[400 vulnerability scan report](./build.md#l400) · [401 triaged vulnerabilities](./build.md#l401)

相关　[405 reviewed code](./build.md#l405)

### Verify {#securitycompliance-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/security-compliance.md>)　与质量人员共同核验安全要求，明确问题由谁接受或处置。

**与后续工作的关系**　In Launch you co-own the legal approval with the Product Owner. You know Verify is done when the security test report is triaged and accepted or closed, the compliance go/no-go is issued, and known security/compliance issues have formal risk acceptance.

主责　[478 security test report](./verify.md#l478) · [483 compliance go/no-go](./verify.md#l483)

相关　[475 approved known-issues & risk acceptance](./verify.md#l475) · [482 readiness assessment](./verify.md#l482)

### Launch {#securitycompliance-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/security-compliance.md>)　Deliver the final legal & compliance sign-off with the Product Owner before release executes.

**与后续工作的关系**　You exit Launch with controls live and approvals on record. Carry that forward into Operate's audit evidence collection, periodic compliance audit, security monitoring, and patch cadence — controls only hold up over time if they're exercised, and Operate is where that happens.

主责　[548 legal approval](./launch.md#l548)


### Operate {#securitycompliance-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/security-compliance.md>)　Collect compliance audit evidence so audits are routine, not fire drills.

**与后续工作的关系**　You exit Operate with a live controls posture and audit-ready evidence. Carry that into Iterate's security posture review and regulatory change monitoring — the posture you report is the baseline for next-cycle investment, and regulatory change is the highest-signal input into Discover for new controls work.

主责　[615 audit evidence](./operate.md#l615) · [616 patched dependencies](./operate.md#l616) · [617 security monitoring alerts](./operate.md#l617) · [618 security incident postmortems](./operate.md#l618) · [619 audit report / attestation](./operate.md#l619) · [620 access review results](./operate.md#l620)


### Iterate {#securitycompliance-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/security-compliance.md>)　Deliver the security posture review — vulnerability classes, incident trends, control effectiveness.

**与后续工作的关系**　You exit Iterate with a calibrated posture view and a regulatory-change impact summary. Carry that into the next Discover cycle's regulatory risk flag and data-sensitivity early read — knowing what's changed is how each cycle avoids re-learning expensive compliance lessons.

主责　[690 security posture report](./iterate.md#l690) · [691 regulatory change impact](./iterate.md#l691)


## Site Reliability Engineer {#sitereliabilityengineer}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md>)

**AI 助手的限制举例**　Does not sign off on the PRR sign-off automatically — AI prepares, human signs. Does not approve the go/no-go decision or continue/rollback decision. Does not take action on production systems during a live incident without human authorization beyond pre-approved runbook steps.

### Discover {#sitereliabilityengineer-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/site-reliability-engineer.md>)　Track what's being funded — skim the opportunity brief, vision statement, and feasibility memo as they form

**与后续工作的关系**　Nothing you produce is a hard handoff into Define, but the run-cost assumptions baked into the business case become your NFR problem later. The quality bar is that you've caught obviously under-costed operational assumptions before they're approved. You're done when the Architect has the reliability input they need and you know roughly what you'll inherit if this initiative moves forward.


### Define {#sitereliabilityengineer-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/site-reliability-engineer.md>)　Input on the NFR document — bring operational reality to availability, latency, throughput, and cost targets

**与后续工作的关系**　In Design you'll co-own the security/compliance approval with Architect and Security, so your posture here sets you up to weigh in credibly on architecture fit for operations. The quality bar is that the NFRs leaving Define are ones you can plausibly deliver SLOs against without heroic effort. You're done when you believe the NFRs are honest and you have a clear picture of what Plan-phase work will be needed.


### Design {#sitereliabilityengineer-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/site-reliability-engineer.md>)　Co-own the security/compliance approval with the Architect and Security & Compliance — your signature says the design is operable within the security posture

**与后续工作的关系**　Plan is your heavy phase — you'll own provisioned environments, CI/CD, SLOs, deployment runbook, and the changelog review process. Everything you sign off here in Design is what you'll operate against. The quality bar is that you can commit to SLOs against the approved architecture without asking for re-design. You're done when the security/compliance approval is signed with confidence and you have a clear shape for Plan.

相关　[257 security/compliance approval](./design.md#l257)

### Plan {#sitereliabilityengineer-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/site-reliability-engineer.md>)　Provision infrastructure and environments so dev, test, staging, and prod (or equivalent) exist and are isolated.

**与后续工作的关系**　In Build you become the guardian of the change stream — reviewing every incoming change against the changelog review process. You know Plan is done when engineers can open a PR and see it land in staging through the pipeline, SLOs are signed, and the change-review process is running with at least one dry-run change. In Verify you'll own chaos/resilience testing and PRR.

主责　[330 provisioned environments](./plan.md#l330) · [331 working CI/CD pipeline](./plan.md#l331) · [332 service-level objectives](./plan.md#l332) · [351 changelog review process](./plan.md#l351)

相关　[344 deployment runbook](./plan.md#l344)

### Build {#sitereliabilityengineer-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/site-reliability-engineer.md>)　Review incoming changes against the changelog review process you set up in Plan.

**与后续工作的关系**　In Verify you shift to producer mode — chaos/resilience testing, operational readiness review, KPI telemetry verification. You know Build is done when the change log is clean, the pipeline is green and fast, and you're confident the environments can take the Verify-phase load you're about to apply.

主责　[428 reviewed change log](./build.md#l428)


### Verify {#sitereliabilityengineer-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/site-reliability-engineer.md>)　Run chaos / resilience testing jointly with QA/Tester so failure modes are known, not discovered in prod.

**与后续工作的关系**　In Launch you co-own the stabilized launch window / hypercare with Release Manager, and wire KPI events into dashboards with Developer. You know Verify is done when PRR is signed, KPI telemetry is flowing, chaos results are acceptable, and you're confident on-call can carry this service from day one.

主责　[479 resilience test results](./verify.md#l479) · [481 PRR sign-off](./verify.md#l481) · [495 verified KPI telemetry](./verify.md#l495)

相关　[480 migration runbook validation](./verify.md#l480) · [485 performance test report](./verify.md#l485)

### Launch {#sitereliabilityengineer-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/site-reliability-engineer.md>)　Wire KPI events into the launch dashboard with Developer so every signal is live and accurate from go-live.

**与后续工作的关系**　You exit Launch with a stabilized service and live signal flowing. Carry that into Operate's monitoring dashboards, incident investigation cadence, DR testing, and cost/capacity monitoring — reliability is a continuous discipline, and Operate is where SLOs earn their keep against real demand.

主责　[563 connected KPI data pipeline](./launch.md#l563)

相关　[553 stabilized launch window](./launch.md#l553)

### Operate {#sitereliabilityengineer-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/site-reliability-engineer.md>)　Run application monitoring — dashboards, alerts, SLI/SLO burn.

**与后续工作的关系**　You exit Operate with real reliability, capacity, and cost evidence. Feed that into Iterate's architecture roadmap refresh, tech-debt grooming, and post-launch retrospective — the patterns you saw in production are the highest-leverage input to the next cycle's reliability investment.

主责　[608 monitoring dashboards & alerts](./operate.md#l608) · [609 incident investigation report](./operate.md#l609) · [610 root cause analysis report](./operate.md#l610) · [611 incident postmortem](./operate.md#l611) · [612 DR test results](./operate.md#l612) · [613 cost & capacity report](./operate.md#l613) · [614 prioritized prod issue log](./operate.md#l614)

相关　[616 patched dependencies](./operate.md#l616) · [617 security monitoring alerts](./operate.md#l617)

### Iterate {#sitereliabilityengineer-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/site-reliability-engineer.md>)　Synthesize Operate-phase reliability, capacity, and cost evidence into next-cycle recommendations.

**与后续工作的关系**　You exit Iterate with a cycle's worth of reliability-economics evidence. Carry that into the next Discover cycle's feasibility memo and ROI technical inputs — real operating signal beats estimates every time, and your job is to make sure the next bet is scoped with that evidence, not against it.


## Technical Writer {#technicalwriter}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/technical-writer.md>)

**AI 助手的限制举例**　Does not approve customer-facing launch messaging — that belongs to PMM (launch announcement, marketing collateral) or Sponsor (board/investor launch narrative). Does not change product behavior or UI strings in code without developer review. Does not publish docs that describe unreleased features without explicit ship-date coordination.

### Discover {#technicalwriter-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/technical-writer.md>)　Stay aware of the opportunity — skim the vision statement, user personas, and validated problem statement as they form

**与后续工作的关系**　Nothing you produce is a hard handoff into Define, and you won't be heavily active until Verify and Launch when docs land for real. The quality bar is that you're never a stranger to the product when it's time to document it. You're done when you could sketch a docs IA based on the personas and vision alone.


### Define {#technicalwriter-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/technical-writer.md>)　Read the requirements document and process models — these become your docs IA skeleton

**与后续工作的关系**　Nothing you produce is a hard handoff into Design, and your volume picks up in Verify and Launch when docs land for real. The quality bar is that by the time the UI/UX Designer produces journey maps in Design, you can align a docs IA to them quickly. You're done when you know the product's user-visible surfaces and have a rough idea of the docs scope for MVP launch.


### Design {#technicalwriter-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/technical-writer.md>)　Read the IA spec, design specification, API specification, and journey map / service blueprint — they define your docs IA

**与后续工作的关系**　Nothing you produce is a hard handoff into Plan, but the docs IA you've sketched should be ready to start producing content when features land in Build. The quality bar is that when Build begins you're already drafting with a clear IA and terminology. You're done when you have a docs IA you'd commit to publicly and a sense of what has to ship at GA.


### Plan {#technicalwriter-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/technical-writer.md>)　Stand up or refresh the docs-as-code toolchain so it's ready when content starts landing.

**与后续工作的关系**　In Build you'll start producing drafts alongside feature code — in-product copy, API reference, and first-pass user guides. In Verify you'll review docs against the shipping product. You know Plan is done when the docs pipeline builds, you have a content outline tied to the backlog, and developers know what inline/API docs are expected.


### Build {#technicalwriter-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/technical-writer.md>)　Draft user-facing documentation against merged features so content matures with the product.

**与后续工作的关系**　In Verify you co-own the documentation review with QA/Tester — walking the product with the docs to catch drift. You know Build is done when every accepted increment has a docs draft, API docs compile clean, and nothing critical is silently undocumented.


### Verify {#technicalwriter-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/technical-writer.md>)　Review documentation against the shipping product jointly with QA/Tester — the docs walk-through.

**与后续工作的关系**　In Launch you publish feature documentation and user guides. You know Verify is done when the walk-through finds no blockers, the docs accurately describe the shipping product, and your Launch-phase drafts are ready to publish.

主责　[490 verified docs](./verify.md#l490)


### Launch {#technicalwriter-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/technical-writer.md>)　Create feature documentation that matches what actually shipped, not the design spec.

**与后续工作的关系**　You exit Launch with docs at GA and a first read on what real users look up. Carry that into Operate's customer-facing knowledge base curation — Support ticket tagging and search data will tell you exactly where your docs are strong, where they're missing, and where they're outright wrong. That's the signal for Operate-phase docs investment.

主责　[554 feature documentation](./launch.md#l554) · [555 user guides](./launch.md#l555)


### Operate {#technicalwriter-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/technical-writer.md>)　Curate the customer-facing knowledge base — what's authoritative, what's deprecated, what's missing.

**与后续工作的关系**　You exit Operate with KB analytics showing where docs are and aren't working. Carry that signal into Iterate — docs gaps that persist through Operate are product signal, not just docs signal, and belong in the next-cycle opportunity backlog alongside bug and tech-debt work.

主责　[630 customer-facing knowledge base](./operate.md#l630)


### Iterate {#technicalwriter-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/technical-writer.md>)　Synthesize KB analytics and support-ticket tagging into next-cycle docs recommendations.

**与后续工作的关系**　You exit Iterate with a cycle of real KB usage evidence. Carry that into the next Discover cycle — documentation needs identified at Discover or Define cost a fraction of what they cost at Launch, so the patterns you surface here help next cycle's docs investment land in the right phase.


## UI/UX Designer {#uiuxdesigner}

[角色卡](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/ui-ux-designer.md>)

**AI 助手的限制举例**　Does not sign the approved design package or publish design-system changes that bind other teams. Does not finalize accessibility sign-off where legal/regulatory obligations apply.

### Discover {#uiuxdesigner-0}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/ui-ux-designer.md>)　Persona / target user definition — own the user personas, with the BA supplying quantitative grounding

**与后续工作的关系**　Your personas become the anchor for every scope and UX decision in Define and especially for your own journey mapping and IA work in Design. The quality bar is that a stranger reading the personas could tell the team to drop a proposed feature because it doesn't serve a primary persona. You're done when the team argues about priorities through the lens of the personas rather than around them.

主责　[129 user personas](./discover.md#l129)

相关　[126 validated problem statement](./discover.md#l126)

### Define {#uiuxdesigner-1}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/ui-ux-designer.md>)　Stay in the requirements reviews — sanity-check that the requirements document and testable acceptance criteria reflect your personas and validated problem

**与后续工作的关系**　Define ends and you become the busiest role in Design — journey maps, IA, specs, mockups, prototypes, usability testing, accessibility review. The quality bar in Define is that when you start Design work, the requirements you're designing for feel like the personas you validated. You're done when you can sketch the journeys for the approved MVP without finding gaps in the requirements.


### Design {#uiuxdesigner-2}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/ui-ux-designer.md>)　Customer journey mapping — produce the journey map / service blueprint

**与后续工作的关系**　Your approved design package and build-ready handoff feed directly into Plan — backlog decomposition, delivery-ready work items, and the architecture runway. The quality bar is that a developer reading your specs and prototype can build the right thing without guessing, and that usability risks have been tested pre-build rather than discovered in Verify. You're done when Plan can slice the design into work items and Build can pick them up without UX ambiguity.

主责　[258 journey map / service blueprint](./design.md#l258) · [259 IA spec](./design.md#l259) · [260 design specification](./design.md#l260) · [261 visual design mockups](./design.md#l261) · [262 interactive prototype](./design.md#l262) · [263 usability findings](./design.md#l263) · [264 accessibility design report](./design.md#l264) · [265 approved design package](./design.md#l265) · [266 build-ready package](./design.md#l266)


### Plan {#uiuxdesigner-3}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/ui-ux-designer.md>)　Stay available for developer clarifications on the approved design package.

**与后续工作的关系**　You enter Build as a consultant to engineering, not a producer of new designs. You know Plan is done when decomposed stories trace cleanly back to the approved design package and your Verify-phase test plans (visual QA, accessibility) are scoped. In Build you'll defend fidelity; in Verify you'll validate it.


### Build {#uiuxdesigner-4}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/ui-ux-designer.md>)　Answer developer clarifications against the design spec and interactive prototype.

**与后续工作的关系**　In Verify you own the visual QA report and co-own accessibility testing with QA. You know Build is done when merged increments match the approved design, no design clarification is outstanding, and you have a clean scope for visual and accessibility verification.


### Verify {#uiuxdesigner-5}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/ui-ux-designer.md>)　Validate visual fidelity to the approved design — layout, type, color, spacing, motion, edge cases.

**与后续工作的关系**　Launch is a quiet phase for you — you observe, support the team, and start scoping Iterate-phase continuous-discovery inputs. You know Verify is done when the visual QA report is clean or triaged, accessibility audit is signed, and your sign-off is on the design fidelity of what's about to ship.

主责　[477 visual QA report](./verify.md#l477)

相关　[486 accessibility audit report](./verify.md#l486)

### Launch {#uiuxdesigner-6}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/ui-ux-designer.md>)　Observe real-user behavior against the journeys you designed and flag anything that diverges meaningfully.

**与后续工作的关系**　You exit Launch with early behavioral signal from real users. Carry that forward into Iterate's continuous discovery feed — the first weeks of live traffic are your best chance to spot journey breakpoints, so observe hard and log patterns that will feed the next discovery cycle.


### Operate {#uiuxdesigner-7}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/ui-ux-designer.md>)　Observe real-user behavior in production — heatmaps, session replays, drop-off points.

**与后续工作的关系**　You exit Operate with a rich stream of real-user behavioral data. Carry that into Iterate's continuous discovery feed and feedback insights work — the ongoing insights feed you co-own with Business Analyst is where usability evidence translates into the next discover cycle.


### Iterate {#uiuxdesigner-8}

[阶段职责](<https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/ui-ux-designer.md>)　Co-own continuous discovery with Business Analyst — synthesize behavioral and qualitative signal.

**与后续工作的关系**　You exit Iterate with a real-user research base, not a speculative one. Carry that into the next Discover cycle — user/problem validation, personas, and journey mapping are all sharper when they're refinements of live evidence rather than new-ground hypotheses. That compounding insight is how design de-risks future bets.

相关　[699 ongoing insights feed](./iterate.md#l699)

## 适用的共同承担者 {#all}

[199 cross-role requirements sign-off](./define.md#l199)。只纳入确实承担相应工作的必要角色，范围由交付条件确定。
