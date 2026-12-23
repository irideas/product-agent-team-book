# 专业角色与成果 {#role-reference}

已知成果名称时，可通过全书搜索直接打开对应成果卡。若要比较某一阶段由哪些专业负责，可在[九阶段主责矩阵](#role-matrix)选角色与阶段的交点。例如，打开[业务分析师在 Define 的主责](../topics/roles/define.md#p2-r3)，可对照[获批需求](../topics/roles/define.md#aws-l174)与[跨专业需求确认](../topics/roles/define.md#aws-l199)。前者要有权采用，后者说明各执行方能承接的部分与例外。

按专业查[角色职责](#role-paths)，按开发进程查[阶段成果](#role-phases)。按问题找关联成果，见[专业实践](./practices.md#practice-reference)。要把分工用于自己的团队，先读[专业责任和交付约定](../topics/roles.md#aws-deliverables)及[一次导出的协作推演](../topics/roles.md#role-dependencies)。

## 主责矩阵 {#role-matrix}

从左侧角色名读职责与贡献，从阶段名查该阶段全部成果。数字直达明细，色阶到 8 项为止。0 表示该格没有主责卡，仍可有专业参与。窄屏可横向滚动，也可[按角色](#role-paths)或[按阶段](#role-phases)直接查找。

<!-- joint:matrix -->

图　AWS AI-PDLC 固定版本（[原始资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)）的主责分布。总计 286 张卡片（233 张 Artifact、53 张 Outcome）：285 张归入相应专业角色，1 张为跨角色共同签认。 卡数不表示编制、工作量或批准权限。[为什么角色表只有 284 项？](#role-counts)

## 角色职责 {#role-paths}

先看[十四种专业角色分别承担什么](../topics/roles/overview.md#role-overviews)，或按下列名称直接查一个角色。比如，业务分析师可以指出接受条件无法检验，不能仅凭这一贡献批准需求。要判断谁有权决定，还要查[实际岗位与授权](../topics/team.md#team-mandate)。

<!-- joint:profiles -->

## 阶段成果 {#role-phases}

括号内为该阶段的成果卡数。同一工作可以同时形成产物和结果。以设计阶段为例，架构师比较方案，接手的开发人员还需要知道为什么采用当前设计。查[技术选项评估](../topics/roles/design.md#aws-l249)可知方案依据，查[架构决策日志](../topics/roles/design.md#aws-l251)才能追到所作选择和替代关系。回到[设计取舍](../development/design.md#phase-design)可看这两类依据怎样用于实施。

<!-- joint:phases -->

## 跨角色共同签认 {#shared-sign-off}

- [cross-role requirements sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)（Define · Outcome · 原卡 Primary owner: All roles）：实际按这套需求工作的角色，分别核对并确认自身可承担的部分；本卡不分摊进 14 行，也不证明现实组织中的签认权限已授予。

即使原卡只列一个主要负责者，相关专业仍可参与，决定权依具体授权确定。 [查共同签认原卡的适用范围及精简条件](../topics/roles/define.md#aws-l199)。

## 主责统计的依据 {#role-counts}

Build 的最小可行产品 [MVP](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) 是独立 Artifact，原卡明确写 Developer 为 Primary owner、Product Owner 为 Stakeholder。在该AWS样例中，MVP属于产品首轮迭代，综合代码、自动化测试和可观测实现，判断该轮端到端可用产品是否成立；它不等同原型，也不是完整功能版本。本书的通用MVP定义不以是否首轮建设为必要条件。该卡计入 Developer × Build 一次，不能因其由多种工件组成而删掉，也不能给 Product Owner 再计一次。

[14 份 Role 说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-14-roles)的责任表中，标为 A 的条目对应 284 项成果。另两项是 [Define 的共同签认](../topics/roles/define.md#aws-l199)和 [Build 的 MVP](../topics/roles/build.md#aws-l402)。前者由实际承担相应要求的专业共同确认，不要求十四个角色通签。后者在 Developer 角色表的 A 栏未单列，原成果卡明确指定了主责。职责表与成果卡是不同视角，统计以原卡 Primary owner 为准，不能根据活动文档中的角色排序、Stakeholder 或消费方推断主责。

Build 原卡中将代码集成到主干的做法只适用于采用相应分支策略的团队。原卡中的 QA/Tester 和 Customer Support 分别对应样例总表中的 QA / Tester 和 Customer Support / Success。参与、消费成果和批准生效各有各的依据。参见[专业角色与团队岗位](../organization/team.md#aws-roles)和[各阶段的专业成果](../development/index.md#cycle-stages)。

各阶段的中文详情依据 AWS 样例 [55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)（[MIT-0 许可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/LICENSE)）译述，按工作依据、完成条件、后续使用与裁剪范围编排。每项保留英文原卡和流程表出处。项目可合并载体，也可采用等效做法，仍须满足适用的业务、法律和专业要求。
