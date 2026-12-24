# 设计阶段，谁能答应追加预算？

## 同一成果上的不同贡献 {#budget}

本例谈的是 AWS 样例中的专业贡献。主责取自每一份成果卡，共同承担取自相应角色的责任表。卡上列为相关方，也可能只是需要提供意见或接收成果。Product Owner 是其中一种专业角色，不能据此替代本书 [Product Owner Team 的实际安排](./teams.md#start)。

产品负责人在 AWS 样例的 Design 没有主责卡，项目经理有三项主责。这两个人却要共同处理范围与预算问题。把「主责数为零」理解为不参与，把「有主责」理解为能批准预算，都会找错人。

| 样例专业角色 | 在 Design 需要查的依据 |
|---|---|
| <span id="design-po"></span>Product Owner · 产品负责人 | 共同承担价值一致性复核 [L243](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md)、范围与预算 [L245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)、体验设计成果 [L265](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md)。 |
| <span id="design-pm"></span>Project Manager · 项目经理 | 主责设计阶段计划 [L274](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md)、供应商选型过程记录 [L275](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md)、设计评议决策日志 [L276](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md)，还要共同承担 [L245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)。 |
| <span id="design-sponsor"></span>Product Sponsor · 产品赞助人 | 主责 [L245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)，依更新的估算和商业论证判断原范围与预算能否维持。 |

[L245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) 对应两种结果。可以确认原约定继续成立，也可以正式提出变更请求。赞助人签认了请求，还应查签字的对象究竟是哪一项决定。若追加投入仍待决定，先继续那些既有依据有效、资源足够、与新增条件无关的工作。

## 同一份变更请求，两项不同的工作 {#scope}

用 [P02 范围与演进取舍](./p02.md#practice-02) 比较可以兑现的方案。设试点仍能维持原有申请和协查。沿用人工答复会增加高峰等待，先做指定申请查询能使一部分人及时拿到结果，加做凭据还须取得设施方的许可。若查询已足以让组织者决定出发，可先保住原有承诺，列明暂缓项与重议条件。若没有凭据就不允许启程，单做查询的收益会改变，应重估投入。

[把选择带回范围与预算确认](#budget)。

[P26](./p26.md#practice-26) 则要找出谁可使哪一项调整生效。就算预算已批，设施方授权发凭据的事实仍须另查。只隐藏页面按钮，后台仍自动签发，整个组合就不能按「只查询」开放。

这是独立的预算教学题。上述专业角色来自[固定 AWS 样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245)。本地岗位、委任和保留权力由组织实际安排。[回到谁决定试做](./query.md#decision)。
