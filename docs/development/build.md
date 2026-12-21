# Build　交出能共同工作的增量 {#phase-build}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Build

Build 以已具备条件的工作项、设计约定和完成标准为起点，交出能与既有产品共同使用、经过测试、可以观察实际行为的增量。最重要的变化是，团队对产品能做什么的认识，从方案推断变成对真实实现的观察。

## 实现与集成同时改变知识

开发人员实现业务规则和接口，维护代码、依赖与生成说明，通过同行评议、自动化检查和集成试验辨认偏差。质量人员把典型任务、边界和过去失效条件变成能重复观察的测试。可靠性岗位核对日后能否查明故障范围，安全人员持续评估组件和变更带来的风险，按影响处理发现。按 [NIST SSDF 的思路](../lookup/sources.md#discipline-sources)，防护要融入每次改变，而非只在最后增加一次检查。

当两个部件都符合各自接口、合起来却做不成一件事，先查接口有没有写清同一对象、状态和时点。业务分析人员解决规则歧义，架构人员评估设计偏差，必要时更新设计决定。若新解释会改变用户权益，须重开 Define 的取舍。实现者无权靠默认值替人作出这种选择。

## 交件和接受针对什么

**完成定义（Definition of Done）** 为一项增量应满足的质量条件提供共同依据。代码已合入，只说明共同代码发生变化。要交付可用改变，还要能在实际组合里从入口完成任务，并说明对[已有用户和约定](./product.md#change)的影响。测试结果、关键观测、实际构建与配置、使用说明和限制，使下游能够重现判断。产品负责一侧按约接受增量。交件不自动允许正式使用。

出现跨团队依赖、供方交付或成本偏差时，项目负责人组织解决并更新投入估计。若为了达到最小范围已经需要大幅增加投入，赞助人须重议投入理由。产品可以缩小外围功能，但不能在仍称原承诺成立的同时删去必要保证。迭代中形成的改进动作和实际接受结果也要反馈到后续安排。

## 专业团队与产品负责一侧怎样共同判断

团队负责人 Chief 组织各专业检查增量能否[共同使用](./lifecycle.md#joint)，向 Verify 提交明确的受检组合、已经过的检查及已知局限。若个人智能体受托追查遗漏的旧入口，可以指出哪些原承诺尚未覆盖，不能把隔离环境里的成功转述成外部服务已履行。工作结果与采用后的收益仍需分别观察。

[测试的预期从哪里来](../organization/responsibility.md#post-work)会改变这一结论。实现与自动检查若沿用同一份错误示例，集成成功也可能掩盖对外方规则的误解。

[从设计接手一个增量](./architecture.md#design-handoff)时，要分清本地可以证明的行为和依赖外方才能证实的条件。

## 应用边界　一个可部署的部件为何仍然不够 {#example-build}

送审人交出甲稿及附件，保存乙稿。审核人从旧邀请仍取得甲稿，提交意见，作者沿意见能查回原送审依据。批量筛选可以稍后再做，若附件只按当前作品返回，这项最小能力就没有成立。

同时打开两个同名送审件，若意见总写到最后一个窗口对应的对象，单窗口的全部测试通过也不能保护并发使用。若提交成功只丢了回执，重复写入还会把一次判断变成两份意见。团队要让[写入和重试](./fields.md#review-implementation)都回到原操作。旧客户端若无法识别新格式下的修订，需补兼容行为或经有效决定调整支持范围。

交给 Agent 跑测试时，注意谁判断了需要覆盖哪些旧路径。若工程师每次还须指出共享依赖，自动产出报告只说明执行方便了。[能独立选出受影响路径并解释结果](../evolution/autonomy.md#complete-work)，才改变了专业分工。

## 来源与应用范围 {#basis-build}

[Build 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/README.md) · [固定流程原表第 392–428 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392-L428) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（31 项工作产物，6 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[进度摘要](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md) · [治理说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md) · [工作方式改进](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md) · [防御性检查报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md) · [风险分流](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md) · [最小可用产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) · [已实现任务](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md) · [功能实现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md) · [代码评议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md) · [合入记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md) · [静态检查](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md) · [运行观测](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md) · [接口说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md) · [自动化测试](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md) · [集成结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md) · [澄清后的要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md) · [范围变更影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md) · [假设与预期收益](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md) · [待澄清问题](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md) · [架构现状](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md) · [技术影响](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md) · [设计指导](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md) · [符合性发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md) · [架构决定修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md) · [阶段进展报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md) · [变更申请依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md) · [依赖与问题更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md) · [跨队协作](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md) · [经费使用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md) · [供方交件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md) · [变更记录评阅](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md)

**Outcome · 决定与状态等结果**

[解除外部依赖](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md) · [范围决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md) · [重议投入依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md) · [设计伙伴承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md) · [增量被接受](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md) · [技术阻塞解决](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md)

</details>

前一阶段　[Plan　落实执行与服务条件](./plan.md#phase-plan)　·　接着读　[Verify　判断准备开放的范围](./verify.md#phase-verify)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
