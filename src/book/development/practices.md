# 专业实践 {#practices}

本章按产品开发中反复出现的专业问题组织各项实践，说明它们的目的、适用条件、所需能力和成果。一项产品变更往往需要多种实践配合。

例如，预约服务改为异步处理，接口返回的「成功」只表示收到请求。旧客户端如果继续显示「预约成功」，用户就可能把收件回执当成已经成立的预约，到了现场却没有房间可用。Product Owner 要明确对旧用户仍须履行的承诺，设计人员选择兼容方案，开发和测试人员查明新旧组合的实际行为，运行人员找出受影响的预约并补救。

- **Professional Practice（专业实践，简称 Practice）** 是针对一类反复出现的专业问题，为实现明确目标，在可说明的适用条件下反复采用、可以检验效果和改进的工作方式。团队需要说明它在什么条件下有效，需要哪些资料和能力，怎样判断结果以及结论适用于哪些情况。
- **Activity（专业活动）** 是参与者为实现明确专业目的开展的工作。活动定义说明可重复的做法，实际活动则有具体的参与者、对象和发生条件。

例如保持旧客户端兼容是一项持续需要的专业实践。比较新旧接口行为是取得结论的方法，边界值选择是具体技术手段，出现不可恢复差异时按约停止扩展是规程的要求。四者从不同角度指导工作。今天用某个旧客户端重放一次请求，则是实际开展的活动。

一次变更可能需要组合多个实践，同一种实践也可以支持不同阶段的活动。例如，接口兼容性核验贯穿 Design、Build、Verify 和 Launch，运行中的异常又可能促使团队重新核验。

本书按 Web 软件产品研发中的专业问题归纳出八组、30 项实践。编号只供查阅，团队按实际依赖组合使用。分类借鉴 [SWEBOK](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics) 的软件工程知识领域、[AWS AI-PDLC 样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases) 对产品过程与专业贡献的描述，以及 [OMG Essence 1.2](https://www.omg.org/spec/Essence/1.2/PDF) 对可组合实践的定义；具体划分属于本书。从[产品开发生命周期（PDLC）](./index.md#cycle-stages)可以查每个阶段的工作目的，从下列分组可以查具体做法。章末用[旧客户端的支持承诺](#practice-composition)说明怎样组合这些实践。怎样让不同实践使用相同的对象和判断依据，见[多种实践怎样认出同一候选](./engineering.md#method-composition-foundation)。要把做法交给其他团队复用，还需说明[组合方法时怎样保留必要的依赖](../topics/engineering/assets.md#method-dependencies)。

每项实践的做法和例子后可转到[跨阶段成果查阅](../lookup/practices.md#practice-reference)。例如，同一份集成测试结果，既可用于判断新旧接口能否共用，也能说明哪组制品经过检验。关联由本书按专业用途整理。项目采用哪些成果、需要什么证据，取决于具体承诺和风险。AWS 样例本身按[阶段与角色](../lookup/roles.md#role-matrix)组织工作。

[A　产品方向与价值](#practices-a)　·　[B　业务、需求与体验](#practices-b)

[C　技术方案与风险](#practices-c)　·　[D　实现与产品配置](#practices-d)

[E　验证、接收与开放](#practices-e)　·　[F　运行与服务支持](#practices-f)

[G　使用说明与产品采用](#practices-g)　·　[H　委托、团队与持续管理](#practices-h)

![八组专业实践与产品开发生命周期相互联系。A至G对应产品方向、需求体验、方案风险、实现配置、验证开放、服务运行、产品采用；H贯穿全程，为工作组织、责任和改进提供保障。](../public/r3-practice-families.svg)

*图 1　各阶段按工作目的选择实践。同一阶段可以组合多组做法，同一种做法也可以用于多个阶段。*

## A　产品方向与价值 {#practices-a}

团队比较产品方向、投入代价和预期收益，决定哪些变化值得持续投入。Product Owner 综合研究成果与约束作产品判断，专业团队提供用户、业务、技术和成本依据。详细关系参见 [Discover](./discover.md#phase-discover)、[Define](./define.md#phase-define) 和 [Iterate](./iterate.md#phase-iterate)。

### 01　持续发现与问题验证 {#practice-01}

**目的与适用。** 识别真实用户在什么条件下遇到困难，形成可支持产品价值判断的问题认识。适用于新产品探索、需求变化或上线后的行为偏差，也适用于原有方向需重议的情形。

**工作方式与结果。** 区分用户描述、直接观察和研究者推断；按相关人群和使用情境开展访谈、观察、数据分析，比较现有替代方法。寻找能推翻原假设的证据，逐步澄清需求真实性和影响。形成问题依据、用户及使用情境、未决假设与研究局限，供 Product Owner 评估是否继续投入。研究发现可以支持保留现状，而不必每轮增加功能。

**例。** 预约用户多次刷新页面，可能是反馈不明确、处理确实过慢，也可能是浏览习惯。分清原因后，团队才知道改善反馈、服务能力或无需变更。参见 [GOV.UK Discovery 用户研究](https://www.gov.uk/service-manual/user-research/user-research-in-discovery)。

<details id="aws-p01" data-group="A">
<summary>跨阶段查阅　·　持续发现与问题验证</summary>

用户研究可为问题陈述提供直接证据。设计合作方的承诺有助于接触研究对象，尚不足以证明用户遇到了所说的问题。

- **发现**　[机会说明](../topics/roles/discover.md#aws-l119)、[利益相关者分布](../topics/roles/discover.md#aws-l123)、[有证据的问题陈述](../topics/roles/discover.md#aws-l126)、[用户画像](../topics/roles/discover.md#aws-l129)
- **实现**　[设计合作方承诺](../topics/roles/build.md#aws-l396)
- **运行**　[客户支持与反馈趋势](../topics/roles/operate.md#aws-l634)、[带分类标签的工单数据集](../topics/roles/operate.md#aws-l635)
- **迭代**　[实验结果](../topics/roles/iterate.md#aws-l697)、[反馈分析报告](../topics/roles/iterate.md#aws-l698)、[持续用户研究记录](../topics/roles/iterate.md#aws-l699)、[下周期机会清单](../topics/roles/iterate.md#aws-l700)、[用户反馈记录](../topics/roles/iterate.md#aws-l706)、[净推荐值与客户健康评分](../topics/roles/iterate.md#aws-l707)

</details>

### 02　范围与演进取舍 {#practice-02}

**目的与适用。** 确定一次产品变化包含哪些能力、保留哪些既有承诺、哪些需求暂缓，以及以怎样的顺序投入。新产品首版、版本迭代和已有方案不可行时均需要。

**工作方式与结果。** 将候选改变与目标价值关联，比较影响、投入、风险、前置依赖及替代办法。领域需求的优先级不等于简单的功能排序；同时维护支持对象、旧能力、退出安排和有效决定。形成有依据的范围及路线图、已纳入及暂缓事项、现存承诺与必要过渡条件。

**例。** 预约产品优先支持查询和取消时，可以暂缓跨园区推荐；若旧用户原已可取消，则不能以首版范围调整为由让他们失去已承诺能力。参见 [Scrum Guide](https://scrumguides.org/scrum-guide.html) 的产品目标和待办事项管理原则。

<details id="aws-p02" data-group="A">
<summary>跨阶段查阅　·　范围与演进取舍</summary>

- **发现**　[产品愿景](../topics/roles/discover.md#aws-l120)、[战略契合说明](../topics/roles/discover.md#aws-l137)
- **定义**　[签署生效的产品章程](../topics/roles/define.md#aws-l168)、[产品路线图](../topics/roles/define.md#aws-l170)、[最小可行产品范围](../topics/roles/define.md#aws-l172)、[章程草案](../topics/roles/define.md#aws-l195)
- **设计**　[设计与商业价值的一致性复核](../topics/roles/design.md#aws-l243)、[范围与预算确认或变更请求](../topics/roles/design.md#aws-l245)
- **计划**　[项目组合优先次序决定](../topics/roles/plan.md#aws-l320)、[已排序待办事项](../topics/roles/plan.md#aws-l325)、[可承接的交付工作项](../topics/roles/plan.md#aws-l326)
- **实现**　[范围变更决定](../topics/roles/build.md#aws-l394)
- **迭代**　[修订后的产品路线图](../topics/roles/iterate.md#aws-l687)、[弃用与退出计划](../topics/roles/iterate.md#aws-l703)

</details>

### 03　投入与商业可行性评估 {#practice-03}

**目的与适用。** 判断产品机会或某项重大改变是否值得投入。对研发投入、商业模式变化、外部服务采用、规模扩大或继续经营的决定尤其有价值。

**工作方式与结果。** 比较继续现状、自建、采购、分期投入等选项，识别初期与长期成本、用户价值、预期收益、关键假设及不确定性。根据实际使用人数和运行成本变化重估。产出投资建议、取舍理由、必要条件及待承担风险，供有预算或经营权限的主体决定。内部非商业产品也可以评价节省时间、减少错误及机会成本，而非硬套收入指标。

**例。** 自建会议室调度系统与采用现成服务，需要比较组织制度适配、数据交换、长期维护成本以及预期减少冲突的收益。[GOV.UK 服务收益度量](https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits)提供成本和收益研究的参照。

<details id="aws-p03" data-group="A">
<summary>跨阶段查阅　·　投入与商业可行性评估</summary>

投资回报模型直接支持方案比较。成交与失单分析能帮助解释收益假设发生了什么变化，投资决定仍由有权方作出。

- **发现**　[商业论证](../topics/roles/discover.md#aws-l122)、[可行性初评](../topics/roles/discover.md#aws-l124)、[市场分析报告](../topics/roles/discover.md#aws-l125)、[机会规模估算](../topics/roles/discover.md#aws-l127)、[投资回报模型](../topics/roles/discover.md#aws-l128)、[竞争格局报告](../topics/roles/discover.md#aws-l130)、[定价基准报告](../topics/roles/discover.md#aws-l131)、[投资回报的技术成本依据](../topics/roles/discover.md#aws-l132)、[获批预算与投入承诺](../topics/roles/discover.md#aws-l138)
- **定义**　[获批的投入理由](../topics/roles/define.md#aws-l167)、[商业模式决定](../topics/roles/define.md#aws-l169)
- **设计**　[更新后的投资回报模型](../topics/roles/design.md#aws-l271)
- **实现**　[商业论证复核或重估](../topics/roles/build.md#aws-l395)、[预算消耗报告](../topics/roles/build.md#aws-l426)
- **运行**　[收入报告](../topics/roles/operate.md#aws-l606)、[毛利、获客成本与客户终身价值](../topics/roles/operate.md#aws-l607)、[成交与失单分析](../topics/roles/operate.md#aws-l625)
- **迭代**　[产品组合投资决定](../topics/roles/iterate.md#aws-l684)、[与商业论证对照的盈利评估](../topics/roles/iterate.md#aws-l685)、[修订后的商业论证](../topics/roles/iterate.md#aws-l710)、[重估预测的决定](../topics/roles/iterate.md#aws-l711)

</details>

### 04　效果假设与度量 {#practice-04}

**目的与适用。** 了解产品是否产生预期价值，为继续、调整或停止投入提供依据。从 Discover 建立成功假设，在 Define 确定判据，Launch 后持续评价。

**工作方式与结果。** 先定义目标人群、比较基线、观察期限、事件含义、统计分母以及成功和失败的判据；设计可获得的数据，结合用户研究解释原因。随人群、入口或使用条件变化校准比较口径。产出效果假设、指标定义、测量计划、实际结果和限制，使计划、实现、运营能够采用同一业务含义。

**例。** 20 人有预约需求，15 人完成自助、1 人转求助、4 人直接找管理员。进入网页的 16 人中有 15 人完成自助，自助完成率为 93.75%。若考察全部有预约需求的人，自助办成的比例为 15/20，即 75%。估算自助服务能减少多少人工工作时，还要了解转求助者和直接找管理员的人分别需要多少帮助。[GOV.UK 如何设定服务绩效指标](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service)强调指标应与用户研究共同使用。

<details id="aws-p04" data-group="A">
<summary>跨阶段查阅　·　效果假设与度量</summary>

- **发现**　[预期结果假设](../topics/roles/discover.md#aws-l121)
- **定义**　[关键绩效指标定义](../topics/roles/define.md#aws-l171)
- **设计**　[设计与商业价值的一致性复核](../topics/roles/design.md#aws-l243)
- **计划**　[遥测计划](../topics/roles/plan.md#aws-l328)、[收益实现计划](../topics/roles/plan.md#aws-l345)、[收益计划获批](../topics/roles/plan.md#aws-l346)
- **实现**　[已接入观测的代码](../topics/roles/build.md#aws-l408)、[假设与收益跟踪记录](../topics/roles/build.md#aws-l414)
- **验证**　[收益衡量就绪报告](../topics/roles/verify.md#aws-l494)、[经验证的关键指标遥测](../topics/roles/verify.md#aws-l495)
- **开放**　[发布前指标基线](../topics/roles/launch.md#aws-l549)、[发布关键指标实时看板](../topics/roles/launch.md#aws-l562)、[关键指标数据管道](../topics/roles/launch.md#aws-l563)
- **运行**　[业务表现报告](../topics/roles/operate.md#aws-l631)、[持续收益跟踪](../topics/roles/operate.md#aws-l633)
- **迭代**　[收益兑现报告](../topics/roles/iterate.md#aws-l686)、[收益评审安排](../topics/roles/iterate.md#aws-l694)、[关键指标表现报告](../topics/roles/iterate.md#aws-l695)、[功能采用指标](../topics/roles/iterate.md#aws-l696)、[实验结果](../topics/roles/iterate.md#aws-l697)、[收益缺口分析](../topics/roles/iterate.md#aws-l709)

</details>

## B　业务、需求与体验 {#practices-b}

团队明确产品承担的义务，让各专业对同一使用过程形成一致理解。参见 [产品模型](./product.md#product) 和 [需求与规格](./requirements.md#requirements)。

### 05　领域与业务规则建模 {#practice-05}

**目的与适用。** 澄清业务对象、状态、事件及决策权，使需求、架构、实现和测试对同一业务事实形成一致理解。业务规则存在组合关系、历史变更、并发请求或多个有权主体时，这项实践尤为重要。

**工作方式与结果。** 提取核心概念及其身份、属性、关系、状态转换和约束；比较正常、边界和反例，识别谁可以使某项事实成立。形成领域模型、术语、状态与业务规则及尚未决定的事项，明确这些知识如何进入产品需求、交互和数据设计。

**例。** “已受理取消”“取消成功”“取消失败”是不同状态。若外部服务才有权取消，网页收到受理响应不能使原预约自动失效。参见 [SWEBOK 软件需求知识领域](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics)。

<details id="aws-p05" data-group="B">
<summary>跨阶段查阅　·　领域与业务规则建模</summary>

- **定义**　[业务流程模型](../topics/roles/define.md#aws-l179)、[系统与流程映射](../topics/roles/define.md#aws-l180)、[能力差距分析](../topics/roles/define.md#aws-l182)、[支持流程模型](../topics/roles/define.md#aws-l193)
- **设计**　[业务规则目录](../topics/roles/design.md#aws-l270)

</details>

### 06　需求澄清与基线维护 {#practice-06}

**目的与适用。** 将产品目标、相关方需要、质量要求、业务规则和约束组织为可使用的现行规格，并应对需求演进。在 Define、Design 和后续变化中持续采用。

**工作方式与结果。** 追溯每项关键要求的来源、适用范围、明确程度与相互依赖，比较用途和例外；用情境、规则或其他适合的表达消除歧义。接受变更时辨认当前规格、历史批准基线、候选改变及影响，按授权重新建立有效要求。形成可追溯的需求规格、有效基线、变更及未决问题，供设计与验证依赖。

**例。** 用户说预约应当“随时可取消”，须明确是随时可提出申请，还是随时都会取消成功；对活动开始后、外部审批已锁定的情况需分别说明权益。[SFIA Requirements definition and management](https://sfia-online.org/en/sfia-9/skills/requirements-definition-and-management)提供全生命周期需求治理的专业能力参照。

<details id="aws-p06" data-group="B">
<summary>跨阶段查阅　·　需求澄清与基线维护</summary>

- **定义**　[需求文档](../topics/roles/define.md#aws-l173)、[获准采用的需求](../topics/roles/define.md#aws-l174)、[可测试的接受条件](../topics/roles/define.md#aws-l175)、[需求追溯矩阵](../topics/roles/define.md#aws-l177)、[变更影响分析](../topics/roles/define.md#aws-l181)、[非功能需求文档](../topics/roles/define.md#aws-l184)、[测试与需求覆盖关系](../topics/roles/define.md#aws-l192)、[受影响群体清单](../topics/roles/define.md#aws-l194)、[相关方研讨结果](../topics/roles/define.md#aws-l196)、[跨专业需求确认](../topics/roles/define.md#aws-l199)
- **设计**　[设计对需求的覆盖核对](../topics/roles/design.md#aws-l267)、[更新后的需求追溯矩阵](../topics/roles/design.md#aws-l268)、[业务规则目录](../topics/roles/design.md#aws-l270)
- **计划**　[可承接的交付工作项](../topics/roles/plan.md#aws-l326)
- **实现**　[澄清后的需求](../topics/roles/build.md#aws-l412)、[变更影响报告](../topics/roles/build.md#aws-l413)、[需求问题记录](../topics/roles/build.md#aws-l415)、[变更决策材料](../topics/roles/build.md#aws-l423)

</details>

### 07　交互设计与可用性研究 {#practice-07}

**目的与适用。** 使用户在真实情境中能够理解产品状态、采取合适行动并完成预期任务。既用于初期探索和方案设计，也用于上线后改进。

**工作方式与结果。** 按用户目标、业务规则和真实路径设计交互，安排可表达关键问题的原型及研究任务；观察用户选择、理解、错误与恢复行为，修正设计。形成交互路径、信息结构、正常与异常状态、原型及研究发现，支持需求取舍与实现。原型的保真度服务于当前要研究的问题，不必自然扩展为正式系统。

**例。** 设计取消弹窗时，研究重点是用户能否理解“取消申请已提交”及接下来如何查询结果。可先用设计原型验证提示逻辑，再根据实际接口约束完成实现。[GOV.UK 可用性研究](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service)可供参考。

<details id="aws-p07" data-group="B">
<summary>跨阶段查阅　·　交互设计与可用性研究</summary>

- **发现**　[用户画像](../topics/roles/discover.md#aws-l129)
- **设计**　[用户旅程图与服务蓝图](../topics/roles/design.md#aws-l258)、[信息架构规格](../topics/roles/design.md#aws-l259)、[交互与界面设计规格](../topics/roles/design.md#aws-l260)、[视觉设计稿](../topics/roles/design.md#aws-l261)、[交互原型](../topics/roles/design.md#aws-l262)、[可用性研究发现](../topics/roles/design.md#aws-l263)、[获准的体验设计成果](../topics/roles/design.md#aws-l265)、[供实施使用的设计资料](../topics/roles/design.md#aws-l266)
- **验证**　[界面视觉质量报告](../topics/roles/verify.md#aws-l477)

</details>

### 08　可访问性设计与评价 {#practice-08}

**目的与适用。** 使具有不同身体条件、输入方式和辅助技术的用户在适用范围内能够使用产品，而不因设计或实现产生障碍。Web 产品应结合用户需要与适用准则确定覆盖。

**工作方式与结果。** 根据目标用户、适用标准和约定级别，在设计与实现中落实键盘操作、焦点、颜色对比、可识别名称、状态反馈等要求。采用自动检查和具有明确判据的人工评价，覆盖完整使用路径而非孤立组件。形成已评价范围、问题及改进措施和符合性意见。

**例。** 按 [WCAG 2.2 成功标准 4.1.3](https://www.w3.org/TR/WCAG22/#status-messages) 的适用条件，让辅助技术能够获知预约状态消息；读屏正确播报一个业务错误的“已取消”仍不满足真实业务义务，可访问性与业务正确性需要各自成立。

<details id="aws-p08" data-group="B">
<summary>跨阶段查阅　·　可访问性设计与评价</summary>

- **设计**　[交互与界面设计规格](../topics/roles/design.md#aws-l260)、[无障碍设计报告](../topics/roles/design.md#aws-l264)、[与设计对应的测试设计](../topics/roles/design.md#aws-l272)
- **验证**　[无障碍审查报告](../topics/roles/verify.md#aws-l486)

</details>

## C　技术方案与风险 {#practices-c}

方案设计要说明系统怎样满足约定，哪些因素可能使方案失效。设计人员把质量要求和风险控制措施落实到系统结构与运行安排中。参见 [系统架构与设计取舍](./architecture.md#architecture)。

### 09　架构取舍与演进 {#practice-09}

**目的与适用。** 在产品能力、质量目标、系统边界和现实约束下形成适用的技术结构。新产品、重大技术变化、质量问题或外部条件改变时应重开该判断。

**工作方式与结果。** 识别主要质量属性、外部接口和部署环境；形成可比较方案，分析风险、性能、维护成本和可演进性，明确假设。用适当模型、必要的技术试验及决定记录表达选择、理由与重议条件，同时说明局部调整是否改变产品义务。产出可解释、可实施、可持续维护的架构依据。

**例。** 预约服务以同步调用还是异步任务处理，需要考虑外部资源响应、等待超时与用户状态反馈；架构选择必须与可接受的等待和业务完成语义相容，而不是先选某个队列框架。[arc42](https://arc42.org/overview)提供组织架构文档的参考。

<details id="aws-p09" data-group="C">
<summary>跨阶段查阅　·　架构取舍与演进</summary>

- **发现**　[可行性初评](../topics/roles/discover.md#aws-l124)
- **定义**　[解决方案建议](../topics/roles/define.md#aws-l178)、[技术可行性结论](../topics/roles/define.md#aws-l183)、[非功能需求文档](../topics/roles/define.md#aws-l184)、[依赖清单](../topics/roles/define.md#aws-l185)
- **设计**　[自研、采购、合作或复用决定](../topics/roles/design.md#aws-l242)、[管理层对架构的批准](../topics/roles/design.md#aws-l244)、[技术选项评估](../topics/roles/design.md#aws-l249)、[架构文档](../topics/roles/design.md#aws-l250)、[架构决策日志](../topics/roles/design.md#aws-l251)、[设计评议决策日志](../topics/roles/design.md#aws-l276)
- **计划**　[技术支撑待办事项](../topics/roles/plan.md#aws-l327)
- **实现**　[架构进展报告](../topics/roles/build.md#aws-l416)、[技术阻碍得到解决](../topics/roles/build.md#aws-l417)、[技术影响分析](../topics/roles/build.md#aws-l418)、[设计指导讨论记录](../topics/roles/build.md#aws-l419)、[架构符合性发现](../topics/roles/build.md#aws-l420)、[已更新的架构决定记录](../topics/roles/build.md#aws-l421)
- **验证**　[架构验证报告](../topics/roles/verify.md#aws-l496)、[架构风险报告](../topics/roles/verify.md#aws-l497)
- **运行**　[架构健康报告](../topics/roles/operate.md#aws-l636)、[扩展准备评估](../topics/roles/operate.md#aws-l637)、[架构调整记录](../topics/roles/operate.md#aws-l638)
- **迭代**　[修订后的架构路线图](../topics/roles/iterate.md#aws-l688)、[技术更新与迁移计划](../topics/roles/iterate.md#aws-l689)、[技术债优先清单](../topics/roles/iterate.md#aws-l702)

</details>

### 10　接口、数据与版本兼容性核验 {#practice-10}

**目的与适用。** 保护约定支持范围内的旧客户端、历史数据和外部系统，使不同版本的联合使用仍能兑现业务承诺。尤其适用于版本并存、协议变化、迁移和回退。

**工作方式与结果。** 从有效支持承诺列出客户端、服务端、数据、配置和外部依赖允许的组合；比较契约与业务语义，设计正反例和迁移路径，调查真实使用分布。对具有风险的组合取得足够行为证据，分清已经符合、不符合、尚未知和已排除可达性的组合。形成支持矩阵、兼容性意见、影响范围及治理安排。

**例。** 旧网页把成功响应理解为设施方已确认预约，组织者可以据此前往。提交预约申请时，新服务返回的 HTTP 202 仅表示请求已被受理、尚未处理完成。若旧网页仍可调用新服务，即使最新网页工作正常，旧网页也可能把未确认的申请误报为已确认，因而需维持旧接口、提供适当转换或采用有依据的隔离路径。[RFC 9110 §15.3.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3)说明 HTTP 202 的受理语义。另见[兼容承诺与实践组合](./engineering.md#practice-selection)及[本章末的专业实践组合](#practice-composition)。

<details id="aws-p10" data-group="C">
<summary>跨阶段查阅　·　接口、数据与版本兼容性核验</summary>

- **定义**　[依赖清单](../topics/roles/define.md#aws-l185)
- **设计**　[系统集成关系图](../topics/roles/design.md#aws-l252)、[数据模型](../topics/roles/design.md#aws-l253)、[接口规格](../topics/roles/design.md#aws-l254)、[与设计对应的测试设计](../topics/roles/design.md#aws-l272)
- **计划**　[测试计划](../topics/roles/plan.md#aws-l339)
- **实现**　[功能代码](../topics/roles/build.md#aws-l404)、[集成测试结果](../topics/roles/build.md#aws-l411)
- **验证**　[迁移手册演练结果](../topics/roles/verify.md#aws-l480)、[回归测试结果](../topics/roles/verify.md#aws-l487)
- **开放**　[回退安全性确认](../topics/roles/launch.md#aws-l542)

</details>

### 11　安全设计与持续防护 {#practice-11}

**目的与适用。** 面对产品、数据及运行环境的威胁，维持用户和组织所依赖的信息、系统与操作安全。随着功能、权限、外部依赖和攻击面变化，需持续采用。

**工作方式与结果。** 确认资产、信任边界、威胁和潜在影响；对需求与设计落实权限、身份、输入处理、数据保护及其他适用控制，将依赖更新和漏洞响应纳入日常工程工作。在实现、发布和运行中获得适用的控制依据，处置已知偏差及新风险。产出威胁模型、安全设计、控制范围、核查意见和风险处置安排。

**例。** 仅管理员可分配会议室权限。接口应根据获准身份及资源授权判断，而不能只在网页隐藏按钮。需要根据真实访问路径检查控制是否成立。[NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)提供可融入开发过程的安全实践参照。

<details id="aws-p11" data-group="C">
<summary>跨阶段查阅　·　安全设计与持续防护</summary>

- **定义**　[安全控制要求](../topics/roles/define.md#aws-l187)、[控制与测试覆盖关系](../topics/roles/define.md#aws-l188)
- **设计**　[威胁模型](../topics/roles/design.md#aws-l255)、[获准采用的安全模式](../topics/roles/design.md#aws-l256)
- **计划**　[安全测试计划](../topics/roles/plan.md#aws-l340)、[流水线安全控制](../topics/roles/plan.md#aws-l341)
- **实现**　[漏洞扫描报告](../topics/roles/build.md#aws-l400)、[漏洞处置清单](../topics/roles/build.md#aws-l401)
- **验证**　[安全测试报告](../topics/roles/verify.md#aws-l478)
- **运行**　[依赖项补丁落实情况](../topics/roles/operate.md#aws-l616)、[安全监控告警](../topics/roles/operate.md#aws-l617)、[安全事件复盘](../topics/roles/operate.md#aws-l618)、[访问权限复核结果](../topics/roles/operate.md#aws-l620)
- **迭代**　[安全状况报告](../topics/roles/iterate.md#aws-l690)

</details>

### 12　隐私与合规评价 {#practice-12}

**目的与适用。** 确认数据处理对个人造成的影响、业务需要与适用义务，确保产品在授权的资料、处理方式和组织约束下运行。涉及个人数据、外部共享、跨地域处理、监管或合同要求时尤其需要。

**工作方式与结果。** 记录数据来源、用途、流转、访问、保存和删除安排，识别用户及其他相关方可能受到的影响。由适当专业人员确定具体法律、合同与组织政策的适用条件，将必要的控制措施写入产品要求和工程方案；根据范围出具隐私影响、合规性意见、证据缺口和待有权决策事项。

**例。** 管理员为了安排场地需要知道人数和时间，但未必需要所有参加者完整个人资料。团队根据用途判断数据最小化及访问限制。[NIST Privacy Framework 1.1](https://csrc.nist.gov/pubs/cswp/40/nist-privacy-framework-11/final)提供自愿性隐私风险管理框架，不代替适用法律判断。

<details id="aws-p12" data-group="C">
<summary>跨阶段查阅　·　隐私与合规评价</summary>

- **发现**　[初步监管风险提示](../topics/roles/discover.md#aws-l133)、[数据敏感性初判](../topics/roles/discover.md#aws-l134)
- **定义**　[数据清单与分级](../topics/roles/define.md#aws-l176)、[适用法规清单](../topics/roles/define.md#aws-l186)、[隐私影响评估](../topics/roles/define.md#aws-l189)、[确认数据分类](../topics/roles/define.md#aws-l190)
- **设计**　[设计安全与合规批准](../topics/roles/design.md#aws-l257)
- **计划**　[合规证据采集计划](../topics/roles/plan.md#aws-l342)
- **验证**　[合规放行或暂缓决定](../topics/roles/verify.md#aws-l483)
- **开放**　[法律许可](../topics/roles/launch.md#aws-l548)
- **运行**　[审计证据](../topics/roles/operate.md#aws-l615)、[审计报告或鉴证意见](../topics/roles/operate.md#aws-l619)
- **迭代**　[法规变化影响分析](../topics/roles/iterate.md#aws-l691)

</details>

### 13　外部依赖与供方评价 {#practice-13}

**目的与适用。** 明确产品能力依赖哪些第三方服务、组件、接口和供方保证，并处理这些条件可能变化、失效或退出的影响。采用支付、存储、身份、通信、业务数据等外部服务时适用。

**工作方式与结果。** 建立依赖范围、服务条款和外部承诺，研究成本、性能、安全、数据权利、可迁移性与替代方案；比较宣称能力和真实试用证据，定义外部故障时的业务处理、支持及退出方案。形成依赖清单、技术与供方适用意见、已知风险、待定合同及运行安排。

**例。** 如果真实会议室由外部资源服务分配，接口是否返回最终有权结果直接决定产品如何反馈；供方改变查询能力后，原自动取消承诺可能需要重新研究。参见 [AWS AI-PDLC Design](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design) 的依赖与风险覆盖。

<details id="aws-p13" data-group="C">
<summary>跨阶段查阅　·　外部依赖与供方评价</summary>

- **定义**　[依赖清单](../topics/roles/define.md#aws-l185)
- **设计**　[自研、采购、合作或复用决定](../topics/roles/design.md#aws-l242)、[供应商合作协议](../topics/roles/design.md#aws-l247)、[供应商评估表](../topics/roles/design.md#aws-l269)、[供应商风险评估](../topics/roles/design.md#aws-l273)、[供应商选型过程记录](../topics/roles/design.md#aws-l275)
- **实现**　[供应商交付管理记录](../topics/roles/build.md#aws-l427)

</details>

## D　实现与产品配置 {#practices-d}

开发团队交出可用增量时，还要能辨认实现、评议、测试和部署各自针对的版本与配置。

### 14　增量实现与集成 {#practice-14}

**目的与适用。** 在明确产品承诺和工程设计的前提下，逐步形成可运行的变化，并发现跨组件、跨服务的集成问题。新能力、缺陷修复、迭代和兼容迁移均可采用。

**工作方式与结果。** 根据价值、完整共同结果和依赖安排合适增量，明确必要实现及影响范围；频繁集成，保持组件和运行环境共同成立，用适当构建、自动测试与调试支持持续推进。形成具体版本的可运行增量、集成事实以及需要继续解决的限制。

**例。** 预约取消的完整增量不是一个取消按钮，而要包含可用请求、反馈、业务状态更新和必要的异常处理。界面可点击但后端仍无相应能力时，仅能报告局部进展。[Martin Fowler：Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html)说明频繁集成及自动构建用于提前发现集成错误。

<details id="aws-p14" data-group="D">
<summary>跨阶段查阅　·　增量实现与集成</summary>

- **计划**　[可运行的持续集成与交付流水线](../topics/roles/plan.md#aws-l331)
- **实现**　[最小可行产品](../topics/roles/build.md#aws-l402)、[已实现工作项](../topics/roles/build.md#aws-l403)、[功能代码](../topics/roles/build.md#aws-l404)、[已合入主干的代码](../topics/roles/build.md#aws-l406)、[已接入观测的代码](../topics/roles/build.md#aws-l408)、[集成测试结果](../topics/roles/build.md#aws-l411)、[技术阻碍得到解决](../topics/roles/build.md#aws-l417)
- **迭代**　[已发布的应用补丁版本](../topics/roles/iterate.md#aws-l704)

</details>

### 15　同行评审与实现质量控制 {#practice-15}

**目的与适用。** 降低实现偏离专业要求、引入难以维护问题或忽略关键风险的概率，为技术取舍与持续维护提供专业意见。具体范围取决于变更性质及适用规范。

**工作方式与结果。** 先识别实际实现对象、现行规格、设计与适用质量要求，然后由具备相应能力的同行针对变化、依赖、正常和异常行为形成意见。对争议和问题给出理由及处置，修订后辨认哪些结论仍可沿用；约定需要独立意见时，保持独立判断条件。产出评审意见、实质修改、剩余问题和专业结论。

**例。** 一次 PR 更改异步状态字段，评审除关注代码质量，还需辨别旧客户端是否仍会误报；若变更改变的已是产品承诺，须回到有权决定而非仅在 PR 内按实现便利取舍。参见 SWEBOK 软件质量、技术评审与过程知识领域。

<details id="aws-p15" data-group="D">
<summary>跨阶段查阅　·　同行评审与实现质量控制</summary>

- **计划**　[变更记录评议办法](../topics/roles/plan.md#aws-l351)
- **实现**　[已评议代码](../topics/roles/build.md#aws-l405)、[已合入主干的代码](../topics/roles/build.md#aws-l406)、[代码规范与静态分析报告](../topics/roles/build.md#aws-l407)、[架构符合性发现](../topics/roles/build.md#aws-l420)、[经过评议的变更记录](../topics/roles/build.md#aws-l428)

</details>

### 16　软件配置与变更控制 {#practice-16}

**目的与适用。** 使需求、设计、实现、构建、配置和发布等对象在持续变化中仍可辨认，维护真实成果、评议及证据的对应关系。尤其重要于多人并行、版本兼容或需要接续维护的产品。

**工作方式与结果。** 先确定需要控制的对象和当前有效的依据。将需求与设计、代码改动、评议与批准、构建输入与配置、实际部署的制品和环境关联起来。团队依据配置标识、变更记录和基线，能查清判断依据是哪一版、测试过什么、线上运行的又是什么。记录保存在产品约定的位置，可以分布在不同载体中。

**例。** PR 审阅的是 commit A，但最终构建来自后来加入修改的 commit B；应区分原意见仍覆盖的范围及新增内容需要的专业判断。参见 [SWEBOK 软件配置管理](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics)。

<details id="aws-p16" data-group="D">
<summary>跨阶段查阅　·　软件配置与变更控制</summary>

- **定义**　[需求追溯矩阵](../topics/roles/define.md#aws-l177)
- **设计**　[更新后的需求追溯矩阵](../topics/roles/design.md#aws-l268)
- **计划**　[功能开关计划](../topics/roles/plan.md#aws-l329)、[已配置可用的环境](../topics/roles/plan.md#aws-l330)、[可运行的持续集成与交付流水线](../topics/roles/plan.md#aws-l331)、[变更记录评议办法](../topics/roles/plan.md#aws-l351)
- **实现**　[范围变更决定](../topics/roles/build.md#aws-l394)、[已合入主干的代码](../topics/roles/build.md#aws-l406)、[集成测试结果](../topics/roles/build.md#aws-l411)、[变更影响报告](../topics/roles/build.md#aws-l413)、[变更决策材料](../topics/roles/build.md#aws-l423)、[经过评议的变更记录](../topics/roles/build.md#aws-l428)
- **验证**　[回归测试结果](../topics/roles/verify.md#aws-l487)、[经确认的预发布环境](../topics/roles/verify.md#aws-l488)、[稳定的构建部署流水线](../topics/roles/verify.md#aws-l489)
- **开放**　[生产部署记录](../topics/roles/launch.md#aws-l551)
- **运行**　[依赖项补丁落实情况](../topics/roles/operate.md#aws-l616)
- **迭代**　[已发布的应用补丁版本](../topics/roles/iterate.md#aws-l704)

</details>

## E　验证、接收与开放 {#practices-e}

产品开放取决于专业结论、接受条件和实际授权。验证和接收依据来自前期产品定义、技术设计和风险处理；它们不能代替此前尚未完成的工作。

### 17　基于风险的验证与回归防护 {#practice-17}

**目的与适用。** 对产品候选提供可解释的符合性和质量判断，同时保护仍适用的历史行为。风险识别从上游开始，设计测试条件、选择适当方法，并在实际实现及后续版本持续采用。

**工作方式与结果。** 根据产品承诺、业务风险、使用情境和技术失效方式选择覆盖；适当使用等价类、边界、状态转换、探索性测试和自动回归。取得确切受检版本、配置、输入、观察点与结果，说明未覆盖范围；将现场新发现的失效情形和重要回归风险纳入后续测试。产出测试设计、实际结果、风险与专业意见。若适用约定要求完整回归，风险分析只能合理调整重点，不能自行取消强制范围。

**例。** 在预约取消场景，同时观察首次提示、后续变化和业务最终状态，核认请求属于同一对象；只查最后界面可能错过先误报后更正的风险。[ISTQB CTFL 4.0.1 第4章、第5.2节](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)提供测试技术与风险测试参照。

<details id="aws-p17" data-group="E">
<summary>跨阶段查阅　·　基于风险的验证与回归防护</summary>

- **定义**　[可测试的接受条件](../topics/roles/define.md#aws-l175)、[非功能需求文档](../topics/roles/define.md#aws-l184)、[控制与测试覆盖关系](../topics/roles/define.md#aws-l188)、[测试与需求覆盖关系](../topics/roles/define.md#aws-l192)
- **设计**　[与设计对应的测试设计](../topics/roles/design.md#aws-l272)
- **计划**　[测试计划](../topics/roles/plan.md#aws-l339)、[安全测试计划](../topics/roles/plan.md#aws-l340)
- **实现**　[自动化测试套件](../topics/roles/build.md#aws-l410)、[集成测试结果](../topics/roles/build.md#aws-l411)
- **验证**　[界面视觉质量报告](../topics/roles/verify.md#aws-l477)、[韧性测试结果](../topics/roles/verify.md#aws-l479)、[性能测试报告](../topics/roles/verify.md#aws-l485)、[无障碍审查报告](../topics/roles/verify.md#aws-l486)、[回归测试结果](../topics/roles/verify.md#aws-l487)、[已分类处置的用户验收缺陷](../topics/roles/verify.md#aws-l493)、[验证执行计划](../topics/roles/verify.md#aws-l498)、[缺陷状态与分类处置安排](../topics/roles/verify.md#aws-l500)
- **开放**　[生产环境验证](../topics/roles/launch.md#aws-l552)
- **迭代**　[缺陷优先清单](../topics/roles/iterate.md#aws-l701)、[缺陷报告](../topics/roles/iterate.md#aws-l705)

</details>

### 18　用户评价与成果接收 {#practice-18}

**目的与适用。** 由适当接收者判断实际成果是否满足规定用途，使产品价值、专业成果及后续工作依赖建立在真实结果上。适用于原型的学习目的、需求或设计接受、版本交付、用户试用与服务接续。

**工作方式与结果。** 指定评价对象、用途、用户群体、条件、已定标准和有权接收方；针对实际成果观察使用、意见及限制，必要时区分专业质量评价、用户可用性评价与有权接受决定。形成接收、拒绝、附条件意见、其实际范围及后续责任。接收某一成果与具备下一活动所需全部条件可以是不同事实。

**例。** 测试团队取得约定版本的制品和说明，可以完成该成果的接收；若联调环境仍未开放，联调工作仍须等待。是否已经可以转入下一项工作，要看此次接收的实际约定。[AWS AI-PDLC Verify](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify)提供专业成果参照。

<details id="aws-p18" data-group="E">
<summary>跨阶段查阅　·　用户评价与成果接收</summary>

- **定义**　[可测试的接受条件](../topics/roles/define.md#aws-l175)、[跨专业需求确认](../topics/roles/define.md#aws-l199)
- **设计**　[获准的体验设计成果](../topics/roles/design.md#aws-l265)
- **实现**　[增量接受决定](../topics/roles/build.md#aws-l398)
- **验证**　[用户验收或试用签认](../topics/roles/verify.md#aws-l484)、[用户验收组织与结果](../topics/roles/verify.md#aws-l491)、[已招募的用户验收群体](../topics/roles/verify.md#aws-l492)、[已分类处置的用户验收缺陷](../topics/roles/verify.md#aws-l493)

</details>

### 19　发布准备与受控开放 {#practice-19}

**目的与适用。** 使获准的候选在实际支持范围中进入用户可以使用的环境，并具备必要风险控制、恢复与后续服务条件。适用于产品首次及增量发布、分阶段开放或退出旧版本。

**工作方式与结果。** 综合候选版本、验证意见、目标配置、依赖、用户范围、剩余风险、运行责任与恢复条件，形成开放建议和适用决定；在授权范围实施并关注实际发布对象、用户可用性和新问题。根据风险与条件选择合理发布方式，如受控试用、渐进发布、完整切换及适当回退方法。产出发布依据、实际开放范围、版本与配置信息、恢复和遗留责任安排。

**例。** 将新版预约功能先开放给一个园区时，必须能够辨认实际受影响人群并限制未获准范围，出现关键冲突后应按事先安排处置。[Google SRE Workbook：Canarying Releases](https://sre.google/workbook/canarying-releases/)提供渐进发布的风险控制思路，但并非所有产品均需使用同一发布技术。

<details id="aws-p19" data-group="E">
<summary>跨阶段查阅　·　发布准备与受控开放</summary>

- **计划**　[功能开关计划](../topics/roles/plan.md#aws-l329)、[部署操作手册](../topics/roles/plan.md#aws-l344)
- **验证**　[面向开放的综合就绪评估](../topics/roles/verify.md#aws-l472)、[首批开放人群获批](../topics/roles/verify.md#aws-l473)、[开放日期承诺](../topics/roles/verify.md#aws-l474)、[已知问题与风险接受决定](../topics/roles/verify.md#aws-l475)、[迁移手册演练结果](../topics/roles/verify.md#aws-l480)、[生产就绪评议签认](../topics/roles/verify.md#aws-l481)、[功能就绪评估](../topics/roles/verify.md#aws-l482)、[经确认的预发布环境](../topics/roles/verify.md#aws-l488)、[稳定的构建部署流水线](../topics/roles/verify.md#aws-l489)、[开放准备进展材料](../topics/roles/verify.md#aws-l499)
- **开放**　[发布当天的实时状态](../topics/roles/launch.md#aws-l538)、[继续或回退决定](../topics/roles/launch.md#aws-l539)、[回退安全性确认](../topics/roles/launch.md#aws-l542)、[发布期间的架构信号](../topics/roles/launch.md#aws-l543)、[发布现场执行安排](../topics/roles/launch.md#aws-l544)、[开放决策材料](../topics/roles/launch.md#aws-l546)、[是否开放的决定](../topics/roles/launch.md#aws-l547)、[生产部署记录](../topics/roles/launch.md#aws-l551)、[生产环境验证](../topics/roles/launch.md#aws-l552)、[发布窗口趋于稳定](../topics/roles/launch.md#aws-l553)
- **运行**　[常态运行交接](../topics/roles/operate.md#aws-l639)
- **迭代**　[弃用与退出计划](../topics/roles/iterate.md#aws-l703)、[已发布的应用补丁版本](../topics/roles/iterate.md#aws-l704)

</details>

## F　运行与服务支持 {#practices-f}

运行团队持续观察产品履约情况，发现偏差后及时处置，并把现场证据交给能改变产品的专业人员。

### 20　运行观测与可靠性保障 {#practice-20}

**目的与适用。** 了解实际服务是否可用、准确和稳定，形成及时发现偏差及判断恢复的资料。需要持续服务或实际业务结果的产品均应根据风险采取适当观测。

**工作方式与结果。** 将重要服务承诺转化为反映真实体验的信号，设计必要日志、度量、追踪和告警方式；确定服务指标、时间窗口、可接受水平以及信号的可信边界，关注容量和依赖。产出服务状态、实际影响、告警与恢复所需依据。服务指标应尽可能与用户体验及实际业务事实对应。

**例。** 预约接口返回率正常，并不代表预约成功率正常；应结合实际预约结果、等待时间和用户错误反馈分析。[Google SRE Workbook：Monitoring](https://sre.google/workbook/monitoring/)和服务级目标相关章节提供基础方法。

<details id="aws-p20" data-group="F">
<summary>跨阶段查阅　·　运行观测与可靠性保障</summary>

- **定义**　[非功能需求文档](../topics/roles/define.md#aws-l184)
- **计划**　[遥测计划](../topics/roles/plan.md#aws-l328)、[服务水平目标](../topics/roles/plan.md#aws-l332)
- **实现**　[已接入观测的代码](../topics/roles/build.md#aws-l408)
- **验证**　[韧性测试结果](../topics/roles/verify.md#aws-l479)、[生产就绪评议签认](../topics/roles/verify.md#aws-l481)、[性能测试报告](../topics/roles/verify.md#aws-l485)、[经验证的关键指标遥测](../topics/roles/verify.md#aws-l495)
- **开放**　[发布期间的架构信号](../topics/roles/launch.md#aws-l543)、[发布前指标基线](../topics/roles/launch.md#aws-l549)、[生产环境验证](../topics/roles/launch.md#aws-l552)、[发布窗口趋于稳定](../topics/roles/launch.md#aws-l553)、[发布关键指标实时看板](../topics/roles/launch.md#aws-l562)、[关键指标数据管道](../topics/roles/launch.md#aws-l563)
- **运行**　[运行表现评审](../topics/roles/operate.md#aws-l604)、[监控看板与告警](../topics/roles/operate.md#aws-l608)、[灾难恢复测试结果](../topics/roles/operate.md#aws-l612)、[成本与容量报告](../topics/roles/operate.md#aws-l613)、[扩展准备评估](../topics/roles/operate.md#aws-l637)、[常态运行交接](../topics/roles/operate.md#aws-l639)

</details>

### 21　异常响应与复发预防 {#practice-21}

**目的与适用。** 将持续服务异常对用户及业务的影响控制在合理范围内，促成实际恢复并积累防止复发的知识。事故、重大缺陷、依赖中断或重复性异常均可采用。

**工作方式与结果。** 识别受影响对象和实际范围，由相应责任者组织处置并根据情况限制、补救、恢复；明确恢复判据和剩余责任。随后根据真实事实区分触发原因与促成条件，追溯应改进的产品设计、运行措施、依赖条件或工作安排，形成整改及后续观察。产出事故记录、恢复事实、受影响责任以及防复发措施。

**例。** 预约重复登记时，第一步是阻止继续扩大、处置已受影响用户并确认真实登记；之后再分析重试语义、身份关联、配置控制或专业协作的缺失。[Google SRE：Incident Response](https://sre.google/workbook/incident-response/)及 [Postmortem Culture](https://sre.google/workbook/postmortem-culture/)提供实践参照。

<details id="aws-p21" data-group="F">
<summary>跨阶段查阅　·　异常响应与复发预防</summary>

- **计划**　[安全事件响应计划与手册](../topics/roles/plan.md#aws-l343)
- **开放**　[继续或回退决定](../topics/roles/launch.md#aws-l539)、[发布窗口趋于稳定](../topics/roles/launch.md#aws-l553)
- **运行**　[事件通报的批准与送达](../topics/roles/operate.md#aws-l605)、[事件调查报告](../topics/roles/operate.md#aws-l609)、[根因分析报告](../topics/roles/operate.md#aws-l610)、[事件复盘](../topics/roles/operate.md#aws-l611)、[灾难恢复测试结果](../topics/roles/operate.md#aws-l612)、[生产问题优先清单](../topics/roles/operate.md#aws-l614)、[安全事件复盘](../topics/roles/operate.md#aws-l618)、[升级处理工单](../topics/roles/operate.md#aws-l629)
- **迭代**　[缺陷优先清单](../topics/roles/iterate.md#aws-l701)、[缺陷报告](../topics/roles/iterate.md#aws-l705)

</details>

### 22　用户支持与知识维护 {#practice-22}

**目的与适用。** 帮助用户在真实使用过程解决困难，并将支持过程中取得的信息反馈给专业团队。开放试用、正式运营和版本变化尤其需要。

**工作方式与结果。** 识别用户具体目标、适用版本、环境及问题，提供准确说明和受权处置；确认用户实际问题是否解决，区分操作说明不足、产品缺陷和当前能力限制。汇集可重复使用的支持知识、待研究的需求及失效信号，维持其适用版本和过期条件。产出真实处置结果、支持材料及工程反馈。

**例。** 用户因取消结果不明确联系客服，支持人员须按实际业务结果解释，不应只让用户再次点按钮；若同类反馈重复出现，则可返回交互设计、业务规则和技术纠错研究。

<details id="aws-p22" data-group="F">
<summary>跨阶段查阅　·　用户支持与知识维护</summary>

- **定义**　[支持流程模型](../topics/roles/define.md#aws-l193)
- **开放**　[销售及支持人员的培训结果](../topics/roles/launch.md#aws-l559)、[正式运行的客户支持流程](../topics/roles/launch.md#aws-l565)
- **运行**　[已分诊的工单队列](../topics/roles/operate.md#aws-l626)、[客户问题解决记录](../topics/roles/operate.md#aws-l627)、[已知问题清单](../topics/roles/operate.md#aws-l628)、[升级处理工单](../topics/roles/operate.md#aws-l629)、[客户自助知识库](../topics/roles/operate.md#aws-l630)、[客户支持与反馈趋势](../topics/roles/operate.md#aws-l634)、[带分类标签的工单数据集](../topics/roles/operate.md#aws-l635)
- **迭代**　[用户反馈记录](../topics/roles/iterate.md#aws-l706)

</details>

## G　使用说明与产品采用 {#practices-g}

使用者需要了解产品的适用范围和操作方法。团队还要观察用户能否持续使用产品，按适用条件维护客户关系。

### 23　产品说明与技术写作 {#practice-23}

**目的与适用。** 让不同读者理解产品能力、适用边界及如何实际完成工作。在需求、产品交付、支持和版本变化时均可能需要。

**工作方式与结果。** 首先确定读者、目的及真实使用条件；对照有效规格、实际版本及适当体验组织说明，提供正常和异常路径、限制及恢复办法。让术语、示例与实际产品行为一致；更新与产品变化相关的文档，保持有效入口。形成可以独立使用、具有适用版本的说明内容。

**例。** 帮助中心说明能立即取消，但实际服务仅受理取消请求。技术写作不能自行删除该承诺或把受理描述为成功，应同时确认产品约定与真实行为，促成正确表述和必要处理。[Google Technical Writing](https://developers.google.com/tech-writing)提供面向读者组织信息的指南。

<details id="aws-p23" data-group="G">
<summary>跨阶段查阅　·　产品说明与技术写作</summary>

- **实现**　[自动生成的接口参考文档](../topics/roles/build.md#aws-l409)
- **验证**　[实测核对过的文档](../topics/roles/verify.md#aws-l490)
- **开放**　[版本说明](../topics/roles/launch.md#aws-l550)、[功能说明](../topics/roles/launch.md#aws-l554)、[用户指南](../topics/roles/launch.md#aws-l555)、[演示环境与样例](../topics/roles/launch.md#aws-l561)
- **运行**　[客户自助知识库](../topics/roles/operate.md#aws-l630)

</details>

### 24　发布沟通与采用支持 {#practice-24}

**目的与适用。** 使实际使用者、客户及相关团队了解产品变化、具备采用条件，并在迁移时获得相应支持。尤其适用于新产品开放、重要功能变更、旧版退出和跨组织接入。

**工作方式与结果。** 按不同受众、实际使用路径和变化影响准备发布说明、迁移指引、培训及支持入口。区别已通知、用户理解、具备采用条件与真实采用的事实，识别障碍并反馈产品计划。形成采用准备、真实迁移和影响记录，明确尚未覆盖的人群。

**例。** 发布新预约界面后，旧版用户可能仍通过收藏入口进入；应说明迁移条件及支持范围，观察他们能否完成原有任务，而不是用发出公告的数量衡量采用成功。[GOV.UK Measuring digital take-up](https://www.gov.uk/service-manual/measuring-success/measuring-digital-take-up)可供采用度量参考。

<details id="aws-p24" data-group="G">
<summary>跨阶段查阅　·　发布沟通与采用支持</summary>

- **定义**　[受影响群体清单](../topics/roles/define.md#aws-l194)、[市场进入计划草案](../topics/roles/define.md#aws-l198)
- **验证**　[面向市场和分析师的预先说明](../topics/roles/verify.md#aws-l476)
- **开放**　[董事会与投资人发布说明](../topics/roles/launch.md#aws-l536)、[内部发布通告](../topics/roles/launch.md#aws-l537)、[分析师意见与媒体报道](../topics/roles/launch.md#aws-l540)、[发布沟通执行记录](../topics/roles/launch.md#aws-l545)、[市场推广材料](../topics/roles/launch.md#aws-l556)、[对外发布公告](../topics/roles/launch.md#aws-l557)、[销售及支持人员的培训结果](../topics/roles/launch.md#aws-l559)、[发布邮件与通知](../topics/roles/launch.md#aws-l560)、[演示环境与样例](../topics/roles/launch.md#aws-l561)、[业务流程切换](../topics/roles/launch.md#aws-l564)、[正式运行的客户支持流程](../topics/roles/launch.md#aws-l565)
- **运行**　[客户启用记录](../topics/roles/operate.md#aws-l621)、[客户健康评分与风险名单](../topics/roles/operate.md#aws-l622)
- **迭代**　[功能采用指标](../topics/roles/iterate.md#aws-l696)、[净推荐值与客户健康评分](../topics/roles/iterate.md#aws-l707)

</details>

### 25　定价、销售与客户关系维护 {#practice-25}

**目的与适用。** 在存在相应商业关系的产品中，维持真实价值、商业条件、销售承诺与持续使用之间的一致性。适用于对外商业化产品；纯内部产品可选择对应的成本、采用和服务沟通实践，而无需虚构定价或销售活动。

**工作方式与结果。** 明确受众、能力边界、价格与合同支持条件，研究实际客户需求、交付与续用信号，依法在授权范围内维护客户关系。产品对外承诺应能返回有效规格与供方条件；价格、支持和版本变更需查客户影响。形成商业依据、相关方影响、真实采用与续用情况，以及需要有权主体处理的决定。

**例。** 若付费计划承诺支持某种企业身份接入，销售口径应与真实能力和支持责任一致；新价格方案也不能自动取消已有合同约定。[AWS AI-PDLC Define 与 Iterate](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md)提供商业活动和成效评价的研究入口。

<details id="aws-p25" data-group="G">
<summary>跨阶段查阅　·　定价、销售与客户关系维护</summary>

- **发现**　[定价基准报告](../topics/roles/discover.md#aws-l131)
- **定义**　[商业模式决定](../topics/roles/define.md#aws-l169)
- **开放**　[定价与套餐方案](../topics/roles/launch.md#aws-l558)、[正式运行的销售流程](../topics/roles/launch.md#aws-l566)
- **运行**　[收入报告](../topics/roles/operate.md#aws-l606)、[续约与增购商机](../topics/roles/operate.md#aws-l623)、[续约与增购签约结果](../topics/roles/operate.md#aws-l624)、[成交与失单分析](../topics/roles/operate.md#aws-l625)

</details>

## H　委托、团队与持续管理 {#practices-h}

明确职责、能力和信息来源，团队才能形成可靠的判断，在履约出现偏差时安排处置。这些实践贯穿 PDLC 全程，连接本书的三个研究方向，并与 [通用工作规范](../organization/working-agreements.md#working-agreements)、[Delegate 岗位职责](../organization/delegate.md#delegate) 及 [团队组织](../organization/team.md#team) 共同使用。该组描述可复用的管理和组织做法，并不重复规定每一岗位的专属职责。

### 26　委托边界与决策治理 {#practice-26}

**目的与适用。** 使工作目的、责任、保留权利以及实际行动授权能够明确表达，在变化后仍能判断哪项工作决定有效。委托建立、重大取舍、交接及异常处理时持续需要。

**工作方式与结果。** 区分用户意图、讨论选项、专业意见、正式决定和授权；记录决定对象、适用范围、条件、责任者及生效安排，处理冲突与获准例外。将工作要求和决策权合理配置给适用岗位，关键保留决定由有权主体完成。形成真实有效的委托、决定记录及责任关系。

**例。** 有权方允许团队在测试环境实现预约功能，并未因此授权向真实用户发布。相关决定必须明确范围，与真实工作执行条件相联系。参见 [W3C ORG](https://www.w3.org/TR/vocab-org/) 对岗位、任职及组织关系的定义；本书据此探索 Agent Team 的组织安排。

<details id="aws-p26" data-group="H">
<summary>跨阶段查阅　·　委托边界与决策治理</summary>

- **发现**　[初始项目说明](../topics/roles/discover.md#aws-l135)、[领导层对问题与目标的共识](../topics/roles/discover.md#aws-l136)、[获批预算与投入承诺](../topics/roles/discover.md#aws-l138)、[发现阶段的去留决定](../topics/roles/discover.md#aws-l139)
- **定义**　[获批的投入理由](../topics/roles/define.md#aws-l167)、[签署生效的产品章程](../topics/roles/define.md#aws-l168)、[获准采用的需求](../topics/roles/define.md#aws-l174)、[跨专业需求确认](../topics/roles/define.md#aws-l199)、[定义阶段出口决定](../topics/roles/define.md#aws-l200)
- **设计**　[管理层对架构的批准](../topics/roles/design.md#aws-l244)、[范围与预算确认或变更请求](../topics/roles/design.md#aws-l245)、[风险处置决定获核准](../topics/roles/design.md#aws-l246)、[指导委员会阶段决定](../topics/roles/design.md#aws-l248)、[架构决策日志](../topics/roles/design.md#aws-l251)、[设计评议决策日志](../topics/roles/design.md#aws-l276)
- **计划**　[资源承诺获批](../topics/roles/plan.md#aws-l318)、[项目组合优先次序决定](../topics/roles/plan.md#aws-l320)、[进度与预算基线承诺](../topics/roles/plan.md#aws-l321)、[升级处理规则](../topics/roles/plan.md#aws-l323)、[收益计划获批](../topics/roles/plan.md#aws-l346)
- **实现**　[范围变更决定](../topics/roles/build.md#aws-l394)、[商业论证复核或重估](../topics/roles/build.md#aws-l395)、[增量接受决定](../topics/roles/build.md#aws-l398)
- **验证**　[已知问题与风险接受决定](../topics/roles/verify.md#aws-l475)、[合规放行或暂缓决定](../topics/roles/verify.md#aws-l483)、[用户验收或试用签认](../topics/roles/verify.md#aws-l484)
- **开放**　[继续或回退决定](../topics/roles/launch.md#aws-l539)、[是否开放的决定](../topics/roles/launch.md#aws-l547)、[法律许可](../topics/roles/launch.md#aws-l548)
- **运行**　[业务评审决定](../topics/roles/operate.md#aws-l632)
- **迭代**　[产品组合投资决定](../topics/roles/iterate.md#aws-l684)、[重估预测的决定](../topics/roles/iterate.md#aws-l711)

</details>

### 27　岗位能力与接续 {#practice-27}

**目的与适用。** 确保组成团队的实际成员具备专业工作所需的能力、权限和环境，使责任在成员变化后能够延续。团队建立、岗位调整、能力补充和成员接续时适用。

**工作方式与结果。** 从专业责任识别所需知识、技能、判断能力以及实际训练或履职证据；选择适用成员并配置工作条件。接续时交付当前有效目标和专业依据、实际结果、未完成事项、权限及运行状态；识别已有判断是否仍适用。形成责任覆盖、胜任依据、条件缺口与可接续安排。

**例。** 接手配置管理的成员即使熟悉 Git，也可能分辨不出测试用的制品与现场发布的实际组合。这名成员仍需掌握该产品配置、适用控制和真实操作权限。参见 [SFIA Methods and tools](https://sfia-online.org/en/sfia-9/skills/methods-and-tools) 对方法使用及能力发展的参照。

<details id="aws-p27" data-group="H">
<summary>跨阶段查阅　·　岗位能力与接续</summary>

- **计划**　[技术技能需求](../topics/roles/plan.md#aws-l319)、[成员完成入组准备](../topics/roles/plan.md#aws-l333)
- **运行**　[常态运行交接](../topics/roles/operate.md#aws-l639)
- **迭代**　[项目结束与归档](../topics/roles/iterate.md#aws-l693)

</details>

### 28　交付依赖与偏差干预 {#practice-28}

**目的与适用。** 保持多项专业活动之间的必要依赖，及时处置会破坏目标或承诺的偏差。团队初始化、计划、并行实施、跨阶段交接以及运行异常均可能涉及。

**工作方式与结果。** 根据整体成果识别工作依赖、责任、最迟需要的结果及可继续条件；比对实际进展与有效目标，判断何处已受阻、其他工作能否继续。由相应责任者组织消除真正阻碍、调整安排及受影响承诺；确认实际处置而非仅报告状态。形成依赖安排、偏差及其影响、处置决定与恢复状态。

**例。** 真实测试环境不可用时，依赖该环境的联调暂停；已获准的需求澄清或不依赖该环境的组件改进仍可继续。负责人应安排恢复真实工作条件，而非把局部故障扩展到所有活动。此实践的 Agent 协作部分为本研究对 AWS 专业工作成果和实际组织条件的进一步解构。

<details id="aws-p28" data-group="H">
<summary>跨阶段查阅　·　交付依赖与偏差干预</summary>

- **发现**　[初始项目说明](../topics/roles/discover.md#aws-l135)
- **定义**　[工作量估算](../topics/roles/define.md#aws-l191)、[项目日程草案](../topics/roles/define.md#aws-l197)
- **设计**　[指导委员会阶段决定](../topics/roles/design.md#aws-l248)、[设计阶段计划](../topics/roles/design.md#aws-l274)
- **计划**　[资源承诺获批](../topics/roles/plan.md#aws-l318)、[进度与预算基线承诺](../topics/roles/plan.md#aws-l321)、[技术里程碑计划](../topics/roles/plan.md#aws-l322)、[升级处理规则](../topics/roles/plan.md#aws-l323)、[迭代计划](../topics/roles/plan.md#aws-l334)、[工作项分派与每日状态](../topics/roles/plan.md#aws-l335)、[功能与大型需求进度报告](../topics/roles/plan.md#aws-l336)、[资源投入时间表](../topics/roles/plan.md#aws-l337)、[风险登记册](../topics/roles/plan.md#aws-l338)、[风险、假设、问题与依赖日志](../topics/roles/plan.md#aws-l349)、[治理日程](../topics/roles/plan.md#aws-l350)
- **实现**　[外部依赖得到疏通](../topics/roles/build.md#aws-l393)、[更新后的风险、假设、问题与依赖日志](../topics/roles/build.md#aws-l424)
- **验证**　[开放日期承诺](../topics/roles/verify.md#aws-l474)、[验证执行计划](../topics/roles/verify.md#aws-l498)、[开放准备进展材料](../topics/roles/verify.md#aws-l499)
- **开放**　[发布当天的实时状态](../topics/roles/launch.md#aws-l538)、[发布现场执行安排](../topics/roles/launch.md#aws-l544)
- **运行**　[生产问题优先清单](../topics/roles/operate.md#aws-l614)、[运行评审例会](../topics/roles/operate.md#aws-l640)

</details>

### 29　重要信息转达与更正 {#practice-29}

**目的与适用。** 避免重要事实、专业意见及决定在跨岗位、跨团队传递时改变含义或效力，使已经依赖错误信息的工作能够得到适当更正。委托、需求调整、评议、接续及运行通知都需要。

**工作方式与结果。** 保留原始依据、作者、对象、适用版本、条件与意见的实际性质；根据接收者行动需要组织有效信息，明确转达与自身推论的区别。发现失真后识别相关受众和受影响工作，及时提供真实更正、说明后续有效依据及未确认部分。产出可追溯的专业意见、通知、更正与相关行动状态。

**例。** 测试人员说“指定的新客户端组合符合要求，旧客户端仍缺证”。传给发布负责人时应保留限制；若早期报告误称全部组合通过，应及时向实际依赖者更正，并据真实影响处理放行决定。通用规则见本书独立工作规范；这里进一步应用到产品专业意见及责任关系。

<details id="aws-p29" data-group="H">
<summary>跨阶段查阅　·　重要信息转达与更正</summary>

- **定义**　[相关方研讨结果](../topics/roles/define.md#aws-l196)、[跨专业需求确认](../topics/roles/define.md#aws-l199)
- **计划**　[内部启动公告](../topics/roles/plan.md#aws-l324)、[相关方沟通计划](../topics/roles/plan.md#aws-l347)、[按计划开展的沟通记录](../topics/roles/plan.md#aws-l348)
- **实现**　[管理层进展简报](../topics/roles/build.md#aws-l392)、[治理决策简报](../topics/roles/build.md#aws-l397)、[项目周报或双周报](../topics/roles/build.md#aws-l422)、[跨团队协调纪要](../topics/roles/build.md#aws-l425)
- **验证**　[面向开放的综合就绪评估](../topics/roles/verify.md#aws-l472)、[开放准备进展材料](../topics/roles/verify.md#aws-l499)
- **开放**　[董事会与投资人发布说明](../topics/roles/launch.md#aws-l536)、[内部发布通告](../topics/roles/launch.md#aws-l537)、[发布沟通执行记录](../topics/roles/launch.md#aws-l545)、[是否开放的决定](../topics/roles/launch.md#aws-l547)、[发布邮件与通知](../topics/roles/launch.md#aws-l560)
- **运行**　[事件通报的批准与送达](../topics/roles/operate.md#aws-l605)

</details>

### 30　实践改进与责任收尾 {#practice-30}

**目的与适用。** 把实际工作中的有效做法和反例转化为可复用的改进，同时明确产品或专项工作结束后仍然存在的责任。适用于每次重要改变、阶段性研发结束、运行反馈及交接。

**工作方式与结果。** 评价实际成果与期望的差异，区分通用方法缺陷、产品采用失当、可用条件缺失及实际履职偏差，分别处理。保留适用的共性改进与反例，维护旧决定、共用资产新版本、采用条件和应通知的主体；交接或结束时明确遗留产品义务和未结事项的负责者。产出实践修订、局限、采用建议与持续责任安排，并在后续工作中观察其实际价值。

**例。** 旧端兼容测试多次漏掉异步终态。若共用方法本身只要求比对响应代码，就应增强该方法；若产品未纳入仍受支持的旧端，需先修正实际支持范围和采用条件；若人员条件齐全却未履职，需调整负责与实施方式。三类原因不能用“重新跑一次测试”共同解决。参见 [Google SRE Postmortem Culture](https://sre.google/workbook/postmortem-culture/) 和 SFIA Methods and tools 的改进原则。

<details id="aws-p30" data-group="H">
<summary>跨阶段查阅　·　实践改进与责任收尾</summary>

- **实现**　[过程改进行动](../topics/roles/build.md#aws-l399)
- **开放**　[团队贡献与有效做法](../topics/roles/launch.md#aws-l541)
- **运行**　[事件复盘](../topics/roles/operate.md#aws-l611)、[常态运行交接](../topics/roles/operate.md#aws-l639)
- **迭代**　[经验教训库](../topics/roles/iterate.md#aws-l692)、[项目结束与归档](../topics/roles/iterate.md#aws-l693)、[迭代复盘报告](../topics/roles/iterate.md#aws-l708)

</details>

## 根据产品需要组合实践 {#practice-composition}

[库存导出例](../topics/engineering/combination.md#eng-combination)展示了 P14、P16 与 P17 如何交接。同一软件版号下，配置改变会使一部分旧证据失效，另一部分仍然适用。

这些实践提供了专业工作能够共同采用的知识，不是独立操作清单。一项真正影响产品的改变，通常需要数项实践共同保护结果。以仍有旧客户端的预约服务新增异步处理为例：

![维护历史支持承诺、比较接口语义、实现可靠结果、观察实际制品、授权开放与持续服务，在产品变化中共同保护用户结果。](../public/r3-practice-composition.svg)

*图 2　采用异步处理后，旧客户端也不能把「已收件」报成「已预约」。各专业从明确承诺到运行补救共同保护这一点，现场结果也能推动共用方法的修订。*

- **明确目标与范围（02、05、06）**：保留哪些旧用户的支持承诺，何种状态表示业务完成；给出适用规格、业务语义及需决定的事项。
- **选择设计及风险保护（09、10、11、13）**：认识旧端是否能表达异步处理、外部资源是否给出真正结果、权限和故障边界；形成可实施、适用版本清楚的选择。
- **实现增量，标明版本与配置（14、15、16）**：让新旧组合的真实行为可辨认，将评议及证据与确切候选对应。
- **依据真实结果决定后续工作（17、18、19）**：覆盖仍受支持的不同组合，说明结论和限制，经适当负责人作接受与开放决定，并维持恢复条件。
- **持续履行与改善（20、21、22、23、24、28、29、30）**：观察真实使用、处置受影响用户、完善说明及工程做法、通知与维护后续责任。

如果产品是尚无历史客户端的全新首版，可以不采用针对存量迁移的专门方法；若仍依赖独立更新的外部接口，联合兼容性评价依旧相关。此时应保留共同的专业目的，依据真实风险和适用要求来选择方法。产品的强制标准、合同及其他义务必须按适用授权办理，不能把通用的可选方法说成解除既有要求的许可。

**产品的业务语义在产品内决定，专业知识持续维护，具体方法可以按条件采用。** 本书保留 30 项的独立查找入口，帮助产品团队识别需要开展的专业工作及其相互依赖；真正适用于某产品的工程安排仍须结合该产品的活动目标、专业职责、能力和实际工程条件形成。[工程体系与项目采用](./engineering.md#practice-selection)说明具体的兼容方法怎样进入项目。关于承诺如何表达，可回看[需求与规格](./requirements.md#requirements)。下一章以[一次预约修复](./fields.md#disciplines)说明不同专业判断怎样共同维护一项承诺。
