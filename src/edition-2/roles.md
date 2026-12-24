# 一笔预算，三种专业责任 {#roles}

产品负责人在设计阶段没有主责成果，还需要参与预算决定吗？按本书采用的 [AWS 工作样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245)，这位负责人要参与确认目标、范围及设计结果，但不能因此独立批准追加投入。

[投入授权究竟覆盖什么](./value.md#authorization)

## 范围与预算能否维持 {#budget}

<small>如从旧宣讲进入，可[对照当时的段落](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/roles.md?plain=1#L3)。</small>

有了更详细的设计，成本估算可能改变。项目经理应当提供新的估算、依赖和可行次序。产品负责人说明减去一项功能会损失什么价值、影响哪项原有承诺。产品赞助人据相应权源处理投入。选择原卡后，可从原卡下方按角色返回本行。

| 样例中的角色 | 这一次需要回答的问题 | 关联的原卡 |
|---|---|---|
| <span id="design-sponsor"></span>Product Sponsor · 产品赞助人 | 调整后仍值得原投入吗，是否要正式提出变更 | [主责 · 范围与预算](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) |
| <span id="design-po"></span>Product Owner · 产品负责人 | 方案能否兑现目标，取舍改变了什么 | [共同承担 · 价值复核](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md)、[共同承担 · 范围与预算](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)、[共同承担 · 体验设计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md) |
| <span id="design-pm"></span>Project Manager · 项目经理 | 哪些成本和依赖已变化，原计划还有什么依据 | [共同承担 · 范围与预算](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) |

同一行 L245 可能记录两种不同的结果。一种是有依据地确认原范围与预算。另一种是已按要求提出变更。签认后一份请求，只能证明该请求已经形成，批准增加费用仍须另查。原计划中不依赖新增范围的工作，可按原有授权继续。实际的项目经理要知道何时可以重排计划，也要知道何时必须等待决定。

## 谁签认了什么 {#signoff}

[跨专业需求签认（L199）](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)记录这一轮确实需要承担工作的角色，分别能否在约定条件下承接自己的部分。它是一个共同结果。样例的精简路径允许产品与技术负责人共同确认。仍需说明未覆盖的意见及处置，不能把共同签认推成所有人都已授权。

为明确查阅依据，不要把 [可测试的接受条件（L175）](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md) 与 [数据清单及分类（L176）](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md) 合并。二者在同一阶段都由业务分析师主责。前者供质量人员判断在什么条件下能认定要求满足，后者用于查明处理了哪些资料、如何分类。拿到了数据清单，仍然回答不了“什么情况下应拒绝访问”。

## 怎样从样例转到实际组织 {#use}

主责 A 依具体成果卡的主要负责者认定，共同承担 R 查[角色在该阶段的责任表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/product-owner.md)。被列为相关方、参与讨论、拥有写入权限、能够批准投入分别有自己的依据。没有 A 仍可能有 R，已有 A 也要查另一项工作的 R。架构师在发现阶段主责投入回报估算中的技术输入，同时还要为机会判断提供专业意见。

冻结资料里各角色表的 A 栏合计为 284，完整成果有 286 项。除 L199 外，另一差异是建设阶段独立的最小可行产品（MVP）原卡。原卡写明开发人员主责、产品负责人为相关方，开发人员的角色表漏列该项。保留原来两处的依据，不再把它算给产品负责人。参见 <a href="/1.0/topics/roles.html">1.0 角色与成果说明</a>。

[回到投入范围](./mandate.md#authority)　·　[回到签认与工作条件](./mandate.md#ready)　·　[从角色看授权](./teams.md#authority)　·　[委托与决定效力](./p26.md)

从[专业分工表](./contributions.md#distribution)比较其他阶段的主责与共同承担。

<details class="previous-citations" open><summary>旧书签对照 · 仅供核对早期 2.0 引文</summary>

查看[当时的原稿](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/roles.md?plain=1#L1)，或依原链接末尾的标记定位原文。

<a id="scope" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/roles.md?plain=1#L17">scope</a>

</details>
