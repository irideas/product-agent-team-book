# Define　明确产品承诺 {#phase-define}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](./index.md#development-cycle)　/　[从机会到方案](../index.md#opportunity)　/　Define

> **本章要点**　把承诺写到能够分辨成功、失败和证据不足的程度。人群、用途或例外一变，原定的接受条件可能也要重议。

一项服务值得改进，往往是因为有些人用不上它。可如果首期只服务最容易转到新渠道的人，最初让我们决定投入的那群人，反而可能继续被排除在外。以[图书馆续期](./discover.md#example-discover)为例，读者能在线填表，最后一步却仍须在工作时间到馆，轮班读者的处境就没有改变。

在 Discover 找到投入理由以后，进入 Define。Product Owner（产品负责人）要让设计人员、经营者和使用者能对同一项承诺作出判断。谁会受益，产品要做到哪一步，哪些例外必须保留？把这些选择同商业条件、监管要求和可承担的风险放在一起，后续才有依据选择方案、衡量结果。

## 从业务变化到产品范围

业务分析人员把当前工作、期望变化、受影响的人、已有系统和能力缺口放在一起。先分辨哪些规则来自外部，哪些做法只是沿袭旧工具，再提出改进建议。Product Owner 据此确定首个可用范围、暂缓项与后续路线。把暂缓项删去后，首批用户仍要能得到有意义的完整结果。若还得由其他人补完关键步骤，谁承担、如何接续也属于范围。

架构人员核对系统边界、依赖和可行性，开发人员估计工作量，质量人员把要求对应到可以区分成败的观察。性能、可靠性、可访问性和可维护性要说明在什么使用条件下应达到什么水平。业务规则、产品要求、接受条件和测试依据应能互相追查。这样，当一种外部条件改变，团队才知道哪些结论需要重议。参见[要求与产品质量的不同依据](../lookup/sources.md#sources-review)。

## 商业选择、监管与支持共同限制范围

商业产品要明确谁付费、按什么计价、各档服务包括哪些责任，评估预计采用量、收益与交付成本是否仍支持原投入理由。销售与市场人员提出进入市场的办法，支持人员说明用户启用、咨询和例外怎样办理。若许诺跨时区即时支持，实际成本和覆盖能力可能改变所售方案。内部服务可改问谁负担长期资源、哪些人能获得服务、用什么结果证明投入值得。

安全与合规人员依处理活动、地区和对象厘清适用义务，辨明资料类别、用途、可访问主体和保留条件，把控制要求对应到设计与验证依据。资料清点只能说明持有什么。是否需要影响评估，还要看具体制度和风险。例如，[法国国家信息与自由委员会（CNIL）讨论的高风险处理](../lookup/sources.md#discipline-sources)涉及自然人的权利与自由，单凭“资料已分类”不能宣称影响评估已经完成。

### 处理目的改变时，谁要重看影响 {#privacy-scope}

维修服务原来通过电子邮件分派工单。后来有人提出，按邮箱把每个人的维修记录、返修次数和处理时间合起来，给维修人员作绩效评分。没有多收一个字段，却出现了新的使用目的、新的结果使用者和对个人不利的可能。维修耗时长也许是因为备件迟迟没到。一旦把等待时间当成个人表现，原来准确的记录就可能支持错误的决定。

先说明这项处理要达到什么目的、由谁决定目的和处理方式、谁依指示处理、涉及哪些人，以及资料流向、保存条件和个人能否纠正。若只想找出流程堵点，可以先比较按环节汇总和逐人评分。前者能解决同一问题时，后者为何必要就需要特别解释。若拟议用途尚无足够依据，先不开展这项新处理。原有通知可否继续，按原条件另判。

**工程要求和法定义务各有适用范围。** Amazon Web Services（AWS） 样例要求处理个人数据的精简产品也做隐私影响评估。那是样例的工程要求。以欧盟通用数据保护条例适用的情形为例，处理很可能给自然人的权利与自由带来高风险时，数据控制者须确保在处理前完成 Data Protection Impact Assessment（数据保护影响评估，DPIA）。可以委托专业人员开展，控制者仍须负责。评估要说明处理、必要性与相称性、个人面临的风险和缓解措施。若采取措施后仍有无法缓解的高风险，继续前须咨询主管监管机构。未触发这项评估也不免除其他适用义务。[原卡与监管指引](../lookup/sources.md#privacy-basis)各有范围，不能从有无一份同名表格判定合法性。

交给设计人员的应是明确的限制。例如只交付按环节汇总的结果，须考虑小样本会不会暴露个人。验证时检查报表、导出和下游接收方，而不只检查页面。运行后若新增关联数据使个人重新可辨，或新增接收者改变了风险，就重开相关判断。

## 要求、风险控制与接受条件 {#basis-work-define}

怎样才算办完？[系统发出通知、使用者拿到结果、外部办理机构承认结果有效](../organization/responsibility.md#define-responsibility)，对用户的意义各不相同。Product Owner 应明确答应把事情办到哪一步。若已委任 [Delegate](../organization/team.md#posts)（产品负责一侧的代表岗位），由它把不同选择的影响带回讨论。即使系统只能查到通知已发出，也不能据此把承诺缩减到这一步。

若同一个人提交了两笔内容相同的请求，怎样确认交给他的结果对应哪一笔？沿[业务规则到设计和验收的交接](./requirements.md#requirements-handoff)追查要求里遗漏的条件。

业务分析师把承诺拆成可以观察的差异。质量人员从要求和接受条件出发，说明哪些用例能区分履约与违约。安全与合规人员还要从每一项适用的控制要求反查测试。两套对应有重叠，查漏时却从不同地方起步。

例如，一位仍在职的员工能查到自己有权使用的资料，说明这次访问成功。若还要求失去资格后不得再次取用，前一项成功就没有回答权限变化。把控制条件交给[设计人员](./design.md#basis-work-design)，他们才知道要在哪个时点重新判断。

### 哪些执行方能承接要求 {#requirements-signoff}

要求获准后，负责权限控制的团队可能仍有异议。假如系统每天只同步一次资格变更，团队就无法保证在资格撤销时立即阻止再次访问。团队要说明需要怎样的更新机制，业务方才知道该解决同步延迟，还是提请有权者重议承诺。

AWS 流程表把[跨专业确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)的参与方写作 All roles。按原卡，凡要据此执行的角色，都应由具体承担者确认自己能否交付所负责的部分，注明日期、所需条件、异议及处理结果。

**这项确认只说明各方在什么条件下能承接工作。** 不必要求[十四种角色](../organization/team.md#aws-roles)一律签字。即使所有执行方都已确认，也不能据此断定要求已经实现或产品获准开放。即使采用原卡允许的精简评议，也要知道谁有权接受剩余风险。

<details id="booking-define">
<summary>应用示例　会议室预订（选读） · 出发前，产品能答应组织者什么？</summary>

**教学推演**　组织者申请今天 14:00 至 15:00 的 A 会议室，参会人要在 13:30 出发。组织者说“出发前得有个准信”。他需要随时查到申请进展，还是需要设施方保证有房？

**首期承诺让组织者查清房间是否已经订妥。** 产品代交申请，让组织者从日历查到设施方对这笔申请的答复和核实时间。只有核实设施方对这笔申请的分配当前有效，才能显示“已订妥”。设施方若只确认收件，就显示“申请已收到”。若无法核实当前状态，页面应说明怎样联系设施方，并提醒组织者别据此通知大家出发。

**首期暂不保证有房，也不自动改订其他场地。** 13:30 是参会人的出发时间。若组织者需要在此之前拿到确定的场地，Product Owner 还得与设施方谈妥答复期限和无房时的安排。只给页面加上倒计时，兑现不了这项承诺。

[上一例　Discover](./discover.md#booking-discover)　·　[下一例　Design](./design.md#booking-design)

</details>

## 章程、授权与后续使用

Product Owner 提出成功指标、基线、目标人群和观察期间，说明方案若偏离预期会如何处理。Delegate 可带回不同群体之间的利益冲突。Chief（团队负责人）应说明跨专业意见在哪些前提下成立。项目负责人协调涉及各方、初步日程与章程，但拟稿人不因此取得批准权。

### 没有历史记录时怎样设定目标 {#first-target}

新产品可能还没有自己的使用记录。若目标是“比原来少用人工”，先查原有渠道中同类事项需要多少帮助，把从未进入网页就转向人工的事项也算在内。旧记录无法还原时，仍可事先约定一个绝对目标，例如首月符合条件的事项中，至少八成能由本人独立办完。达到这一目标可以说明本期表现，却不能说明节省了多少工时。

把[投入时的假设](./discover.md#investment-choice)和本期目标并列，能发现两者之间还缺什么。原先就能独立办理的人改用新网页，会提高新渠道的自助量，却没有减少代办。要判断节省是否发生，团队还要知道哪些工作原本由别人承担、哪些支持成本随之增加。在 [Plan](./plan.md#basis-work-plan) 就要安排取得这些事实的办法。

### 从投入建议到有效授权

在 AWS 样例里，最接近正式立项的决定通常是有权者在 Define 签署 Product Charter（产品章程）。这份章程说明范围、决策权和谁可动用经费。轻量路径在指定条件下可以省去这份文件。它与项目管理协会（PMI）所说的 Project Charter（项目章程）各有侧重，见[资金承诺与实际开工](./lifecycle.md#commitments)。有权者认可要求、投入依据及商业安排后，Design 才能据此作方案取舍。治理决定可以合并，已批准的范围仍可能因为新证据而改变。

## 应用边界　同一份资料，两次不同的授权 {#example-define}

一位求职者用同一份履历申请两个职位。第一项申请已撤回，第二项仍有效。假设约定是撤回后该职位的招聘人员不得再从系统调阅履历。只按“人和文件”判断访问权限，可能让第一组人借第二项申请继续查阅，也可能把第二组人一并挡住。

要求里要说清谁能为了哪一次申请做什么，何时失去这项资格，已取走的副本还受什么限制。若一条适用规则只准保留申请编号，另一条要求日后重现全文，团队就要先查清各自的[生效范围](./product.md#agreement)。确实冲突时，交给有权者调整保管安排或重议承诺。

谁能选择核查手段，谁能改变受保护的人群，须在界定结果时就分清。Product Owner 若只委托核对旧约定，发现两份约定冲突时，Agent 应交还冲突及各自影响。[核对的终点](../evolution/autonomy.md#activity-scope)不包括代替有权者选择适用规则。

这项约定已经足以淘汰一种设计。系统若只记“谁能看哪份文件”，就无法让同一份履历对一组人可见、对另一组人不可见。进入 [Design](./design.md#phase-design)，设计人员要找出哪些信息和行为必须保留，才能在条件变化时仍兑现承诺。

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

前一阶段　[Discover　判断机会价值](./discover.md#phase-discover)　·　接着读　[Design　形成可实施的方案](./design.md#phase-design)

<details>
<summary>随书宣讲 · 本章相关页</summary>

[宣讲 23 · 为了让人认出作品，可以显示最后一句吗？](../talks/web.md#slide-23)

[宣讲 56 · 不能公开作品内容，还能追查错版吗？](../talks/web.md#slide-56)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
