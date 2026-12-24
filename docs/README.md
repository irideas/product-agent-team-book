# 电子书工程文档

本目录供产品负责人、专业作者、设计和出版维护者协作使用。阅读请到[正式站](https://product-agent-team.irideas.pro/)。本分支维护[2.0 正文](../src/edition-2/index.md)和[术语入口](../src/edition-2/terms.md)。1.0 的术语、原频道和资源规格只适用于冻结版。

## 版本与适用范围

在 `edition/2.0` 上，先采用[工作项与接续规则](standards/change.md#工作项与接续)、[读者任务与专业评议](standards/content.md#读者任务与专业评议)和[大版本出版约定](design/publishing.md#大版本出版约定)。旧版规格、阅读设计和作者源只读查阅 [1.0 的依据](https://github.com/irideas/product-agent-team-book/tree/v1.0/docs)，可用于研究原有知识和已交付行为。原有频道、图解、角色表述和目录安排须依据软件产品读者的实际问题重新判断。

现网内容是已交付历史，全部正文须按[新的委托范围](https://github.com/irideas/product-agent-team-book/issues/8)重做。2.0 首批读者任务见[产品定义摘录](specs/product.md)，图文分工与[正文入口](../src/edition-2/index.md)见[阅读设计](design/reading.md)。开发分支的候选独立于已发布读本。未替换的 1.0 条文不能自动成为 2.0 承诺。读者可用版本以正式发布和实际取用为准。

| 工作问题 | 直接使用 | 维护责任 |
|---|---|---|
| 读者为什么需要它，交付到什么程度？ | [产品定义摘录](specs/product.md) · [1.0 资源规格](https://github.com/irideas/product-agent-team-book/blob/v1.0/docs/specs/resources.md) | 产品负责侧在 Wiki 明确范围、使用条件和可接受结果。Chief 组织 Product Agent Team 维护工程所需摘录 |
| 页面、文件和制品怎样共同实现这些结果？ | [阅读设计](design/reading.md) · [1.0 资源设计](https://github.com/irideas/product-agent-team-book/blob/v1.0/docs/design/resources.md) · [出版设计](design/publishing.md) | 对应设计和工程人员维护已选方案及接口 |
| 研究如何成文，旧决定什么时候改变？ | [专业内容规范](standards/content.md) · [变更规范](standards/change.md) | 专业作者、编辑和变更负责人维护共同做法 |
| 怎样实际制作、发布、恢复？ | [出版操作](operations/publishing.md) | 出版维护者随脚本和环境更新 |
| 为什么曾经出错，别的项目可借鉴什么？ | [主题经验](experience/README.md) | 经历和理解问题的人记录适用条件，经验不直接约束产品 |

按[两队的交接分工](standards/change.md#从产品定义到版本化规格)，Delegate 小组在产品 Wiki 维护 Discover、Define 的正式成果并评议承接结果。Chief 组织 Product Agent Team 按适用修订引用确定的结论，在 Code 维护专业规格、设计与计划，在原工作项记录办理与接收，在看板协调进展。两队都在 Wiki 维护各自的依据。

正式产品定义决定目标和约束。设计规定如何实现，工程采用和上线可能发生在不同时间。确认某项改变是否已经生效，须对照该次源提交、所选制品与公开入口。工程文档随项目公开，私有研究、逐章工作底稿和交接记录另存。

这里只采用冻结版的方法分工。按[1.0 需求与规格](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/requirements.md#requirement-records)区分要求、方案与生效事实，按[1.0 项目采用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/engineering.md#engineering-layers)选择可执行的工程做法。采用 [IREB](https://cpre.ireb.org/en/downloads-and-resources/glossary) 对需要与要求的区分，借鉴 [arc42](https://arc42.org/overview/) 对重要设计决定的表达和 [Diátaxis](https://diataxis.fr/start-here/) 按使用目的组织文档的做法。只维护本产品实际需要的内容。
