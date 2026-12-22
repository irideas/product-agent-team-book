# 从想法到实际使用　逐页讲稿 {#talk-web}

这份宣讲配合《探索 Personal Agent 组织 Agent Team 开展自主产品开发》。开头和结尾回看两轮真实的产品试做。中间的《潮汐》用来推演一位创作者怎样跨设备接着写，作品、数字与故障均为教学设定。

可以[从开场读起](#slide-03)，也可以[查十四种专业角色](#slide-84)或打开[完整 PDF 投影版](/team-development.pdf)。

## 按问题选读 {#talk-contents}

- [从一份可试的原型开始](#web-intent)　我们把什么交出去了，又接回了什么？（第 3–6 页）
- [谁能代表人，谁作专业判断](#talk-organization)　从个人协作到团队分工（第 7–16 页）
- [值得做什么，怎样交给团队](#talk-map)　Discover 到 Plan 的四个问题（第 17–26 页）
- [方法怎样进入这次保存](#talk-methods)　项目采用、岗位胜任与 Build（第 27–41 页）
- [让创作者真正用得上](#talk-web-practice)　Web 实践与 Verify（第 42–52 页）
- [把依据留给接手的人](#talk-continuity)　工作空间、Launch 与在途交接（第 53–60 页）
- [恢复到哪一步才算数](#talk-operate)　Operate 与 Iterate（第 61–68 页）
- [可以放心交出去多少](#web-autonomy)　渐进自主、监督与接管（第 69–80 页）
- [两轮返工，从哪里改起](#talk-return)　回到开场的真实经历（第 81–83 页）
- [附页 · 十四种专业角色](#talk-roles)　按贡献和接手关系查阅（第 84–91 页）

### 01　探索 Personal Agent 组织 Agent Team 开展自主产品开发 {#slide-01}

![第 1 页投影，探索 Personal Agent 组织 Agent Team 开展自主产品开发](../public/lecture/01.webp)

为什么有的想法很快能试，到了交付时仍要人一遍遍解释？先从我们亲历的两轮返工谈起，再用一份创作的保存和找回，看看专业工作怎样接续。实线从意图指向使用，虚线表示实际结果会改变原来的选择。

参阅　[回到正文](../introduction.md#introduction)

[宣讲目录](#talk-contents)　·　[PDF 第 1 页](/team-development.pdf#page=1)　·　[下一页](#slide-02)

### 02　从愿意托付，到有依据地接手 {#slide-02}

![第 2 页投影，从愿意托付，到有依据地接手](../public/lecture/02.webp)

开场和结尾取自两轮不同的实践。中段创作工作台里的作品、数字、权限、故障和补救都是教学推演。附页解释 AWS 样例的十四种专业角色。

参阅　[回到正文](../index.md#routes)

[上一页](#slide-01)　·　[宣讲目录](#talk-contents)　·　[PDF 第 2 页](/team-development.pdf#page=2)　·　[下一页](#slide-03)

## 从一份可试的原型开始 {#web-intent}

[03　为什么想把研发工作交出去？](#slide-03)　·　[04　试用版能登录，进去以后呢？](#slide-04)　·　[05　两次都要返工，先查的事相同吗？](#slide-05)　·　[06　怎样让团队持续做出符合目的的产品？](#slide-06)

### 03　为什么想把研发工作交出去？ {#slide-03}

我们想做一个创作工作台，却还说不清它该长什么样。

![第 3 页投影，为什么想把研发工作交出去？](../public/lecture/03.webp)

**我们希望少花精力反复解释和催办，关键的产品选择仍由人来做。**

原型把大家各自想象的东西摆到了一起。这给了我们把后续工作交出去的理由。下一页对照试原型时表达的期望和试用版能直接看到的入口。

参阅　[回到正文](../introduction.md#intro-benefits)

[上一页](#slide-02)　·　[宣讲目录](#talk-contents)　·　[PDF 第 3 页](/team-development.pdf#page=3)　·　[下一页](#slide-04)

### 04　试用版能登录，进去以后呢？ {#slide-04}

试原型时，我们说清了想要的体验。至于原型里该怎么开始对话，当时我们也没看明白。

![第 4 页投影，试用版能登录，进去以后呢？](../public/lecture/04.webp)

**登录后点进“对话起稿”，首先看到的却还是表单。**

当时能看到的是这个入口先显示表单。这不排除后面还有对话功能，也不能拿开发环境的多轮演示证明试用版已经做到。对布局与风格的肯定不等于认可整套原型。要解释返工，先分清原型在当时起了什么作用。

参阅　[回到正文](../introduction.md#intro-foundation)

[上一页](#slide-03)　·　[宣讲目录](#talk-contents)　·　[PDF 第 4 页](/team-development.pdf#page=4)　·　[下一页](#slide-05)

### 05　两次都要返工，先查的事相同吗？ {#slide-05}

原想交出去的协调工作，又得自己接回来。两轮经历里，问题可能出在不同的地方。

![第 5 页投影，两次都要返工，先查的事相同吗？](../public/lecture/05.webp)

**先问原型能帮人作什么选择，再追问哪些选择有依据交给团队实现。**

这两组问题还需要证据。复杂的交互有时就需要做得逼真。关键在于它能帮助作出什么决定，以及决定以后怎样交给下一位。

参阅　[回到正文](../development/design.md#prototype-divergence)

[上一页](#slide-04)　·　[宣讲目录](#talk-contents)　·　[PDF 第 5 页](/team-development.pdf#page=5)　·　[下一页](#slide-06)

### 06　怎样让团队持续做出符合目的的产品？ {#slide-06}

把眼光从一次返工移开。换个产品、换一批人，这套协作还能不能兑现承诺？

![第 6 页投影，怎样让团队持续做出符合目的的产品？](../public/lecture/06.webp)

**先看人能把什么交给助手，再跟随一项创作任务，看专业团队怎样接手。**

接下来把三件事放在一起看。人可以很快说出目标，但对外代表需要授权，判断能否做到需要专业依据。先分开这些责任，随后再用同一个人的两份作品检验。

参阅　[回到正文](../introduction.md#intro-next)

[上一页](#slide-05)　·　[宣讲目录](#talk-contents)　·　[PDF 第 6 页](/team-development.pdf#page=6)　·　[下一页](#slide-07)

## 谁能代表人，谁作专业判断 {#talk-organization}

[07　离开对话以后，工作靠什么继续？](#slide-07)　·　[08　“接着做”究竟卡在哪一步？](#slide-08)　·　[09　哪部分由人亲自承担，哪部分可以托付？](#slide-09)　·　[10　几位成员一起担任 Delegate，谁能对外答复？](#slide-10)　·　[11　有人说“加个预览就好”，谁可以提出反对？](#slide-11)　·　[12　加入团队、担任岗位、获得权限有什么区别？](#slide-12)　·　[13　人换了，哪些决定还有效？](#slide-13)　·　[14　Dot 和 Codex 能怎样配合？](#slide-14)　·　[15　看得见任务窗口，就能派工吗？](#slide-15)　·　[16　先让哪些专业参与，才能弄清受阻的原因？](#slide-16)

### 07　离开对话以后，工作靠什么继续？ {#slide-07}

有了能试的原型，我们愿意把更多工作交出去。先看个人智能体（Personal Agent）能接住哪一段。

![第 7 页投影，离开对话以后，工作靠什么继续？](../public/lecture/07.webp)

**一个助手能接上谈话，换一位成员却可能只拿到一句“继续做”。**

不同产品提供的能力各异。主动研究可读取获准的信息，后续改动还需权限。云端和本地举的是可能的配置，不能假定互通。下一位接手者需要知道做什么、为什么、谁作了决定和哪里还有分歧。

参阅　[产品示例 · ChatGPT Dots](https://openai.com/index/introducing-dots/)　·　[OpenAI · 主动研究的只读边界](https://openai.com/index/how-we-build-safety-security-and-privacy-into-dots/)　·　[本书 · 协作条件](../introduction.md#intro-benefits)

[上一页](#slide-06)　·　[宣讲目录](#talk-contents)　·　[PDF 第 7 页](/team-development.pdf#page=7)　·　[下一页](#slide-08)

### 08　“接着做”究竟卡在哪一步？ {#slide-08}

下面是创作工作台的教学推演。假设有人希望继续昨天的创作，暂时还不知道他遇到了什么。

![第 8 页投影，“接着做”究竟卡在哪一步？](../public/lecture/08.webp)

**用户少催了几次，和团队更早发现读错版本，要分别拿结果说明。**

先用现有信息查清事实。只有人能补足且会影响选择的背景，才值得主动问。对照全部本应服务的人，包含没人接手、失败、需要补救的情形。重述、跟催和返工成本下降，与产品判断更准确，是两种待证收益。

参阅　[本书 · 协作带来的实际改变](../organization/collaboration.md#benefit)　·　[本书 · 主动提问与专业取证](../organization/owner.md#inquiry)

[上一页](#slide-07)　·　[宣讲目录](#talk-contents)　·　[PDF 第 8 页](/team-development.pdf#page=8)　·　[下一页](#slide-09)

### 09　哪部分由人亲自承担，哪部分可以托付？ {#slide-09}

本书用 Product Owner 表示持续的产品责任。人类负责人（Human Owner）可以直接组织团队。

![第 9 页投影，哪部分由人亲自承担，哪部分可以托付？](../public/lecture/09.webp)

**同一位 Personal Agent 可以只提建议，也可以受任。两种安排的责任不同。**

举例说，获准调查本人工作台上的受阻原因，并不意味着能把作品交给其他用户查阅。Delegate 不是一种产品类型，也不是专业执行团队中的指挥岗位。人和助手如何共同履责，要随实际条件调整。

参阅　[本书 · 三种安排](../organization/collaboration.md#arrangements)　·　[本书 · Delegate 的岗位范围](../organization/owner.md#fit)

[上一页](#slide-08)　·　[宣讲目录](#talk-contents)　·　[PDF 第 9 页](/team-development.pdf#page=9)　·　[下一页](#slide-10)

### 10　几位成员一起担任 Delegate，谁能对外答复？ {#slide-10}

教学设定。人只授权小组查清原因、安排一次受限试用。扩大试用和改变产品承诺仍由本人决定。

![第 10 页投影，几位成员一起担任 Delegate，谁能对外答复？](../public/lecture/10.webp)

**共同履责不把个人特许扩给全组。意见相左时，要说明依据和仍待决定的事。**

示意图按职责分开画，不限定人数。成员可以兼任，Leader 也可以另获授权。若争议来自不同版本，回到生效依据。若争议来自价值取舍，保留两种选择的实际影响，交有权者决定。

参阅　[本书 · 共同依据与分工复核](../organization/owner.md#review)　·　[本书 · 代表权的收回](../organization/collaboration.md#return)

[上一页](#slide-09)　·　[宣讲目录](#talk-contents)　·　[PDF 第 10 页](/team-development.pdf#page=10)　·　[下一页](#slide-11)

### 11　有人说“加个预览就好”，谁可以提出反对？ {#slide-11}

Product Agent Team 是承担专业研发的团队。产品一侧说明目的，团队要能提出有依据的异议。

![第 11 页投影，有人说“加个预览就好”，谁可以提出反对？](../public/lecture/11.webp)

**Chief 要说明何时能安全显示预览。要不要为此缩小首批范围，交有权者决定。**

图中是责任位置，不能用格子数推定人数。Chief 综合的对象必须是同一版本和环境下的专业证据，不能把未验证的路径改成通过。Delegate 可以带回选择，不能替代 Chief 作专业判断。

参阅　[本书 · 独立专业判断](../organization/team.md#professional-review)　·　[本书 · 分派与转交](../organization/team.md#assignment)

[上一页](#slide-10)　·　[宣讲目录](#talk-contents)　·　[PDF 第 11 页](/team-development.pdf#page=11)　·　[下一页](#slide-12)

### 12　加入团队、担任岗位、获得权限有什么区别？ {#slide-12}

以质量顾问为例。上行举例说明任职，下行说明他以什么身份参与组织。这两条关系可以分别成立。

![第 12 页投影，加入团队、担任岗位、获得权限有什么区别？](../public/lecture/12.webp)

**顾问参加了团队，也可能没有接任质量岗位。岗位空缺时，职责仍要有人接手。**

上行假设另有任职依据，下行本身不能推出上行。ORG 的 member 从成员关系指向参与者，组织可沿 organization 找到，memberDuring 可选。heldBy 能反查任职者，postIn 指向岗位所在组织。本书借用关系词，另外定义 Delegate、Chief、Worker 的分工及胜任、授权和独立性要求。

参阅　[W3C ORG §2.2 · 岗位与成员关系](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships)　·　[§5.3 · Membership](https://www.w3.org/TR/vocab-org/#class-membership)　·　[本书应用 · 角色与任职](../organization/team.md#posts)

[上一页](#slide-11)　·　[宣讲目录](#talk-contents)　·　[PDF 第 12 页](/team-development.pdf#page=12)　·　[下一页](#slide-13)

### 13　人换了，哪些决定还有效？ {#slide-13}

质量负责人暂时离开。团队收到“已接手”的回复，能否让接替者立刻开放新入口？

![第 13 页投影，人换了，哪些决定还有效？](../public/lecture/13.webp)

**先核对指定成员拿到了什么、已经做了什么。通道确认收到，只能说明消息被受理。**

真正接手需要接受责任、能取到现行条件、能继续做未完工作。把本人临时特许同仍有效的产品决定分开。即便两人确实分别作答，若两人依据都是同一份未经确认的转述，也不能认作两份独立事实。

参阅　[本书 · 换任后的职责与权限](../organization/team.md#succession)　·　[本书 · 实际胜任](../organization/team.md#performance)

[上一页](#slide-12)　·　[宣讲目录](#talk-contents)　·　[PDF 第 13 页](/team-development.pdf#page=13)　·　[下一页](#slide-14)

### 14　Dot 和 Codex 能怎样配合？ {#slide-14}

三种可选安排。D1 是担任 Delegate 的 Dot，C 指 Codex 成员，B 指 Dot 后台成员。

![第 14 页投影，Dot 和 Codex 能怎样配合？](../public/lecture/14.webp)

**第三行中 D1 也召集 B1。即使后台成员不能互访，仍由 B1 组织分工、综合判断。**

三个横行相互独立，代号只在各自安排中有效。首行由 C1 作专业分工，D1 按约向后台成员派工。中行是 Codex 自己委派。末行 D1 按约召集 B1、B2、B3，再按 B1 的专业安排发出专项任务。虚线可以经有权中转者完成，不假定跨工具直接互访。

参阅　[产品机制 · Dot 任务](https://learn.chatgpt.com/docs/dots/tasks-and-memory)　·　[Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)　·　[本书的分派安排](../organization/team.md#assignment)

[上一页](#slide-13)　·　[宣讲目录](#talk-contents)　·　[PDF 第 14 页](/team-development.pdf#page=14)　·　[下一页](#slide-15)

### 15　看得见任务窗口，就能派工吗？ {#slide-15}

Subagent 指由另一位智能体委派任务的成员。它可以担任不同岗位，判断职责要回到具体委托。

![第 15 页投影，看得见任务窗口，就能派工吗？](../public/lecture/15.webp)

**工具决定消息能走哪条路。谁能派工、谁能转交、谁对结论负责，分别有据可查。**

沿前页三个安排阅读。可以受任不表示每个运行环境都具备这些能力。若通道中断且无法送达，保留未接手状态，找获准的替代交接路径。不能把能看到会话当作同意承担工作，更不能把工具能力当作上线许可。

参阅　[Dot 任务与记忆](https://learn.chatgpt.com/docs/dots/tasks-and-memory)　·　[Subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)　·　[本书 · 从任职到接续](../organization/team.md#handoff)

[上一页](#slide-14)　·　[宣讲目录](#talk-contents)　·　[PDF 第 15 页](/team-development.pdf#page=15)　·　[下一页](#slide-16)

### 16　先让哪些专业参与，才能弄清受阻的原因？ {#slide-16}

亚马逊云科技（AWS）样例的十四种角色贯穿产品开发生命周期（PDLC）。团队按需设岗。

![第 16 页投影，先让哪些专业参与，才能弄清受阻的原因？](../public/lecture/16.webp)

**先回到 Discover，看看面对两份同名作品，创作者究竟在哪里停了下来。**

十四种专业角色支撑九阶段的主要工作，不规定要有十四个人。Role 按专业贡献查，Post 按组织责任查。不同产品还要补足各自的义务。具体角色何时进入及向谁交付可查角色附页。顺读接“昨天写到一半，今天该打开哪一份”。接下来借用九阶段看同一项工作会怎样变。阶段给我们一条读路，负责判断的人和实际使用的条件仍要逐项确认。

参阅　[AWS 样例 · 十四种专业角色](../organization/team.md#aws-roles)　·　[本书 · 阶段中的专业职责](../organization/team.md#professional-posts)

[上一页](#slide-15)　·　[宣讲目录](#talk-contents)　·　[PDF 第 16 页](/team-development.pdf#page=16)　·　[下一页](#slide-17)

## 值得做什么，怎样交给团队 {#talk-map}

[17　怎样把“接着做”交到创作者手里？](#slide-17)　·　[18　昨天写到一半，今天该打开哪一份？](#slide-18)　·　[19　什么值得问人，什么该由团队查清？](#slide-19)　·　[20　只看打开作品的人，会漏掉谁？](#slide-20)　·　[21　现在值得做什么，哪些事先不做？](#slide-21)　·　[22　打开一份同名作品，就算找回了吗？](#slide-22)　·　[23　为了让人认出作品，可以显示最后一句吗？](#slide-23)　·　[24　多显示一句话，能帮人选对吗？](#slide-24)　·　[25　选对了作品，为什么还不能直接保存？](#slide-25)　·　[26　联调之前，各专业需要共同准备什么？](#slide-26)

### 17　怎样把“接着做”交到创作者手里？ {#slide-17}

产品开发生命周期（PDLC）按九类工作展开。每一步都要给下一位留下能用的判断。

![第 17 页投影，怎样把“接着做”交到创作者手里？](../public/lecture/17.webp)

[18　昨天写到一半，今天该打开哪一份？](#slide-18)　·　[22　打开一份同名作品，就算找回了吗？](#slide-22)　·　[24　多显示一句话，能帮人选对吗？](#slide-24)　·　[26　联调之前，各专业需要共同准备什么？](#slide-26)　·　[33　手机已经保存，电脑上的几行字怎么办？](#slide-33)　·　[49　收到两次保存请求，应该写入几次？](#slide-49)　·　[58　同一个人换回旧客户端，会不会把新版盖掉？](#slide-58)　·　[61　保存看板一片正常，为什么又少了一句？](#slide-61)　·　[65　完成续写的人多了，为什么还要追问？](#slide-65)

**工作可以并行、沿用或返回。先从创作者上次停下来的地方看起。**

本书借用 AWS 的九阶段样例。它为研发工作提供顺序线索，不要求所有项目逐项审批。看见错版要区分选错、读错以及上次没有成功保存。

参阅　[AWS · 九阶段](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)　·　[本书 · 阶段与成果](../development/lifecycle.md#phases)

[上一页](#slide-16)　·　[宣讲目录](#talk-contents)　·　[PDF 第 17 页](/team-development.pdf#page=17)　·　[下一页](#slide-18)

<span id="talk-discover"></span>

### 18　昨天写到一半，今天该打开哪一份？ {#slide-18}

假设你写了两份同名作品。你记得最后一句是“潮水退到了灯塔下”，却记不清保存时间。

![第 18 页投影，昨天写到一半，今天该打开哪一份？](../public/lecture/18.webp)

**先分清创作者遇到了哪种困难。若上次根本没保存成功，改列表也找不回来。**

两份同名作品都列出来，能证明的是工作台显示了两个条目。暂时不能判定目标作品是否在里面，也不知道最后一次编辑是否已经写入。

参阅　[本书 · Discover](../development/discover.md#phase-discover)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-17)　·　[宣讲目录](#talk-contents)　·　[PDF 第 18 页](/team-development.pdf#page=18)　·　[下一页](#slide-19)

### 19　什么值得问人，什么该由团队查清？ {#slide-19}

假设获准查询的记录证实，两份作品都已保存。创作者仍认不出想接着写的那一份。

![第 19 页投影，什么值得问人，什么该由团队查清？](../public/lecture/19.webp)

**人可直接组织团队，也可委任个人智能体担任代理人（Delegate），按授权分工。**

前页已经给出人能认出的线索，所以无需让人重述需求。个人智能体可以仅给建议，担任产品一侧的 Delegate 岗位才按约定承担组织责任。实际读取记录也需授权。

参阅　[本书 · Discover](../development/discover.md#phase-discover)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-18)　·　[宣讲目录](#talk-contents)　·　[PDF 第 19 页](/team-development.pdf#page=19)　·　[下一页](#slide-20)

### 20　只看打开作品的人，会漏掉谁？ {#slide-20}

一组教学数据。20 人回来续写，每人只看首次尝试，观察到当天结束。

![第 20 页投影，只看打开作品的人，会漏掉谁？](../public/lecture/20.webp)

**若只回访已打开的人，最需要改进的入口可能永远不在调查里。**

先明确入组条件、观察期限和完成标准。五个人没打开可能是找不到、无权读取，或主动放弃。不能由这组数字推出统一的原因，更不能把一次观察当作市场规模。

参阅　[本书 · 投入判断](../development/discover.md#investment-choice)　·　[统计范围与未知](../development/operate.md#service-evidence)

[上一页](#slide-19)　·　[宣讲目录](#talk-contents)　·　[PDF 第 20 页](/team-development.pdf#page=20)　·　[下一页](#slide-21)

### 21　现在值得做什么，哪些事先不做？ {#slide-21}

假设调查发现，有人找不到上次那份，也有人点对了却拿到旧版。重排列表能解决多少？

![第 21 页投影，现在值得做什么，哪些事先不做？](../public/lecture/21.webp)

**决定先投入调查或修复，还要明确长期承诺。改造项目结束后，旧作品由谁继续照管？**

调查推荐会改变投入范围。Discover 可以决定是否继续投入，Define 形成具体范围与决定权，Plan 还要落实人员和资源。一个有限的改造项目交出制品时，持续服务的责任仍需有人承接。

参阅　[投入与开工](../development/lifecycle.md#commitments)　·　[AWS · Discover](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md)

[上一页](#slide-20)　·　[宣讲目录](#talk-contents)　·　[PDF 第 21 页](/team-development.pdf#page=21)　·　[下一页](#slide-22)

<span id="talk-define"></span>

### 22　打开一份同名作品，就算找回了吗？ {#slide-22}

创作者从常用入口打开同一份未完成的作品，取回读取时服务端已确认的当前版本，接着写。

![第 22 页投影，打开一份同名作品，就算找回了吗？](../public/lecture/22.webp)

**主动查历史版除外。提示并保留本机未存改动，不擅自覆盖或合并。**

手机已存第 8 版，电脑重新打开仍见第 7 版，即使第 7 版是电脑上次收到回执的版本，也没有履行承诺。回执只说明那次保存的结果。没有回执要先查写入结果。这里限本人单独创作，主动打开历史版本不算默认接续。电脑上未保存的改动要提示并保留，不能悄悄合并或覆盖。

参阅　[本书 · Define](../development/define.md#phase-define)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-21)　·　[宣讲目录](#talk-contents)　·　[PDF 第 22 页](/team-development.pdf#page=22)　·　[下一页](#slide-23)

### 23　为了让人认出作品，可以显示最后一句吗？ {#slide-23}

末句可能暴露私人内容。先分清给本人辨认、分析成功率和交给其他服务处理这三种用途。

![第 23 页投影，为了让人认出作品，可以显示最后一句吗？](../public/lecture/23.webp)

**先定可展示的范围，再拿允许使用的内容试设计。用途或接收者改变时，重看风险。**

这里的高风险是对自然人权利和自由的风险。数据控制者需确保在处理前开展数据保护影响评估。仅凭某人拥有作品，不能判断所有后续用途均有合法依据。

参阅　[AWS · 隐私影响评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md)　·　[爱尔兰数据保护委员会 · DPIA](https://www.dataprotection.ie/en/organisations/know-your-obligations/data-protection-impact-assessments)　·　[本书 · 适用范围](../development/define.md#privacy-scope)

[上一页](#slide-22)　·　[宣讲目录](#talk-contents)　·　[PDF 第 23 页](/team-development.pdf#page=23)　·　[下一页](#slide-24)

<span id="web-evidence"></span>

### 24　多显示一句话，能帮人选对吗？ {#slide-24}

假设两份作品都允许本人查看。让创作者找出昨天写到灯塔的那一份，先不要提示选哪一行。

![第 24 页投影，多显示一句话，能帮人选对吗？](../public/lecture/24.webp)

**原型能帮我们选提示方式。点开后拿到的是哪一版，还要查实际读取的内容。**

这是教学图，不是原产品截图或已经完成的用户试验。正式比较可以轮换顺序与样本，以免记住答案。先查访问资格再提供预览。

参阅　[本书 · Design](../development/design.md#phase-design)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-23)　·　[宣讲目录](#talk-contents)　·　[PDF 第 24 页](/team-development.pdf#page=24)　·　[下一页](#slide-25)

### 25　选对了作品，为什么还不能直接保存？ {#slide-25}

你在电脑上打开末句写到灯塔的那份《潮汐》。它的标识是 A，当前是第 7 版。

![第 25 页投影，选对了作品，为什么还不能直接保存？](../public/lecture/25.webp)

**箭头表示时间先后。每次读写都要核对权限，保存时还要核对作品和起始版本。**

这里假设是本人通过不同设备先后操作。标题不能当作作品标识。更新时核对起始版本与写入必须受同一并发条件保护，避免检查后又发生新写入。

参阅　[本书 · Design](../development/design.md#phase-design)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-24)　·　[宣讲目录](#talk-contents)　·　[PDF 第 25 页](/team-development.pdf#page=25)　·　[下一页](#slide-26)

<span id="talk-plan"></span>

### 26　联调之前，各专业需要共同准备什么？ {#slide-26}

先让各专业拿到同一组可复现的条件。否则，设计试的是两份作品，开发测的却只有一份。

![第 26 页投影，联调之前，各专业需要共同准备什么？](../public/lecture/26.webp)

**进入 Build 以前，先挑一种常见做法。保存没有回音时，可以直接重试吗？**

Chief 负责把专业工作组织成可接续的一项交付，不能替各专业作出测试结论。进入 Build 后还要对相同的版本、身份和真实入口确认实际行为。如果大家拿到了相同的样本，能不能直接按过去的办法重试？下面只改一个条件，看看查列表和写入正文有何区别。

参阅　[本书 · Plan](../development/plan.md#phase-plan)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-25)　·　[宣讲目录](#talk-contents)　·　[PDF 第 26 页](/team-development.pdf#page=26)　·　[下一页](#slide-27)

## 方法怎样进入这次保存 {#talk-methods}

[27　换了产品，“超时就重试”还可靠吗？](#slide-27)　·　[28　从共用办法到这次保存，谁要做什么？](#slide-28)　·　[29　缺少一种证明，另一种能补上吗？](#slide-29)　·　[30　有了测试人员，还要明确什么？](#slide-30)　·　[31　同一份作品，三种专业怎样互相纠正？](#slide-31)　·　[32　做过冲突演练，等于已经能恢复吗？](#slide-32)　·　[33　手机已经保存，电脑上的几行字怎么办？](#slide-33)　·　[34　两份改动都在，谁来决定下一版？](#slide-34)　·　[35　刚才的两份改动，靠哪条要求保住？](#slide-35)　·　[36　提议自动合并后，谁还可以覆盖原文？](#slide-36)　·　[37　谁知道第 8 版已经存在？](#slide-37)　·　[38　“没有回音”发生在写入前，还是写入后？](#slide-38)　·　[39　这条评议针对哪次修改？](#slide-39)　·　[40　同一份制品 F17，为什么还能写错？](#slide-40)　·　[41　多个成员都通过，为什么还得回到规格？](#slide-41)

### 27　换了产品，“超时就重试”还可靠吗？ {#slide-27}

《潮汐》保存时突然断线。团队有一套重试办法，但在采用之前，得先弄清重做一次会改变什么。

![第 27 页投影，换了产品，“超时就重试”还可靠吗？](../public/lecture/27.webp)

**跨产品能沿用的，是识别同一次操作、查清实际后果的办法。重试条件要因地制宜。**

在另一款产品里，服务可能只提供最近一次写入，无法找到原操作。原方法的前提就失效了。不得把一次新的保存伪装成上次重试，也不能把查询成功当成写入成功。

参阅　[本书 · 通用能力、采用与实践](../development/engineering.md#engineering-layers)　·　[兼容条件](../development/delivery.md#compatibility-window)

[上一页](#slide-26)　·　[宣讲目录](#talk-contents)　·　[PDF 第 27 页](/team-development.pdf#page=27)　·　[下一页](#slide-28)

### 28　从共用办法到这次保存，谁要做什么？ {#slide-28}

共用工程体系把方法、反例、环境和维护责任放在一起。项目采用后，还要有人能用在当前版本上。

![第 28 页投影，从共用办法到这次保存，谁要做什么？](../public/lecture/28.webp)

**一份脚本能重放故障，还要看团队能否解释后果、这一次到底查到了什么。**

建设者可服务多支团队。若方法已明确回执丢失但执行时遗漏，应补执行或能力。若依方法仍然漏查，要改共用方法并通知采用方。通用方法本身不授予查看私人创作或改写历史的权限。

参阅　[本书 · 采用与修订](../development/engineering.md#transfer)　·　[团队胜任与履行](../organization/team.md#evidence)

[上一页](#slide-27)　·　[宣讲目录](#talk-contents)　·　[PDF 第 28 页](/team-development.pdf#page=28)　·　[下一页](#slide-29)

### 29　缺少一种证明，另一种能补上吗？ {#slide-29}

假设工作台只能查到作品的最新版。它可以证明现在有什么，却未必能回答刚才那次保存是否成功。

![第 29 页投影，缺少一种证明，另一种能补上吗？](../public/lecture/29.webp)

**换产品要重查数据保留、访问权限和可接受损失。换工具不能补回从未产生的记录。**

若隐私义务不允许保存全文，可评估受限的操作标识与结果映射。若不能合法取得所需证据，应改变设计或限定承诺。

参阅　[本书 · 按风险采用](../development/engineering.md#tailoring)　·　[共同方法的局部替代](../development/engineering.md#adoption)

[上一页](#slide-28)　·　[宣讲目录](#talk-contents)　·　[PDF 第 29 页](/team-development.pdf#page=29)　·　[下一页](#slide-30)

### 30　有了测试人员，还要明确什么？ {#slide-30}

同一个问题可以从三个方向查。人在组织里担任何职、哪项成果由谁承担、谁有权决定开放。

![第 30 页投影，有了测试人员，还要明确什么？](../public/lecture/30.webp)

**先沿职责找到承担者，再查对这项工作的任职、能力和授权。十四种贡献可以按需分担。**

第一项是 W3C 的组织词表。第二项是 AWS 固定样例的专业工作安排。第三项是本书设计，本例不宣称两个外部来源规定了 Chief 或 Worker。

参阅　[W3C ORG §2.2](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships)　·　[AWS AI-PDLC · QA / Tester](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md)　·　[本书 · 组织关系](../organization/team.md#posts)

[上一页](#slide-29)　·　[宣讲目录](#talk-contents)　·　[PDF 第 30 页](/team-development.pdf#page=30)　·　[下一页](#slide-31)

### 31　同一份作品，三种专业怎样互相纠正？ {#slide-31}

横读一行，看同一责任怎样延续。竖读一列，看同一阶段的不同判断怎样相互制约。

![第 31 页投影，同一份作品，三种专业怎样互相纠正？](../public/lecture/31.webp)

**团队可以提前暴露风险，也要允许现场发现推翻早先的选择。**

表内问题为本书对《潮汐》的教学应用，阶段按阅读需要合并展示，没有更改九阶段，也没有要求每种角色始终主责。

参阅　[AWS · 九阶段样例 55797ac](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)　·　[本书 · 专业路径](../development/fields.md#discipline-routes)

[上一页](#slide-30)　·　[宣讲目录](#talk-contents)　·　[PDF 第 31 页](/team-development.pdf#page=31)　·　[下一页](#slide-32)

### 32　做过冲突演练，等于已经能恢复吗？ {#slide-32}

借用 OMG Essence 1.2 的三个视角，分别看要改变的状态、要做的工作、需要的能力。

![第 32 页投影，做过冲突演练，等于已经能恢复吗？](../public/lecture/32.webp)

**据此改演练，要求本人能继续编辑。实践如何组合，仍由项目按风险选择。**

Essence 是补充参照。这里把三个视角用于一个失败条件，没有把三列当成 OMG 规定的流程，也没有以它替换 AWS 的研发阶段。现在回到那两台设备。假如手机已经保存，拦住电脑的旧请求只是第一步，还要保住没有交出去的几行字。

参阅　[OMG Essence 1.2 · §8.1.4–8.1.6](https://www.omg.org/spec/Essence/1.2/PDF)　·　[本书 · 能力与实际表现](../organization/team.md#performance)

[上一页](#slide-31)　·　[宣讲目录](#talk-contents)　·　[PDF 第 32 页](/team-development.pdf#page=32)　·　[下一页](#slide-33)

<span id="talk-build"></span>

### 33　手机已经保存，电脑上的几行字怎么办？ {#slide-33}

同一位创作者在两台设备上改了作品 A《潮汐》。手机先存好了，电脑还在第 7 版上续写。

![第 33 页投影，手机已经保存，电脑上的几行字怎么办？](../public/lecture/33.webp)

**如果只弹出“保存失败”就清空编辑框，服务守住了新版，创作者却丢了草稿。**

作品 A 用唯一标识定位，标题同为《潮汐》的另一份作品不应被读取或改动。多人共同编辑不在范围内。服务须把版本比较与条件写入连在一起，客户端在冲突时保住可恢复的本地改动，并如实说明草稿的存放位置。

参阅　[本书 · Build](../development/build.md#phase-build)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-32)　·　[宣讲目录](#talk-contents)　·　[PDF 第 33 页](/team-development.pdf#page=33)　·　[下一页](#slide-34)

### 34　两份改动都在，谁来决定下一版？ {#slide-34}

假设创作者想保留两句话。编辑器把第 8 版和电脑草稿并排给本人看，由本人决定如何续写。

![第 34 页投影，两份改动都在，谁来决定下一版？](../public/lecture/34.webp)

**测试人员拿到能实际续写的工作台，还要知道客户端和服务各用哪一版、怎样配置。**

这是一条正常实现路径，合并内容由本人选择。这里只说本次写入的结果，不承诺第 9 版永远最新。实际交接保留样本、授权条件、请求及结果对应关系，避免仅靠开发人员的截图判断。若保存结果尚不明确，先保护草稿，再按原操作查结果。刚才从创作者的角度看到了第九版。下面倒着追一次，看需求、架构、实现和测试各要守住什么。

参阅　[本书 · Build](../development/build.md#phase-build)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-33)　·　[宣讲目录](#talk-contents)　·　[PDF 第 34 页](/team-development.pdf#page=34)　·　[下一页](#slide-35)

### 35　刚才的两份改动，靠哪条要求保住？ {#slide-35}

原型能比较时间和末句哪种更容易辨认。正式实现还得保住本人上次确认保存的内容。

![第 35 页投影，刚才的两份改动，靠哪条要求保住？](../public/lecture/35.webp)

**把“要保护什么”写到每个分支，才能从实际失败反查哪项条件没有成立。**

承接作品 A 的第 7、8 版。原型验证的识别线索仍有价值，但它不能回答写入如何防止覆盖。测试预期依据已生效的要求，不能从待测代码反推。

参阅　[本书 · 从规则到可核验的行为](../development/requirements.md#requirements-handoff)　·　[产品定义与规格](../development/requirements.md#specification-views)

[上一页](#slide-34)　·　[宣讲目录](#talk-contents)　·　[PDF 第 35 页](/team-development.pdf#page=35)　·　[下一页](#slide-36)

### 36　提议自动合并后，谁还可以覆盖原文？ {#slide-36}

假设团队提议对两端的改动自动合并。先拿出当前有效的约定，看看拟议变化动了谁的选择权。

![第 36 页投影，提议自动合并后，谁还可以覆盖原文？](../public/lecture/36.webp)

**OpenSpec 能把差异合入主规格，归档可另做。同步本身没有决定旧草稿适用哪条规则。**

OpenSpec 是规格变更工具。既要识别旧的基准版本，也要能识别哪些内容被替换。技术上两段可拼在一起，人物和时间却可能冲突。本例没有采纳自动合并。

参阅　[OpenSpec · sync  2881824](https://github.com/Fission-AI/OpenSpec/blob/288182470c89874d098609396b98ce129ff4d4ab/docs/commands.md#L456-L475)　·　[本书 · 差异与现行约定](../development/requirements.md#spec-delta)

[上一页](#slide-35)　·　[宣讲目录](#talk-contents)　·　[PDF 第 36 页](/team-development.pdf#page=36)　·　[下一页](#slide-37)

### 37　谁知道第 8 版已经存在？ {#slide-37}

借 arc42 的运行视图追一次保存。把业务上要保护的作品，同传递消息的接口分开画。

![第 37 页投影，谁知道第 8 版已经存在？](../public/lecture/37.webp)

**版本比对和写入要一起生效。若先查再无条件写，中间一次保存仍可能被抹掉。**

arc42 提供架构表达方式。本图是假定的项目实现，不要求使用某一种存储。需记录为何采用条件写入、冲突恢复的代价，以及可使方案失效的条件。

参阅　[arc42 §3 · 上下文](https://docs.arc42.org/section-3/)　·　[§6 · 运行视图](https://docs.arc42.org/section-6/)　·　[§9 · 架构决定](https://docs.arc42.org/section-9/)　·　[§10 · 质量场景](https://docs.arc42.org/section-10/)

[上一页](#slide-36)　·　[宣讲目录](#talk-contents)　·　[PDF 第 37 页](/team-development.pdf#page=37)　·　[下一页](#slide-38)

### 38　“没有回音”发生在写入前，还是写入后？ {#slide-38}

接着推演本人合并后的保存。服务已经写入第 9 版，电脑却没有收到回执。

![第 38 页投影，“没有回音”发生在写入前，还是写入后？](../public/lecture/38.webp)

**测试要让回执在写入后丢失。若只在发出前断网，正好漏掉重复写入的风险。**

用 PSTACK 中的领域建模和验证原则选择反例。区分三种状态并设计这次故障是本例的判断。它不代表某款工具已验证系统。

参阅　[本书 · 业务事实、所知与行动](../development/fields.md#state)　·　[PSTACK · 原始技能](https://github.com/cursor/plugins/blob/d457567332aa6989e753ea289f30ea2bfbc80bc0/pstack/skills/poteto-mode/SKILL.md#L64-L68)

[上一页](#slide-37)　·　[宣讲目录](#talk-contents)　·　[PDF 第 38 页](/team-development.pdf#page=38)　·　[下一页](#slide-39)

### 39　这条评议针对哪次修改？ {#slide-39}

开发人员用 Pull Request（PR）请求合入变更。一个 PR 可以包含多次源代码提交（commit）。

![第 39 页投影，这条评议针对哪次修改？](../public/lecture/39.webp)

**看过 A 的人尚未评议 B 的新增逻辑。即使允许合入，还要查测试真正运行了什么。**

GitHub 可配置差异变化后取消过时批准，或要求最近一次可评议推送由推送者以外的有权者批准。这里把正文预约例的辨别方法移到《潮汐》，两例中的示意编号不代表同一真实构建。

参阅　[GitHub · Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)　·　[受保护分支的评议设置](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches#require-pull-request-reviews-before-merging)　·　[本书 · 代码与制品](../development/fields.md#change-evidence)

[上一页](#slide-38)　·　[宣讲目录](#talk-contents)　·　[PDF 第 39 页](/team-development.pdf#page=39)　·　[下一页](#slide-40)

### 40　同一份制品 F17，为什么还能写错？ {#slide-40}

假设测试环境 E1 把两个入口都接到新服务，正式环境却把旧客户端的请求发给旧服务。

![第 40 页投影，同一份制品 F17，为什么还能写错？](../public/lecture/40.webp)

**借 PSTACK 的做法查实际交付物。正式范围还要看当时的配置、真实入口与有效许可。**

正式入口的事实只在获准环境和范围内核对。尚未开放时，预发布测试不能证明实际人群已经采用。若发现旧端不在受检路径，先保护改动，再按权限处理。

参阅　[Cursor · PSTACK d457567](https://github.com/cursor/plugins/blob/d457567332aa6989e753ea289f30ea2bfbc80bc0/pstack/skills/poteto-mode/SKILL.md#L64-L68)　·　[本书 · 配置与质量](../development/fields.md#configuration)　·　[兼容窗口](../development/delivery.md#compatibility-window)

[上一页](#slide-39)　·　[宣讲目录](#talk-contents)　·　[PDF 第 40 页](/team-development.pdf#page=40)　·　[下一页](#slide-41)

### 41　多个成员都通过，为什么还得回到规格？ {#slide-41}

Superpowers 的一种实践适用于能独立分解的任务。用它组织工作，仍需有人判断证据能否合用。

![第 41 页投影，多个成员都通过，为什么还得回到规格？](../public/lecture/41.webp)

**新的运行记录可以准确地证明旧要求。先确认要求仍有效，再解释测试说明了什么。**

方法中的开发、符合规格、代码质量和整体复核各有用途。两个会话的数量不构成独立判断的证据。首轮完成声明须有本次证据，项目另行明确独立意见和独立来源的要求。接口通过不能说明按键和读写顺序符合创作者的需要。接下来把手放回键盘，看看哪些专业依据会改变设计。

参阅　[Superpowers · 任务与整体复核](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)　·　[完成前验证](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md)　·　[本书 · 证据独立性](../organization/team.md#evidence)

[上一页](#slide-40)　·　[宣讲目录](#talk-contents)　·　[PDF 第 41 页](/team-development.pdf#page=41)　·　[下一页](#slide-42)

## 让创作者真正用得上 {#talk-web-practice}

[42　接口写对了，创作者就能保存吗？](#slide-42)　·　[43　编程助手拿到的指南，包含上游的验证吗？](#slide-43)　·　[44　同一个回车，为什么有时只该选字？](#slide-44)　·　[45　改好第一处，第二处还能找到吗？](#slide-45)　·　[46　关闭冲突对话框以后，人还在原来的位置吗？](#slide-46)　·　[47　保存按钮亮了，服务就写进去了吗？](#slide-47)　·　[48　摘要能帮助辨认作品，能替代原文吗？](#slide-48)　·　[49　收到两次保存请求，应该写入几次？](#slide-49)　·　[50　保存规则都符合约定，创作者就能接着写吗？](#slide-50)　·　[51　两份报告都写“成功”，各自看到了什么？](#slide-51)　·　[52　旧端不能安全保存，还能只开放给部分人吗？](#slide-52)

### 42　接口写对了，创作者就能保存吗？ {#slide-42}

用键盘进入《潮汐》，输入一句话，处理冲突，再打开结果。三类资料各能回答什么？

![第 42 页投影，接口写对了，创作者就能保存吗？](../public/lecture/42.webp)

**用规范确定必须守住的条件，用指南选择实现办法，最后看创作者能否自己完成。**

本例只选择部分要求，不能据此宣称符合整个 WCAG。键盘要求允许确实依赖运动路径的功能例外。这里的保存和选择都可用按键表达。

参阅　[WCAG 2.2 · 键盘](https://www.w3.org/TR/WCAG22/#keyboard)　·　[完整流程](https://www.w3.org/TR/WCAG22/#cc3)　·　[WebDX Baseline](https://web-platform-dx.github.io/baseline/)　·　[Google 指南目录](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd/guides)

[上一页](#slide-41)　·　[宣讲目录](#talk-contents)　·　[PDF 第 42 页](/team-development.pdf#page=42)　·　[下一页](#slide-43)

### 43　编程助手拿到的指南，包含上游的验证吗？ {#slide-43}

用 Google Modern Web Guidance 的固定修订，比较作者怎样评估、团队能取到什么。

![第 43 页投影，编程助手拿到的指南，包含上游的验证吗？](../public/lecture/43.webp)

**上游评估能否识别样例差异，与《潮汐》能否正确保存，是两个要分别回答的问题。**

上游 demo.html、expectations.md 和目标工程帮助评价一条指导的效果。即使能让示例中的校验通过，也要先确认适用目的与实现环境。

参阅　[Google 作者库 · 473cb70](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/AGENTS.md#L1-L5)　·　[评估环境和材料](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/docs/CONTEXT.md#L63-L111)　·　[项目取舍](../lookup/sources.md#web-guidance)

[上一页](#slide-42)　·　[宣讲目录](#talk-contents)　·　[PDF 第 43 页](/team-development.pdf#page=43)　·　[下一页](#slide-44)

### 44　同一个回车，为什么有时只该选字？ {#slide-44}

创作者打出“灯塔”。如果编辑器把确认选字的按键当成提交，留下的版本就可能少几个字。

![第 44 页投影，同一个回车，为什么有时只该选字？](../public/lecture/44.webp)

**箭头表示一次实际输入。用目标输入法核对文字、焦点和保存次数，单发按键事件不够。**

本例假设用户主动选择保存，不讨论自动保存。需要从实际输入法选词、修订、换行、移到按钮并激活，检查只产生预期的操作。不能把确认选字和提交当作同一步。

参阅　[Google · 输入法与回车](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/guide.md)　·　[原场景的预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/expectations.md)　·　[WCAG 2.2 · 键盘](https://www.w3.org/TR/WCAG22/#keyboard)

[上一页](#slide-43)　·　[宣讲目录](#talk-contents)　·　[PDF 第 44 页](/team-development.pdf#page=44)　·　[下一页](#slide-45)

### 45　改好第一处，第二处还能找到吗？ {#slide-45}

教学变式。假设另存副本时，标题为空，目标文件夹名也不合规则。系统已经识别两处输入错误。

![第 45 页投影，改好第一处，第二处还能找到吗？](../public/lecture/45.webp)

**只改标题，检查另一条错误是否还在，再仅用键盘改完并确认副本可以重新打开。**

两个字段和另存副本只是用来暴露错误处理缺口的教学条件，未加入基础产品承诺。规范不指定唯一提示组件。对照 Google 的字段错误建议，再用读屏软件核实描述、焦点和用户操作，不能据静态文字宣称已经实测。

参阅　[WCAG 2.2 · 3.3.1](https://www.w3.org/TR/WCAG22/#error-identification)　·　[4.1.3](https://www.w3.org/TR/WCAG22/#status-messages)　·　[Google · 错误提示预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/accessibility/accessible-error-announcement/expectations.md)

[上一页](#slide-44)　·　[宣讲目录](#talk-contents)　·　[PDF 第 45 页](/team-development.pdf#page=45)　·　[下一页](#slide-46)

### 46　关闭冲突对话框以后，人还在原来的位置吗？ {#slide-46}

假设《潮汐》列表很长。创作者打开版本比较框，在遮罩处滚动，关掉时却找不到刚才那一行。

![第 46 页投影，关闭冲突对话框以后，人还在原来的位置吗？](../public/lecture/46.webp)

**即便指南不要求某项检查，项目仍须保护草稿、归还焦点，让本人能继续处理同一作品。**

新版限定 overscroll-behavior 在没有滚动空间的滚动容器上的支持。比较前后入口、列表位置、关闭后的键盘焦点和未保存内容。恢复到触发者与保留业务状态是本例选择，不能把具体组件做法冒充规范原句。

参阅　[Google · 早期对话框预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/2dec81681c6730166f45a76ed27c0b202c148cf1/guides/ui-components/dialog/expectations.md)　·　[修订后的预期](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-components/dialog/expectations.md)　·　[WCAG · 焦点顺序](https://www.w3.org/TR/WCAG22/#focus-order)

[上一页](#slide-45)　·　[宣讲目录](#talk-contents)　·　[PDF 第 46 页](/team-development.pdf#page=46)　·　[下一页](#slide-47)

### 47　保存按钮亮了，服务就写进去了吗？ {#slide-47}

把一次操作沿时间展开。浏览器能更快显示反馈，服务可能仍在等待写入。

![第 47 页投影，保存按钮亮了，服务就写进去了吗？](../public/lecture/47.webp)

**把结果写回原来的作品和操作。不能让一条迟到的成功消息替另一份作品报喜。**

输入、事件处理、绘制、外部结果的顺序并不固定。长任务分段后，界面可能已指向另一份作品，更新时按对象和操作定位。

参阅　[交互反馈](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/user-experience/natural-interactions/guide.md)　·　[布局](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/css/css-layout/guide.md)　·　[拆分长任务](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/performance/break-up-long-tasks/guide.md)　·　[本书 · 响应与结果](../development/fields.md#web-response)

[上一页](#slide-46)　·　[宣讲目录](#talk-contents)　·　[PDF 第 47 页](/team-development.pdf#page=47)　·　[下一页](#slide-48)

### 48　摘要能帮助辨认作品，能替代原文吗？ {#slide-48}

假设团队想在支持的浏览器里提供本地摘要，帮人辨认同名作品。先看哪种错误会让人选错。

![第 48 页投影，摘要能帮助辨认作品，能替代原文吗？](../public/lecture/48.webp)

**这是一种待比较的办法。选择它的理由应是创作者更容易认回作品，且不会失去控制。**

本页是可选的技术方案，不声称《潮汐》已经采用摘要。交互反馈、布局、长任务、输入法、错误提示、本地摘要六类指导和对话框反例分别只支撑一项判断。下面暂且放下摘要方案，回到第九版保存后的断线。怎样证明再次点击没有多写一版？

参阅　[Google · 浏览器摘要能力](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/built-in-ai/summarizer/guide.md)　·　[本书 · 内容适用条件](../development/fields.md#web-response)

[上一页](#slide-47)　·　[宣讲目录](#talk-contents)　·　[PDF 第 48 页](/team-development.pdf#page=48)　·　[下一页](#slide-49)

<span id="web-proof"></span>

### 49　收到两次保存请求，应该写入几次？ {#slide-49}

假设第 9 版已写入，回执却在途中丢失。测试人员要区分重试上次操作和发起一次新保存。

![第 49 页投影，收到两次保存请求，应该写入几次？](../public/lecture/49.webp)

**测试人员还要核对实际写入的版本和内容。两次都提示“成功”，仍可能重复写入。**

两种情况都接着同一次第 9 版写入讲。左边只重试，不新增版本。右边是取回后的另一次编辑。识别重试时，服务限定本人、作品和操作，并核对原请求内容。即使当前版本已前进，原回执只证明那一次的结果。撤权后不能凭操作标识取得内容。

参阅　[本书 · Verify](../development/verify.md#phase-verify)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-48)　·　[宣讲目录](#talk-contents)　·　[PDF 第 49 页](/team-development.pdf#page=49)　·　[下一页](#slide-50)

### 50　保存规则都符合约定，创作者就能接着写吗？ {#slide-50}

请创作者关掉编辑器，按平常的方式回到工作台。别给直达链接，也别指出该点哪一行。

![第 50 页投影，保存规则都符合约定，创作者就能接着写吗？](../public/lecture/50.webp)

**箭头表示创作者的操作顺序。团队还要演练如何救回草稿，才有依据建议开放。**

分别保留规则符合性、本人能否从真实入口完成、运行人员能否在权限内帮助恢复的证据。冲突分支另设同一人两台设备的样本，正常续写不必遇到冲突。测试人员与开发人员如果共用同一份转述，不能称为两份独立观察。哪类失败阻断开放取决于产品承诺和授权。

参阅　[本书 · Verify](../development/verify.md#phase-verify)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-49)　·　[宣讲目录](#talk-contents)　·　[PDF 第 50 页](/team-development.pdf#page=50)　·　[下一页](#slide-51)

### 51　两份报告都写“成功”，各自看到了什么？ {#slide-51}

假设本轮须独立确认第 9 版能从常用入口取回。不能只凭报告的署名判断是否独立。

![第 51 页投影，两份报告都写“成功”，各自看到了什么？](../public/lecture/51.webp)

**把“作品确实还在”和“独立核对确已履行”分开。两句话需要不同的证据。**

判断实际取回要查同一作品、同一版和使用条件。判断独立性还要看是否亲自取证、有能力提出不同意见，以及规则是否要求不同判断者。

参阅　[本书 · 履职与结果](../evolution/service.md#outcome-and-duty)　·　[接受的限度](../development/lifecycle.md#acceptance)

[上一页](#slide-50)　·　[宣讲目录](#talk-contents)　·　[PDF 第 51 页](/team-development.pdf#page=51)　·　[下一页](#slide-52)

### 52　旧端不能安全保存，还能只开放给部分人吗？ {#slide-52}

同一个人会在手机和电脑上切换。只挑新端用户参加试用，未必能隔离旧端写入。

![第 52 页投影，旧端不能安全保存，还能只开放给部分人吗？](../public/lecture/52.webp)

**如果下一班拿不到适用的决定和受测配置，就不能沿用这份意见。要把它们留在哪里？**

若选择只读会改变已承诺的用户结果，还须回到产品负责一侧作取舍，并保留合法的补救。技术可行不能替代风险接受，风险接受也不能自动授权具体部署。

参阅　[本书 · 放行权源](../development/lifecycle.md#decision)　·　[AWS · 首批用户](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md)

[上一页](#slide-51)　·　[宣讲目录](#talk-contents)　·　[PDF 第 52 页](/team-development.pdf#page=52)　·　[下一页](#slide-53)

## 把依据留给接手的人 {#talk-continuity}

[53　换人后，如何查回这次开放的依据？](#slide-53)　·　[54　看板上写着“完成”，该信到哪一步？](#slide-54)　·　[55　从代码合入到本人续写，中间还有哪些事实？](#slide-55)　·　[56　不能公开作品内容，还能追查错版吗？](#slide-56)　·　[57　换了实现位置，原决定也变了吗？](#slide-57)　·　[58　同一个人换回旧客户端，会不会把新版盖掉？](#slide-58)　·　[59　获准试用的人，真的用上了吗？](#slide-59)　·　[60　前任联系不上，下一位能从哪里接着做？](#slide-60)

### 53　换人后，如何查回这次开放的依据？ {#slide-53}

假设工作项 W42 追踪《潮汐》的错读。以下编号仅作教学示意，私人作品内容留在获准的环境里。

![第 53 页投影，换人后，如何查回这次开放的依据？](../public/lecture/53.webp)

**从 F17 还要追到实际入口。换到另一台电脑后，仅凭一份同名下载文件无法确定在用版本。**

沿产品决定查到实施证据，或者从实际受阻的入口回到规则和责任人。编号均为教学假设。链接需要范围、当前有效性和维护责任。没有必要把所有原件复制到同一个公开位置。

参阅　[本书 · 持久工作空间](../development/engineering.md#workspace)　·　[配置管理](../development/fields.md#configuration)

[上一页](#slide-52)　·　[宣讲目录](#talk-contents)　·　[PDF 第 53 页](/team-development.pdf#page=53)　·　[下一页](#slide-54)

### 54　看板上写着“完成”，该信到哪一步？ {#slide-54}

在这个项目里，团队约定每类事实由相应的人维护。GitHub 展示关联，具体效力取决于项目约定。

![第 54 页投影，看板上写着“完成”，该信到哪一步？](../public/lecture/54.webp)

**看板字段可以与工作项同步。要知道能否开放，仍要找到适用决定、部署与现场证据。**

Projects 与 Issues、PR 的部分信息可双向同步。一个视图可以隐藏仍待处理的项，不能默认看板只读或其中每次变动都构成业务决定。

参阅　[GitHub · Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)　·　[PR 评议](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)　·　[本书 · 记录效力](../development/engineering.md#records)

[上一页](#slide-53)　·　[宣讲目录](#talk-contents)　·　[PDF 第 54 页](/team-development.pdf#page=54)　·　[下一页](#slide-55)

### 55　从代码合入到本人续写，中间还有哪些事实？ {#slide-55}

假设 W42 已关闭。接手人要先核对这次构建，再追到服务实际提供的版本。

![第 55 页投影，从代码合入到本人续写，中间还有哪些事实？](../public/lecture/55.webp)

**发布记录说明提供了什么。创作者能否从常用入口取得正确内容，还得回到实际使用。**

按实际环境取得能指认制品的记录，不从标签名猜测。合入、自动作业、发行、生产部署、获准范围和用户取得分别记录。

参阅　[GitHub · Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)　·　[Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)　·　[交付条件](../development/delivery.md#release-combination)

[上一页](#slide-54)　·　[宣讲目录](#talk-contents)　·　[PDF 第 55 页](/team-development.pdf#page=55)　·　[下一页](#slide-56)

### 56　不能公开作品内容，还能追查错版吗？ {#slide-56}

开发人员用合法样本复现 W42，获准核对者在受控环境里查那一次真实保存。

![第 56 页投影，不能公开作品内容，还能追查错版吗？](../public/lecture/56.webp)

**没有合法的对应方式，就收窄结论或调整取证设计。不能靠个人私存明细来补缺。**

资料库可由产品负责侧维护，保留原始依据与后来的纠正。具体访问和保留义务由本项目决定。NIST 的安全开发框架只支持把保护纳入现有生命周期，并不规定本图的资料授权。

参阅　[本书 · 工程方法的交接](../development/engineering.md#method-interface)　·　[独立记录的用途](../organization/owner.md#review)　·　[NIST · SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)

[上一页](#slide-55)　·　[宣讲目录](#talk-contents)　·　[PDF 第 56 页](/team-development.pdf#page=56)　·　[下一页](#slide-57)

### 57　换了实现位置，原决定也变了吗？ {#slide-57}

借 DeepSeek Harness（DSH）的 Agent Notes 区分实现更新和产品决定的改变。

![第 57 页投影，换了实现位置，原决定也变了吗？](../public/lecture/57.webp)

**把新旧决定相互关联。记录一项提议，不会让提议生效，也不会改变已发生的事实。**

维护实现事实可以在现行说明中修正位置。若反转决定则保留原有来由，新决定写明替代范围。部分替代时两份仍有用。具体保存期限和生效权限不能从 DSH 工具本身推出。换任能接续以后，我们再回到实际开放的决定。旧客户端发来的写入还能按同一条规则处理吗？

参阅　[DSH · 活跃记录 9e7a095](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/AGENTS.md)　·　[已实现记录](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/AGENTS.md)　·　[本书 · 维护与替代](../development/engineering.md#decision-maintenance)

[上一页](#slide-56)　·　[宣讲目录](#talk-contents)　·　[PDF 第 57 页](/team-development.pdf#page=57)　·　[下一页](#slide-58)

<span id="talk-launch"></span>

### 58　同一个人换回旧客户端，会不会把新版盖掉？ {#slide-58}

准备开放时，团队发现旧客户端还能写入，却不会说明它打开的是哪一版。

![第 58 页投影，同一个人换回旧客户端，会不会把新版盖掉？](../public/lecture/58.webp)

**不能只关掉新入口。只要旧端还能绕过版本判断，已保存的创作就有风险。**

这是本例的发布取舍。旧端若有可核验的等效保护，可以另作判断。先证明旧入口能保住尚未上传的内容，才有条件让同一人切换设备。服务端要覆盖所有写入路径，必要时限制受影响的客户端，无法保护时先不开放。

参阅　[本书 · Launch](../development/launch.md#phase-launch)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-57)　·　[宣讲目录](#talk-contents)　·　[PDF 第 58 页](/team-development.pdf#page=58)　·　[下一页](#slide-59)

### 59　获准试用的人，真的用上了吗？ {#slide-59}

假设有权者允许一小组创作者试用。团队还得查清哪些人进得去、哪些人仍在原地打转。

![第 59 页投影，获准试用的人，真的用上了吗？](../public/lecture/59.webp)

**前一项不能替后一项作证。团队据实建议继续、收窄或回退，由有权者决定。**

这里的序号说明四个不同判断，不增加四次审批。开放前确认超出许可的写入会被阻止。开放初期检查实际账号与入口组合，同时看失败情况。未采用也可能是这次没有续写需要。实施人员按已经取得的权限处理异常，超出权限及时交还决定。

参阅　[本书 · Launch](../development/launch.md#phase-launch)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-58)　·　[宣讲目录](#talk-contents)　·　[PDF 第 59 页](/team-development.pdf#page=59)　·　[下一页](#slide-60)

### 60　前任联系不上，下一位能从哪里接着做？ {#slide-60}

单独推演换班。第二批已获准，前任发出切换请求便失联。看板仍显示第一批在用。

![第 60 页投影，前任联系不上，下一位能从哪里接着做？](../public/lecture/60.webp)

**接手的价值在于能安全做出下一步。读过记录、拿到权限和完成接续要分开说。**

查明第一批生效仍不排除第二批在途。只有在确认无未决切换、保护有效且授权适用后才允许启动下一批。刚才只推演了切换时的职责。下面另设一个读到旧版的故障，不预设它与换班有因果关系。

参阅　[本书 · 前任暂时联系不上](../organization/team.md#interrupted-handoff)　·　[开放与实际接手](../development/delivery.md#operational-transfer)

[上一页](#slide-59)　·　[宣讲目录](#talk-contents)　·　[PDF 第 60 页](/team-development.pdf#page=60)　·　[下一页](#slide-61)

## 恢复到哪一步才算数 {#talk-operate}

[61　保存看板一片正常，为什么又少了一句？](#slide-61)　·　[62　怎样让人接着写，又不丢掉刚补的内容？](#slide-62)　·　[63　读错版本的建议已经撤回，谁还在照它做？](#slide-63)　·　[64　还有两人联系不上，能说全部恢复了吗？](#slide-64)　·　[65　完成续写的人多了，为什么还要追问？](#slide-65)　·　[66　同样要人帮忙，下一步该改哪里？](#slide-66)　·　[67　多支团队都漏了旧端，应该改哪里？](#slide-67)　·　[68　换个产品、换个人，哪些工作还能接着做？](#slide-68)

### 61　保存看板一片正常，为什么又少了一句？ {#slide-61}

沿用第 9 版的情境，单独推演一次故障。创作者从常用入口回来，只看见“海面亮了。”

![第 61 页投影，保存看板一片正常，为什么又少了一句？](../public/lecture/61.webp)

**先找出写入结果和实际读取从哪里开始不同。此时还不能断定内容已经丢失。**

本页回到第 9 版，另设没有后续保存的情境。假定授权查询已证实常用入口返回第 8 版，创作者本人无需知道内部版本号。只见到少一句时，先排除同名作品、其他写入和显示差异。没有回执不能直接认定写入失败。只查必要信息，不扩大作品内容的可见范围。

参阅　[本书 · Operate](../development/operate.md#phase-operate)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-60)　·　[宣讲目录](#talk-contents)　·　[PDF 第 61 页](/team-development.pdf#page=61)　·　[下一页](#slide-62)

### 62　怎样让人接着写，又不丢掉刚补的内容？ {#slide-62}

假设已核实第 9 版仍在，旧入口读到了过时副本。创作者恰好又在这个副本上写了几行。

![第 62 页投影，怎样让人接着写，又不丢掉刚补的内容？](../public/lecture/62.webp)

**若常用入口返回的版本早于已确认保存的版本，要让运行人员及时知道。**

若权威记录也缺失，以上处置的前提不成立。先保护现有副本，交给有恢复权限的人员查找可恢复版本、核对范围和损失，不能照此刷新后报修复。恢复服务、本人完成续写、同类问题避免再发分别需要证据。新的承诺或额外投入回到产品负责侧。

参阅　[本书 · Operate](../development/operate.md#phase-operate)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-61)　·　[宣讲目录](#talk-contents)　·　[PDF 第 62 页](/team-development.pdf#page=62)　·　[下一页](#slide-63)

### 63　读错版本的建议已经撤回，谁还在照它做？ {#slide-63}

假设先前有人建议“直接保存当前内容”。后来发现旧入口可能读到过期副本。

![第 63 页投影，读错版本的建议已经撤回，谁还在照它做？](../public/lecture/63.webp)

**更正发出、对方收到、停用旧建议和完成补救，分别查到哪一步就说到哪一步。**

受影响的是各自编辑自己作品的创作者。Chief 组织专业纠错并追到实际入口。Delegate 在获准范围内把未兑现的承诺带回产品负责一侧。没有受影响的工作可继续，不能用新用户的成功覆盖旧损失。

参阅　[本书 · 逐方补救](../evolution/service.md#recipient-effects)　·　[恢复与未结事项](../evolution/service.md#outstanding)

[上一页](#slide-62)　·　[宣讲目录](#talk-contents)　·　[PDF 第 63 页](/team-development.pdf#page=63)　·　[下一页](#slide-64)

### 64　还有两人联系不上，能说全部恢复了吗？ {#slide-64}

单独看一组教学数据。10 位受影响者各计一次。约定本人能续写、再打开确认才算恢复。

![第 64 页投影，还有两人联系不上，能说全部恢复了吗？](../public/lecture/64.webp)

**对个案保留未结责任。对产品改进，再问有多少人能不靠别人完成。**

这里的上下界来自未知结果的两种极端情形，不是统计置信区间。无法联系不代表未恢复，更不等于已恢复。不能把这些人从服务责任范围里删去。

参阅　[本书 · 统计对象和未知](../development/operate.md#service-evidence)　·　[从实际取得到受益](../evolution/service.md#effects)

[上一页](#slide-63)　·　[宣讲目录](#talk-contents)　·　[PDF 第 64 页](/team-development.pdf#page=64)　·　[下一页](#slide-65)

<span id="talk-iterate"></span>

### 65　完成续写的人多了，为什么还要追问？ {#slide-65}

教学假设。两组各有 20 人尝试找回作品，每人只计一次。续写后能再打开确认，才算完成。

![第 65 页投影，完成续写的人多了，为什么还要追问？](../public/lecture/65.webp)

**完成者多了两人，仍不能说入口更好用。先查两组的使用条件和受阻原因。**

两组数字仅为说明统计口径，并非产品实测。人工帮助指需要别人介入方能完成。未完成者也可能得到过帮助，计算总成本必须把他们和重复求助都算在内。检查两组设备、权限、同名作品比例与任务难度是否可比，避免将差异直接归因于入口改版。

参阅　[本书 · Iterate](../development/iterate.md#phase-iterate)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-64)　·　[宣讲目录](#talk-contents)　·　[PDF 第 65 页](/team-development.pdf#page=65)　·　[下一页](#slide-66)

### 66　同样要人帮忙，下一步该改哪里？ {#slide-66}

先回到创作者停下来的那一步。相同的求助记录，可能要求团队作出完全不同的选择。

![第 66 页投影，同样要人帮忙，下一步该改哪里？](../public/lecture/66.webp)

**具体故障由专业团队处置。要改变产品承诺或投入，就把证据带回产品负责侧。**

这是四种可能的调查结果，并非同一次事故。离线写作超出此前只讨论服务已确认保存的约定，先查需求和可行性。若问题在权限或资源未就绪，还要回到 Plan。局部保护工作不必跟着暂停。如果不同产品都遇到旧端问题，只修眼前的入口够吗？先查各自怎样选用和执行同一方法。

参阅　[本书 · Iterate](../development/iterate.md#phase-iterate)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-65)　·　[宣讲目录](#talk-contents)　·　[PDF 第 66 页](/team-development.pdf#page=66)　·　[下一页](#slide-67)

### 67　多支团队都漏了旧端，应该改哪里？ {#slide-67}

同一个错版结果可能来自三个不同的断点。先对照实际使用的方法版本、采用条件和执行记录。

![第 67 页投影，多支团队都漏了旧端，应该改哪里？](../public/lecture/67.webp)

**同一次保存，向上能追到采用的条件，向下能追到本人重新打开，才知道哪里还缺工作。**

若发来的是过时副本，还要追使用者拿到哪个版本、为何未取得现行版本。工程方法纠正、成员能力和当次用户补救应分别有结果。

参阅　[本书 · 方法交付、采用与修订](../development/engineering.md#transfer)　·　[运行反馈](../development/delivery.md#engineering-feedback)

[上一页](#slide-66)　·　[宣讲目录](#talk-contents)　·　[PDF 第 67 页](/team-development.pdf#page=67)　·　[下一页](#slide-68)

### 68　换个产品、换个人，哪些工作还能接着做？ {#slide-68}

回到开场的三个问题。如果每次都靠创作者自己找工程师、拼两份草稿，交出去的工作就很有限。

![第 68 页投影，换个产品、换个人，哪些工作还能接着做？](../public/lecture/68.webp)

**团队可以把哪些判断交给 Agent？先分清谁能看出风险，谁有权行动，谁接管。**

即使同样由人批准，收集保存记录、提出能否开放的专业意见、执行已批准的范围，也可能由不同的人或 Agent 承担。接着以同一份风险判断为例，看看什么叫自主承担。

参阅　[本书 · Iterate](../development/iterate.md#phase-iterate)　·　[AWS · 阶段参照](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)

[上一页](#slide-67)　·　[宣讲目录](#talk-contents)　·　[PDF 第 68 页](/team-development.pdf#page=68)　·　[下一页](#slide-69)

## 可以放心交出去多少 {#web-autonomy}

[69　同样由人批准上线，Agent 接走了什么？](#slide-69)　·　[70　先固定一项工作，再看还需要谁](#slide-70)　·　[71　常规判断与例外处置，分别由谁承担？](#slide-71)　·　[72　人每次都得补哪一步？](#slide-72)　·　[73　让 Agent 先独立判断，但不影响现场](#slide-73)　·　[74　100 份报告中，哪两份最容易漏掉？](#slide-74)　·　[75　想让人只处理例外，谁先发现例外？](#slide-75)　·　[76　外方锁定结果以前，来得及阻止误用吗？](#slide-76)　·　[77　值班人失联，已经送出的意见怎么办？](#slide-77)　·　[78　服务恢复以后，可以照旧自动提交吗？](#slide-78)　·　[79　八项都有 Agent 起草，能撤掉监督吗？](#slide-79)　·　[80　如果又有人读到旧版，先收回哪一项工作？](#slide-80)

### 69　同样由人批准上线，Agent 接走了什么？ {#slide-69}

回到《潮汐》。新入口已经通过测试，旧客户端却可能覆盖新版。现在要判断首批能否开放。

![第 69 页投影，同样由人批准上线，Agent 接走了什么？](../public/lecture/69.webp)

**两组都保留人工批准。若只看谁按下切换按钮，就看不见专业判断已经转移。**

研究模型分开获取、分析、选择与执行。这里谈的是形成技术建议这项活动，权限仍以实际决定为准。批准若只针对某一组合，换配置后原批准不能自动支持新组合。

参阅　[判断与执行 · Parasuraman 等（2000）](https://pubmed.ncbi.nlm.nih.gov/11760769/)　·　[本书 · 两种发布建议](../evolution/professional-autonomy.md#release-advice)

[上一页](#slide-68)　·　[宣讲目录](#talk-contents)　·　[PDF 第 69 页](/team-development.pdf#page=69)　·　[下一页](#slide-70)

### 70　先固定一项工作，再看还需要谁 {#slide-70}

这里比较回归判断，即查明一项改动是否破坏原有行为。起点是指定的候选版本与适用要求。

![第 70 页投影，先固定一项工作，再看还需要谁](../public/lecture/70.webp)

**箭头表示判断依赖。再问谁完成常规工作、谁发现失效、谁来得及控制后果。**

以上为同一项专业活动的边界。要注明版本、配置、数据范围和允许造成的影响。比较的是使用哪份记录和谁能选择方法，并非谁最终写报告。判断回归不自动获得接受残余风险的权力。

参阅　[本书 · 回归判断](../evolution/professional-autonomy.md#regression-duty)　·　[本书 · 一项活动的起点与终点](../evolution/autonomy.md#activity-scope)

[上一页](#slide-69)　·　[宣讲目录](#talk-contents)　·　[PDF 第 70 页](/team-development.pdf#page=70)　·　[下一页](#slide-71)

### 71　常规判断与例外处置，分别由谁承担？ {#slide-71}

L0 至 L4 是本书提出的五种安排。在同一项工作中，比较哪些环节还需要人及时介入。

![第 71 页投影，常规判断与例外处置，分别由谁承担？](../public/lecture/71.webp)

**每项工作分别判断。即使已有自动保护，常规判断还靠人做，就不能称为 L4。**

L2 至 L4 都要求能完成常规工作。普通程序也能承担失效保护。没有人值守又缺乏可靠保护属于缺口。第三方平台的执行权限、旧的六种授权安排以及职业能力级别都不能转换成这五档。

参阅　[本书 · 五种分工](../evolution/autonomy.md#activity-levels)　·　[SAE J3016 公开摘要 · 仅借鉴后备分工，等级不换算](https://doi.org/10.4271/J3016_202609)

[上一页](#slide-70)　·　[宣讲目录](#talk-contents)　·　[PDF 第 71 页](/team-development.pdf#page=71)　·　[下一页](#slide-72)

### 72　人每次都得补哪一步？ {#slide-72}

两位 Agent 都交了一份完整报告。如果人不再补做那一步，报告还值得采用吗？

![第 72 页投影，人每次都得补哪一步？](../public/lecture/72.webp)

**能自行作出选择、核实结果并说明局限，才谈得上 L2。人仍需主动查找关键偏差。**

仅有排队回执还不能知道测试跑在何处。不要因报告篇幅或权限增加推定完整工作已转交。在同一范围里选择正确的对象、方法并得出能被质疑的结论，缺一项就保留相应人的工作。

参阅　[本书 · 补全判断与执行](../evolution/autonomy.md#complete-work)　·　[回归判断与实际环境](../evolution/professional-autonomy.md#regression-duty)

[上一页](#slide-71)　·　[宣讲目录](#talk-contents)　·　[PDF 第 72 页](/team-development.pdf#page=72)　·　[下一页](#slide-73)

### 73　让 Agent 先独立判断，但不影响现场 {#slide-73}

这叫影子运行。正式工作照常进行，试验结果不触发对外通知、写入或放行。

![第 73 页投影，让 Agent 先独立判断，但不影响现场](../public/lecture/73.webp)

**尤其要查没有上报的那一组。若只看交给人的报告，就看不见该交却漏掉的事。**

本页从判断旧端风险转到该判断所依靠的报告是否适用。试验隔离真实动作，这能支持判断质量，不能替代对接管速度和实际阻断效果的观察。争议、迟到和未完成也需要保留。

参阅　[本书 · 影子运行](../evolution/autonomy.md#complete-work)　·　[本书 · 没报上来的例外](../evolution/autonomy.md#missed-exceptions)

[上一页](#slide-72)　·　[宣讲目录](#talk-contents)　·　[PDF 第 73 页](/team-development.pdf#page=73)　·　[下一页](#slide-74)

### 74　100 份报告中，哪两份最容易漏掉？ {#slide-74}

教学数据。独立核对构建与实际配置后，有 20 份必须复核。Agent 只把其中 18 份交给了人。

![第 74 页投影，100 份报告中，哪两份最容易漏掉？](../public/lecture/74.webp)

**即使人读完收到的 22 份，也发现不了这两份。若缺了配置判断，仍需人主动查。**

这组数字不能用来估计实际生产错误率。假如两份都换过配置，只核构建就不能放弃人的主动监督。查清配置来源、变化触发和交给人的时机后，在相同范围内重新比较。

参阅　[本书 · 同两份漏报的两种算法](../evolution/autonomy.md#missed-exceptions)

[上一页](#slide-73)　·　[宣讲目录](#talk-contents)　·　[PDF 第 74 页](/team-development.pdf#page=74)　·　[下一页](#slide-75)

### 75　想让人只处理例外，谁先发现例外？ {#slide-75}

能做更多回归判断，与能在判断失效时及早停下，是两项不同的改进。

![第 75 页投影，想让人只处理例外，谁先发现例外？](../public/lecture/75.webp)

**若仍靠人先发现错版，就保留主动监督。下面换到有明确截止时间的外部办理场景。**

工作台例子没有设定外方不可撤销的时点。下面换一个教学情境，专门检验已经发出的结果能不能被阻止。仅有统计抽检不能保护每一项有硬时限的决定。

参阅　[本书 · L2 以后的选择](../evolution/autonomy.md#beyond-supervision)

[上一页](#slide-74)　·　[宣讲目录](#talk-contents)　·　[PDF 第 75 页](/team-development.pdf#page=75)　·　[下一页](#slide-76)

### 76　外方锁定结果以前，来得及阻止误用吗？ {#slide-76}

教学假设。资格依据发生变化，已交给办理方的意见可能失效。必须赶在结果锁定前让阻断生效。

![第 76 页投影，外方锁定结果以前，来得及阻止误用吗？](../public/lecture/76.webp)

**12 分钟能留出 2 分钟余量。缩到 8 分钟，原来的接管安排就无法保证及时。**

教学条件假设各段上限有实际依据且顺次发生。故障识别、通知交接、值班人判断、办理方阻断均计入。8 分钟并非必然失败，而是无法按这些上限保证成功。只有人回复消息的时间没有回答阻断何时生效。

参阅　[本书 · 运行接管取决于剩余时间](../evolution/professional-autonomy.md#takeover-window)

[上一页](#slide-75)　·　[宣讲目录](#talk-contents)　·　[PDF 第 76 页](/team-development.pdf#page=76)　·　[下一页](#slide-77)

### 77　值班人失联，已经送出的意见怎么办？ {#slide-77}

沿用外方办理例。先停止发出新意见，再追查已经到达办理方、仍有可能被采用的那一笔。

![第 77 页投影，值班人失联，已经送出的意见怎么办？](../public/lecture/77.webp)

**只有办理方确实阻断了误用，才算保护了在途事项。恢复办理仍可能需要人。**

假设正常适用性判断已经能由 Agent 完成。L4 只适用于已证实可保护的故障与环境。若保护和失效服务共用同一通道，还要验证断开时能否继续限制后果。人按时收到提醒、系统停止新提交，都不能单独证明旧意见未被使用。

参阅　[本书 · 失联时的保护](../evolution/autonomy.md#fallback)　·　[本书 · 接管与恢复](../evolution/professional-autonomy.md#takeover-window)

[上一页](#slide-76)　·　[宣讲目录](#talk-contents)　·　[PDF 第 77 页](/team-development.pdf#page=77)　·　[下一页](#slide-78)

### 78　服务恢复以后，可以照旧自动提交吗？ {#slide-78}

回到原来的授权。如果只准观察，就不能提交。准许提交也要等约定条件真正成立。

![第 78 页投影，服务恢复以后，可以照旧自动提交吗？](../public/lecture/78.webp)

**保护无从确认时先收窄范围。能安全进行的查证和用户支持仍要继续。**

到期或撤回也可能在暂停前发生。按有效决定核对谁能限制新增影响、谁能纠正已生效结果、谁改工程方法。已撤回的许可须另有新依据。若仍需扩大范围再作判断。

参阅　[本书 · 授权生效与恢复](../evolution/autonomy.md#adjustment)　·　[本书 · 收回代表权](../organization/collaboration.md#return)

[上一页](#slide-77)　·　[宣讲目录](#talk-contents)　·　[PDF 第 78 页](/team-development.pdf#page=78)　·　[下一页](#slide-79)

### 79　八项都有 Agent 起草，能撤掉监督吗？ {#slide-79}

假设十项工作都适用、都做完。八项有 Agent 辅助，人仍逐项形成判断。其余两项全由人做。

![第 79 页投影，八项都有 Agent 起草，能撤掉监督吗？](../public/lecture/79.webp)

**覆盖率只说明参与范围。组织是否准备好，还得看治理、数据、工具、人员和文化。**

同一项评估可由多位成员共同完成，按活动只算一次。按角色另记实际参与。样例 Mature 行同时描述大量自主工作，不能只看数值区间。参与范围、自动化程度和组织准备都不能直接映射成本书 L0 至 L4。

参阅　[AWS · Maturity assessment  55797ac](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/adoption/maturity-assessment.md)　·　[本书 · 活动分母与参与深度](../evolution/autonomy.md#coverage-depth)

[上一页](#slide-78)　·　[宣讲目录](#talk-contents)　·　[PDF 第 79 页](/team-development.pdf#page=79)　·　[下一页](#slide-80)

### 80　如果又有人读到旧版，先收回哪一项工作？ {#slide-80}

外方办理例让我们看清保护必须在哪儿生效。现在回到同一人跨设备续写的任务。

![第 80 页投影，如果又有人读到旧版，先收回哪一项工作？](../public/lecture/80.webp)

**人的关键取舍留得住，专业团队能发现并纠正偏差，才有理由把更多工作交出去。**

教学里的版本号和故障到此为止。回到最初那次登录，我们能确认的事远比推演中的条件少。

参阅　[本书 · 调整代表范围](../evolution/autonomy.md#reduce)　·　[本书 · 谁能接续](../organization/team.md#succession)

[上一页](#slide-79)　·　[宣讲目录](#talk-contents)　·　[PDF 第 80 页](/team-development.pdf#page=80)　·　[下一页](#slide-81)

## 两轮返工，从哪里改起 {#talk-return}

[81　试用版能登录，为什么我们还得回来解释？](#slide-81)　·　[82　另一轮越做越像系统，为什么仍然选不出来？](#slide-82)　·　[83　下一次，哪些事不必再由人接回来？](#slide-83)

### 81　试用版能登录，为什么我们还得回来解释？ {#slide-81}

离开《潮汐》的教学推演。回到真实经历，分清我们看到的事和还需要查证的解释。

![第 81 页投影，试用版能登录，为什么我们还得回来解释？](../public/lecture/81.webp)

**如果缺了共同要求，先补定义。若要求已成立，再沿当时的版本、入口和证据找偏差。**

两边依据不同，不能改成两个系统截图的比较。事实是试用入口与期望有距离。具体在哪个环节失去条件仍需当时的记录。不要用教学推演的版本、原因或结果替代事实。

参阅　[本书 · 要求怎样交给下一位](../development/requirements.md#requirements-handoff)　·　[实现与证据](../development/fields.md#configuration)

[上一页](#slide-80)　·　[宣讲目录](#talk-contents)　·　[PDF 第 81 页](/team-development.pdf#page=81)　·　[下一页](#slide-82)

### 82　另一轮越做越像系统，为什么仍然选不出来？ {#slide-82}

另一次试做接近开发投入，原型却没有说清要支持哪项决定。两轮返工要从不同地方追起。

![第 82 页投影，另一轮越做越像系统，为什么仍然选不出来？](../public/lecture/82.webp)

**做得逼真有时很必要。关键是它能帮助谁作出什么决定，决定之后谁来接。**

右侧追问来自另一轮。两栏给出今后可采用的办法，不宣称历史上已被证明是同一原因，也没有虚构补救成功。

参阅　[本书 · 原型的用途](../development/design.md#prototype-divergence)　·　[选择能暴露分歧的表达](../development/requirements.md#expressing-requirements)

[上一页](#slide-81)　·　[宣讲目录](#talk-contents)　·　[PDF 第 82 页](/team-development.pdf#page=82)　·　[下一页](#slide-83)

### 83　下一次，哪些事不必再由人接回来？ {#slide-83}

我们愿意交出去，是因为零散的想法很快变得可以试。更难的是让一项有根据的选择持续指导研发。

![第 83 页投影，下一次，哪些事不必再由人接回来？](../public/lecture/83.webp)

**把真正需要人决定的事带回来。已经说清的事，让下一位有依据、有能力接着做。**

接下来是按专业贡献查阅的附页。可以从任一对角色开始，核对谁需要谁的判断。

参阅　[本书 · 共同履责与主动提问](../organization/owner.md#inquiry)　·　[三类证据](../organization/team.md#evidence)　·　[从结果到改进](../development/delivery.md#engineering-feedback)

[上一页](#slide-82)　·　[宣讲目录](#talk-contents)　·　[PDF 第 83 页](/team-development.pdf#page=83)　·　[下一页](#slide-84)

## 附页 · 十四种专业角色 {#talk-roles}

[84　十四种专业角色，怎样用在自己的团队里？](#slide-84)　·　[85　谁决定投多少，谁决定先做什么？](#slide-85)　·　[86　用户需要什么，可以对外怎样说？](#slide-86)　·　[87　末句预览既要有用，也要给对人看](#slide-87)　·　[88　怎样保住两台设备上的改动？](#slide-88)　·　[89　计划能启动，质量结论能成立吗？](#slide-89)　·　[90　切换之后，谁知道用户实际走了哪条路？](#slide-90)　·　[91　说明更新了，原先受阻的人能继续吗？](#slide-91)

### 84　十四种专业角色，怎样用在自己的团队里？ {#slide-84}

点选主题查看亚马逊云科技（AWS）样例中的角色分工。具体产品还要补齐适用的行业义务。

![第 84 页投影，十四种专业角色，怎样用在自己的团队里？](../public/lecture/84.webp)

**Delegate 是本书在产品一侧设置的岗位，不列入 AWS 的十四种专业角色。**

后七页按实际交接成对讲解。每条阶段带来自固定角色卡的 A 与 R 标注。具体工作台的做法是教学应用。Delegate 属于本书产品负责一侧的岗位，不作为第十五种角色。

参阅　[AWS · 角色原件  55797ac](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/roles)　·　[本书 · 角色与分工](../organization/team.md#aws-roles)

[上一页](#slide-83)　·　[宣讲目录](#talk-contents)　·　[PDF 第 84 页](/team-development.pdf#page=84)　·　[下一页](#slide-85)

### 85　谁决定投多少，谁决定先做什么？ {#slide-85}

AWS 样例中的 Product Owner 是一种专业角色。本书另讨论人和 Personal Agent 怎样共同履责。

![第 85 页投影，谁决定投多少，谁决定先做什么？](../public/lecture/85.webp)

**Product Sponsor  ·  产品赞助人**　比较机会代价，给产品负责侧明确可投入的资源和停止条件。例如，只支持先查清多少人无法继续创作，再决定是否投入跨设备改造。

Discover  A　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**Product Owner  ·  产品负责人**　把受益预期变成工作优先顺序，交给团队明确范围和取舍。例如，先保住已保存的创作，暂不承诺多人同时编辑。

Discover  A　·　Define  A　·　Design  R　·　Plan  A　·　Build  A　·　Verify  R　·　Launch  A　·　Operate  R　·　Iterate  A

**经费支持、产品选择和批准开放各有依据。赞助一项投入，不能豁免适用的义务。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Product Sponsor](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-sponsor.md)　·　[Product Owner](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-84)　·　[宣讲目录](#talk-contents)　·　[PDF 第 85 页](/team-development.pdf#page=85)　·　[下一页](#slide-86)

### 86　用户需要什么，可以对外怎样说？ {#slide-86}

团队打算宣传“随时回来接着写”。先查清这句话涵盖哪些人、哪些保存条件。

![第 86 页投影，用户需要什么，可以对外怎样说？](../public/lecture/86.webp)

**Business Analyst  ·  业务分析师**　厘清现行流程、需求与例外，给产品负责侧和测试人员可核实的规则。例如，服务受理请求和确已写入不同。追踪受益时，还要找出没有完成的人。

Discover  A　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**Sales & Marketing  ·  销售与市场**　研究用户为什么选择或放弃，向产品负责侧提出定位，并向销售团队说明范围。例如，首批只支持指定入口，宣传中要写清适用对象和限制。

Discover  A　·　Define  A　·　Design  —　·　Plan  —　·　Build  R　·　Verify  R　·　Launch  A　·　Operate  A　·　Iterate  R

**如果承诺比实际支持的范围更宽，先纠正说法，再追查哪些人已经据此行动。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Business Analyst](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md)　·　[Sales & Marketing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/sales-marketing.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-85)　·　[宣讲目录](#talk-contents)　·　[PDF 第 86 页](/team-development.pdf#page=86)　·　[下一页](#slide-87)

### 87　末句预览既要有用，也要给对人看 {#slide-87}

一条提示可能帮人辨认作品，也可能让权限已变的人看到内容。两种判断都要保留。

![第 87 页投影，末句预览既要有用，也要给对人看](../public/lecture/87.webp)

**UI/UX Designer  ·  界面与体验设计师**　研究辨认、选择和出错后的恢复，把可用性发现交给开发与验证人员。例如，观察两份同名作品的末句也相同时，人会怎样找到目标。

Discover  A　·　Define  —　·　Design  A　·　Plan  —　·　Build  —　·　Verify  A　·　Launch  —　·　Operate  —　·　Iterate  R

**Security & Compliance  ·  安全与合规**　根据数据用途与适用义务定出访问条件，交给架构和实现人员落实。例如，撤权后检查旧预览和缓存的处理。能读全文的服务不一定可以展示预览。

Discover  A　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**若连预览内容都无权展示，就换辨认线索。不能让识别更容易的同时泄露内容。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · UI/UX Designer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/ui-ux-designer.md)　·　[Security & Compliance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-86)　·　[宣讲目录](#talk-contents)　·　[PDF 第 87 页](/team-development.pdf#page=87)　·　[下一页](#slide-88)

### 88　怎样保住两台设备上的改动？ {#slide-88}

从同一人用电脑和手机续写出发，分清必须满足的系统条件和具体实现。

![第 88 页投影，怎样保住两台设备上的改动？](../public/lecture/88.webp)

**Architect  ·  架构师**　说明跨组件依赖与代价，向产品负责侧和开发人员说明哪些保证可成立。例如，旧端不提供起始版本，就要设计等效保护，或收窄可写范围。

Discover  A　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**Developer  ·  开发人员**　把权限、版本比较和写入连成可运行的行为，给测试人员可复查的配置和结果。例如，重发同一请求应查回原结果，新保存另用标识。冲突时保留本地草稿。

Discover  —　·　Define  A　·　Design  R　·　Plan  R　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  R　·　Iterate  A

**旧端即使没改代码，共用的写入服务也可能改变它的行为。把这条依赖交给测试人员。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Architect](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md)　·　[Developer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-87)　·　[宣讲目录](#talk-contents)　·　[PDF 第 88 页](/team-development.pdf#page=88)　·　[下一页](#slide-89)

### 89　计划能启动，质量结论能成立吗？ {#slide-89}

团队需要能复现旧版写入的条件。资源何时可用和验证能支持什么结论，由不同专业负责。

![第 89 页投影，计划能启动，质量结论能成立吗？](../public/lecture/89.webp)

**Project Manager (Delivery)  ·  项目经理**　管理资源、交付依赖、进度与风险。把能开工和仍受阻的部分交给 Chief 安排。例如，旧端环境尚未就绪，先试作品辨认，保留尚未联调的范围。

Discover  A　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**QA / Tester  ·  质量与测试**　按业务风险选样本和预期，向团队及发布负责人交代结论、失败与未知。例如，用同名作品和过时副本暴露串版风险，另按保存依据核对真实结果。

Discover  —　·　Define  A　·　Design  A　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  —　·　Iterate  A

**环境未到位，旧端行为仍然未知。排进计划不代表已有结果，验收决定也另有权源。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Project Manager (Delivery)](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/project-manager.md)　·　[QA / Tester](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-88)　·　[宣讲目录](#talk-contents)　·　[PDF 第 89 页](/team-development.pdf#page=89)　·　[下一页](#slide-90)

### 90　切换之后，谁知道用户实际走了哪条路？ {#slide-90}

首批开放要能停止，旧端要能安全处理已有内容，现场还得有人接得住。

![第 90 页投影，切换之后，谁知道用户实际走了哪条路？](../public/lecture/90.webp)

**Release Manager  ·  发布负责人**　协调候选、环境、切换与回退，把开放批次、暂停条件交给执行和运行人员。例如，先查退回旧程序后能否读懂第 9 版，再判断回退能否保护创作。

Discover  —　·　Define  —　·　Design  —　·　Plan  A　·　Build  —　·　Verify  A　·　Launch  A　·　Operate  —　·　Iterate  —

**Site Reliability Engineer  ·  站点可靠性工程师**　准备容量、监测、值守和恢复，向发布及支持人员说明影响与处置进展。例如，把实际入口返回的版本与保存回执对照，找出看板没有显示的错读。

Discover  —　·　Define  —　·　Design  R　·　Plan  A　·　Build  A　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  —

**发布人员核对切换范围，运行人员确认服务表现。扩大开放范围仍需授权。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Release Manager](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md)　·　[Site Reliability Engineer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-89)　·　[宣讲目录](#talk-contents)　·　[PDF 第 90 页](/team-development.pdf#page=90)　·　[下一页](#slide-91)

### 91　说明更新了，原先受阻的人能继续吗？ {#slide-91}

有人仍用旧入口，也有人已获得新能力。两类用户需要的说明和帮助可能不同。

![第 91 页投影，说明更新了，原先受阻的人能继续吗？](../public/lecture/91.webp)

**Technical Writer  ·  技术写作者**　把实际行为、适用版本和例外写给使用者及支持人员，随变化修订。例如，明确哪一步只保留了电脑草稿，哪一步已经收到服务保存回执。

Discover  —　·　Define  —　·　Design  —　·　Plan  —　·　Build  —　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  —

**Customer Support / Success  ·  客户支持与客户成功**　帮助用户启用、跟进个案和持续使用，把仍受阻的情形交回产品与运行人员。例如，跟到本人能重新打开并续写。未获回应时，保留尚未确认的结果。

Discover  —　·　Define  A　·　Design  —　·　Plan  —　·　Build  —　·　Verify  A　·　Launch  A　·　Operate  A　·　Iterate  A

**用户收到说明、解决这次问题和以后能够独立完成，是三种需要分别核实的结果。**

阶段符号取自 AWS 固定版角色卡。A 在本阶段对至少一项成果答责，仍可参与其他成果。R 在本阶段列有执行而未列答责。未列不排除提供意见。两例由本书设计，不代表 AWS 强制指定的人员和批准流程。

参阅　[AWS 55797ac · Technical Writer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/technical-writer.md)　·　[Customer Support / Success](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/customer-support.md)　·　[A 有主责  /  R 仅协作  /  — 未列](../organization/team.md#aws-roles)

[上一页](#slide-90)　·　[宣讲目录](#talk-contents)　·　[PDF 第 91 页](/team-development.pdf#page=91)
