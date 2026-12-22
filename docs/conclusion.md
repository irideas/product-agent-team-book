# 结语　把工作托付出去以后 {#conclusion}

[总纲与全书地图](./index.md#overview)　/　[结语与查阅](./index.md#reading-aids)　/　[协作成效回顾](./index.md#closing)　/　结语　·　[查术语](./lookup/terms.md#terms)

回到[引言](./introduction.md#introduction)里那句补充。即使事情不能早点办完，早些知道还来不来得及，也可能帮人作出选择。下次再谈起这个想法，你还得从头解释一遍吗？还是已经有人查清了用户何时需要消息、办理方何时能给出可靠答复，并把仍需你取舍的地方带了回来？

先看当初的[协作基线](./introduction.md#intro-cooperation)。大家共同确认了什么目的、要求、职责和规则？接下来的人拿到成果，能据此做什么？把这两个问题分开，才能看出哪一次欠的是共同约定，哪一次约定已经清楚，实际工作却没跟上。下面用书中提出的做法重新判断当时的困难，效果还要在实践中检验。

## 讲过许多次，为什么还得重讲 {#after-intent}

设想有人说起一次让他着急的等待，随口提到可以做个进度页面。若团队只记住了页面，下一次讨论就会从页面有哪些功能开始。等到有人追问用户究竟要赶在什么时候作什么决定，最初的困难又得重讲。

产品方向需要有人持续负责。人可以直接组织团队，也可以与 Personal Agent（个人智能体）共同履行 [Product Owner 的责任](./lookup/terms.md#terms-owner)。在 [Discover](./development/discover.md#basis-work-discover)，受任为 Delegate（受托代表）的 Personal Agent 可以先找回上次取舍的理由，分清已经查到的事实、尚有分歧的解释和只有本人能补足的背景。遇到会改变方向的未知，[带着对后果的理解主动问](./organization/owner.md#inquiry)。到 [Define](./development/define.md#basis-work-define)，Product Owner 要让团队知道这一次究竟答应了谁什么，什么情形下原来的办法可以放弃。

这样，面对一个新建议，团队就能分辨它改变的是实现手段，还是原先答应给用户的结果。前者可以在授权内改进，后者须把影响和选择交给有决定权的人。人还会被问到重要的问题，却不必重建整个来龙去脉。

## 原型做对了，产品仍然走样 {#after-alignment}

对照 [Design 中两轮原型的差别](./development/design.md#prototype-divergence)。如果团队已经选定方案，先找回[设计要求保留的行为](./development/design.md#prototype-to-build)，再对照实际产品。设计人员交出必须保留的用户选择和允许变化的部分。实现人员在 [Build](./development/build.md#basis-work-build) 说明哪次操作改变了业务状态。质量人员从用户的入口走完那段工作，查结果有没有改变。

沿用改期的例子。旅客看过差价后退出，原票还能正常使用，即使界面换了布局，受保护的选择也可能仍在。若原票已经失效，哪怕画面与原型一模一样，也该追查实现或外部约束。[查清原票在哪一步失效](./development/verify.md#return-paths)，才能决定应当修正实现、改选方案，还是请有权者重议承诺。

## 另一轮，原型越做越像产品，设计却还没选定 {#after-prototype}

当初我们花了接近开发的力气，仍说不清原型帮助排除了什么错误选择。缺的是决定怎样使用这份成果的依据。

回到 [Design 的原型取舍](./development/design.md#prototype-purpose)。设计人员先找出最可能让用户做错的一步，说明看见什么行为就应改变设计。若旅客仅凭页面就误以为改签成功，团队已经有理由重做提示。若要知道等待时会不会重复提交，就把等待和重试做出来。若要保证不会重复扣款，工程人员还得追到真实的支付约束。

这时，设计人员知道何处可以停手。工程人员也知道哪些结论值得沿用，哪些风险还得自己解决。一个被弃用的原型，完全可能让团队少建一套错误的系统。

## 工作已经分了，下一位却接不下去 {#after-handoff}

在 [Design 向实施团队交接](./development/design.md#basis-work-design)时，Chief（团队负责人）要从下一步依赖的决定往回看。哪些业务规则已经明确？接口怎样配合？谁能解释异常时如何保护用户？哪些限制会改变原来的产品承诺？

如果没人负责把设计选择合成一套可实施的方案，Chief 就得[安排专业分工](./organization/team.md#staffing)，让相关人员一起解决接口、权限和风险之间的冲突。若已有明确约定，记录却只写着“设计已完成”，就在 [Plan](./development/plan.md#ready-work) 找到承接者实际可以使用的那份方案。拿不到时，先补交缺件，暂缓依赖它的工作。

开发人员拿到足以动手的设计，说明这一步的交件有了用处。设计人员仍要解释取舍。若负责解释的人也要换，就要另行确认[谁接下这项责任](./organization/team.md#handoff)、能否查到原决定、有没有处置例外的权限。

缺少真实接口时，团队仍可以继续已经获准的交互试验。依赖真实接口的保证则须保留为未知。

## 消息一直在来，工作却停了 {#after-interruption}

若方案齐备，负责实施的人却用不了指定环境，Chief 首先要[查明受限范围](./development/plan.md#ready-work)。只有当前成员无法访问，另一位已获准的专业人员可能今天就能接上。若限制适用于整组人，换人接单只会多一次等待。

Delegate 应把受阻的工作和已经承诺的结果联系起来。原授权内可以调整分工的，由 Chief 组织。若替代方案将改变资料用途或用户权益，就把影响和可选办法交给有权者决定。[没有等到回复](./organization/owner.md#silence)时，原来获准且不受影响的工作仍可继续。要判断是否还需介入，Delegate 得弄清原先卡住的那一步由谁接手，已经做到了哪里，还有哪项条件需要补足。

## 团队做过了，用户仍然用不上 {#after-use}

从 [Build](./development/build.md#basis-work-build) 交出的软件和配置，能解释开发人员跑通了什么。到了 [Verify](./development/verify.md#basis-work-verify)，质量、业务和运行人员要分别说明，这组结果能支持哪些用户、用途和环境。若依据只来自开发环境，有权决定开放的人就能看见还缺哪一段。

[Launch](./development/launch.md#basis-work-launch) 要查获准范围与实际影响是否相符，目标用户从哪里进入，哪些人还在走旧路径。[Operate](./development/operate.md#basis-work-operate) 要追到此前受阻的用户能否办完事情。即使他们终于能用上新功能，最初的困难也可能依然存在。这时，[Iterate](./development/iterate.md#basis-work-iterate) 要重新比较实际收益和当初愿意投入的理由。

这也给了我们一个判断合作有没有改善的办法。下一次，你能不能只带着一个还没想清楚的问题来，和团队一起弄清它，又在离开会话之后，让专业工作继续？等你回来时，团队也许建议停下，也许已经交出了可用的改变。重要的是，你能看见他们凭什么这样判断，谁的处境真的变了，还有哪项取舍需要你。

[宣讲 61–64 · 从反复重讲到实际使用](./talks/web.md#slide-61)

[回到引言](./introduction.md#introduction)　·　[按问题重读](./index.md#by-question)　·　[全书目录](./index.md#contents)
