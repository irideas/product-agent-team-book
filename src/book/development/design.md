# Design　形成可实施的方案 {#phase-design}

> **本章要点**　Design 把已确定的产品需求和约束转成可以实施、检验和交接的方案。

Design 的主要成果是相互一致的体验规格、架构与接口约定、数据和保护措施、关键设计决策及其依据。开发人员据此实现约定的行为，质量人员据此设计测试，说明怎样从实际结果辨别偏差。到了 Plan，团队再落实人员、环境、外部依赖和交验安排。仍未解决的假设要注明影响范围和对应决定；方案若不能兑现原有承诺，就带着证据回到 Define。

延续 Define 中的[招聘资料授权案例](./define.md#example-define)：求职者撤回一项申请，另一项仍然有效。若产品承诺按申请范围授权，设计人员就可以将查阅资格与每项申请分别关联。在线预览可以按最新资格决定能否继续查看；如果允许下载，已发出的副本便不再受同一机制控制。这是同一条业务规则对在线预览与下载方案施加不同限制的实例。

## 同一项要求的几种实现

设计人员通过用户历程、服务蓝图与原型观察人怎样理解信息、完成操作、发现错误并恢复。信息架构决定用户在哪里找到对象，交互规格说明操作会产生什么后果。视觉稿能说明页面表现，无法独自证明使用者可以完成任务。可用性研究和可访问性评议有机会在实现以前推翻错误假设。

架构人员把业务对象、数据关系、接口、外部服务和部署边界连起来，说明每项决定由谁作出、哪个来源保存事实、消息迟到或依赖中断时如何限制影响。安全与合规人员分析需要保护的数据与权限，评价防护方式和外部依赖。质量人员同时设计能使几种方案表现出差异的观察。业务分析人员检查哪些要求还没有设计承接，哪些新限制其实已改变使用范围。

质量人员要指出[哪两种后果不能共用一个状态](../organization/responsibility.md#post-work)。同一接口可能先传回“已收到撤回请求”，随后才传回“有权一方已撤销申请”。第一条消息到达时，原申请仍可能有效。后一项决定也可能经多条途径送达。若接收方分不清，设计人员就要重看[业务交换和技术通道](./architecture.md#boundary-exchange)的约定。

### 按业务责任比较可选方案 {#design-alternatives}

沿用[首期查询的四项要求](./define.md#query-requirements)。先比较已有条件能直接支持什么。若现行权威入口已经能可靠回答问题，单独建设状态副本就要说明新增价值。

| 方案 | 能解决的问题 | 接受方案前要查明的限制 |
| --- | --- | --- |
| 从日历进入设施方原查询入口 | 沿用现有分配事实，减少重复建设 | 旧链接能否定位申请，用户能否完成身份确认并返回 |
| 通过接口查询，通知触发核实 | 用户在当前产品查到设施方结果 | 来源是否可靠，如何处理迟到通知、资格变化与接口故障 |
| 维护只读副本并定期核实 | 缓解接口负荷，改善局部响应 | 过期和冲突怎样识别，谁有能力修复，退出时如何恢复原途径 |

以下教学例假设设施方已经提供按申请查分配的受控接口，现有入口却不能从日历定位具体申请，因此选择第二种。若只能查到房间占用，第二种办法就不满足 RQ-1。产品若打算自行分配房间，就改变了业务责任，要回到 Define 讨论权源、范围和投入。

### 迟到的撤销通知与新分配 {#booking-design}

**教学推演**　为了同一场会议，组织者两次申请 A 会议室，时段都是今天 14:00 至 15:00。只有设施方能分配房间，产品只代交申请、查询并转达结果。这里约定，设施方在正式记录中作出的分配和撤销即时生效，同一时段最多有一笔有效预约。

- **13:05**　设施方撤销原预约 R1，通知还在途中。
- **13:10**　设施方依据新申请作出分配，新预约 R2 生效。产品核实了 R2。
- **13:20**　R1 的取消通知才到。若只按房间和时段查找，程序就会把 R2 错划为已取消。

设计人员要让每条通知指向具体预约。界面显示 R1 已撤销，R2 保留核实所得的结果和核实时间。若消息缺少编号，先按其他可靠标识查找对应的正式记录。仍无法归属时，将消息留给有权核查者，保留 R2 上次核实的事实与时点。若连 R2 当前是否有效也无法查明，界面才对 R2 提示“当前状态待核实”。这表示产品缺少依据。只有设施方明确说还在处理申请，才可以写“等待分配”。

**换一个条件。** 如果规则规定撤销通知送达才生效，13:05 的记录就不足以证明房间已经腾出。此时要请设施方核清两笔决定的效力，不能沿用上面的结论。

[上一例　Define](./define.md#booking-define)　·　[下一例　Plan](./plan.md#booking-plan)

技术选项评估应保留各方案成立的前提。假如设施方只能给出房间占用情况，增加查询频率也无法证明房间分给了哪一笔申请。此时可以淘汰一种无法满足要求的方案，仍须查明其他方案所需的数据是否可得、代价能否承担，再由有权者作出选择。接手者要能区分评估意见、已作出的决定和实施仍依赖的条件。

## 用原型为设计选择取得证据 {#prototype-purpose}

**Prototype（原型）** 把方案中还拿不准的部分做成可以观察、讨论或试用的形式。先说出即将作出的选择，再决定做到什么程度。若团队看完以后仍会无条件照原计划建设，值得先问，这次制作究竟要消除什么疑问。

假设一项出行服务允许旅客改期。操作分两步，先看新票价，再确认更改。设计人员担心，有人会把“查看差价”误认为已经换票。

让旅客看两张草图，指出自己的原票是否还有效、接下来会发生什么。若两种文案让人作出不同判断，团队就有理由改掉容易误解的说法。为这个选择接通真实售票系统，未必会学到更多。

现在换一个问题。网络迟迟没有返回时，旅客会不会再按一次确认？静止的画面表现不出等待和重复操作的后果。团队可以让按钮、延迟、重试和恢复都像真实服务一样工作，用模拟订单观察人的反应。做到这一步有理由。即使旅客不再重复点击，团队仍未证明实际出票系统能阻止重复扣款。

设计人员应把试过的方案、观察条件、哪些行为出乎意料、最终保留或舍弃什么交给接手者。若两种设计都让人误判，放弃两者、避免一次代价更高的建设，也是有价值的成果。若模拟隐藏了关键差异，就要说明还不能选，下一步只补足能看出差异的部分。

### 原型的研究用途与代码去向 {#prototype-choices}

[IREB 需求工程基础课程第 29 页](https://hub.ireb.org/media/pages/resources/cpre-foundation-level-syllabus/9c084b1cfd-1787039954/cpre_foundationlevel_syllabus_en_v.3.3.0.pdf#page=29)区分探索型原型和演进型原型。前者帮助团队理解问题、澄清需求或比较方案，研究后可以舍弃代码。后者计划成为系统继续建设的基础，团队从一开始就要明确工程质量、维护责任和进入生产前还要补足的条件。

原型用途、保真程度和覆盖范围可以分别选择。横向铺开多个环节的草图适合研究导航。纵向做深一次真实调用，便于研究兼容性。外观逼真的改期演示仍可只用模拟数据。[自定义工作状态的教学推演](../topics/prototype.md#status-intent)分别用交互试验和新旧接口试验回答两个问题，保留对设计有用的发现。

### 原型证据不足与实现偏差 {#prototype-divergence}

两种常见失误需要分开追查。第一种，原型已经使人认出了正确做法，正式实现却给了另一条路径。先核对团队认可的是哪一版设计，再找工作项、实现、测试和交给用户的版本有没有继承那个决定。单凭入口不同，无法确定偏差发生在哪一环。

第二种，团队把大半套应用做出来，却说不出原型结果会改变哪个决定。某些路径做得更像真实服务当然可能有用：取决于这些路径能否让一个假设被推翻。以功能覆盖率衡量原型，等于提前承担实现成本，却不一定获得实施所需的知识。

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

**分别研究理解与技术可行性。** 体验设计师可用两种提示观察组织者何时决定通知参会人。架构师与开发人员另在获准的接口环境里查明预约身份、事件时间和查询行为。两项探索可以共用合成情形。前者不能证明设施方已分配，后者也不能证明人读懂了提示。可继续使用的代码和只用于比较的原型材料应分别注明。

## 用不同设计成果描述同一项行为 {#design-model-coordination}

[各专业的设计模型](./basis.md#basis-models)需要对同一项行为给出一致的解释。以会议室预订为例。原预约 R1 已撤销，同一房间、同一时段的新预约 R2 已生效。R1 的取消通知晚到，不能影响 R2。

状态模型分别记录两笔预约的状态。时序图标出 R1 的取消通知晚于 R2 生效的情形。接口约定说明通知如何标识对应的预约，缺少编号时如何查询正式记录。质量人员据此安排测试，保留两笔记录，核对通知到达后 R2 仍然有效。接手者从四份材料中应得到同一个答案。若体验稿要求“仍已确认”，时序却画成每收到一条取消就切换房间状态，问题在设计模型之间的冲突。修改原型上的文案不能消除这个冲突。

![R1 已撤销，R2 已生效。时序图显示 R1 的通知晚到，接口按预约编号识别对象，测试核对 R2 仍然有效。](../public/design-one-behaviour.svg)

*图　同一事件的四种设计表达。箭头指向需要相互吻合的四份专业材料，测试以两笔预约各自的有效状态为判据。*

### 一项要求怎样落到七种专业工作 {#design-responsibilities}

以上四种表达分别回答状态、先后、接口与观察问题。用同一场景组织实际工作时，还需查明每个专业将其用于什么决定。可参照 [arc42 的运行时视图](https://docs.arc42.org/section-6/) 选择会改变设计的情境。

- **业务与领域设计**　申请、分配和通知按实际语义区别。每笔分配可定位其业务身份和权源。原有效结果被取消产生的是对该具体分配的变化，不是对房间永久清空。分配的效力依据设施方的约定。
- **体验与交互设计**　日历链接指向对应申请；结果页面显示已确知的当前业务信息及其核实时间，对另一申请的状态不混用。尚无法取得必要依据时，明示未知与下一步；仅当有权方明确告知尚在办理时才显示等待分配。可用性研究观察组织者能否根据显示正确决定是否通知参会人。
- **系统与数据设计**　说明哪些能力在产品内部、哪些源于设施方；稳定关联申请、分配、房间时段及业务事件。系统记录自身获知事实的时间与权威结果效力依据须区分。按对象更新，不能按共享房间时段无差别覆盖。
- **接口与行为设计**　消息要可定位作用对象，规定重复、迟到、不完整以及来源不可达时怎样处置；不预设必须用某项数据库或消息技术。对缺少可靠身份的通知，可以尝试获准的权威核实途径；若无可靠方式，限制其影响并如实表达待核实范围。
- **安全与合规**　核对请求主体和可访问对象，避免仅凭预约编号取得不属于该主体的结果；必要时在实际服务边界重新判断权限。数据、身份以及第三方调用条件具体落到接口和处理设计中。
- **工程开发及运行设计**　如果复用当前平台，明确实际路由、共同接口、构建资源、环境和技术基线如何支持上述行为，尤其区分测试数据和真实记录。运行人员需要从适当记录辨别何时发生的是设施方状态变化、何时只是产品未取得信息，并具备向有权方接续处理的途径。
- **质量设计**　采用两笔不同身份而同房间时段的合成记录，建立可独立辨认的预期，在明确的运行条件下观察迟到取消之后 R1、R2 各自的实际状态以及用户所见；若规则改变为通知送达才生效，则本预期不能照搬。每项测试的适用对象和限制应保留，并另外安排真实集成证据，不能用合成通知宣称现场业务符合。

若旧客户端没有可靠标识，应先安排受控查证或限制它可承担的操作，明确在途预约怎样继续。改变义务的方案须回到产品负责人；不能仅修改提示或按房间覆盖本地记录。

从[边界与接口](https://docs.arc42.org/section-3/)开始，画出产品负责的行为和外部服务掌握的事实。以[质量情境](https://docs.arc42.org/section-10/)引入不同条件：正常到信、延迟到信、无法从来源核实。先描述各情境下用户应看到什么，再据此比较方案。把真正会左右方案的决策及重开条件写入[架构决定记录](https://docs.arc42.org/section-9/)，其余细节随所属规格维护。IREB 将模型和原型视为不同的需求表达与澄清方式；本书用同一业务对象、同一触发条件和同一预期结果连通它们。它们可以先后形成，也可以由不同专业并行起草，前提是使用同一套已知边界，并且在交付实施前消解矛盾。

## 自建、购买与责任边界

自建需要持续维护的能力。采购可能缩短建设时间，却引入供应期限、数据转移、可查证性和退出条件。若供方只保证自己的接口可用，却不承诺保存下游办事依据，采购并未解决这项责任。比较时应说明备选方案、技术和业务代价、失去的选择以及重开决定的条件。参见[从要求比较设计方案](../lookup/sources.md#discipline-sources)。

AWS 样例把工程评议与架构、预算、风险和供方合作等决定分别列出。涉及供方才需要相应的选择与约定。Chief（团队负责人）可以组织技术论证，在获准范围内确定做法。改变人群、权益、预算或风险承担时，Product Owner 要向有决定权的人说明影响。Human Owner（人类负责人）可以直接核对先前的承诺，也可以委托代理人岗位的任职者核对。两者都不能以业务偏好代替工程认可。

## 向实施团队移交设计成果 {#basis-work-design}

评议体验方案时，团队可以把部分问题留待后续解决，但要明确由谁处理。接手实现的成员要能从[现行设计依据](./basis.md#basis-information)找到适用的界面版本、接口约定和例外，以及相应的[架构取舍](./practices.md#practice-09)。假设采购了一个预览组件，它能展示受限文件，却只在第一次下载时检查资格。设计图上的“取消访问”究竟还能阻止哪一种取用，就成了采购选择和架构边界共同决定的事。

AWS 样例对自建、采购、合作与复用分别考虑成本、控制能力、交付速度与退出代价。把选择交给工程方时，连同无法撤回的副本、供方承诺和必须补足的行为一起移交。

体验设计人员把[键盘、输入方式和屏幕条件](./fields.md#web-interaction)落实到交互规格，说明用户怎样发起操作、辨认结果、从错误中恢复。[Web 交互设计](../topics/web.md#web-practice-interaction)和[可访问性要求](../topics/web.md#web-practice-accessibility)为质量人员设计测试、为[计划人员准备环境](./plan.md#basis-work-plan)提供依据。界面、接口、保护规则和测试设计须针对同一业务行为，采用相互兼容的版本。

进入 [Plan](./plan.md#phase-plan) 时，实施团队应能从一项要求找到相关的业务规则、交互设计、数据、接口、保护措施、验证办法和未决依赖。团队据此判断需要哪些技能、工作量有多大、何时能取得试验环境和供方支持。设计评议通过，只能说明方案在所列条件下可建。人员能否到位、产品何时可以开放，仍要另外决定。

### 从一个用户动作确定交接内容 {#design-transfer}

可以从一项具体行为反推需要交付的知识。假设选定“从搜索结果进入交付，取回指定修订，返回后继续原查询”。体验人员给出应恢复的筛选与选中状态，架构人员说明交付和修订的对应关系，开发人员明确路由、构建资源与外部登录回跳的处理，质量人员用同名的两份不同修订区分误取和状态丢失。仅交一份可点击原型，接手者仍不知道哪些行为可以改。

若交付标识仍待外方确认，可先比较交互、准备两份合成修订和独立判据，也可研究按对象查证的接口。真实下载和旧链接兼容仍受影响。Plan 应据此区分能先开展的工作与真正受阻的结果。参见[原型研究与工程实现](../topics/prototype/implementation.md#impl-ready)。

对预约查询，产品负责人确认方案仍服务原定用户，业务分析师追踪未承接的要求，架构及体验人员交出一致的接口和动作依据。开发、质量和运行人员分别指出实现、独立预期和现场还欠缺哪些条件。负责技术组织的成员协调冲突，涉及增资、外方责任及风险承担时交具备相应权力的人决定。详见[联调工作的实际条件](./plan.md#booking-plan)。

## 专业案例　离线工作与权限撤销的冲突 {#example-design}

巡检人员在没有网络的地方也要查看设备图纸。只在联网时取图，容易控制访问，却会在现场失去作用。提前保存一份副本，能让人离线工作，却无法保证远端撤销权限的那一刻，离线设备就停止显示。若只准使用最新图纸，断网以后还多了一个问题，设备怎样知道远端有没有换图？

先分清巡检人员是要回看上一次检查用的图，还是要据图调整设备。前一种用途可以查历史版本，后一种可能要求当场确认当前有效的修订。比较[即时查询和保留本地副本](./architecture.md#quality-scenario)时，先看这两种用途各自需要什么保证。

若约定允许在规定期限内使用已核图纸，设备应显示修订和最近同步时间，到期后暂停相关操作。若调整设备前必须即时核实，昨天的副本即使一直没变，也不能说明今天仍然有效。团队需要另找可靠的确认途径，或回到 [Define](./define.md#basis-work-define) 重议离线工作范围。

图纸已经作废和设备已经得知作废是两件事。设计还要说明失联期间哪些工作必须暂停，恢复联络后如何找出受影响的操作。能否区分[事实与当前所知](./fields.md#state)，决定了现场[能否在无人即时接管时保持安全](../evolution/autonomy.md#beyond-supervision)。

假如方案要求设备离线前取得最新图纸，实施团队首先要知道，谁能提供可辨认的修订和生效时间。若资料源本身无法提供，就得重新设计。若资料已经具备，下一步便是让负责同步和验证的成员能在获准的环境中实际使用它。这是 [Plan](./plan.md#phase-plan) 要落实的条件。

## 后续变化：从查询分配到代办取消 {#design-delegated-change}

首期产品负责代交申请和查询，撤销由设施方办理。后来有人希望让助理主动取消预约，这是新的写入责任。以下沿用[会议室代办的七项决定](../topics/decisions.md#decision-case)，只解释哪些条件改变了工作范围。

- **Discover　D1 允许调查。** 研究为何需要代办、怎样表达单次同意以及哪些旧确认可能被误用。长期授权与真实用户开放不在本次范围。
- **Define　D2 限定试点。** P3 第二稿先是建议。负责人按其中的指定内容和既有 BL2 保护条件，允许甲场地受控试点开发和交付。乙场地及长期授权仍在范围外。
- **Design　D3 落实业务保护。** 假设担任 Chief 的成员取得相应技术决定权。用户确认具体安排后，若办理前已改期，有权处理方必须将确认对象、有效授权与实际取消绑定。先查后无条件取消仍会错撤新安排。

此处要防的是旧确认导致错误写入，首期要防的是迟到消息污染查询结果。两者都依赖正确的对象身份，受影响的动作和担责方却不同。[Plan](./plan.md#phase-plan)据此安排不同的环境、接口与试验，后续对 C7、C8 的接受和开放分别作判断。

## Design 的来源与应用范围 {#basis-design}

[按专业角色查阅 Design 的成果与主责](../topics/roles/design.md#roles-design)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Design 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/README.md) · [固定流程原表第 242–276 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242-L276) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（24 项工作产物，11 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 复核方案能否兑现价值 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [业务价值核对](../topics/roles/design.md#aws-l243) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md) · [243](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L243) |
| 比较技术途径 | [Architect](../organization/team.md#role-architect) | [技术选项评估](../topics/roles/design.md#aws-l249) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md) · [249](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L249) |
| 说明系统方案 | [Architect](../organization/team.md#role-architect) | [架构说明](../topics/roles/design.md#aws-l250) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md) · [250](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L250) |
| 识别集成边界 | [Architect](../organization/team.md#role-architect) | [系统集成关系图](../topics/roles/design.md#aws-l252) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md) · [252](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L252) |
| 设计数据结构 | [Architect](../organization/team.md#role-architect) | [数据模型](../topics/roles/design.md#aws-l253) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md) · [253](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L253) |
| 约定接口行为 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [接口规格](../topics/roles/design.md#aws-l254) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md) · [254](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L254) |
| 分析防护风险 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect) | [威胁模型](../topics/roles/design.md#aws-l255) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md) · [255](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L255) |
| 分析用户历程 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [用户旅程图与服务蓝图](../topics/roles/design.md#aws-l258) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md) · [258](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L258) |
| 组织信息层次 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [信息架构规格](../topics/roles/design.md#aws-l259) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md) · [259](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L259) |
| 明确交互行为 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [交互与界面设计规格](../topics/roles/design.md#aws-l260) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md) · [260](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L260) |
| 设计视觉表达 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [视觉设计稿](../topics/roles/design.md#aws-l261) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md) · [261](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L261) |
| 试做原型 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [可操作原型](../topics/roles/design.md#aws-l262) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md) · [262](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L262) |
| 观察使用困难 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [可用性发现](../topics/roles/design.md#aws-l263) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md) · [263](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L263) |
| 评议可访问性 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [无障碍设计报告](../topics/roles/design.md#aws-l264) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md) · [264](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L264) |
| 向工程方移交设计 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [供实施使用的设计资料](../topics/roles/design.md#aws-l266) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md) · [266](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L266) |
| 用要求检验设计 | [Business Analyst](../organization/team.md#role-business-analyst)、[Security & Compliance](../organization/team.md#role-security-compliance) | [设计对需求的覆盖核对](../topics/roles/design.md#aws-l267) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md) · [267](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L267) |
| 更新要求与设计的对应关系 | [Business Analyst](../organization/team.md#role-business-analyst) | [更新后的需求追溯矩阵](../topics/roles/design.md#aws-l268) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md) · [268](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L268) |
| 评估采购方案 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [供应商评估表](../topics/roles/design.md#aws-l269) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md) · [269](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L269) |
| 明确业务规则 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务规则目录](../topics/roles/design.md#aws-l270) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md) · [270](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L270) |
| 依据设计重算收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [更新后的投资回报模型](../topics/roles/design.md#aws-l271) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md) · [271](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L271) |
| 调整测试设计 | [QA / Tester](../organization/team.md#role-qa-tester) | [与设计对应的测试设计](../topics/roles/design.md#aws-l272) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md) · [272](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L272) |
| 评估供方保障 | [Security & Compliance](../organization/team.md#role-security-compliance) | [供应商风险评估](../topics/roles/design.md#aws-l273) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md) · [273](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L273) |
| 协调人员与工期 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [设计工作安排](../topics/roles/design.md#aws-l274) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md) · [274](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L274) |
| 组织供方选择 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [供应商选型过程记录](../topics/roles/design.md#aws-l275) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md) · [275](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L275) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 决定自研、采购、合作或复用 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [自研、采购、合作或复用决定](../topics/roles/design.md#aws-l242) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md) · [242](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242) |
| 审议架构方向 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [管理层批准架构](../topics/roles/design.md#aws-l244) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md) · [244](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L244) |
| 复核预算与范围 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [范围与预算确认或变更请求](../topics/roles/design.md#aws-l245) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) · [245](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245) |
| 确定愿承担的风险 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Security & Compliance](../organization/team.md#role-security-compliance) | [获核准的风险处置决定](../topics/roles/design.md#aws-l246) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md) · [246](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L246) |
| 协调供方与合作方 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [供应商合作协议](../topics/roles/design.md#aws-l247) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md) · [247](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L247) |
| 治理层评议 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [指导委员会阶段决定](../topics/roles/design.md#aws-l248) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md) · [248](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L248) |
| 记录架构选择 | [Architect](../organization/team.md#role-architect) | [架构决策日志](../topics/roles/design.md#aws-l251) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md) · [251](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L251) |
| 选择防护设计 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect) | [防护方案获准](../topics/roles/design.md#aws-l256) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md) · [256](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L256) |
| 评议安全与合规 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Architect](../organization/team.md#role-architect)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [设计安全与合规批准](../topics/roles/design.md#aws-l257) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md) · [257](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L257) |
| 确认体验设计 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer)、[Product Owner](../organization/team.md#role-product-owner) | [获准的体验设计成果](../topics/roles/design.md#aws-l265) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md) · [265](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L265) |
| 留存评议结论 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [设计评议决策日志](../topics/roles/design.md#aws-l276) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md) · [276](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L276) |

</details>

前一阶段　[Define　明确产品承诺](./define.md#phase-define)　·　接着读　[Plan　落实执行与服务条件](./plan.md#phase-plan)

<details>
<summary>Presentation · 本章相关页</summary>

[Presentation 59 · Design　原型要帮助团队作出选择](../presentations/team-development/index.md#slide-24)

[Presentation 62 · 把同一条规则写进设计、实现和测试](../presentations/team-development/index.md#slide-35)　·　[Presentation 60 · 撤销旧预约，不能误伤同一时段的新预约](../presentations/team-development/index.md#slide-25)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
