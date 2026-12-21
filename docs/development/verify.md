# Verify　判断准备开放的范围 {#phase-verify}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Verify

Verify 的任务是说明一个确定的候选，在准备开放的条件下，是否已有足够依据供目标人群使用，以及业务和运行团队能否接手。它需要 Build 的实际组合、原要求和完成记录，也需要目标环境、迁移计划、拟开放人群和风险界限。只看开发记录，无从知道真实使用准备得怎样。

## 符合要求与满足使用需要

**Verification** 查实现是否满足规定要求。**Validation** 查产品在预期环境能否满足实际需要。沿用 [NASA 对两类问题的区分](../lookup/sources.md#discipline-sources)，前者可能已经有据，后者仍能推翻早先的要求。这里两类判断都可以在 Verify 汇合，也都能提前发生，阶段名不限定只有一种测试。

质量人员组织功能、回归和用户接受测试，业务人员与支持人员招募能代表目标任务的试用者。设计人员从完整操作检验视觉一致性和可访问性，技术写作者核对实际行为能否由说明正确引导。只选熟悉系统的内部参与者，可能漏掉首次使用者的困难。若某类用户没有被覆盖，就要说明结论的范围。

架构和可靠性人员核查性能、韧性、容量、故障处置与指标采集。开发人员演练迁移，发布人员核实部署路径和预发布环境，安全与合规人员依据实际适用要求评价控制。支持人员能否从允许取得的资料中分辨尚未完成和已经生效，关系到服务出现偏差时能否补救。观测失效时，不能把没有收到失败记录解释为全部通过。

## 几种不能互代的意见

用户接受、生产运行就绪、合规判断、已知问题的风险接受和开放日期，各自有对象与有权者。一个真实的不合格报告可以作为专业工作的合格交件，候选仍不适用。受托代表可以说明收窄开放影响哪些人，团队负责人 Chief 负责综合实际可支持的范围，谁能[批准使用](./lifecycle.md#decision)另查权源。

固定样例的阶段概述把上市准备材料列在发布工作下，具体的准备状态汇总原卡由项目负责人周期编发。发布负责人跟踪部署条件，赞助人据多方意见评价准备程度。交给 Launch 的是带适用条件的证据、待处理项、拟议批次与日期，接下来还要决定是否实际执行。把汇集材料的人识别出来，并不产生发布许可。另见[接受的限度](./lifecycle.md#acceptance)。

准备开放时，要区分[提供专业材料、签认适用和授权执行](../organization/responsibility.md#release-responsibility)。能汇集用户试用证据的成员，未必有权代表用户作接受决定。

[迁移演练](./delivery.md#migration)要能暴露总数相同却发生逐笔错配的问题。没有存量和迁移责任时，这一项可以不适用。

## 应用边界　使两种实现给出不同结果 {#example-verify}

只打开一份从未修改的文档，固定送审和总取最新版会得到相同结果。先送甲稿，再改到乙稿，才有机会看出差异。核验人员从独立送审依据取得预期，观察实际正文、附件和写回对象。只见附件请求成功，无从辨认内容，结论仍未知。若已证交来乙稿，须修正实现或设计。两份报告都照抄同一次错误导出，即使作者不同，也会漏掉同一问题。

再让使用者靠键盘完成错选后的恢复。若系统完全按旧要求运行，人却不能发现第二个错误，就要查验收要求本身。前一项失败回到实现，后一项可能回到定义。参见[质量工程的近例](./fields.md#review-quality)与[可访问性](./fields.md#access)。

核对测试结果时，问预期来自哪里。若测试和实现共用出错的版本解析器，交给另一个 Agent 执行相同脚本也会重复错误。[回归意见](../evolution/professional-autonomy.md#regression-duty)要说明哪些预期独立成立、哪些承诺仍然未证。

## 来源与应用范围 {#basis-verify}

[Verify 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/README.md) · [固定流程原表第 472–500 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472-L500) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（22 项工作产物，7 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[上市准备评价](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md) · [视觉一致性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md) · [防御性验证结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md) · [韧性测试](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md) · [迁移演练](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md) · [就绪判断](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md) · [性能](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md) · [可访问性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md) · [回归结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md) · [预发布环境确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md) · [交付通路稳定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md) · [说明核实](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md) · [用户接受结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md) · [试用人群](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md) · [缺陷处置](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md) · [收益度量准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md) · [指标采集核实](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md) · [架构验证](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md) · [架构风险](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md) · [验证安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md) · [准备状态汇集](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md) · [缺陷跟进](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md)

**Outcome · 决定与状态等结果**

[用户批次获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md) · [日期确定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md) · [剩余风险接受](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md) · [外部沟通准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md) · [生产就绪签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md) · [合规判断](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md) · [用户接受与试用签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md)

</details>

前一阶段　[Build　交出能共同工作的增量](./build.md#phase-build)　·　接着读　[Launch　使用户取得服务并稳定初期运行](./launch.md#phase-launch)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
