# 按知识问题选用正反例

这些对照以[本书固定源 65f4124](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/specs)和注明的外部原件为依据。文中提出的改写、变体和处理方式用于教学，未对书源作出修改。约束效力以链接到的现行规格为准。选例优先考虑容易复发、影响专业判断或能揭示重要边界的问题。普通错字和内部改稿过程不收录。

<a id="agent-notes"></a>

## 专业原名和已更正的用途怎样保留

适用[原始定义与已知错误](../professional-content.md#corrections)和[章级设计](../chapter-design.md#design)。

**原义。** DeepSeek Harness 的 [Agent Notes 原始说明](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/README.zh.md)说明工程提案或决定为何提出、放弃了什么。[相应维护规则](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/AGENTS.md)还要求处理决定之间的替代关系。追溯旧决定与选择今天可用的依据是两项不同的工作。

**已知错误。** 固定版[术语表第 180 行](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/lookup/terms.md#L180)硬译为“智能体工作笔记”，把用途缩成找回背景与进展。[工程章第 193 行](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/engineering.md#L193)只说保留疑点待查。两处都不能作为后续编写依据。照此理解会让接手者仅凭最近一条进度就沿用过期决定。

**正确的专业目标。** 保留 Agent Notes 原名。沿用[历史费率接口的取舍](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/engineering.md#L106)这一有价值的例子。产品 Agent Team 应能说明为何舍弃只取最新费率的方案、替代方案的后果、需要什么验证，以及重议或局部替代后哪些决定仍对原范围有效。若成员只留下“接口调查完成”，接手人仍无法判断一笔旧账应取哪个时点的费率。

**恢复边界。** 后续章设计须把工程提案与决定的生命周期治理落实到专业论述，术语、引用及采用该例的图文同步承接。记录可以解释选择的来由，接手人还须追到实际采用决定、适用订单范围和生效时间。例如，若只批准新订单试用新方案，验证成功也不赋予重算旧账的权限。供方实际承担的保存义务同样需要依据。照搬某个代码库的文件夹分类、把会话记忆改名，或只删错误译名，都不能完成知识恢复。

<a id="context"></a>

## 一个正确判断为什么仍让人读不懂

按[读者目的与上下文](../chapter-design.md#design)比较两段章首。

- [需求章开头](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/requirements.md#L3-L17)同时出现“已完成”和“还在等外部决定”。专业提醒成立，但尚未交代外方决定什么、谁依赖它。若读者无法判断“完成”指本地登记还是外方出具凭据，就无法应用这条提醒。
- [研发信息治理](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/workspace.md#L1-L9)区分追查旧争议的人和接手新实现的人。读者立即知道为什么同一条产品规则需要不同版本。可借鉴这种先交代判断对象的方式，见[需求章教学设计](../chapter-designs/requirements.md)。

若章首已直接定义对象、条件与目的，无须为了模仿案例另加故事。

<a id="division"></a>

## 两篇都谈采用，怎样避免重复讲同一课

按[知识落位](../knowledge-architecture.md#placement)判断由谁使用结论。

[项目采用章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/engineering.md#L27-L53)和[建设与演进专题](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/engineering.md#L50-L73)都讲裁剪和生效。若两处都只讲团队怎么选版本，读者学不到怎样把经验变成其他产品可用的工程资产。重复用词本身不能证明应删除一节。

可让主线解释如何保护已发出的旧地址，让专题结合[工程资产形成过程](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/engineering.md#L26-L36)说明维护者怎样交给另一支团队可复用的保护条件、测试资料和升级方法。旧链接失效时限在主线是产品承诺，在专题是检验共用方法适用范围的反例。两处各保留足够的背景。

现成的分工见[研发信息治理](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/workspace.md#L1-L9)与[工作环境与工程设施](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/work-environment.md#L3-L7)。前者解决哪个版本有效，后者解决能否取得并在实际环境使用。拥有访问权限不能证明读到的版本有效。

<a id="mandate"></a>

## 一般工作委托能否称为 Mandate

按[定义的主维护位置](../professional-content.md#meaning)对读[团队工作的委托](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/organization/team.md#L50-L56)、[术语表](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/lookup/terms.md#L29)与[持续委任的实际关系](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/team.md#L103-L116)。前者宽泛使用 Mandate，后两处限定到代理人岗位、产品及持续职责。

教学对照中，负责人请担任 Chief 的成员开展一次调研，可直接说明这项工作委托。若直接标为 Mandate，读者会误以为已经有持续的代理职责。明确谁就哪项产品委任哪个代理人岗位、承担何种持续责任后，才有依据讨论这里的 Mandate。具体业务授权、任职、行为是否实际发生仍需各自的事实。其他领域采用不同词义时须解释语境。

<a id="reservation"></a>

## 预约 R2 究竟发生了什么

按[跨章事实](../professional-content.md#continuity)区分业务状态和软件显示。[基础章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/basis.md#L5)的“误取消”可能理解为设施方已经撤销 R2。[设计章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/design.md#L82-L86)和[专业领域章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/fields.md#L23)给出了更精确的条件。

教学改写可明确设施方只取消 R1，迟到的通知使软件把仍有效的 R2 错误显示为未预约。此时要修正对象匹配和状态表达。若另设系统已向设施方提交对 R2 的撤销请求，应先查实际受理和生效结果，再判断是否需要业务补救。这个变体不能悄悄替换原例，也不能仅凭请求已发出断言 R2 已取消。

<a id="publication"></a>

## 参阅链接能打开，读者能否认出它来自哪一篇

按[宣讲源与生成物](../engineering.md#lecture-source)对读[第 37 页的真实目标](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/talks/web.md#L580-L594)和[页脚生成逻辑](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/scripts/talk.py#L255)。此页稳定标识为 `slide-130`，引用工程体系专题。统一标“正文”会让读者去主线中找同一主题。

合理做法是按真实目标确定归属和题名，保留专业段落定位，区分稳定标识与当前投影页码。若改动实际生成输入，应从源同步生成和阅读受影响制品。只改未引用的正文段落，且投影含义与定位均未变化时，可保留现有宣讲。
