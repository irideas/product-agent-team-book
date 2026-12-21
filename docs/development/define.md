# Define　确定要兑现的产品承诺 {#phase-define}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Define

Define 从有证据支持的机会和有效投入条件出发，确定产品要为谁实现什么、承诺到哪里、如何判断价值与质量，以及由谁承担接下来的投入和风险。设计需要一组可以共同使用的已认可要求，后续经营也需要一份能与实际结果对照的预期。

## 从业务变化到产品范围

业务分析人员把当前工作、期望变化、受影响的人、已有系统和能力缺口放在一起。先分辨哪些规则来自外部，哪些做法只是沿袭旧工具，再提出改进建议。产品负责人据此确定首个可用范围、暂缓项与后续路线。把暂缓项删去后，首批用户仍要能得到有意义的完整结果。若还得由其他人补完关键步骤，谁承担、如何接续也属于范围。

架构人员核对系统边界、依赖和可行性，开发人员估计工作量，质量人员把要求对应到可以区分成败的观察。性能、可靠性、可访问性和可维护性要说明在什么使用条件下应达到什么水平。业务规则、产品要求、接受条件和测试依据应能互相追查。这样，当一种外部条件改变，团队才知道哪些结论需要重议。参见[要求与产品质量的不同依据](../lookup/sources.md#sources-review)。

## 商业选择、监管与支持共同限制范围

商业产品要明确谁付费、按什么计价、各档服务包括哪些责任，评估预计采用量、收益与交付成本是否仍支持原投入理由。销售与市场人员提出进入市场的办法，支持人员说明用户启用、咨询和例外怎样办理。若许诺跨时区即时支持，实际成本和覆盖能力可能改变所售方案。内部服务可改问谁负担长期资源、哪些人能获得服务、用什么结果证明投入值得。

安全与合规人员依处理活动、地区和对象厘清适用义务，辨明资料类别、用途、可访问主体和保留条件，把控制要求对应到设计与验证依据。资料清点只能说明持有什么。是否需要影响评估，还要看具体制度和风险。例如 [CNIL 说明的高风险处理](../lookup/sources.md#discipline-sources)涉及自然人的权利与自由，单凭“资料已分类”不能宣称影响评估已经完成。

## 章程、授权与后续使用

产品负责一侧提出成功指标、基线、目标人群和观察期间，说明方案若偏离预期会如何处理。受任代表可带回不同群体之间的利益冲突。团队负责人 Chief 应说明跨专业意见在哪些前提下成立。项目负责人协调涉及各方、初步日程与章程，但拟稿人不因此取得批准权。

在 AWS 样例里，项目正式获准通常最接近 Define 的经签署产品章程。它说明范围、决策权和谁可动用经费。轻量路径在指定条件下可以省去这份文件。它与 PMI 的项目章程各有侧重，见[资金承诺与实际开工](./lifecycle.md#commitments)。有权者认可要求、投入依据及商业安排后，Design 才能据此作方案取舍。治理决定可以合并，已批准的范围仍可能因为新证据而改变。

即使各方赞成同一个目标，也可能在[发出、取得与外方认可](../organization/responsibility.md#define-responsibility)之间选了不同的完成条件。受托代表要把影响带回产品判断，不能以现有系统能观察到哪一步代定目标。

若同一个人有两笔内容相同的请求，哪一份结果可以交给他？沿[业务规则到设计和验收的交接](./requirements.md#requirements-handoff)追查要求里遗漏的条件。

## 应用边界　送审对象与授权对象 {#example-define}

作者送出甲稿和当时选定的附件，再另存乙稿。本次审核仍应取得甲稿和原附件。但若同一甲稿又送一次，第二次的权限不能让已经到期的第一次重新生效。一个变化检验内容身份，另一个检验业务身份。只写“显示正确版本”，两种错误都可能漏掉。

若适用规则只准保留编号，产品又承诺长期重现全文，两项要求无法靠界面设计调和。应当改变获准的保管安排、缩小可纳入的材料或重议承诺。若实际需要只是共同编辑，还应回到 Discover。沿[送审要求](./fields.md#review-requirements)查证原依据，再按[生效范围](./product.md#agreement)判断旧承诺是否仍在。

谁能选择核查手段，谁能改变受保护的人群，须在界定结果时就分清。产品负责一侧若只委托核对旧约定，发现两份约定冲突时，Agent 应交还冲突及各自影响。[核对的终点](../evolution/autonomy.md#activity-scope)不包括代替有权者选择适用规则。

## 来源与应用范围 {#basis-define}

[Define 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/README.md) · [固定流程原表第 167–200 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167-L200) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（28 项工作产物，6 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[正式产品章程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md) · [产品路线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md) · [指标口径](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md) · [最小可用范围](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md) · [产品要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md) · [可核验条件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md) · [数据清点与分类](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md) · [追溯关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md) · [解决建议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md) · [业务过程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md) · [过程与系统的对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md) · [变更影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md) · [能力缺口](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md) · [技术可行性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md) · [质量与约束](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md) · [依赖清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md) · [适用监管要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md) · [安全控制](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md) · [控制与测试对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md) · [隐私影响评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md) · [工作量估计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md) · [测试与要求对应](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md) · [支持过程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md) · [受影响群体](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md) · [章程草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md) · [各方意见](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md) · [初步日程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md) · [进入市场的设想](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md)

**Outcome · 决定与状态等结果**

[投入依据获认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md) · [商业模式决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md) · [获准的要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md) · [数据分类确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md) · [跨专业确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md) · [阶段决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md)

</details>

前一阶段　[Discover　发现值得投入的机会](./discover.md#phase-discover)　·　接着读　[Design　形成能够建设的方案](./design.md#phase-design)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
