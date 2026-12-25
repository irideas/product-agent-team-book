# 怎样证明取到的仍是约定版本

读者打开第一章时只有第一版。读到第二章，出版者发布了第二版。旧版什么时候可以删？

“等最后一个人离开”听起来很妥当。可是一个人已经选中了第一版，服务还没来得及登记他。清理程序来查，记录里一个人也没有。**从哪一步起，这个人可以相信自己获得了保护？** 这个问题决定了系统允许发生哪些事，也决定了一份正确性说明到底要证明什么。

下面用一套合成的阅读服务作教材。先从动作条件手工推出一条反例，再比较两种设计。读者可以只凭本页复核推理。另有一组来自其他模型的真实检查日志，用来说明怎样看待工具结果。这里没有运行 TLC、Pele 或 Lean，也没有把教材里的会话当作本书网站提供的服务。

## 先画清谁有能力改变一次阅读 {#session}

约定新会话在开读生效时绑定当前版。会话持续有效且读者仍有资格时，换章应当读到同一版。出版者可以发布新版，清理者可以回收既非当前、又没有有效保护的旧版。

![发布目录提供当前版，会话服务申请保护，清理任务取得删除资格，授权服务另判读取资格。](./assets/arch-2.svg)

这幅结构图里最值得追问的是保护和删除之间的关系。若登记服务能批准使用第一版，清理服务也能独自批准删除第一版，两个服务各自查到的都可能是刚才还正确的事实。应找出谁能协调两种相互排斥的决定，连同批量清理、手工恢复和异常重试等入口一起查。

![一个会话从尚未建立到确认取得保护，续用原版保持有效，合法关闭、取消或到期才结束。](./assets/arch-3.svg)

会话图把一次有效期画成一段。模型用两个可复用的槽位 `r1`、`r2` 表示读者，每个槽位至多有一个有效绑定。结束后再用同一槽位，可以选到新版。真实请求还要分清前后两次会话，防止上一段会话的迟到关闭释放下一段的保护。

| 模型里的名字 | 对应的问题 | 初始值 |
|---|---|---|
| `current` | 新开会话应取哪版 | `v1` |
| `issued` | 哪些版本身份已经使用过 | 只有 `v1` |
| `retained` | 哪些版本还在保留集合中 | 只有 `v1` |
| `binding` | 哪些槽位已经得到保护，各是哪版 | 两者均为空 |
| `selected` | 哪些槽位选过版本、尚未登记 | 仅分步模型有，两者均为空 |

版本域为 `v1` 和 `v2`，空值 `None` 配为另一个值 `noRevision`。发布只能用从未发行的身份。回收从保留集合移除旧版，不从已用身份中抹掉它。若允许同一个名字后来代表另一份内容，光比较名字就失去了意义。

同样显示“第二版已发布”的两个系统，一个仍有人读第一版，一个已经无人使用。它们允许的下一步不同。这里所说的系统状态包含表中全部变量的取值，界面上的一句状态提示只反映其中一部分。

## 手工推到第一次失约的那一步 {#race}

先读[分步模型的动作](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReadingRace.tla#L16-L59)。`Select` 记下候选版，`Attach` 才把它变成有效绑定。可以取消尚未登记的选择。清理者只查当前版和已经登记的保护，登记时又没有复查旧选择是否仍有效。让 `r2` 留空，沿下表逐行向前走。

| 刚完成的动作 | 当前版 | 仍保留 | r1 选中 | r1 绑定 |
|---|---|---|---|---|
| 初始 | v1 | v1 | 空 | 空 |
| `Select(r1)` | v1 | v1 | v1 | 空 |
| `Publish(v2)` | v2 | v1、v2 | v1 | 空 |
| `Collect(v1)` | v2 | v2 | v1 | 空 |
| `Attach(r1)` | v2 | v2 | 空 | v1 |

为什么第一步之后不能立刻删？因为 v1 仍是当前版。第二步才解除了这层限制。第三步没有任何有效绑定，回收符合此时的动作条件。第四步检查到槽位空闲、手上有选择，就把已经消失的 v1 登记成受保护版本。

![清理发生在选版和登记之间。服务确认了对 v1 的绑定，随后才发现无法读到 v1。](./assets/arch-5.svg)

**首次违反 `ActiveRetained` 的是第四步。** 这条性质要求每个非空绑定都指向仍保留的版本。在登记成功时反例已经完整。随后读不到章节是解释后果的场景，模型并没有再执行一次读取。

再换两种检查问法。`TypeOK` 检查取值及集合等约束，v1 仍是合法版本名。`CurrentRetained` 要求当前版仍在，v2 完好无损。这两条都找不出本次失约。反过来，如果两版都还在，有人悄悄把有效绑定从 v1 换成 v2，三条不变量甚至可以同时成立。

还要比较相邻两步。若同一槽位前后均为有效绑定，版本必须相同。`StableBinding` 表达这一步的限制，`StableBehavior` 要求它沿行为持续成立。合法结束时绑定变空，下一次开读才可另选。一个从未建立过绑定的系统也不会偷偷换版，检查时还应确认确实能进入有效会话。

## 让选择与保护在同一刻生效 {#protection}

[对照设计](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReading.tla#L14-L55)去掉了尚未登记的选择。`Begin(r)` 只在槽位空闲且当前版仍保留时执行，一步把当前版登记给这个槽位。若它先于发布生效，v1 已受保护。若发布先于它生效，选到的就是 v2。

怎样判断还有没有别的走法会破坏保护？从初态开始，假定当前版及所有有效绑定的版本都在保留集合中，按允许的动作逐个推到下一步。

- **初态。** 唯一当前版 v1 已保留，尚无绑定。
- **发布。** 加入一个未用过的版本，同时把它设为当前。在发布这一步，保留集合只增不减，旧绑定不变。
- **开读。** 只给空槽位建立绑定，所选当前版已经保留，不会改写其他有效绑定。
- **结束。** 清掉一个已有绑定，不删除内容。另一个读者仍在使用同一版时，他的保护还在。
- **回收。** 只能移除非当前版，且所有槽位均未绑定它。所以既删不到当前版，也删不到任何仍受保护的版本。

这里用的是形式化方法。用有明确语法和数学语义的语言写出允许行为和待查性质，得到形式规格。选择槽位、版本及动作组成的抽象系统，是为这个问题建立的模型。验证要说明规格中的命题在什么条件下对这个对象成立。义务是否选对，仍需回到使用者和有权作决定的人。

只需确认“取件失败时说明原因”，通常用明确的规格和边界测试就够了。开读与回收却可能各自都符合局部规则，交错执行时让读者绑定到已删除的版本。这时才值得把允许的次序写进模型。

Leslie Lamport 创制的 [TLA+](https://lamport.org/tla/book.html) 以集合论和动作时间逻辑为基础，用数学约束描述系统允许的行为。“会话已绑定 v1”是已发生的领域事件。动作则是前后两个状态上的谓词，规定什么样的变化能发生。一次开读的远程调用（RPC）可能包含多个步骤，回收动作可以插在其间。

在这个规格里，`Init` 规定初态，`Next` 列出可选的动作。带撇号的变量表示后继值，未修改的部分也要明确约束。`Spec == Init /\ [][Next]_vars` 还允许所观察的变量保持不变，这种停顿也保持上述性质。每个允许步骤均不直接替换一个非空绑定。由此可以手工推出，在这组动作与假设下，两条保留性质和连续绑定得以维持。

这里的“一步”指其他竞争动作看得见的生效点。实际实现可能先读目录、再争取保护。若在这期间当前版改变，须按有效约定重新判定或明确失败。只确认 v1 没被删就批准旧选择，仍可能违反“开读生效时取当前版”。反过来，回收方若先查无人使用，隔一段时间才删，也要确保这段时间没有新的保护成功建立。

怎样说明低层实现**细化**了这份规格？先给出映射，例如从已生效的保护记录读出每个槽位的绑定。若内部试读不改变高层可见状态，就可映成停顿。保护生效的那一步须符合 `Begin(r)`。要证明的是每条允许的低层行为经映射都满足高层规格。两个模型分别通过不变量检查，仍不足以证明这种对应。

![工程活动中，设计人员追查写入与协调点，质量人员从同一承诺独立推导禁止结果，双方再比较。](./assets/arch-4.svg)

这张图表达的是团队怎样检验设计。请一方找出所有能登记和删除的地方，另一方从原承诺写出必须禁止和应当放行的经过。把两份结果放到一起，才看得出模型里的一步在实际系统中是否有对应的保证。

## 数据还在，谁可以看到它 {#disclosure}

读者十点通过资格查询，服务随后取回章节。在内容送出前，授权被撤销。如果双方约定在披露生效时仍须有权，十点的查询能支持这次送出吗？

![每次读取都核对资格与绑定。实际向外披露时还要有有效保证，缺件、资格不明和会话结束分开处理。](./assets/arch-6.svg)

教材 0.1 的[原阅读活动图](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/03-reading-activity.mmd)画出了取件前的检查，未覆盖查询到披露之间的撤权。上图把间隔单独画出。纳入这项约定后，要在披露生效处执行约束，或者取得能覆盖到这一刻的有效保证。缓存命中、直接访问和重试也要遵守同一限制。资格不明时停止本次受限内容的交付。读失败不等于会话已经合法结束，是否继续保留另按原约定处理。

两套模型都没有表示权限、网络传输或真实文件的内容。即使保留集合里有 v1，存储中也可能少一章，或者缓存里同名文件已经换了内容。工程验证要沿同一会话查绑定、不可变清单、返回字节及当次有效权限。让一个新会话同时开读，确认它能读到新版，才排除了“根本没有切换”带来的假象。

还应区分[安全性与活性](https://lamport.org/tla/safety-liveness.pdf)。不能删掉有人保护的版本，是对坏结果的排除。最后一个人离开之后旧版终将回收，是对未来进展的要求。模型允许一直停顿，也没有为清理动作指定公平性。即使回收始终可做，也推不出终会执行。要主张按期清理，还需另查合法到期、任务调度、重试、故障恢复与时间边界。无限期保留所有版本能避免误删，却没有回答回收问题。

## 拿一份真实日志辨认结论的分量 {#evidence}

先看[工具各自检查什么](https://lamport.azurewebsites.net/pubs/toolbox.pdf)。SANY 检查 TLA+ 文本的语法和静态语义。PlusCal 算法可翻译为 TLA+，翻译后还要核对动作边界。[TLC](https://docs.tlapl.us/using:tlc:start) 探索具体配置下的状态空间，检查指定性质。TLAPS 则支持对 TLA+ 定理作演绎证明。通过解析或翻译，并不能排除前面的回收竞态。

下面换到 [Cursor PSTACK 的 Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)，固定修订 `b7b93c36`。这里能够读到原作者保留的 TLC 检查结果。Pele 将结果投影成 Mermaid 图。图中若把两个状态合画在一起，读者可能看不到决定性差异。要核判定，回到模型、配置和判定那一轮的原始记录。

**有反例，尚未搜完。** [TwoPhase](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.tla) 中的 `TCConsistent` 要求不能一方已经提交、另一方却已经中止。[配置](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.cfg)给出两个参与者。协调者只要求 `tmPrepared # {}`，也就是至少收到一方的准备消息。[原判定日志](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out#L25-L85)里，r1 准备好，协调者收到消息就决定提交，r1 收到决定并提交，仍在工作的 r2 却能自行中止。数上初态，第六个状态首次出现冲突。这一轮生成 117 个状态，52 个不同，队列还有 16 个。一个真实反例已经足以否定原命题。

**改动条件，重新读范围。** [TwoPhaseFixed](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.tla) 把门槛改为 `tmPrepared = RM`，须收齐所有参与者的准备消息。只收到 r1 的那一步便不能再提交。[修正模型的配置](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.cfg)与前一配置同一文件内容，Git 对象前缀 `bbecf500`。[该轮日志](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out#L25-L37)报告生成 **154 个状态，56 个不同状态，队列清空**，在这次配置检查的范围内未发现错误。不能外推到任意参与者数量、故障下最终结束或某套生产实现。

**另一次绿色提示，根本没有展开。** [CounterInitPast](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.tla)从 9 开始，[配置](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.cfg)限制可继续探索的值小于 5，待查的 `NotNine` 又要求不等于 9。[判定轮](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.out)已经报告初态违例。另一次[绘图轮](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out)显示生成 1 个状态、0 个不同状态，不能撤销判定轮的反例。另一个[相邻模型](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.tla)查的是[非负性质](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.cfg)，初值满足这条性质，[原日志](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/verdict-1.out)同样是 1 个生成、0 个不同，未进入后续探索。两个数字相同，问题和答案却都不同。阅读模型若把读者集合设空，也可能让保护条件永远遇不到一个要保护的人。

[后继 Cursor 修订](https://github.com/cursor/plugins/blob/48669ee2546d78385e7ef9373fa389050f03b910/pstack/skills/statechart/SKILL.md)与[Open Pstack 1.23.0](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/README.md)所比较的 Statechart 说明同为 `700c456c`，已能呈现 Lean 4 的定理、引理依赖和未完成义务。状态图的箭头表示可能的下一步，证明图的边表示某个结论依赖的依据。要主张一个普遍定理，应核量化范围、假设、内核检查的证明项及[所用公理](https://lean-lang.org/doc/reference/latest/ValidatingProofs/)，说明是否还依赖 `sorryAx` 等占位。能画图或者构建成功，都不足以消除这些前提。

不同问题还可选不同工具。用 [SMT](https://smt-lib.org/papers/smt-lib-reference-v2.7-r2025-07-07.pdf) 问“是否存在一个违反者”，`sat` 给出存在结论，可取模型复查见证，`unsat` 只排除当前编码范围内的反例，`unknown` 仍未决。先排除合法输入域为空。用 [CBMC](https://diffblue.github.io/cbmc/man/cbmc.html) 查具体代码，要核程序路径、循环展开上界、断言和替代的依赖。手工另写一个计算模型，即使证明了它，也还欠模型与实际函数之间的对应依据。

## 从固定教材接着查 {#sources}

[版本化阅读保护与旧版数据回收](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/README.md)为 2026 年 12 月 23 日的独立教学资料 0.1。下列原件固定在同一修订。按读者要回答的问题查阅，保留两套模型各自的配置。

| 要核的事实 | 对应原件 |
|---|---|
| 业务义务、假设及反例怎样对应实现 | [设计说明](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/DESIGN.md)、[反例与工程映射](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/COUNTEREXAMPLES.md) |
| 图的用途和参与者 | [图源导读](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/diagrams/README.md)、[01 结构](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/diagrams/01-structure.mmd)、[02 会话状态](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/diagrams/02-session-state.mmd) |
| 业务阅读与错误交错 | [03 阅读活动](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/diagrams/03-reading-activity.mmd)、[04 不安全的交错](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/diagrams/04-unsafe-interleaving.mmd) |
| 各动作、配置与工具条件 | [模型导读](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/model/README.md) |
| 选择和登记分离的设计 | [VersionedReadingRace.tla](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/model/VersionedReadingRace.tla)、[VersionedReadingRace.cfg](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/model/VersionedReadingRace.cfg) |
| 同步取得保护的设计 | [VersionedReading.tla](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/model/VersionedReading.tla)、[VersionedReading.cfg](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/model/VersionedReading.cfg) |
| 适用范围、许可及版本 | [使用条件](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/%E4%BD%BF%E7%94%A8%E6%9D%A1%E4%BB%B6.md)、[专业来源](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/SOURCES.md)、[资料修订](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/CHANGELOG.md) |

导读首页的“版本变更”和使用条件的文件表都指向这份教材自己的修订记录。使用条件末尾的配套章节地址属于首次发布时的上下文，核原意可读[冻结版原文](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/engineering/formal.md#eng-formal)。读者可在自己的项目内部使用、复制、修改和组合随书原创材料，授权不含对外再分发或再许可。第三方材料各依其许可。教材图源是可读文本，原稿没有承诺工具渲染结果。

两份 CFG 逐字节相同，分别给两个模块指定 `Spec`、三项不变量和一项跨步性质。单看配置无法知道实际检查了哪套动作。若将来在合适环境中[建立检查](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-formal-verification-skill/SKILL.md)，应保留实际加载的模块、配置、工具版本、启用性质、探索范围、停止原因及原输出。解析失败、资源不足、合法终态、意外死锁和完整检查有不同含义。教材本身没有解析或运行通过的结论。

[维护检查时](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-formal-verification-skill/SKILL.md)，从原先被检查的对象追到现有实现。若新增了可以绕过登记的删除程序，先补足模型与实现的对应，再验证新路径。若只是订正说明文字，可以说明旧证据为何仍然适用，不能把原来的执行日期写成今天。要确认检查真的能挡住这个错误，还要在获准的隔离条件下让对应偏差出现，观察预期失败，撤回后核对恢复。

读者现在可以把最初的问题交给下一位工程师。请他指出删除资格从哪一步生效，生效以后谁还能登记旧版，最后一个合法会话结束后又靠什么让回收继续。排除一条错误交错，证明所有受检动作保持约定，从实际入口取得获准的同版内容，这三件事各有自己的证据。
