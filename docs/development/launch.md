# Launch　使用户取得服务并稳定初期运行 {#phase-launch}

[全书总纲](../index.md#overview)　/　[第一篇　产品开发九阶段](../index.md#routes)　/　Launch

Launch 让获准的产品在真实渠道向目标人群提供服务，并让使用者和承担服务的人都能开始工作。它接收 Verify 的准备判断、候选与限制、可接受风险、开放条件和拟定日期。要交给日常运行的，是已经发生的服务事实、初期表现和仍需保护的责任。

## 从决定材料到执行

AWS 样例将项目负责人汇集的决定材料归在 Outcome，另列一项是否开放的决定。前者可以包含就绪依据、已知问题、风险和回退办法。后者才表达继续、暂不开放或带条件同意。原卡将 Product Owner 列为主责，发布负责人、赞助人参与。实际组织须查谁获权作决定、条件是否满足、谁能发起切换或回退。决定可能导致执行、延后或取消。已排日期和批准记录都不能证明切换已经发生。

产品负责一侧要把允许开放的人群、渠道和已有义务讲给负责执行的人。受任代表可以指出遗漏的群体，不能自行同意扩大范围。发布负责人协调时序与部署，架构人员判断回退对数据和依赖是否安全，可靠性人员观察真实流量、容量与异常。团队负责人 Chief 综合实际风险，给出继续、收窄或退回的专业意见。若变更已产生外部后果，退回旧程序也不会自动撤销它们。

## 用户、市场与支持同时进入新安排

产品已经运行，用户还可能不知道怎么进入，销售人员可能仍按旧价格承诺，支持人员也可能只能查看过期规则。商业发布要让价格和包装、销售受理、用户通知、使用指南、演示、人员培训和支持方式与开放范围相符。对外声明还须满足相应的法律和合规条件。内部产品可以不做媒体活动，仍要让受影响者知道新旧渠道的关系，谁接手尚未办完的工作。

开放前保留可比较的原有表现，开放后确认指标确实从正式入口产生，比较受益、失败与求助在不同人群中的分布。初期集中支持期间，发现偏差要区分候选问题、投放不符与使用条件变化。只看选中的新入口容易漏掉仍在支持期内的旧路径。见[小范围开放的比较条件](./fields.md#canary)。

## 初期稳定和常态承接

当主要入口按约工作、关键异常受到控制、常态团队能够辨认并接手未结事项，集中支持才可以退出。Operate 接收真实组合、初始基线、有效的沟通与处置权限，以及仍依赖过渡措施的人。若接收方能收工单却无权暂停不当提供，应先落实[接手条件](../organization/team.md#handoff)，或保留有能力的承担者。即使是同一支团队，也要辨明临时资源撤走后谁仍能处置。

遇到局部未就绪时，[限制开放会影响谁](../organization/responsibility.md#release-responsibility)由产品负责一侧说明。发布人员另须核实真实路由遵守已经决定的限制。

能否从初期支持转入常态，还要看[接收方能否从自己的环境处理遗留工作](./delivery.md#operational-transfer)。

## 应用边界　旧邀请仍指向最新稿 {#example-launch}

一款送审服务获准在某部门试用。新入口返回固定修订，旧邀请却仍取最新版。先查旧邀请是否在本次切换范围、是否仍受旧承诺保护，再沿[实际配置](./fields.md#review-build)查路由和开关。试点之外的旧服务仍可能负有义务。此时可以暂停扩大，继续支持旧用户，并把受影响的意见交给获准处置的人。新入口稳定并没有解决旧邀请上的争议。

同样一次批准后的自动切换，专业建议可以由人形成，也可以由 Agent 形成。若切换前才发现目标配置已换，先暂停受影响动作。[原来的批准和现在的操作权限](../evolution/professional-autonomy.md#release-advice)都不能说明新配置符合原条件。

## 来源与应用范围 {#basis-launch}

[Launch 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/README.md) · [固定流程原表第 536–566 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536-L566) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>查阅 AWS 样例中本阶段的原件（22 项工作产物，9 项结果）</summary>

以下以中文释义定位原卡，分类和各组内部的次序沿用固定来源。具体采用条件及权限取决于产品和组织。

**Artifact · 可查的工作产物**

[投资相关方沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md) · [内部通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md) · [外部报道](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md) · [架构信号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md) · [发布日安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md) · [实际发布沟通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md) · [上线前基线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md) · [版本说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md) · [正式提供的产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md) · [现场核实](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md) · [功能说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md) · [使用指南](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md) · [市场材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md) · [发布公告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md) · [价格与服务组合](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md) · [销售支持人员已准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md) · [用户通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md) · [演示资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md) · [指标采集接通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md) · [工作方式切换](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md) · [支持过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md) · [销售过程启用](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md)

**Outcome · 决定与状态等结果**

[当天实际状态](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md) · [继续或回退](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md) · [经验与贡献](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md) · [回退安全认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md) · [决定所需材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md) · [放行决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md) · [法律认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md) · [初期运行稳定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md) · [实时指标看板](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md)

</details>

前一阶段　[Verify　判断准备开放的范围](./verify.md#phase-verify)　·　接着读　[Operate　维持服务与持续价值](./operate.md#phase-operate)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)
