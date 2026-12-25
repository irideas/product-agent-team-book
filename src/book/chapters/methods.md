# 怎样选择并检验专业方法

设想一位客户想再下载三月的账单。费率在四月调过一次。系统找到了三月的每笔交易，按今天的费率算出一张漂亮的报表。客户却说，这张单子对不上他三月实际付的钱。

这个例子里，最早的一次失误可能发生在团队决定做“重新生成”时。即使取数、计算和下载都按这个决定正确实现，客户仍然拿不到原件。

[工程体系的采用](./engineering.md#adoption)要落到这样的选择上。先找到会改变结果的判断，再选能帮助人作出判断的方法。把方法交给另一位成员时，还要让他能认出不适用的情形。

## 先找出两种做法会在哪里分开 {#purpose}

取一笔三月按每单位两元结算的交易，共十个单位。四月单价变成三元。让提出要求的人看三份东西。

| 他想拿到什么 | 用这笔交易试一次 | 长期要保住什么 |
|---|---|---|
| 当时交付的原件 | 金额二十元，单号、文字和当时交付的一致 | 原件、交付身份和取得它的条件 |
| 对当时金额的解释 | 能逐项解释二十元怎样算出 | 交易、当时采用的费率和算法，包括时区与舍入 |
| 按现价作的估算 | 三十元，明示估算时点 | 可比较的用量、现价及估算依据 |

再问一件事。如果五月发现三月多收了一个单位，客户要一份更正单，还能不能调出原单？只比较正常月份的金额，看不出覆盖原件会造成的损失。对哪些人负有哪种义务，要由能对这项业务作决定的人确认。

[Cursor PSTACK](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/README.md) 中的[问题重述](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reframe/SKILL.md)适合用在这里。接着该做什么，取决于还缺哪种事实。客户看不出三种结果的差别，可以用上述交易做一个[原型](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/prototype.md)。若客户已选定解释历史金额，真正的疑问是旧费率还能否关联到交易，就先沿一张老账单找到当时的依据。缺了该版算法，演示再多次今天的计算也补不回来。

[架构研究](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md)从实际调用者和数据归属入手。保留单据便于取原件，按修订保留事实便于解释。两者可以并用，但要约定谁生成、谁保管、谁能读，怎样辨认更正与原件。面对代价高的取舍，可以让两位设计者各拿同一份退款和撤权材料提出[独立方案](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md)。若已有方案，改请评议者[质疑其中的假设](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md)。若决定已经作出，就[沿消费者查影响](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/blast-radius/SKILL.md)，包括不调用计费程序却会读同一份记录的对账服务。后两项方法中需要运行才能成立的发现，只有推测时仍列作疑点。

## 写到下一人能够独立判断 {#writing}

“当前指向旧版，请恢复。”接班人看到这句话，能立即重发刚才的请求吗？

![同样指向旧版，一条历史中发布没有生效，另一条历史中发布曾生效而后退回。](./assets/writing01-1.svg)

设发布答复中断。接班人查到的只是当前指向。他还要按原请求标识查执行结果，再按服务指向的变更顺序查是否有人决定退回，最后从受影响的入口核对实际交付。已经按决定退回的服务，重发可能把问题重新带给用户。没有原请求记录时，先说明缺哪一段经过、谁能核实，保留当前可用状态。即使服务能识别重复请求，也要知道识别的对象和有效期，另发一笔新请求未必受同一保证保护。

[Diátaxis](https://www.diataxis.fr/start-here/)区分了四种阅读需要。用它审这段交接文字，可以看出一篇写得流畅的说明还缺什么。

| 使用场合 | 交给读者什么 | 读完怎样判断有效 |
|---|---|---|
| 教程，第一次学对账 | 两份合成经过，带着读者找请求、排事件、核入口 | 换一组经过，能自己指出还缺什么 |
| 操作指南，正在处理答复中断 | 从已有请求出发，给出取证顺序、分支和停手点 | 有查阅权的值守人能给出处置依据，不越权重发 |
| 参考资料，核一个字段 | 请求标识的作用域、结果值、记录保留期和适用版本 | 能分清“找不到记录”和“请求未执行” |
| 解释，理解为什么要查历史 | 同一现状的两种成因及误重放的后果 | 能说明为什么一次当前查询辨不出二者 |

这四种需要可以出现在同一篇稿件里。值守人员循搜索结果直接进入中段，应该先看到适用条件和分歧点。教学练习中的模拟请求不能混进实际操作。一个术语有旧称时，保留旧称到现用定义的入口，版本含义确有变化时分别说明。要求读者去查的字段，要能追到相应版本的定义和记录。

[专业审读](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/edit-technical-document/SKILL.md)可以从标题和章节安排开始，先查有没有把取回原件、切换服务和追查历史写成同一件事，再逐句核对谁做、凭什么、在哪一步停止。请一位没参加编写的人直接从节链接进入，给他一份无权查看历史的材料。若这位读者只能猜“未执行”，就应补明证据限制和接续人。只把“恢复”改成一个更漂亮的词，解决不了这处歧义。

## 从一次失败判断该改哪里 {#adoption}

在 Skill Studio 的一次实际交接中，内网检查返回了 200，使用者从目标预览入口访问却得到 503。两份记录可以同时为真。内部检查支持的是该处请求得到了响应。判断能否交付，还要按目标使用者的网络条件，从他的入口核对实际服务身份、版本与内容，确认他能完成约定的操作。即使别人从干净环境复现了程序，也得另查这一步。只凭这两个状态码，尚不能把故障归给应用、转发服务或权限配置中的任何一方。

从[《研发规范与实践》0.1 的发布记录](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/CHANGELOG.md#L7-L13)可核总纲、十二个专题、四十个技能包及配套实践。把既有做法带到具体项目，要分清三个层次。

1. **项目有没有采用并执行？** 若原有交接已要求从目标入口取用，现场却只查内部地址，先补实际验证，纠正项目的交件判断。
2. **方法能否交给下一人？** 若说明只写“检查可用”，接手人无从辨别哪个入口对应哪位使用者，就补上正常和失败的材料，让他从原入口独立判断。
3. **是否真的缺一条专业依据？** 若两个服务都能报告完成，却没有说明哪个事实满足业务接受，需要研究它们的关系、反例和适用范围。

这也是理解[面向 0.2 的研究问题](./rules.md#versions)的一种办法。这里讨论的 0.2 缺口尚未立项或发布。前两种补救不必等待新版。第三种问题值得研究，但列入研究还没有改变 0.1 的已发原文，更不能据此要求别的项目执行一个尚未确定的办法。

同样的区别适用于工作中的资料。一次调查可能引用旧决定，接任者还要查决定由谁作出、何时生效、后来改了哪一部分。方法说明可以教人怎样追溯，项目本身要提供可以追溯的事实。

## 取用一个移植版时，沿着调用查一次 {#port}

看见两个目录里都有 Statechart，能否认定两处都能重现同一份反例？先把所比较的对象摆在一起。

- [Cursor PSTACK 的 b7b93c36 修订](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/README.md)有原则、工作方法、技能入口和配套程序。[当时的 Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)可以用来研究模型检查与图的关系。要讨论 Lean 证明依赖，还得去看[另一修订](https://github.com/cursor/plugins/blob/48669ee2546d78385e7ef9373fa389050f03b910/pstack/skills/statechart/SKILL.md)。
- [Open Pstack](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/README.md) 的[移植记录](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md#L7-L15)标明自身 1.23.0 对应上游 0.15.50 的 `43fc4fd5`。这份对应关系不能移给前述两份不同修订。[来源说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/NOTICE.md#L7-L17)还区分了 Cursor Team Kit 的七项技能和来自 Superpowers 的适配。
- [移植时的排除项](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md#L73)包括 `statechart/scripts/test/` 下约 2.9 MB 的测试语料和模型检查输出。要复核[两阶段提交的原始判定](./formal.md#evidence)，只拿到移植版的绘图入口还不够。

从[宿主说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/docs/reference.md#L84-L93)继续查。指令在新宿主中映射到什么入口？需要的脚本、输入和依赖有没有随包到达？委派调用是否可用，实际调用者可以读写什么？当次服务能否返回可辨认的执行身份？指定的模型名称只表达选择，服务没有返回的信息应当保留为未知。采用前还要分别查[许可](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/LICENSE)、第三方材料和目标分发方式。

若月报任务原先靠两个独立执行者交叉核算，移植后只能由同一人重读自己的结果，就应如实说明还缺一次独立核算。即使方法文字完整，仍可能少了决定其效用的执行条件。

## 把工具放回各自解决的问题中 {#tools}

[Superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) 的[澄清](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md)、[计划](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md)、[独立工作树](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md)和[分项实施与审读](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)可以分别取用。账单读取和下载鉴权能够分开实现，前提是对同一账单身份已有约定。工作树能把编辑分开，无法替双方统一“原件”的含义。规格核对要看交出的究竟是哪一张单，实现审读还要查撤权、重复索取和旧数据的处理。

需要说明规格怎样变化时，可比较 OpenSpec 的[一份已归档提议](https://github.com/Fission-AI/OpenSpec/blob/3a369962f6b0345c59a553a38c7d1fe4ffe85aa0/openspec/changes/archive/2026-10-19-spec-diffs/proposal.md)与适用规格。拟增、改、删的内容有助于解释差异。归档记录能帮助追查理由，当前到底采用哪条、交付物做到了哪条，仍要分查有效决定与实际结果。

[AWS Samples 的插件 0.1.0](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/.claude-plugin/plugin.json)给出另一种组合。[从构想到规划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/product-ideation-to-planning.md)预设不中途提问，用默认值推进并标记待定项。若原件与重算尚未分清，这个默认做法就可能让团队沿错方向投入。[按阶段推进](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/drive-product-phase.md)先辨别已有、部分具备和缺少的成果，再组织工作。十四个角色配置能帮助分工，不能授予其中任何一个配置业务签认权。

沿着它的[状态脚本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/templates/dashboard/update_status.py)看，文件名和目录可用于定位进展。再对照[手册主本的最小可行产品卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)与[插件随附目录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/skills/ai-pdlc-navigator/content/phases/5-build/artifacts)，在所比修订的后者能找到集成测试结果，却找不到对应的 `mvp.md`。这项差异值得追到执行现场。成员若从主本实际取得正确版本，包内缺项未必妨碍本次判断。看见文件也无法说明成果已获接受。

还有一类方法靠事件启动。[PSTACK Benny](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/automations/benny/README.md)的两份自动化源分别用于分流问题报告、复现已确认缺陷并在条件允许时起草修复。要先核触发事件、读取范围、运行身份和可作出的回复或变更。能阅读配置的人未必能代表团队发出消息。

## 让没参加编写的人试用 {#transfer}

什么值得单独做成技能？按[《研发规范与实践》0.1 的判据](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/12-skills-authoring-and-maintenance.md#L33-L41)，看能否独立委托、交件能否独立判断、核心判断是否内在一致。分析计费变更对消费者的影响，符合这三个条件。数一次导出文件有几列，通常只是其中的一个动作。

按 [Agent Skills 的格式](https://agentskills.io/specification)，让使用者能从描述发现适用方法，从正文取得必要输入、步骤、分歧、停止条件和交件要求。再按需要提供例子、参考材料或程序。区分包内自带、项目要给和宿主要支持的部分。测试设计者要能挑出有判别力的输入，维护测试设施的人要保证这些输入能稳定施加。两种工作可以分别交付。

看一个比“成功提交”更有用的试题。中文输入时按回车确认候选字，编辑器不应把还没写完的消息发出。等输入结束，用户明确提交，又不能被拦住。[Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L253) 的指导、实现示例和[评估设施](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L618-L639)各有用途。把两次回车都禁止，会通过前一半检查，却破坏后一半。选择做法时还得看目标浏览器能否区分输入法合成与正常提交。若关键事件不可用，检查回退操作是否可达。只用键盘或辅助技术的人能否辨认提交结果，也要从相应入口观察。

验证技能时，也要两面试。让独立成员从实际分发物出发，分别处理变价、合法更正、历史资料缺失三种账单。记下他找到哪一版、是否启用、究竟取用了什么、最后交给客户什么。再用可比较的任务和相同权限，对照未使用该方法时的错判、漏判、用时和复核成本。若用二十组配对任务比较，两组有一侧超时，只拿两侧都交件的十八组可以比较这些成品的质量，却不能据此算整批按时完成率。还要说明超时发生在哪一侧，原先约定如何计入。若试用者从没找到入口，先让接手人能从任务描述找到适用入口，别把这次结果当成方法无效的证明。

方法修订后，重试最可能受损的例子。搬动随件要从新包取，改变判断要用原反例和合法近邻，改变宿主则要重查实际调用。若收益抵不过误用和复核成本，撤下相应入口，查清谁还在依赖它，把替代办法、旧件适用范围和未完成的工作交给接任者。最后留下能接续的答案。**下一个人要保护什么，凭什么判对，在哪些条件下还不能下结论？** 接着用[一份库存导出](./behavior.md#obligation)，把这个问题追到实际发生的行为。
