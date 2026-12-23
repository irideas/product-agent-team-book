# Operate 的专业主责 {#roles-operate}

[阶段成果](../../lookup/roles.md#role-phases)　·　[主责矩阵](../../lookup/roles.md#role-matrix)　·　[角色职责](./overview.md#role-overviews)　·　[Operate 阶段正文](../../development/operate.md#phase-operate)

维持服务，处理真实使用与运行问题，收集使用效果、风险和反馈。本阶段共 37 项成果。

从用户结果和服务表现发现偏差。系统恢复后，已受影响的请求、权利和补救仍要逐项处理。

展开中文标题可查工作依据、完成条件、使用方式和最小可行产品（MVP）的裁剪条件。工作产物（Artifact）和结果（Outcome）沿用 [AWS 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate)的分类。原卡列举的关联资料供追查依据，项目按实际依赖选用。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（5） {#p8-r1}

<details class="result-card" id="aws-l607">
<summary>毛利、获客成本与客户终身价值　·　工作产物</summary>

**用途**　衡量利润和获客成本/客户价值（Artifact · [margin & CAC/LTV report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md)）

- **工作依据与内容**　汇合收入与续约、设施开销、客服工单及其成本、营销支出和架构扩展评估，核算各类客户的经济贡献。
- **完成条件**　按套餐与客群列毛利，拆分基础设施、支持、许可和支付成本。分渠道展示获客成本趋势，计算客户终身价值与回收周期，对照原商业假设分析偏差，给主要毛利改进措施指定负责人。
- **使用与交接**　产品赞助人和财务负责人据此判断投入，架构师和产品负责人选择可改善毛利的工作，业务分析师更新盈利评估。
- **加速路径**　产品尚未变现时可省。

主责　[产品赞助人](./product-sponsor.md#aws-8-operate)　·　共同承担　[业务分析师](./business-analyst.md#aws-8-operate)、[架构师](./architect.md#aws-8-operate)　·　[流程表第 607 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L607)

</details>
<details class="result-card" id="aws-l604">
<summary>运行表现评审　·　工作产物</summary>

**用途**　评价运行表现并提出改进方向（Artifact · [operational performance review](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md)）

- **工作依据与内容**　汇合监控告警、事件复盘和根因分析、成本与容量、架构健康及客户通知记录，检查外部供应商和伙伴依赖。
- **完成条件**　按服务列出目标达成和错误预算余量，展示事件量、严重程度分布和平均恢复时间趋势。对照计划分析成本及容量走势，列明主要可靠性风险、补救进展和需要赞助人决定的事项。
- **使用与交接**　管理层调整优先级与资源，架构师和可靠性工程师明确改进工作，产品负责人权衡路线图与可靠性欠账，财务调整成本计划。
- **加速路径**　小组已有例行评审覆盖时可省单独评审。

主责　[产品赞助人](./product-sponsor.md#aws-8-operate)　·　[流程表第 604 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604)

</details>
<details class="result-card" id="aws-l606">
<summary>收入报告　·　工作产物</summary>

**用途**　报告已发生的经营收入（Artifact · [revenue report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md)）

- **工作依据与内容**　结合客户管理与财务系统数据、续约增购、定价和实际折扣、商机成败，区分新增、扩张、收缩与流失，分析成交率及平均合同金额。
- **完成条件**　按客群和套餐分列年度与月度经常性收入、签约额和确认收入。拆出净留存中的原有收入留存和增购，比较商机覆盖与目标，核对账单和收入，分别计算与商业论证及现行计划的差距。
- **使用与交接**　管理层调整组合与资源，销售负责人安排区域和激励，业务分析师评估盈利，董事会取得汇总数据。
- **加速路径**　产品尚未变现时可省。

主责　[产品赞助人](./product-sponsor.md#aws-8-operate)　·　共同承担　[销售与市场专业](./sales-marketing.md#aws-8-operate)　·　[流程表第 606 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L606)

</details>
<details class="result-card" id="aws-l605">
<summary>事件通报的批准与送达　·　结果</summary>

**用途**　核实事件通报事前获准，客户在约定时限内收到准确内容（Outcome · [approved incident comms](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md)）

- **工作依据与内容**　事件响应已经开始，根据通报时已知的影响范围、原因和缓解办法拟稿，确认需触发的监管或法律通知。
- **完成条件**　保留草稿、核准稿及事前批准记录。原卡对一级严重事件明确要求先取得产品赞助人的批准。以送达记录确认客户在服务协议时限内收到准确通报，列明监管与法律通知的办理状态。
- **使用与交接**　客户获知影响和应对措施，后续复盘可对照当时掌握的事实和实际告知时间。
- **加速路径**　发生影响客户的事件时必需，其余可省。

**结果的判断范围**　按这张原卡，一级严重事件的通报要同时满足两个条件。先核实谁有权批准，对照核准稿、批准时间与实际发出的内容，确认发送前已获产品赞助人批准。再按受影响客户核对送达记录、收到的内容和时间，确认通报准确且符合服务级别协议（SLA）规定的时限。只有批准记录，不能证明客户已收到；只有送达记录，也不能证明通报事先获准、内容准确。

主责　[产品赞助人](./product-sponsor.md#aws-8-operate)　·　[流程表第 605 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L605)

</details>
<details class="result-card" id="aws-l632">
<summary>业务评审决定　·　结果</summary>

**用途**　记录经营评审后形成的决定（Outcome · [business review decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md)）

- **工作依据与内容**　依据最新业务表现报告和运行评审结果，由赞助人、产品负责人和业务分析师共同评议投入、定价、扩展或方向调整。
- **完成条件**　每项决定注明日期及所属评审，指定责任人和后续行动，附带相应预测或计划更新。明确列出延期和上报事项，使产品调整有决定可循。
- **使用与交接**　各责任人落实变动，后续评审能查清哪些决定已生效、哪些仍待处理。
- **加速路径**　小组内部即可作出决定时可省独立安排。

**结果的判断范围**　要查明的是“当期经营评议已作出明确取舍”。可核对评议决定、依据与作用范围。单凭这一结果，尚不能认定“取舍已得到实施”。

主责　[产品赞助人](./product-sponsor.md#aws-8-operate)　·　共同承担　[产品负责人](./product-owner.md#aws-8-operate)　·　[流程表第 632 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L632)

</details>

## Business Analyst（3） {#p8-r3}

<details class="result-card" id="aws-l631">
<summary>业务表现报告　·　工作产物</summary>

**用途**　汇总产品运行的业务表现（Artifact · [business performance report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md)）

- **工作依据与内容**　结合指标管道与看板、收入、续约增购、客户激活和采用、支持趋势及获批商业论证，分析实际业务表现。
- **完成条件**　逐指标比较实绩与目标，至少对照一个以前期间，按客群或批次拆分。标出异常及可能原因，明确数据质量限制和需管理层回答的问题。
- **使用与交接**　赞助人评审经营情况，产品负责人调整迭代重点，财务与收入运营核对报表，业务分析师评估盈利。
- **加速路径**　现有指标看板已能反映业务表现时可省独立报告。

主责　[业务分析师](./business-analyst.md#aws-8-operate)　·　[流程表第 631 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L631)

</details>
<details class="result-card" id="aws-l633">
<summary>持续收益跟踪　·　工作产物</summary>

**用途**　持续观察收益是否兑现（Artifact · [ongoing benefits tracking](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md)）

- **工作依据与内容**　将获批收益计划、商业论证与发布前基线、实时数据、业务流程改动和客户反馈对照。
- **完成条件**　逐项列承诺收益的基线、目标、实绩、差距与趋势，说明归因方法和已知干扰因素，记下支撑假设的当前有效性、兑现风险和评审日程。
- **使用与交接**　赞助人评估运行成效，产品负责人判断投入回报，财务核实预测，迭代阶段据此分析收益兑现和缺口。
- **加速路径**　可直接由指标看板承担跟踪。

主责　[业务分析师](./business-analyst.md#aws-8-operate)　·　[流程表第 633 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L633)

</details>
<details class="result-card" id="aws-l634">
<summary>客户支持与反馈趋势　·　工作产物</summary>

**用途**　从支持和客户声音中识别趋势（Artifact · [support/VoC trend analysis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md)）

- **工作依据与内容**　结合分类工单、解决及升级记录、净推荐值与客户原话、版本变化和风险名单，分析问题分布与变化。
- **完成条件**　分问题类型和版本报告工单量趋势，用数字说明新增工单的主要原因，测量自助分流率与知识库效果，列出严重程度分布和升级比例。从原话提炼主题，提出建议并指定负责人。
- **使用与交接**　产品负责人选择改进机会，技术作者补充知识文章，客服主管安排人员和培训，销售调整沟通。
- **加速路径**　反馈量小到可直接逐条阅读时可省专门分析。

主责　[业务分析师](./business-analyst.md#aws-8-operate)　·　[流程表第 634 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L634)

</details>

## Architect（3） {#p8-r5}

<details class="result-card" id="aws-l636">
<summary>架构健康报告　·　工作产物</summary>

**用途**　评估架构运行健康与风险（Artifact · [architectural health report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md)）

- **工作依据与内容**　综合监控指标、事件和根因趋势、成本容量、实现与设计的偏差及最近的架构决定，检查运行架构与外部依赖。
- **完成条件**　以延迟、可用性、吞吐量和成本实数说明非功能要求达成情况。逐服务分析耦合、向外调用范围与依赖健康，以证据标明偏离原设计之处、热点与技术债积累，改进建议附粗略工作量。
- **使用与交接**　赞助人评审表现，架构师更新设计及路线图，开发与可靠性团队安排偏差修复。
- **加速路径**　小组自行承担架构工作时可省独立报告。

主责　[架构师](./architect.md#aws-8-operate)　·　[流程表第 636 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L636)

</details>
<details class="result-card" id="aws-l638">
<summary>架构调整记录　·　工作产物</summary>

**用途**　记录运行后应调整的架构内容（Artifact · [architecture updates](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md)）

- **工作依据与内容**　根据架构健康、根因与复盘、扩展评估、成本容量及符合性偏差，修订设计、实现模式和运行要求。
- **完成条件**　每项变动新增或替代一份架构决定记录，同步更新架构文档，列出非功能目标的可测阈值。说明弃用模式及组件更换的迁移顺序，关联促成该项变动的事件、根因或报告。
- **使用与交接**　开发者据此采用新设计，可靠性团队调整运行预期，后续成员了解原由，迭代阶段更新技术路线。
- **加速路径**　可在获得新认识时直接更新架构决定记录。

主责　[架构师](./architect.md#aws-8-operate)　·　[流程表第 638 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L638)

</details>
<details class="result-card" id="aws-l637">
<summary>扩展准备评估　·　工作产物</summary>

**用途**　判断容量与系统能否承受增长（Artifact · [scale-readiness report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md)）

- **工作依据与内容**　结合成本容量和架构健康、性能与韧性测试、销售与财务预测、供应商及云资源约束，推算负荷增长。
- **完成条件**　预测客户量、每秒请求数和数据量，逐层列出当前与预计饱和度。每个瓶颈说明能力上限及可能触及时刻，比较各方案成本收益，按序提出投资建议并说明不行动的风险。
- **使用与交接**　赞助人决定投入，可靠性团队调整容量计划，开发者安排扩展工作，迭代阶段据此规划技术更新。
- **加速路径**　短期远未触及规模限制时可省。

主责　[架构师](./architect.md#aws-8-operate)　·　[流程表第 637 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L637)

</details>

## Security & Compliance（6） {#p8-r6}

<details class="result-card" id="aws-l620">
<summary>访问权限复核结果　·　工作产物</summary>

**用途**　记录访问权限复查结果（Artifact · [access review results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md)）

- **工作依据与内容**　将身份和权限系统的账户清单与入职、调岗、离职记录比对，结合适用法规、威胁模型和上次复核确定重点。
- **完成条件**　逐系统标明访问名单和复核频率，每个账户有主管确认的保留、变更或撤销结论。列明无主或异常权限及处置、当期特权使用、复核完成率与例外理由。
- **使用与交接**　系统负责人清理过期访问，安全、审计和法务人员核实最小权限执行情况，事件调查人员追查当时权限。
- **加速路径**　可按季度复核一次。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　[流程表第 620 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L620)

</details>
<details class="result-card" id="aws-l615">
<summary>审计证据　·　工作产物</summary>

**用途**　收集可供审查的审计证据（Artifact · [audit evidence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md)）

- **工作依据与内容**　对照证据收集计划、法规及控制与测试对应关系，汇集访问复核、依赖修补、灾备、监控与安全复盘记录。
- **完成条件**　每份证据至少对应一项控制及相应框架。覆盖审计期的权限复核、变更批准、补丁、备份恢复测试、漏洞扫描和整改，记录安全培训完成率，关联范围内每起事件的响应材料。
- **使用与交接**　外部审计人员核实控制执行，法务、隐私和企业销售人员答复问卷，报告编写者与赞助人判断风险。
- **加速路径**　适用审计时必需，否则可省。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　[流程表第 615 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L615)

</details>
<details class="result-card" id="aws-l619">
<summary>审计报告或鉴证意见　·　工作产物</summary>

**用途**　形成审计结论或证明（Artifact · [audit report / attestation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md)）

- **工作依据与内容**　依据适用法规与审计证据，汇合访问复核、安全监控、事件复盘、补丁及灾备测试结果。
- **完成条件**　界定系统、服务、地点和审计期间，写明受测控制与方法。每个例外都有管理层回应及带日期的整改承诺，明确审计师意见，并与上期鉴证结果比较。
- **使用与交接**　签有保密协议的企业客户用于尽调，销售据此答复问卷，董事会和赞助人了解风险，下一轮审计以此为基线。
- **加速路径**　无正式审计要求时可省。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　[流程表第 619 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L619)

</details>
<details class="result-card" id="aws-l616">
<summary>依赖项补丁落实情况　·　工作产物</summary>

**用途**　维护已修补的依赖及其影响（Artifact · [patched dependencies](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md)）

- **工作依据与内容**　对照软件物料清单快照、依赖清单、代码与容器扫描、安全告警、已分级漏洞及威胁情报，逐项跟踪修补。
- **完成条件**　每个漏洞记编号、严重程度、受影响组件、补丁状态、生产版本和部署日期，实测修复时限达标情况。例外写明理由与补偿控制，待办有责任人和期限。
- **使用与交接**　开发和可靠性团队安排修补，安全合规人员提供审计证据，架构师判断升级需求，企业销售答复客户。
- **加速路径**　必须处理已知漏洞。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　共同承担　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)、[开发人员](./developer.md#aws-8-operate)　·　[流程表第 616 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L616)

</details>
<details class="result-card" id="aws-l618">
<summary>安全事件复盘　·　工作产物</summary>

**用途**　记录安全事件的原因和纠正措施（Artifact · [security incident postmortems](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md)）

- **工作依据与内容**　对照响应手册、告警、安全事件管理证据、威胁和控制覆盖、披露意见及保全链记录，核实取证日志，按安全事件的保密要求限制材料流转。
- **完成条件**　明确事件分类、数据影响范围、相关数据主体与监管方。记录发现、遏制、清除和恢复各节点的时间，说明通知义务及履行状态，列出失效或缺失的控制、整改负责人和期限。
- **使用与交接**　安全负责人组织整改，法务与隐私人员处理披露，重大风险供赞助人和董事会决策，审计人员查证处置过程。
- **加速路径**　发生安全事件时必须开展。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　[流程表第 618 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L618)

</details>
<details class="result-card" id="aws-l617">
<summary>安全监控告警　·　工作产物</summary>

**用途**　记录安全观察触发的告警（Artifact · [security monitoring alerts](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md)）

- **工作依据与内容**　结合威胁模型、法规、遥测实现、厂商规则、威胁情报、事件复盘和权限复核识别异常访问等风险。
- **完成条件**　逐条配置级别和去向，记录误报率及调校历史，活动告警有最新分诊状态。将检测覆盖对应到威胁模型，为每类告警配处置手册，注明安全事件管理、终端检测、身份与应用防火墙的接入状态。
- **使用与交接**　安全值班人员调查，涉及可靠性时与运行团队协调，复盘和审计评估检测效果与覆盖。
- **加速路径**　处理敏感数据时必需，其他情形可采用平台默认设置。

主责　[安全与合规专业](./security-compliance.md#aws-8-operate)　·　共同承担　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 617 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L617)

</details>

## Site Reliability Engineer（7） {#p8-r7}

<details class="result-card" id="aws-l613">
<summary>成本与容量报告　·　工作产物</summary>

**用途**　把资源成本和容量计划联系起来（Artifact · [cost & capacity report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md)）

- **工作依据与内容**　用利用率监控、架构与集成关系、单位成本假设、供应商账单和容量测试分析开支，考虑承诺用量、预留资源及续期。
- **完成条件**　分服务、环境和计算、存储、出网、许可等类型列支出。至少按一项指标展示单位成本趋势，说明当前及预期增长下的容量余量。以数据解释主要增支原因，列出优化方案、估算节省额和负责人。
- **使用与交接**　架构师规划调整和现代化，产品方选择降本改动，财务和业务分析师重算毛利及盈利预期。
- **加速路径**　可简化为每周查看云账单。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　共同承担　[架构师](./architect.md#aws-8-operate)　·　[流程表第 613 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L613)

</details>
<details class="result-card" id="aws-l612">
<summary>灾难恢复测试结果　·　工作产物</summary>

**用途**　记录灾难恢复测试能力及缺口（Artifact · [DR test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md)）

- **工作依据与内容**　依据事件预案、备份清单和配置、跨区域架构、历次结果及适用合规频率，实际执行恢复测试。
- **完成条件**　标明服务、区域和数据集。将实测恢复耗时及恢复点对应的数据损失窗口分别与 RTO、RPO 目标比较，逐步记录观察和偏离手册处，恢复后验证数据完整性。列出缺陷整改计划并排定下次测试。
- **使用与交接**　安全合规人员用于审计，架构师评估扩展和设计，管理层了解运行风险，企业销售回答尽调问题。
- **加速路径**　首轮数据损失风险可接受且符合适用要求时可省。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 612 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L612)

</details>
<details class="result-card" id="aws-l609">
<summary>事件调查报告　·　工作产物</summary>

**用途**　查明服务事件的影响及经过（Artifact · [incident investigation report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md)）

- **工作依据与内容**　在事件处置中或刚结束时核对事发时的监控、告警呼叫、处置对话、部署与配置变更、客户工单及伙伴状态，重建事件过程。
- **完成条件**　时间线按协调世界时标记动作和执行人。说明发现来源、受影响的客户、影响内容及持续时间，逐次记录缓解尝试与效果，写清恢复时的实际状态和待复盘事项。
- **使用与交接**　根因分析和复盘据此还原事实，客服据此沟通，业务分析师识别趋势。涉及受控数据时交安全合规人员评估。
- **加速路径**　有事件时必需，无事件可省。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 609 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L609)

</details>
<details class="result-card" id="aws-l611">
<summary>事件复盘　·　工作产物</summary>

**用途**　复盘服务事件成因和纠正措施（Artifact · [incident postmortem](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)）

- **工作依据与内容**　汇合调查和根因报告、已发客户通知、一级事件核准通报、复盘讨论及历史记录，形成工程团队可共享的材料。
- **完成条件**　用不归咎个人的方式写明客户影响、时长、促成因素及发现与响应过程，兼述有效做法和不足。每项改进列负责人、期限及状态，关联调查和根因分析原件。
- **使用与交接**　工程团队用于学习和入职培训，产品赞助人评审表现，安全合规人员查阅处置证据，客户成功团队跟进受影响客户。
- **加速路径**　达到团队规定的复盘门槛时必需，其余可省。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 611 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L611)

</details>
<details class="result-card" id="aws-l608">
<summary>监控看板与告警　·　工作产物</summary>

**用途**　维护观测仪表和告警（Artifact · [monitoring dashboards & alerts](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md)）

- **工作依据与内容**　以服务目标、非功能要求、遥测实现、既往事件、架构集成关系及成本容量目标为依据，配置请求与资源监控。
- **完成条件**　每项服务显示延迟、可用性、饱和度、正确性和对应目标的错误预算消耗速率，覆盖架构中列出的外部依赖。每条告警有级别、通知去向和处置手册，写明免打扰时段、去重和升级规则。
- **使用与交接**　值班人员发现并调查事件，客服比对用户报告，产品方和架构师据此评估运行与扩展能力。
- **加速路径**　必须能监测服务是否正常。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 608 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L608)

</details>
<details class="result-card" id="aws-l614">
<summary>生产问题优先清单　·　工作产物</summary>

**用途**　按严重性与影响排序正式环境问题（Artifact · [prioritized prod issue log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md)）

- **工作依据与内容**　汇合调查与根因报告、告警和错误预算消耗、升级工单、架构偏差及漏洞扫描，按影响排序，记录已有的变通办法。
- **完成条件**　每项说明问题、严重程度、客户影响和来源，提出责任人及目标版本，注明待办、处理中、完成或暂缓及理由，关联相关事件和复盘。
- **使用与交接**　开发者选择下一项工作，产品负责人权衡修复与新功能，架构师从共性问题识别设计缺口，赞助人评估可靠性投入。
- **加速路径**　可共用一块缺陷看板。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　[流程表第 614 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L614)

</details>
<details class="result-card" id="aws-l610">
<summary>根因分析报告　·　工作产物</summary>

**用途**　分析问题根因并衔接行动（Artifact · [root cause analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md)）

- **工作依据与内容**　从调查记录追溯部署、配置、迁移和既往同类问题，结合架构、威胁模型与事发窗口内的详细遥测分析成因。
- **完成条件**　按时间说明潜在条件如何形成，列明技术、流程和组织因素，解释检测迟缓、噪声及缓解耗时的原因。标明事件类别、复发历史、改进行动的责任人和期限。
- **使用与交接**　架构师调整设计和扩展条件，开发者据此修改实现，赞助人评估运行风险，安全合规人员改进失效控制。
- **加速路径**　一级严重事件复盘必需，其他情形原卡允许省去独立报告。

主责　[站点可靠性工程师](./site-reliability-engineer.md#aws-8-operate)　·　共同承担　[架构师](./architect.md#aws-8-operate)、[开发人员](./developer.md#aws-8-operate)　·　[流程表第 610 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L610)

</details>

## Project Manager（2） {#p8-r8}

<details class="result-card" id="aws-l640">
<summary>运行评审例会　·　工作产物</summary>

**用途**　组织运行状态与问题评审（Artifact · [operating review meetings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md)）

- **工作依据与内容**　汇合运行和业务报告、毛利与收入、架构及安全评估，结合既有治理日历和常态分工，安排持续决策。
- **完成条件**　逐会写明目的、频率、人员、议程和必要输入。备有决定记录格式及档案，跨次跟踪行动与负责人，注明两次会议之间何时升级，并关联表现报告。
- **使用与交接**　产品赞助人、产品负责人和专业负责人据此决策，新成员了解节奏，复盘及审计可查实际执行记录。
- **加速路径**　小组例行会议已涵盖运行评审时可省另行召开。

主责　[项目经理](./project-manager.md#aws-8-operate)　·　[流程表第 640 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L640)

</details>
<details class="result-card" id="aws-l639">
<summary>常态运行交接　·　结果</summary>

**用途**　将稳定运行责任与资料正式交给运营方（Outcome · [steady-state operating handoff](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md)）

- **工作依据与内容**　发布已经稳定，日常运行安排实际运转，团队从项目组织转到持续服务。
- **完成条件**　各运行领域均指定负责人，会议、报告和升级办法有记录且已执行。归档项目期的风险、假设、问题、依赖、变更控制和治理资料，保留项目经理签认，项目可结束而产品继续运行。
- **使用与交接**　常态负责人按既定分工接手。项目结束不解除仍在履行的产品责任。
- **加速路径**　同一小组始终承担运行时可省独立交接。

**结果的判断范围**　要查明的是“常态运行责任已转移且相应安排在运作”。可核对承接者、实际运行依据和交接确认。单凭这一结果，尚不能认定“所有研发义务均已结束”。

主责　[项目经理](./project-manager.md#aws-8-operate)　·　[流程表第 639 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L639)

</details>

## Technical Writer（1） {#p8-r12}

<details class="result-card" id="aws-l630">
<summary>客户自助知识库　·　工作产物</summary>

**用途**　维护可供客户直接使用的知识（Artifact · [customer-facing knowledge base](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md)）

- **工作依据与内容**　从功能说明、用户指南、分类工单、解决记录、发布说明、已知问题与反馈趋势选材，结合产品内帮助入口，按需嵌入短视频。
- **完成条件**　按用户类型或套餐覆盖常见任务，为排障设置判断分支，常见问答按统一主题或用户类型归类。搜索和导航与分类一致，逐篇记录浏览量、有用评价和减少求助的情况。
- **使用与交接**　客户自行解答，客服直接引用，售前向试用者提供资料，客户成功团队用于入门引导。
- **加速路径**　用户很少且能直接提供帮助时可省。

主责　[技术写作者](./technical-writer.md#aws-8-operate)　·　[流程表第 630 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L630)

</details>

## Sales & Marketing（1） {#p8-r13}

<details class="result-card" id="aws-l625">
<summary>成交与失单分析　·　工作产物</summary>

**用途**　分析获得或失去客户的原因（Artifact · [win-loss insights](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md)）

- **工作依据与内容**　结合已关闭商机、内外部访谈、竞品对照、客服反馈和定价，研究成交周期与价格敏感性。
- **完成条件**　按客群和交易规模报告成败趋势，依据证据排序主要原因。逐个竞品说明出现情况及对阵胜率，统计失单提及的产品缺口和频次，附客户访谈原话。
- **使用与交接**　销售和培训人员修订对比材料及异议答复，产品负责人提出下一轮机会，赞助人判断产品组合定位。
- **加速路径**　没有销售活动时可省。

主责　[销售与市场专业](./sales-marketing.md#aws-8-operate)　·　[流程表第 625 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L625)

</details>

## Customer Support / Success（9） {#p8-r14}

<details class="result-card" id="aws-l621">
<summary>客户启用记录　·　工作产物</summary>

**用途**　确认客户开始使用并进入服务（Artifact · [activated customers](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md)）

- **工作依据与内容**　从销售转交信息、画像、使用旅程、激活事件、用户指南和支持记录，识别客户首次获得实际价值的节点。原卡以 activated customers 命名。这里作为工作产物供人查阅的是客户的启用记录，仍须据实际使用判断客户是否受益。
- **完成条件**　按用户类型或套餐定义激活标准，分组报告获得首次价值所需时间。逐客户记录已提供的引导，列出受阻客户及原因，写明客户成功团队如何接手、产品方如何收到反馈。
- **使用与交接**　客户成功团队安排介入，业务分析师跟踪收益，产品负责人处理入门障碍，财务评估增购前景。
- **加速路径**　可先列出实际登录并使用产品的人。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 621 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L621)

</details>
<details class="result-card" id="aws-l627">
<summary>客户问题解决记录　·　工作产物</summary>

**用途**　解决客户问题并确认处理结果（Artifact · [customer resolution](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md)）

- **工作依据与内容**　结合分诊工单、已知问题、知识文章、版本说明、用户指南及工程团队答复，记录向客户实际提供的帮助。
- **完成条件**　用客户自己的说法描述问题，记录诊断步骤和发现、解决办法或临时办法及局限，分别计首次响应和总解决用时。记录客户确认、满意度及知识库和产品反馈标签。
- **使用与交接**　技术作者更新知识库，产品方处理反复出现的问题，业务分析师分析反馈，新客服学习实际处理方法。
- **加速路径**　可直接答复用户解决问题。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 627 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L627)

</details>
<details class="result-card" id="aws-l629">
<summary>升级处理工单　·　工作产物</summary>

**用途**　将需进一步处理的问题交给责任方（Artifact · [escalated issue ticket](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md)）

- **工作依据与内容**　根据原工单、支持手册、版本支持范围、已知问题、客户健康及升级规则，整理需要其他专业接手的情形。
- **完成条件**　写明客户背景、影响和可能的收入后果，给出环境、版本及复现步骤，分列实况和预期，列清已尝试的客服措施，建议接收团队及严重程度。
- **使用与交接**　开发或可靠性工程师无需重做已完成的排查，安全类问题交相应专业，产品与工程管理者识别升级模式和负荷。
- **加速路径**　可直接在小组沟通渠道完成升级时，可省独立工单。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 629 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L629)

</details>
<details class="result-card" id="aws-l622">
<summary>客户健康评分与风险名单　·　工作产物</summary>

**用途**　识别客户健康度和流失风险（Artifact · [health scores & at-risk list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md)）

- **工作依据与内容**　结合使用及激活、工单量与情绪、净推荐值、账单状况、客户反馈、续约日期及高层参与记录评估风险。
- **完成条件**　写明评分构成和权重，每个客户均有当期得分及变化方向。为风险客户列出客户成功经理、行动负责人、挽留进展和下一步，标出未来两个季度内到期的续约。
- **使用与交接**　客户成功团队优先跟进风险账户，销售选择增购时机，业务分析师和产品负责人识别流失集中的人群。
- **加速路径**　客户群很小且能够逐一掌握时可省。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 622 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L622)

</details>
<details class="result-card" id="aws-l628">
<summary>已知问题清单　·　工作产物</summary>

**用途**　维护准确可查的已知问题（Artifact · [known-issues list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md)）

- **工作依据与内容**　综合客户解决记录、分类工单、事件调查、生产问题、发布说明和缺陷优先级，持续维护可供查阅的现存问题。
- **完成条件**　逐项用客户能理解的话描述症状，标明受影响的版本、套餐或地区、变通方法及限制、预计修复时间。注明调查状态、关联工单或变更请求及首次发现和最近更新日期，修复后移出现行清单。
- **使用与交接**　客户可先行自查，客服加速处理，售前主动解释限制，产品负责人按常见问题调整优先级。
- **加速路径**　可用一份简短共享文档列出现有问题。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 628 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L628)

</details>
<details class="result-card" id="aws-l624">
<summary>续约与增购签约结果　·　工作产物</summary>

**用途**　记录已签下的续约与扩展（Artifact · [renewal & expansion bookings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md)）

- **工作依据与内容**　对照预期商机、报价及客户管理系统、健康评分、客户反馈、成交得失和财务账单，核对实际签约。
- **完成条件**　续约记实签金额及期限，增购或升级记实际年度经常性收入。记录折扣理由和未续约原因代码，按客户成功经理及客群比较预测与实际。
- **使用与交接**　管理层调整净留存和收入预测，销售分配业绩与激励，客户成功负责人指导改进，业务分析师评估盈利。
- **加速路径**　无商业销售活动时可省。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　共同承担　[销售与市场专业](./sales-marketing.md#aws-8-operate)　·　[流程表第 624 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L624)

</details>
<details class="result-card" id="aws-l623">
<summary>续约与增购商机　·　工作产物</summary>

**用途**　跟踪续约及扩展机会（Artifact · [renewal & expansion pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md)）

- **工作依据与内容**　依据健康和风险名单、激活与使用数据、合同、续约资料、客户反馈和净推荐值评估潜在收入。
- **完成条件**　逐客户列续约日期与金额、业务回顾频率及下次日期，注明双方高层支持人。每个增购机会估算年度经常性收入及置信权重，每项机会列出阻碍、产品诉求和一名负责人。
- **使用与交接**　销售安排跟进，赞助人预测净留存，业务分析师分析分组留存，产品负责人评估哪些诉求会影响收入。
- **加速路径**　无商业销售活动时可省。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 623 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L623)

</details>
<details class="result-card" id="aws-l635">
<summary>带分类标签的工单数据集　·　工作产物</summary>

**用途**　把支持记录标注为可分析资料（Artifact · [tagged support-ticket dataset](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md)）

- **工作依据与内容**　依据分诊和解决记录、支持流程、标注指南、客户反馈与产品功能关系，建立统一分类及标签定义。
- **完成条件**　逐单记录产品区域、功能、用户类型、严重程度、版本、套餐、客户分群、情绪或满意度、根因分类，并关联客户账户以便按收入加权。实测标签质量及不同客服人员的标注一致性。
- **使用与交接**　分析师研究反馈趋势，产品负责人调整待办，技术作者识别知识缺口，客户成功团队查询具体账户历史。
- **加速路径**　工单量低时可省独立数据集。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 635 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L635)

</details>
<details class="result-card" id="aws-l626">
<summary>已分诊的工单队列　·　工作产物</summary>

**用途**　分类与分派支持请求（Artifact · [triaged ticket queue](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md)）

- **工作依据与内容**　依据现行支持规则、已知问题、知识库、客户健康、版本说明和客服快捷答复，持续分流工单并观察数量与趋势。
- **完成条件**　每单有严重程度、优先级、服务时限计时、统一分类标签和受理层级或人员。显示等待时长与升级标记，及时暴露超时风险，关联匹配的已知问题及已用的变通办法。
- **使用与交接**　客服依队列处理，主管安排人员与服务保障，业务分析师和产品负责人按数量、分类识别趋势。
- **加速路径**　早期可用共享沟通渠道集中处理用户问题。

主责　[客户支持与客户成功专业](./customer-support.md#aws-8-operate)　·　[流程表第 626 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L626)

</details>

[上一阶段 · Launch](./launch.md#roles-launch)　[返回主责分布](../../lookup/roles.md#role-matrix)　[下一阶段 · Iterate](./iterate.md#roles-iterate)
