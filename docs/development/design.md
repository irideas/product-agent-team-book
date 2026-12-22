# Design　形成可实施的方案 {#phase-design}

[全书总纲](../index.md#overview)　/　[产品开发生命周期](./index.md#development-cycle)　/　[从机会到方案](../index.md#opportunity)　/　Design

> **本章要点**　两种方案都能完成正常流程时，比较外部依赖失效后谁仍能保护用户、谁能恢复服务。做不到的保证要带回产品取舍。

求职者撤回一项申请，另一项申请仍然有效。要保护他的选择，设计人员可以把查阅资格与每次申请关联起来。可如果招聘人员已经下载了副本，系统还能阻止哪一种查阅？[Define 确定的限制](./define.md#example-define)，到了这里就成了比较在线预览和允许下载两种方案的依据。

Design 要把承诺转化为可以建设的方案。两套方案平常用起来可能毫无差别，外部服务一中断，一套能保住用户刚才做的工作，另一套却得请他从头再来。设计人员要同使用者和工程人员一起权衡体验、数据、成本和风险，向实施团队说明各部分为何这样分工、怎样配合，以及哪些假设仍需验证。

## 同一项要求的几种实现

设计人员通过用户历程、服务蓝图与原型观察人怎样理解信息、完成操作、发现错误并恢复。信息架构决定用户在哪里找到对象，交互规格说明操作会产生什么后果。视觉稿能说明页面表现，无法独自证明使用者可以完成任务。可用性研究和可访问性评议有机会在实现以前推翻错误假设。

架构人员把业务对象、数据关系、接口、外部服务和部署边界连起来，说明每项决定由谁作出、哪个来源保存事实、消息迟到或依赖中断时如何限制影响。安全与合规人员分析需要保护的数据与权限，评价防护方式和外部依赖。质量人员同时设计能使几种方案表现出差异的观察。业务分析人员检查哪些要求还没有设计承接，哪些新限制其实已改变使用范围。

质量人员要指出[哪两种后果不能共用一个状态](../organization/responsibility.md#post-work)。同一接口可能先传回“已收到撤回请求”，随后才传回“有权一方已撤销申请”。第一条消息到达时，原申请仍可能有效。后一项决定也可能经多条途径送达。若接收方分不清，设计人员就要重看[业务交换和技术通道](./architecture.md#boundary-exchange)的约定。

<details id="booking-design">
<summary>应用示例　会议室预订（选读） · 迟到的取消消息，撤掉了哪一笔？</summary>

**教学推演**　为了同一场会议，组织者两次申请 A 会议室，时段都是今天 14:00 至 15:00。只有设施方能分配房间，产品只代交申请、查询并转达结果。这里约定，设施方在正式记录中作出的分配和撤销即时生效，同一时段最多有一笔有效预约。

- **13:05**　设施方撤销原预约 R1，通知还在途中。
- **13:10**　设施方依据新申请作出分配，新预约 R2 生效。产品核实了 R2。
- **13:20**　R1 的取消通知才到。若只按房间和时段查找，程序就会把 R2 错划为已取消。

设计人员要让每条通知指向具体预约。界面显示 R1 已撤销，R2 保留核实所得的结果和核实时间。若消息没有预约编号，又查不到对应的正式记录，就提示“当前状态待核实”。这表示产品缺少依据。只有设施方明确说还在处理申请，才可以写“等待分配”。

**换一个条件。** 如果规则规定撤销通知送达才生效，13:05 的记录就不足以证明房间已经腾出。此时要请设施方核清两笔决定的效力，不能沿用上面的结论。

[上一例　Define](./define.md#booking-define)　·　[下一例　Plan](./plan.md#booking-plan)

</details>

## 原型能改变哪项决定 {#prototype-purpose}

**Prototype（原型）** 把方案中还拿不准的部分做成可以观察、讨论或试用的形式。先说出即将作出的选择，再决定做到什么程度。若团队看完以后仍会无条件照原计划建设，值得先问，这次制作究竟要消除什么疑问。

假设一项出行服务允许旅客改期。操作分两步，先看新票价，再确认更改。设计人员担心，有人会把“查看差价”误认为已经换票。

让旅客看两张草图，指出自己的原票是否还有效、接下来会发生什么。若两种文案让人作出不同判断，团队就有理由改掉容易误解的说法。为这个选择接通真实售票系统，未必会学到更多。

现在换一个问题。网络迟迟没有返回时，旅客会不会再按一次确认？静止的画面表现不出等待和重复操作的后果。团队可以让按钮、延迟、重试和恢复都像真实服务一样工作，用模拟订单观察人的反应。做到这一步有理由。即使旅客不再重复点击，团队仍未证明实际出票系统能阻止重复扣款。

设计人员应把试过的方案、观察条件、哪些行为出乎意料、最终保留或舍弃什么交给接手者。若两种设计都让人误判，放弃两者、避免一次代价更高的建设，也是有价值的成果。若模拟隐藏了关键差异，就要说明还不能选，下一步只补足能看出差异的部分。

### 两轮原型，从哪里开始追查 {#prototype-divergence}

以下两轮来自实际协作，与前面的改期教学例分开看。

**一轮已经说清期望，试用时看到的入口却有落差。** 我们希望像聊天一样接着起稿，但当时也没看明白原型怎样开始对话。试用版能登录，点进「对话起稿」先看到表单。先查哪些操作已经成为共同要求，再看设计、实现、测试和实际入口是否沿用了它。仅凭第一屏，不能断定之后没有对话能力，也无法确认在哪一步发生了偏差。

**另一轮是原型本身没有帮我们作出选择。** 我们花了接近实际开发的力气，交出的像一套裁剪过的系统。因为没说清想靠原型弄明白什么，每少一项功能都像没做完。先问哪种发现会让我们改选方案，才知道哪些地方必须逼真，哪些可以不做。

![左列从实际入口的差异追到共同要求，右列从原型无法帮助选择追到试验目的。两列都是追问。](../public/prototype-paths.svg)

### 从交互试验到可以实施的设计 {#prototype-handoff}

本书采用的 Amazon Web Services（AWS）产品研发样例把 [Interactive Prototype（交互原型）](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md) 放在 Design，由 [UI/UX Designer（界面与用户体验设计师）](../organization/team.md#role-ui-ux-designer) 主责。设计师从用户历程、设计草案和可用性研究计划中挑出风险最高的交互，请真正符合目标人群条件的使用者试做。让人能从头走完核心路径，也能遇到关键分支和错误状态。内容要贴近实际，每一版注明想弄清的问题和仍未模拟的部分。

使用者的选择和困难成为可用性研究发现。设计人员据此改方案，Product Owner（产品负责人）和 Product Sponsor（产品赞助人）据此判断是否值得继续投入，开发人员据此理解交互意图。决定采用的行为和例外要回到设计规格，与架构、数据、接口、威胁和集成设计共同形成工程团队[能据以实施的方案](#basis-work-design)。若原型还保留着已放弃的做法，后续实现应以现行设计为准。

阶段说明了这份成果在样例里的主要用途。实际产品已经运行，团队仍可为一次改进制作原型。英国政府服务手册建议在早期探索时试作，也在后续测试和运行中继续试验新做法。两套阶段名称无须逐一对应。

### 选中的体验如何进入实现 {#prototype-to-build}

即使原型已经帮助团队选对方案，开发人员仍要知道哪些行为不能改变。以改期为例，旅客在确认以前可以退出，原票仍然有效。这个决定必须同时进入交互规格、票务接口约定和测试预期。按钮的颜色可以另议，点击查看差价就注销旧票的实现必须排除。

设计人员说明这一步保护的选择，工程人员指出服务究竟在哪一次操作改变票的状态，质量人员从订单与票的实际状态判断退出是否安全。如果外部系统在询价时就锁住原票，先查锁定的实际后果。若旅客因此不能按原票出行，团队就得改变调用方式，或回到 [Define](./define.md#basis-work-define) 重议承诺。仅把界面改得更像原型解决不了这个冲突。

### 原型、技术探索与可用交付 {#prototype-limit}

以改期为例，**技术探索**可以只写一小段程序，查清外部服务能否辨认两次请求属于同一操作。它帮助工程人员作可行性判断，即使没有旅客看得见的页面也有价值。交互试验与技术探索可以共用代码，两者能回答的问题却不同。

本书在讨论 **Minimum Viable Product（最小可行产品，MVP）** 时，关心在有限范围里用什么办法向真实使用者提供价值、从使用中检验产品假设。若试做的目的已经是让旅客实际换票，即使只开放一条线路，团队也得承担票款、失败恢复与支持责任。若只是试验按钮，还不能以此声称旅客已经换到了票。

**Increment（产品增量）** 要能同已有产品一起工作，满足约定的完成条件。即使原型代码值得继续使用，团队仍要在 [Build](./build.md#basis-work-build) 处理真实依赖、数据、权限与异常，在 [Verify](./verify.md#phase-verify) 说明适用范围。原型做得精细不构成越界，功能少也不会自动使一套系统成为原型。区别在于别人能拿这份成果作什么决定、依靠它完成什么工作。参见[原型方法的适用范围](../lookup/sources.md#prototype-source)。

## 自建、购买与责任边界

自建需要持续维护的能力。采购可能缩短建设时间，却引入供应期限、数据转移、可查证性和退出条件。若供方只保证自己的接口可用，却不承诺保存下游办事依据，采购并未解决这项责任。比较时应说明备选方案、技术和业务代价、失去的选择以及重开决定的条件。参见[从要求比较设计方案](../lookup/sources.md#discipline-sources)。

AWS 样例把工程评议与架构、预算、风险和供方合作等决定分别列出。涉及供方才需要相应的选择与约定。Chief（团队负责人）可以组织技术论证，在获准范围内确定做法。改变人群、权益、预算或风险承担时，Product Owner 要向有决定权的人说明影响。Human Owner（人类负责人）可以直接核对先前的承诺，也可以委托 Delegate（产品负责一侧的代表岗位）核对。两者都不能以业务偏好代替工程认可。

## 设计获认可之后还要移交什么 {#basis-work-design}

评议体验方案时，团队可以把部分问题留待后续解决，但要明确由谁处理。接手实现的成员需要知道采用哪一版界面、哪组接口约定和哪些例外。假设采购了一个预览组件，它能展示受限文件，却只在第一次下载时检查资格。设计图上的“取消访问”究竟还能阻止哪一种取用，就成了采购选择和架构边界共同决定的事。

AWS 样例对自建、采购、合作与复用分别考虑成本、控制能力、交付速度与退出代价。把选择交给工程方时，连同无法撤回的副本、供方承诺和必须补足的行为一起移交。体验人员把[键盘、输入方式和屏幕条件](./fields.md#web-interaction)写进交接内容。质量人员据此修订测试设计，[计划工作](./plan.md#basis-work-plan)据此准备环境。即使各方共用一组文件，也要确认界面、接口和测试依据指向彼此兼容的修订。

进入 [Plan](./plan.md#phase-plan) 时，实施团队应能从一项要求找到相关的业务规则、交互设计、数据、接口、保护措施、验证办法和未决依赖。团队据此判断需要哪些技能、工作量有多大、何时能取得试验环境和供方支持。设计评议通过，只能说明方案在所列条件下可建。人员能否到位、产品何时可以开放，仍要另外决定。

## 应用边界　上一次同步能保证什么 {#example-design}

巡检人员在没有网络的地方也要查看设备图纸。只在联网时取图，容易控制访问，却会在现场失去作用。提前保存一份副本，能让人离线工作，却无法保证远端撤销权限的那一刻，离线设备就停止显示。若只准使用最新图纸，断网以后还多了一个问题，设备怎样知道远端有没有换图？

先分清巡检人员是要回看上一次检查用的图，还是要据图调整设备。前一种用途可以查历史版本，后一种可能要求当场确认当前有效的修订。比较[即时查询和保留本地副本](./architecture.md#quality-scenario)时，先看这两种用途各自需要什么保证。

若约定允许在规定期限内使用已核图纸，设备应显示修订和最近同步时间，到期后暂停相关操作。若调整设备前必须即时核实，昨天的副本即使一直没变，也不能说明今天仍然有效。团队需要另找可靠的确认途径，或回到 [Define](./define.md#basis-work-define) 重议离线工作范围。

图纸已经作废和设备已经得知作废是两件事。设计还要说明失联期间哪些工作必须暂停，恢复联络后如何找出受影响的操作。能否区分[事实与当前所知](./fields.md#state)，决定了现场[能否在无人即时接管时保持安全](../evolution/autonomy.md#beyond-supervision)。

假如方案要求设备离线前取得最新图纸，实施团队首先要知道，谁能提供可辨认的修订和生效时间。若资料源本身无法提供，就得重新设计。若资料已经具备，下一步便是让负责同步和验证的成员能在获准的环境中实际使用它。这是 [Plan](./plan.md#phase-plan) 要落实的条件。

## Design 的来源与应用范围 {#basis-design}

[Design 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/README.md) · [固定流程原表第 242–276 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242-L276) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（24 项工作产物，11 项结果）</summary>

按活动查成果时，先看原表列出了哪些 Role（角色）。点角色名可在书内查职责与交接，点成果名可读原卡，点行号可查原表。排列顺序不表示谁有批准权。具体分工、完成条件和可省略的部分见原卡。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 复核方案能否兑现价值 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [业务价值核对](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md) | [243](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L243) |
| 比较技术途径 | [Architect](../organization/team.md#role-architect) | [技术选择](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md) | [249](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L249) |
| 说明系统方案 | [Architect](../organization/team.md#role-architect) | [架构说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md) | [250](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L250) |
| 识别集成边界 | [Architect](../organization/team.md#role-architect) | [集成关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md) | [252](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L252) |
| 设计数据结构 | [Architect](../organization/team.md#role-architect) | [数据模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md) | [253](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L253) |
| 约定接口行为 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [接口约定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md) | [254](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L254) |
| 分析防护风险 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect) | [风险建模](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md) | [255](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L255) |
| 分析用户历程 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [用户历程与服务蓝图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md) | [258](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L258) |
| 组织信息层次 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [信息架构](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md) | [259](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L259) |
| 明确交互行为 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [交互规格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md) | [260](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L260) |
| 设计视觉表达 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [视觉方案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md) | [261](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L261) |
| 试做原型 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [可操作原型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md) | [262](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L262) |
| 观察使用困难 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [可用性发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md) | [263](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L263) |
| 评议可访问性 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [可访问性设计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md) | [264](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L264) |
| 向工程方移交设计 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [工程实施依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md) | [266](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L266) |
| 用要求检验设计 | [Business Analyst](../organization/team.md#role-business-analyst)、[Security & Compliance](../organization/team.md#role-security-compliance) | [要求符合性](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md) | [267](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L267) |
| 更新要求与设计的对应关系 | [Business Analyst](../organization/team.md#role-business-analyst) | [追溯更新](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md) | [268](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L268) |
| 评估采购方案 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [供方比较](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md) | [269](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L269) |
| 明确业务规则 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务规则](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md) | [270](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L270) |
| 依据设计重算收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [修订收益估计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md) | [271](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L271) |
| 调整测试设计 | [QA / Tester](../organization/team.md#role-qa-tester) | [测试设计修订](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md) | [272](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L272) |
| 评估供方保障 | [Security & Compliance](../organization/team.md#role-security-compliance) | [供方风险](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md) | [273](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L273) |
| 协调人员与工期 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [设计工作安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md) | [274](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L274) |
| 组织供方选择 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [供方选择依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md) | [275](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L275) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果卡 | 原表行号 |
|---|---|---|---|
| 决定自建、采购或合作 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [自建或购买](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md) | [242](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242) |
| 审议架构方向 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [架构决策获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md) | [244](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L244) |
| 复核预算与范围 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [范围、预算或变更决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) | [245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245) |
| 确定愿承担的风险 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Security & Compliance](../organization/team.md#role-security-compliance) | [风险决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md) | [246](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L246) |
| 协调供方与合作方 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [供方合作确定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md) | [247](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L247) |
| 治理层评议 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [治理审议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md) | [248](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L248) |
| 记录架构选择 | [Architect](../organization/team.md#role-architect) | [设计决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md) | [251](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L251) |
| 选择防护设计 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect) | [防护方案获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md) | [256](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L256) |
| 评议安全与合规 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [安全与合规认可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md) | [257](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L257) |
| 确认体验设计 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Product Owner](../organization/team.md#role-product-owner) | [设计包获准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md) | [265](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L265) |
| 留存评议结论 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [评议决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md) | [276](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L276) |

</details>

前一阶段　[Define　明确产品承诺](./define.md#phase-define)　·　接着读　[Plan　落实执行与服务条件](./plan.md#phase-plan)

<details>
<summary>随书宣讲 · 本章相关页</summary>

[宣讲 24 · 多显示一句话，能帮人选对吗？](../talks/web.md#slide-24)

[宣讲 35 · 刚才的两份改动，靠哪条要求保住？](../talks/web.md#slide-35)　·　[宣讲 34 · 两份改动都在，谁来决定下一版？](../talks/web.md#slide-34)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
