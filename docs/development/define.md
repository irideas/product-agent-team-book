# Define　确定要兑现的产品承诺 {#phase-define}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Define

[全书目录](../index.md#contents) · [按领域查术语](../lookup/terms.md#terms) · [随书宣讲](../talks/web.md#talk-web)

> **本章要点**　把承诺写到能够分辨成功、失败和证据不足的程度。人群、用途或例外一变，原定的接受条件可能也要重议。

“我们愿意投入”和“你可以从此依靠这项服务”之间，差着一次重要的选择。假如首期资源只能帮助一部分人，先照顾最容易服务的人，还是先照顾一旦受阻就会蒙受最大损失的人？两种取舍会让同一支团队交出很不一样的产品。

在 Discover 找到投入理由以后，进入 Define。Product Owner（产品负责人）要让设计人员、经营者和使用者能对同一项承诺作出判断。谁会受益，产品要做到哪一步，哪些例外必须保留？把这些选择同商业条件、监管要求和可承担的风险放在一起，后续才有依据选择方案、衡量结果。

## 从业务变化到产品范围

业务分析人员把当前工作、期望变化、受影响的人、已有系统和能力缺口放在一起。先分辨哪些规则来自外部，哪些做法只是沿袭旧工具，再提出改进建议。Product Owner 据此确定首个可用范围、暂缓项与后续路线。把暂缓项删去后，首批用户仍要能得到有意义的完整结果。若还得由其他人补完关键步骤，谁承担、如何接续也属于范围。

架构人员核对系统边界、依赖和可行性，开发人员估计工作量，质量人员把要求对应到可以区分成败的观察。性能、可靠性、可访问性和可维护性要说明在什么使用条件下应达到什么水平。业务规则、产品要求、接受条件和测试依据应能互相追查。这样，当一种外部条件改变，团队才知道哪些结论需要重议。参见[要求与产品质量的不同依据](../lookup/sources.md#sources-review)。

## 商业选择、监管与支持共同限制范围

商业产品要明确谁付费、按什么计价、各档服务包括哪些责任，评估预计采用量、收益与交付成本是否仍支持原投入理由。销售与市场人员提出进入市场的办法，支持人员说明用户启用、咨询和例外怎样办理。若许诺跨时区即时支持，实际成本和覆盖能力可能改变所售方案。内部服务可改问谁负担长期资源、哪些人能获得服务、用什么结果证明投入值得。

安全与合规人员依处理活动、地区和对象厘清适用义务，辨明资料类别、用途、可访问主体和保留条件，把控制要求对应到设计与验证依据。资料清点只能说明持有什么。是否需要影响评估，还要看具体制度和风险。例如，[法国国家信息与自由委员会（CNIL）讨论的高风险处理](../lookup/sources.md#discipline-sources)涉及自然人的权利与自由，单凭“资料已分类”不能宣称影响评估已经完成。

### 处理目的改变时，谁要重看影响 {#privacy-scope}

一项送审服务原来使用邮箱通知审核人。后来有人提出，把邮箱关联的意见、修改次数和处理时间合起来，给审核人作绩效评分。没有多收一个字段，却出现了新的使用目的、新的结果使用者和对个人不利的可能。审核慢也许因为材料更复杂。一旦把等待时间当成个人表现，原来准确的记录就可能支持错误的决定。

先说明这项处理要达到什么目的、由谁决定目的和处理方式、谁依指示处理、涉及哪些人，以及资料流向、保存条件和个人能否纠正。若只想找出流程堵点，可以先比较按环节汇总和逐人评分。前者能解决同一问题时，后者为何必要就需要特别解释。若拟议用途尚无足够依据，先不开展这项新处理。原有通知可否继续，按原条件另判。

**工程要求和法定义务各有适用范围。** Amazon Web Services（AWS） 样例要求处理个人数据的精简产品也做隐私影响评估。那是样例的工程要求。以欧盟通用数据保护条例适用的情形为例，处理很可能给自然人的权利与自由带来高风险时，数据控制者须确保在处理前完成 Data Protection Impact Assessment（数据保护影响评估，DPIA）。可以委托专业人员开展，控制者仍须负责。评估要说明处理、必要性与相称性、个人面临的风险和缓解措施。若采取措施后仍有无法缓解的高风险，继续前须咨询主管监管机构。未触发这项评估也不免除其他适用义务。[原卡与监管指引](../lookup/sources.md#privacy-basis)各有范围，不能从有无一份同名表格判定合法性。

交给设计人员的应是明确的限制。例如只交付按环节汇总的结果，须考虑小样本会不会暴露个人。验证时检查报表、导出和下游接收方，而不只检查页面。运行后若新增关联数据使个人重新可辨，或新增接收者改变了风险，就重开相关判断。

[宣讲 16 · 清点个人资料以后，还要判断用途和影响](../talks/web.md#slide-16)

[宣讲 17 · 风险判断会改变能否开始处理](../talks/web.md#slide-17)

## 要求、风险控制与接受条件 {#basis-work-define}

即使各方赞成同一个目标，也可能在[发出、取得与外方认可](../organization/responsibility.md#define-responsibility)之间选了不同的完成条件。Delegate（受托代表）要把影响带回产品判断，不能让系统当前能观察到的最后一步替各方决定产品目标。

若同一个人提交了两笔内容相同的请求，怎样确认交给他的结果对应哪一笔？沿[业务规则到设计和验收的交接](./requirements.md#requirements-handoff)追查要求里遗漏的条件。

业务分析师把承诺拆成可以观察的差异。质量人员从要求和接受条件出发，说明哪些用例能区分履约与违约。安全与合规人员还要从每一项适用的控制要求反查测试。两套对应有重叠，查漏时却从不同地方起步。

例如，一位具备资格的用户能取得自己的原稿，可以证明正常交付。若还要求失去资格后不得再次取用，前一项成功就没有回答权限变化。把控制条件交给[设计人员](./design.md#basis-work-design)，他们才知道要在哪个时点重新判断。AWS 样例把获准的要求与跨专业确认分列，后者须能查到各方的保留意见及处置。即使采用精简评议，也要知道谁能接受尚未消除的风险。

## 章程、授权与后续使用

Product Owner 提出成功指标、基线、目标人群和观察期间，说明方案若偏离预期会如何处理。Delegate 可带回不同群体之间的利益冲突。Chief（团队负责人）应说明跨专业意见在哪些前提下成立。项目负责人协调涉及各方、初步日程与章程，但拟稿人不因此取得批准权。

### 没有历史记录时怎样设定目标 {#first-target}

新产品可能还没有自己的使用记录。若目标是“比原来少用人工”，先查原有渠道中同类事项需要多少帮助，把从未进入网页就转向人工的事项也算在内。旧记录无法还原时，仍可事先约定一个绝对目标，例如首月符合条件的事项中，至少八成能由本人独立办完。达到这一目标可以说明本期表现，却不能说明节省了多少工时。

把[投入时的假设](./discover.md#investment-choice)和本期目标并列，能发现两者之间还缺什么。原先就能独立办理的人改用新网页，会提高新渠道的自助量，却没有减少代办。要判断节省是否发生，团队还要知道哪些工作原本由别人承担、哪些支持成本随之增加。在 [Plan](./plan.md#basis-work-plan) 就要安排取得这些事实的办法。

### 从投入建议到有效授权

在 AWS 样例里，最接近正式立项的决定通常是有权者在 Define 签署 Product Charter（产品章程）。这份章程说明范围、决策权和谁可动用经费。轻量路径在指定条件下可以省去这份文件。它与项目管理协会（PMI）所说的 Project Charter（项目章程）各有侧重，见[资金承诺与实际开工](./lifecycle.md#commitments)。有权者认可要求、投入依据及商业安排后，Design 才能据此作方案取舍。治理决定可以合并，已批准的范围仍可能因为新证据而改变。

## 应用边界　送审对象与授权对象 {#example-define}

作者送出甲稿和当时选定的附件，再另存乙稿。本次审核仍应取得甲稿和原附件。但若同一甲稿又送一次，第二次的权限不能让已经到期的第一次重新生效。一个变化检验内容身份，另一个检验业务身份。只写“显示正确版本”，两种错误都可能漏掉。

若适用规则只准保留编号，产品又承诺长期重现全文，两项要求无法靠界面设计调和。应当改变获准的保管安排、缩小可纳入的材料或重议承诺。若实际需要只是共同编辑，还应回到 Discover。沿[送审要求](./fields.md#review-requirements)查证原依据，再按[生效范围](./product.md#agreement)判断旧承诺是否仍在。

谁能选择核查手段，谁能改变受保护的人群，须在界定结果时就分清。Product Owner 若只委托核对旧约定，发现两份约定冲突时，Agent 应交还冲突及各自影响。[核对的终点](../evolution/autonomy.md#activity-scope)不包括代替有权者选择适用规则。

一项承诺说清以后，设计者才有办法淘汰看似省事的方案。试着挑出承诺里最难守住的一个条件。哪怕平常一切顺利，只要这个条件失效，谁就会办不成事？带着这个人和他面临的风险进入 [Design](./design.md#phase-design)。

## Define 的来源与应用范围 {#basis-define}

[Define 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/README.md) · [固定流程原表第 167–200 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167-L200) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（28 项工作产物，6 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 确认并签署产品章程 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [正式产品章程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md) | [168](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L168) |
| 规划产品路线 | [Product Owner](../organization/team.md#role-product-owner) | [产品路线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md) | [170](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L170) |
| 定义成功指标 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [指标口径](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md) | [171](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L171) |
| 确定最小范围 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [最小可用范围](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md) | [172](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L172) |
| 编写要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [产品要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md) | [173](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L173) |
| 写明接受判据 | [Business Analyst](../organization/team.md#role-business-analyst)、[QA / Tester](../organization/team.md#role-qa-tester) | [可核验条件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md) | [175](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L175) |
| 清点与区分数据 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [数据清点与分类](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md) | [176](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L176) |
| 建立要求之间的追溯关系 | [Business Analyst](../organization/team.md#role-business-analyst) | [追溯关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md) | [177](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L177) |
| 比较解决方案 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [解决建议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md) | [178](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L178) |
| 对照现有与未来流程 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务过程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md) | [179](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L179) |
| 标出流程所用系统 | [Architect](../organization/team.md#role-architect) | [过程与系统的对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md) | [180](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L180) |
| 分析改变会影响谁 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [变更影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md) | [181](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L181) |
| 查明现有能力差距 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [能力缺口](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md) | [182](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L182) |
| 判断技术可实现性 | [Architect](../organization/team.md#role-architect) | [技术可行性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md) | [183](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L183) |
| 定义质量与约束 | [Architect](../organization/team.md#role-architect)、[Business Analyst](../organization/team.md#role-business-analyst) | [质量与约束](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md) | [184](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L184) |
| 识别依赖 | [Architect](../organization/team.md#role-architect)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [依赖清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md) | [185](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L185) |
| 界定适用监管范围 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Business Analyst](../organization/team.md#role-business-analyst) | [适用监管要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md) | [186](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L186) |
| 从风险推导防护要求 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全控制](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md) | [187](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L187) |
| 为控制措施匹配用例 | [Security & Compliance](../organization/team.md#role-security-compliance)、[QA / Tester](../organization/team.md#role-qa-tester) | [控制与测试对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md) | [188](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L188) |
| 评估个人信息影响 | [Security & Compliance](../organization/team.md#role-security-compliance) | [隐私影响评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md) | [189](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L189) |
| 估算工作规模 | [Developer](../organization/team.md#role-developer)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [工作量估计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md) | [191](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L191) |
| 核对测试覆盖 | [QA / Tester](../organization/team.md#role-qa-tester) | [测试与要求对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md) | [192](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L192) |
| 设计支持流程 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持过程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md) | [193](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L193) |
| 辨认内部受影响者 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [受影响群体](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md) | [194](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L194) |
| 协助拟定章程 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [章程草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md) | [195](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L195) |
| 汇集相关方意见 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [各方意见](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md) | [196](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L196) |
| 草拟日程 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [初步日程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md) | [197](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L197) |
| 初拟市场进入方式 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [进入市场的设想](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md) | [198](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L198) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 核定投入依据 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [投入依据获认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md) | [167](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167) |
| 选择商业与交付方式 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Architect](../organization/team.md#role-architect) | [商业模式决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md) | [169](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L169) |
| 审议并修订要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [获准的要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md) | [174](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L174) |
| 确认数据分类 | [Security & Compliance](../organization/team.md#role-security-compliance) | [数据分类确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md) | [190](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L190) |
| 跨专业核对要求 | [各专业角色](../organization/team.md#aws-roles) | [跨专业确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md) | [199](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L199) |
| 决定 Define 后如何推进 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [阶段决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md) | [200](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L200) |

</details>

前一阶段　[Discover　发现值得投入的机会](./discover.md#phase-discover)　·　接着读　[Design　形成能够建设的方案](./design.md#phase-design)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
