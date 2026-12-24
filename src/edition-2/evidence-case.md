# 真实案例　怎样判断一项工程依据还管用 {#evidence-case}

<section class="real-case" aria-labelledby="target">

## 真实案例　两次指向错误，为什么要用两种办法处理 {#target}

本书按成果原卡说明一项实践会用到什么工作成果。读者从实践进入一张卡，先要找对那一项成果，还要能继续找到同版的负责角色。两件事分别出了什么问题？

### 卡号正确，内容却可能对错了行

在[按原件身份组织查阅的改动](https://github.com/irideas/product-agent-team-book/commit/033e737f76466cdd51b963e2a1693879b39b4683)中，流程表行号、阶段和主责都能核对。定义阶段的 [L175](./cards.md#aws-l175) 与 [L176](./cards.md#aws-l176) 却由同一个专业角色主责。把两张卡的标识和各自回到流程表的行链接成对调换，数量仍相同，阶段和主责也都对得上。按 L175 查可测试的接受条件，却可能读到数据清单。

这是临时副本上的反例，不能据此说某位读者已经收到错误材料。[修正](https://github.com/irideas/product-agent-team-book/commit/ce2459c71a3a103ca8a283b000aa84148c7abbc5)从固定上游流程恢复原行指向的具体卡、类型和主责。行号与卡的对应由原件约束，正文可以改变编排顺序。新的反例检验专门针对同一阶段、同一主责下交换目标的情况。

### 卡片内容正确，读者却离开了这一版

[后续候选](https://github.com/irideas/product-agent-team-book/tree/c993d14b98ac574d123b079ce6494db7c643fcdc)已能从卡末回到本版角色，卡片开头的主责和共同承担却仍引向旧版。在线访问可能打开另一版的说明，离线阅读还要依赖网络。统计卡片和尾部回链都发现不了这个问题。

[随后改动](https://github.com/irideas/product-agent-team-book/commit/69692bb18da37fce4f7dee3de3da72831985bcec)用角色与阶段共同确定本版入口，保留外部原卡出处。例如，从 [L245](./cards.md#aws-l245) 依次查看主责与两项共同承担，读者要找的是这三种角色在同一阶段的工作。独立复读核过网页与两份读本中全部 403 处首要角色链接的目标。它证明了这些入口的版本和对应关系，读者是否据此作出了正确的投入决定还要另查。

[回到 Lint 规则的适用范围](./lint.md#eng-lint-adoption)　·　[查实际分工](./contributions.md#distribution)

</section>

<section class="real-case" aria-labelledby="finite">

## 真实案例　模型没有报告错误，检查了哪些状态 {#finite}

Cursor PSTACK 的固定语料说明了两种容易误判的情况。以下依据原存模型和日志解释，未在这里重跑。

- [TwoPhase](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase) 中，只要有一个参与者已准备就允许提交。在两个参与者的[原始输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out)中，`TCConsistent` 被违反。先是一方提交，另一方仍在工作，随后另一方中止。此时已找到 52 个不同状态，队列中还有 16 个。一条反例已经足以否定这项一致性保证。[修改版](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed)要求所有参与者准备完毕。[修订后的输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out)记录了 56 个不同状态，队列清空，未再报告违例。更大规模和其他故障条件需要各自的依据。
- [CounterInitPast](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast) 的初始值 x = 9 被 `Small` 约束排除。[运行输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out)显示生成数为一，不同状态数为零。虽然同样报告未见错误，读者也没有获得任何一条实际路径的保证。类似地，把读者集合设为空，活跃会话都能取回内容的命题就失去了判别力。

[回到形式化结果判读](./formal.md#formal-limits)　·　[原版与移植版各带了什么](./methods.md#method-port)

</section>

<section class="real-case" aria-labelledby="dsh-evidence">

## 真实案例　为什么几份不同日期的决定仍须一起读 {#dsh-evidence}

以下依据 DeepSeek Harness（DSH）的公开工程笔记和对应变更。它们说明原项目怎样维护取舍。是否适用于另一个产品，由采用者重新判断。

**案例一：为什么取消集中式索引。** DSH 的 2026-07-19 决定说明，集中生成的 Agent Note 索引重复了文件路径编码的分类、状态、日期和标题；彼此无关的工作分支创建或移动文件时，却同时修改这个共享文件，形成持续合并冲突并引入维护脚本成本。团队选择直接采用目录树和搜索以保持可发现性，舍弃集中时间排序的方便。这是一项关于知识组织机制的工程决定，而不是“没有索引更简洁”的抽象经验。原决定后来成为冻结历史记录，当前 README 本身仍承担规范入口责任。参阅[取消索引](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/archived/process/2026-07-19-remove-generated-agent-note-index.md)。

**案例二：部分替代不等于全部失效。** 2026-08-10 的会话日志版本决定建立整数版本、未知事件的处理、读取方向及历史代际保全机制。2026-10-08 的后续决定改变了何时增加格式版本，由结构变化条件转向旧读取器实际兼容行为。原记录明确链接后继记录，并明确保留未被改变的部分，包括整数标识、未知事件约束、读取拒绝及历史代际保护。维护者不能只读较晚的文件，就认为整套旧决定不再适用。对照[三次版本记录](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/work-environment/configuration.md?plain=1#L66-L70)，9 月 18 日兼容基线为 V4，发布登记仍为 V3。10 月 3 日两者均为 V4。10 月 8 日仍登记 V4，但已明确判断兼容性的依据。这是格式版本、决定及发布事实不同步的真实例子，不是产品需求基线本身。参阅[V4原决定](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/architecture/2026-08-10-session-log-version-mechanism.md)、[读取兼容性新决定](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/process/2026-10-08-session-reader-compatibility-review.md)。

**案例三：授权等待超时不产生决定。** DSH 2026-12-15 的 blocking question deadlines 研究的是两类不同的用户问题：一般前台问答等待结束后，还可能接受之后到达的回答；阻塞式批准请求在截止条件成立后，必须拒绝晚到的答案。原决定把两类时间机制分开，允许观察期限而不改变期限。暂停期限的动作并不赋予许可，授权仍然待定。原记录还保留共用计时器及让客户端独自处理超时两个备选及代价。项目源码和测试定义体现这一行为，但仅从这些源文件不能推出所运行的所有制品均已执行相应测试或实际发布。这一案例对本章的核心启示是：实际等待、问题状态以及具有业务效力的决定是不同事实；DSH 的具体截止机制不是所有团队必须照搬的通用授权制度。参阅[授权问题截止](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/feature/2026-12-15-blocking-question-deadlines.md)。

[消息节点工厂的实施变更](https://github.com/deepseek-ai/deepseek-harness/commit/ba452cf919061c5869deb6ab7e8816928e9dace5)则展示了提案到实施的转变。记录移出提案目录，预期接受条件改为实施证据，同时保存备选和取舍。这次提交可证明记录和代码的变化，不能证明用户已取得发布版本。

DSH 2026-06-20 拒绝静默截去中断轮次尾部的提案也是一项长期知识：尽管截去未完成部分能简化恢复机制，一个中断轮次仍可能含大量已经发生的实际工作和重要工具输出。保存拒绝理由使未来成员能够理解为何不采用看似简单的办法，而不把被拒绝方案误认为现行实现。参阅[拒绝中断尾部截断](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/rejected/simplification/2026-06-20-truncate-interrupted-turns.md)。

查阅历史提案时，先还原作者当时要保护的性质，再查后来的有效要求与实际实现。否决理由也能帮助团队识别风险，不能从否决这一种办法推断问题已经解决。


### 限定一项决定实际改变的范围 {#persistence-choice}

[会话持久化案例](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/cases/dsh-session-persistence-decisions/README.md)记录了一项容易误读的改变。第一方持久化只保留 JSONL 实现，维护者需要分别判断三件事。

| 专业问题 | 需要查明的依据 | 这一改变能支持的结论 |
|---|---|---|
| 持久化服务由谁定义 | 接口边界和曾经讨论过的合包方案 | 减少实现种类并未决定服务接口要并回会话包 |
| 随仓库交付哪些权威存储实现 | 实际采用的存储决定和当前实现 | 第一方权威实现收敛到 JSONL |
| 消费者怎样查询历史会话 | 查询所依赖的派生索引与数据来源 | 保留 SQLite 查询索引与上述改变可以相容 |

若同时删除旧提案被拒绝的理由，接手者就会失去判断服务边界的依据。此时只需要查明同一选择在各修订中的效力，未必需要新写一份记录。[核实和维护](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/maintain-agent-notes/SKILL.md)与[归档](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/archive-agent-note/SKILL.md)分别处理仍在使用的工程选择和退出当前使用后的保存责任。使用其方法前，先核清项目实际的记录约定。

[回到工程笔记的维护](./notes.md#dsh-maintenance)　·　[回到工作接续](./work-management.md#record)

</section>

<section class="real-case" aria-labelledby="gaps">

## 真实案例　已有规范之后，为什么还要查漏 {#gaps}

[《研发规范与实践》0.1](https://github.com/irideas/product-development-practices/tree/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0)已经论述了工程文档、仓库、工作组织、接续、决策知识与技能。后来面向 0.2 的缺口研究记录了 C1 至 C17。下表依接手者要处理的问题整理，保留原编号以便区分不同性质的建议。材料依据[早期整理](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/engineering/assets.md?plain=1#L258)和项目复盘。此处说明研究范围和处理办法，没有把候选建议当作已发布的 0.2 规范。

| 研究涉及什么 | 当时要进一步解决的问题 | 采用者能怎样使用 |
| --- | --- | --- |
| 文档与决定，C1、C10、C16 | 跨应用迁移时保留契约含义，统一术语入口，让长期工程决定有可操作写法 | 对照一项被部分替代的决定，看新同事能否找到仍有效的旧条件。已有原则可以补样件 |
| 实际接续，C2、C9、C14 | 从仓库找回原工作，区分候选能启动、空环境可重建、平台自动重建、接手者真实可达，说明工作树归属与在途改变 | 根据要作出的承诺取得对应证据。能在原机器重启只解决了其中一个问题 |
| 版本与仓库，C4、C5、C7、C8、C13 | 明确推送目标、工作分支寿命、跨仓对象与关系、旧项未交责任、目标版本与实际修订 | 迁移一项旧工作时，原编号相同也要查对象、剩余承诺与承接者 |
| 工作组织，C6、C11、C15、C17 | 查工作项、评议、看板的真实联系，研究契约的机器处理、平台类型与工作粒度 | 先用可独立交接的结果划分工作。曾提出的跨技能共用内部脚本做法已撤回，不能据此制造隐含依赖 |
| 分发与实际采用，C3、C12 | 区别工程人员的工作技能与产品运行所需能力，追到接收、发现与真实使用 | 从用户实际取得的软件核对当前入口与必要依赖。包在源码中存在只能证明一部分条件 |

这些编号中的一些问题已经有可用原则。C16 要让采用者能依据具体记录维护一项长期决定，接手后能分辨事实订正与决定替代。C17 关心一项工作交给谁、哪些前件真的能用、共享写入由谁协调、同行怎样提出独立意见。即便几项工作由同一个人完成，只要下游分别依赖各自的结果，就要让接手者能分别辨认交件和未结条件。C6 还涉及归位的时点，事后补齐看板不能说明依赖方当时已经得到通知。

研究中的 C11 提出在受控入口需要时，让程序能够读取工作约定和判断哪些变化有效。这个用途与让两个技能互相依赖内部脚本是两回事。C15 所讨论的平台原生类型，也不能替代一项工作的目标版本、实际状态和承担依据。

2026 年 12 月 11 日的项目复盘另从四个方向查漏。研发活动的次序能否让下一步取得必要输入？原型阶段是否已安排技术方案和调试？换人时能否取得真实环境与工作树？配置、变更、制品及发布怎样共同受控？同一项环境接续问题可以和前表的几项建议有关，但两次研究的目的与依据各自独立。

例如，若一位接任者只能看到远端分支，就应查本地独有修改、配置和访问权的去向。仓库规范已经要求保护这些材料时，先补本地做法及适用样件。只有据此办事仍反复丢失必要条件，才有理由调整共用方法。对照[本书的实际预览问题](./preview-case.md#access)，可以看出能生成文件和接手者能从正常入口读到内容需要不同的依据。

[回到另一支团队的采用工作](./adoption.md#independent-adoption)　·　[对照不同研究的作用](./preview-case.md#bases)

</section>
