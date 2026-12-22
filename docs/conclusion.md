# 结语　把工作托付出去以后 {#conclusion}

[总纲与全书地图](./index.md#overview)　/　[结语与查阅](./index.md#reading-aids)　/　[协作成效回顾](./index.md#closing)　/　结语　·　[查术语](./lookup/terms.md#terms)

回到[引言](./introduction.md#introduction)。一个可以亲手试的原型，让我们第一次能指着具体操作说出自己的期望。可当试用版能登录了，点进「对话起稿」，首先看到的仍是一张表单。另一轮，试做投入接近开发，却没帮我们选定下一步。两次都得回来重新协调，起点却不同。

不妨沿着产品开发的九个阶段往回找。我们到底说清了什么？下一位接手时，哪些判断已有依据？以下是可以据此采取的做法。它们不能倒过来证明当时是谁出了错，也不能证明问题已经解决。

## 讲过许多次，为什么还得重讲 {#after-intent}

“像聊天一样，有来有回”说出了期望。人输入一段还不完整的想法后，希望得到追问、看到可修改的起稿，还是先选择素材？这些都是可能的解释。当时我们连怎样从原型开始对话也没有看明白。要让[下一位接得住](./introduction.md#intro-cooperation)，就得分清哪部分已经说定，哪部分还要通过试用来选择。

产品方向需要有人持续负责。人可以直接组织团队，也可以与 Personal Agent（个人智能体）共同履行 [Product Owner 的责任](./lookup/terms.md#terms-owner)。在 [Discover](./development/discover.md#basis-work-discover)，受任为 Delegate（受托代表）的 Personal Agent 可以先找回上次取舍的理由，分清已经查到的事实、尚有分歧的解释和只有本人能补足的背景。遇到会改变方向的未知，[带着对后果的理解主动问](./organization/owner.md#inquiry)。到 [Define](./development/define.md#basis-work-define)，Product Owner 要让团队知道这一次究竟答应了谁什么，什么情形下原来的办法可以放弃。

这样，面对一个新建议，团队就能分辨它改变的是实现手段，还是原先答应给用户的结果。前者可以在授权内改进，后者须把影响和选择交给有决定权的人。人还会被问到重要的问题，却不必重建整个来龙去脉。

## 想要的体验，在哪一步变成了共同要求 {#after-alignment}

对照 [Design 中两轮原型的差别](./development/design.md#prototype-divergence)。先看第一轮。假如用户说完一个念头后，还能补上一句更正，下一步应当沿用哪些输入？如果团队尚未决定这个问题，设计人员就要拿出不同交互，让人试着继续，找出哪种做法符合期望。

如果已有[明确的交互约定](./development/design.md#prototype-to-build)，就查 [Build](./development/build.md#basis-work-build) 中哪次操作保留了更正、实际入口运行了哪个版本。再从 [Verify](./development/verify.md#return-paths) 追到同一路径，观察人能否把想法补完。第一屏是表单，足以提出疑问。只有弄清后续操作和当时适用的约定，才能判断要改要求、交接、实现还是开放配置。

## 另一轮，原型越做越像产品，设计却还没选定 {#after-prototype}

当初我们花了接近开发的力气，仍说不清原型帮助排除了什么错误选择。缺的是决定怎样使用这份成果的依据。

回到 [Design 的原型取舍](./development/design.md#prototype-purpose)。先问哪种发现会让我们放弃当前设想。假如要比较两种开始方式，设计人员可以用同一段零散想法，让创作者自己找到下一步。若两种都使人停住，已经有理由重选。若还得看人在得到第一条回应后怎样更正，就让原型支持这个来回。只有必须观察的差异需要更真实的实现时，追加投入才有明确用途。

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

把两轮经历放在一起看，第一轮要查清已经说出的体验怎样成为共同要求，并沿真实入口确认结果。另一轮要在投入更多工作以前，先说清什么观察足以改变选择。两件事都能让人少接回一部分协调工作，前提是团队拿到依据，也有人能据此行动。

[回到引言](./introduction.md#introduction)　·　[按问题重读](./index.md#by-question)　·　[全书目录](./index.md#contents)

[宣讲回看两轮返工](./talks/web.md#slide-81)　·　[按专业贡献查阅十四种角色](./talks/web.md#slide-84)
