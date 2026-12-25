# 选择和改进工程技能

假设有人问你，“费率改了，过去那张账单还能重新下载吗？”先别急着选生成报表的工具。用一笔获准作示范的交易，分别按当时和今天的费率算一遍，交给需要这张账单的人看。他要取回当时收到的那一份，解释当时为什么收了那么多钱，还是想知道按今天的规则要付多少？三个问题可以从同一个按钮提出，交件却完全不同。

以下沿用这个教学假设。专业方法告诉人如何作出判断。工程技能把一类可以反复委托的工作组织成可用的做法，技能包把做法和必要材料交给执行者。一个人或智能体能否胜任，要看在给定条件下能否选对做法、取得材料、完成工作，并在依据不足时停在合适的地方。

## 从接收者需要的结果选方法

接一项工作，先把它说到可以交给另一位专业人员。向谁交什么？按哪一版约定判断？什么差异会改变结论？可以读取什么，允许改变什么？倘若只能取得部分材料，哪部分结果仍有用？这几句话常能排除一批名字听起来合适的技能。

例如，只委托评估“改用当前费率服务会影响哪些账单”。接件人要取适用的账单规则、实际变更及消费者，追到被影响的历史交易和读取入口，交出影响判断及待证处。这里没有委托重开账单、重写交易或通知客户。能直接交出专业意见的人，不必先写一个程序。

[Cursor 的 PSTACK](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/README.md)由 Lauren Tan 发起。以 2026 年 11 月固定修订 `b7b93c36` 为例，59 份技能主文中含 24 份原则，[Poteto Mode](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/SKILL.md#L106-L110)另按任务组织了 22 篇工作方法。原则帮助辨认失误，工作方法说明怎样做，工具和配套材料使部分判断可重现。依赖哪一层，决定采用时必须拿到什么。以下说明原法的用处及关键条件，教学中的简化用法只代表相应部分。

### 不同解释会改变要建的东西

[Reframe](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reframe/SKILL.md)从委托人的原话、文件和代码找出不同解释，用专业术语和能区分它们的事实重新陈述问题。相邻领域的办法值得借用时，连同类比失效的地方一起说明。比如档案保全关注原件身份，重新计价关注计算依据。把同一张账单送进两种处理，显示正确金额只能回答金额问题，无法单独证明取回的是原件。专业人员把差异讲清，承担产品承诺的人据此决定支持什么。

[Prototype](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/prototype.md)适合消除会改变选择的不确定性。如果只需判断人能否区分原件与估算，可以在隔离环境用同一输入切换两种显示方式。若未知的是能否恢复历史费率，就要用获准取得的代表数据，查交易与当时有效修订能否对应。拿不到这种数据时，仍能比较交互方案，却不能许诺历史重算。探索性原型可以弃置，移作工程基础要另核技术条件与质量。

### 已知目标后，选择能维持承诺的结构

[Architect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md)要求在动手实现前循真实调用路径认识受影响的系统，再比较不同的类型、接口和模块边界。先弄清谁保存账单原件，谁拥有费率修订，谁能决定读取资格。检查哪个方案能让每项状态有清楚的负责人、调用者少猜一步，尤其要看发生更正、撤权和版本变更时谁必须一起改。

保留原账单可重现当时交出的文件，却不一定能解释每项金额。保留交易、费率修订和计算规则还要考虑舍入、时区及当时的更正。即使重算金额相同，也不一定能恢复原件。若产品同时承诺重现和解释，就要将原件和计算依据分别保全，用稳定身份关联。没有历史材料的旧账单应明确可恢复范围，不能拿今天的估算填补原件缺口。

### 比较方案、找反例和查影响范围

**还要形成备选方案时，用 [Arena](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md)。** 把相同的目标、旧账单、缺失资料和评价标准交给独立设计者。让每位解释部分退款、撤权和旧费率缺失时的结果。由评议者按同一准则比较，选出能独立成立的基础方案，再判断其他候选的长处能否并入。原法规定并行候选和交叉评判的安排。若没有相应执行条件，应说明实际做的是哪一种比较。综合后的方案须重查，不能沿用各自单独成立时的全部判断。

**已有方案，想知道它在哪个条件下失约时，用 [Interrogate](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md)。** 让不同评议者独立寻找会推翻方案的输入。例如，已撤权的请求能否从缓存得到原件？原法要用实际运行重现所指的失败，并确认它确实破坏了约定。若只取得设计文档，仍能指出遗漏和待试条件。不得把待查问题报成已重现的故障。交件是评议意见，修复须另有委托。

**不知道变化会传到哪里时，用 [Blast Radius](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/blast-radius/SKILL.md)。** 从变化点沿调用、共享数据、异步通知和下游读取者追踪。下载程序即使从不调用计价服务，也可能读到后来重算覆盖的记录。挑出安全结论最依赖的事实，例如“重算不会改写原账单”，用可区分两种行为的输入从真实代码核对。仅有调用关系时先交已知影响和未证假设，保留需要运行才能判定的部分。

代价小、做法明确且已有保护的改动，可按现行规格直接处理。独立比较的投入要能排除一个会改变选择的风险。多让几个人重复同一份推理，通常得不到这种信息。

## 把选定的方法交给多人实施

[Superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195)把澄清、设计、规划、执行与评价组织成可相互衔接的技能。它对如何开始实施、如何使用工作树和审查有自己的约定。项目采用其中的办法时，要说明保留哪些条件，哪些动作由本项目有权者另作安排。

### 先交清范围和依赖

[澄清与设计](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md)先查已有材料，再向能决定的人说清会影响结果的选择。若决定只支持“恢复当时原件”，[规划](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md)就要指出取哪一份发行记录、哪项契约确定文件身份、合法样件由谁提供、哪些入口要改、怎样证明没有按现价重算。只有资料清点的委托，可以交一份可恢复范围的判断，不能直接实施。选用其完整方法时，要遵守原法对设计获准的要求。

若采用 [PSTACK 的多阶段规划方法](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md)，先用获准的原型解决能靠试验消除的关键疑问，按依赖标清哪些变更可以从主干起步，哪些要等上一段。每段都要写明可改的文件、单元测试、实际入口与判断条件，以及性能基准、量测方法和失败阈值。原法交回计划就停，另候明确的执行指令。写明怎样验证，离取得实际结果还有一步。

把“等存储工作结束”改成明确的依赖。假定已约定先按账单身份找到当时的文件，再核对当下的查阅资格。读取方需要拿到一组能从旧身份定位到确切文件的样件，授权方需要拿到仍可查阅和已撤权的两组条件。两边可以先用已约定的接口独立工作。合在一起时，要证明检查针对同一对象，而且有效保证覆盖真正交给读者的时点。条件不足时先停披露。

### 写入隔离以后还要查共同影响

[并行分派](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/dispatching-parallel-agents/SKILL.md)适合没有共享可变状态或先后依赖的工作。[独立工作树](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md)能把两份文件编辑隔开。若一位作者把“账单身份”解释为交易编号，另一位解释为某次正式出件的编号，同一笔交易一旦有更正，两份实现就可能指向不同文件。各自编译成功也解决不了这个矛盾。

先让实际契约维护者确定身份、一笔多件的关系和过渡规则，再为每位承担者说明可改的文件、数据、配置和外部效果。不能分开的目标，由有权的整合者统一写入，或以真实有效的串行、条件更新保护。共享测试库、缓存和发布入口也要算进来。若只有一套可用实例，可以并行读源、顺序操作实例。若连隔离条件也不清楚，先交只读判断。

### 把规格符合性和实现质量分开查

按[测试驱动开发](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md)，先为已明确的行为写一项能暴露错误的测试，看到它因预期的缺失行为失败，再实现到满足要求，保持行为重构。若测试失败只因缺资料，就先补条件。测试里填的预期仍须来自有效约定或独立的原件，不能由待验程序给自己定标准。

按[分项实施与评审](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md)，每项交回都要查规格与质量，最后还看合成后的整体。**规格符合性**要看同一笔交易在费率改变后取得哪一版，撤权后能否得到受保护的内容。**实现质量**要看历史数据能否被意外改写，缓存和直接读取是否都受约束，维护者能否查明失败及恢复。一次正常下载不能替代这两方面的判断。项目要求非作者独立评价时，要让他从同一候选和相应入口得出意见。

### 根据交件区分四类改动

[新增功能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/feature.md)可以先贯通一笔交易从生成、保留、授权到实际取回的完整路径。[重构](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/refactoring.md)先固定须保持的可观察行为，改变内部结构后按同一输入比较。如果原行为已经违反承诺，另列纠正依据，不把失约也当作必须保持的行为。

[缺陷修复](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/bug-fix.md)要找第一次偏离。费率从未留存，重试下载无助于重建历史。修正今后的生成规则，还得另外查明哪些旧账单已经发错、怎样补救。**数据迁移**还要定清旧值如何解释、迁移期间新写入由谁接收、漏项如何对账，什么时候可以切换、停止或退回。只搬一份冻结快照，无法证明业务在变化中能连续办理。

## 结果错了，先判明该调查什么

还是同一笔交易。预期是取回旧件，执行者却一次次按今天的费率生成。按[系统调查方法](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md)，先保住出错的那一份、对应输入、适用要求和能说明过程的记录。沿从委托到实际结果的次序，找第一个足以改变行动的差异。

| 能够查明的事实 | 应当改变的工作 |
|---|---|
| 宿主没有向该成员提供所需方法 | 查实际分发件、安装范围和调用入口，补接可取用的方法 |
| 已读到技能，但引用了过期的费率规则 | 订正实际引用与修订选择，查哪些结果受旧依据影响 |
| 已取对规则，历史资料却从未保存 | 限定可恢复范围，查替代证据与用户补救，不能靠改提示补回事实 |
| 两份有效要求分别要求原件和现价，却都声称是同一份正式账单 | 保留分歧，由有权者划清用途与效力，先停会造成错误出件的动作 |
| 输入、要求和选择都正确，运行结果偏离 | 沿实际数据、实现和配置追查失约的最早位置 |

一次偏差可能有几个原因。即使改正了技能入口，也要处置已经发出的错误结果。若成员确实打开了正确方法，却不知道历史材料缺失时应停止，就用这条输入改进方法的分支，留给下一位检验。

### 软件运行、采样资料与智能体执行各能回答什么

**正在运行的软件。** [Runtime Forensics](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/runtime-forensics.md)从当前症状取相应信号。计算密集先看处理器采样，持续占用内存查对象由谁持有，界面卡住则查相应时间窗内的事件。把热点或等待追到实际版本的调用及运行条件，另用有判别力的观察确认机理。先核采集权限、可能包含的用户数据、对运行的影响和停止条件。只有读取许可时，不改变生产进程。

**已有的采样或跟踪资料。** [Trace Forensics](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/trace-forensics.md)从已经取得的固定材料出发，按捕获格式查看调用树、线程等待或对象保留关系。用匹配版本的符号把位置对应到源码。只覆盖费率请求结束后的采样，不能排除请求期间发生过阻塞。缺少符号对应时可以交时间和位置线索，不能指定某行源码就是根因。是否重新采集另看缺口和授权。

**智能体的一次执行。** [Show Me Your Work](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/show-me-your-work/SKILL.md)用一份工作记录保留关键选择、理由、证据和结果。结合当次获准查阅的指令、打开的修订、工具回执和实际业务效果，才能区分调用耗时、等待授权、判断错误和重复执行。工具等待很久不能直接定位软件的性能瓶颈。一次执行的经过留在原工作记录中。长期仍影响工程选择的独有理由，见《长期工程决定与 Agent Notes》。

要论证[性能修复](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/perf-issue.md)，在相同任务、负载、环境及正确性条件下比较。如果统计从请求到取件的时间，就要说明从何时开始排队、何时使用者真正取得正确文件。把进入统计窗口的请求总数、排队情况、完成、拒绝、失败和到窗口结束仍未完成的情况交代清楚。拒掉慢请求以后，已完成请求的中位时间可能变短，读者取到正确文件的机会却更小。

若目标是[多轮改进性能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/hillclimb.md)，先用能产生差异的负载验证量测方法确实敏感，再固定量测条件。每次只改变能解释的因素，同时保留收益、退化样本和复验依据。更换负载、剔除失败或减少实际工作量后，必须重新判断可比性。

### 让调查留下可重复使用的验证能力

能独立交付“这次哪个条件失约”，未必已经交付“以后怎样查出同类失约”。[创建行为验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-verification-skill/SKILL.md)从人实际使用的入口起步。说明怎样启动目标、识别实例与版本、取得合法数据和身份、驱动一项功能、观察终态、留证和清理。用一份功能地图连接用户能做的事、到达方法、验证动作、预期和容易漏掉的条件。

原法初建时，至少按新写的办法跑通一条真实功能路径，并在清理后确认原始证据仍可取得。若只写出了操作说明，还只能交草稿。用替代环境完成时，要列出替代环境已经代办、目标环境尚未核实的步骤。一条路径可运行，也没有覆盖地图上的其他功能。

[维护验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-verification-skill/SKILL.md)则要从源代码和现场两面查已经覆盖的功能及新增入口。按原法可分人读源，由协调者按实际启动方式操作各项功能。只有一套长期运行的实例时顺序进行，遇到意外先确认实例状态。若某项因授权或系统条件到不了，记录尝试的路径、缺少的具体条件和所影响的结论。

用法变了就修功能说明。功能可用而工具驱动不了，就修验证工具并从真实入口再试。产品行为违反有效要求，交给产品工程责任方纠正。不能为了让地图上的项目都通过，把预期改成眼前的错误行为。维护验证技能的写入范围也不会自动扩展到产品代码。

## 怎样交出另一支团队能独立使用的技能

[《研发规范与实践》0.1](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/12-skills-authoring-and-maintenance.md#L33-L41)用三项判断划定一份技能。能否把这项工作单独委托给别人？交件能否单独使用和判定正误？完成它需要的核心专业判断是否相互一致？再问一次，下一次碰到同类任务，保留这套办法能减少什么具体损失？

“判断改动会不会破坏受支持的文件读取程序”常值得独立委托。它要求把差异、消费者、有效契约和失败后果联系起来。“数一数有几列”通常只是其中一个动作，可由程序完成。反过来，一项工作即使仅依靠一份权威原件，只要需要稳定的专业判断、可以独立交验而且值得复用，也可以形成技能。

### 给接用者一份能独立走完的方法

假设要交的是“判断新增文件字段对已有读取方的影响”。可以把以下内容作为首次试用的简明说明。

**适用工作。** 受托只读判断一份固定差异对明确读取方的影响。交出适用对象、条件性结论、证据及需要协调的责任方。改变文件契约、修改读取程序和部署各需另有委托。

**必要输入。** 取修改前后的格式、读取方实际适用的约定及相应的样件或实现原证。固定字段次序、名称、分隔和可选项语义。先辨认哪些受支持的读取方真的会拿到这份文件。只有某一个读取方的依据，就限定到这一方。

**工作与判据。** 假设唯一变化是末尾新增币种列。读取方依名称选列，明确允许额外列，原字段不变，则可判断这次新增与该条约定相容。只改一个条件，若读取方严格匹配列数，同一差异就与旧约冲突。若契约缺失，可以报告样件上实际读到了什么，不能声称所有支持线均兼容。要证明现场取用，还要把同版真实输出交给相应读取程序观察。只读判断到约定范围即止。

**交件。** 给接收者所指修订、受影响读取方与原条款、决定结论的那处差异、未覆盖者和下一份必要材料。拿同一变更分别配上宽松契约、严格契约和缺失契约，另一位采用者应能给出三种不同答复。若不论输入都建议“更新全部读取方”，就还没有交出可用的判法。

### 哪些材料必须随包，哪些由项目提供

采用 [Agent Skills 格式](https://agentskills.io/specification)时，`SKILL.md` 的 `name` 与 `description` 帮助发现和选择，正文教人怎样完成工作、何时转向和停止。参考资料、模板、样例或脚本按需加入，并从用到它们的地方给出定位。[Superpowers 的技能编写方法](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md)区分操作技术、思考模式与参考资料。可以先观察没有指导时受托者如何误判，按失误改进说明，再用相近条件复试。

[PSTACK 的技能编写指引](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/authoring-a-skill.md)用 Cursor 内置的编写技能起草，并接到它的变更提交办法。换用其他宿主，可以另选编写与提交入口。仍要核实技能的名称和说明、引用文件及跨技能链接，确认接用者能从分发件取到它们。

**随包交付**的有完成该判断必需的说明、受承诺的工具和必要随件。工具要交代输入输出、执行前置、副作用、失败与能否重跑。**项目提供**的是有效契约、具体差异、身份、样本和运行条件。**延伸出处**帮助追查原理和来源。若缺了某份外部材料就无法判定，它已经是工作依赖，要说明适用版本、合法取得途径和缺失时可交的范围。

将实际分发件交给没参与编写的人，只给包内材料及事先声明的项目依赖。请他用自己的环境处理一项适用工作、一项应走别路的相近工作和一项缺必要条件的工作。若必须从作者旁边的另一个目录找回基础步骤，先补交件。若判断完全可机械执行，可把相应部分做成工具。需要长期统一的术语和工程要求，仍由专业主本维护。

**研发技能和产品运行资产分开交。** 帮助开发者查字段兼容性的技能，通常不用交给终端用户。若产品自身承诺由运行中的智能体完成字段映射，产品责任方还要维护实际运行入口、所需版本、源到发行件的对应、依赖与权限，并从发行件核实目标身份能完成工作。作者的研发环境里能使用，证明不到这一层。

## 换一个执行环境，重新确认什么

宿主是发现技能、选择工具并运行工作的环境。能看见一份技能说明，离真正用它交出结果还隔着几件事。先问专业主本包含什么，再核实际拿到的包有哪些内容，宿主启用了哪一份，这次工作到底使用了什么。每一层都可能有自己独立的版本。

### 原版和移植版的能力差在哪里

PSTACK [较早的修订](https://github.com/cursor/plugins/commit/d457567332aa6989e753ea289f30ea2bfbc80bc0)已经把 TLA+ 用于研究事件顺序。2026 年 11 月的 [Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)把模型和检查结果对应到可达状态与错误路径。12 月的[另一修订](https://github.com/cursor/plugins/blob/48669ee2546d78385e7ef9373fa389050f03b910/pstack/skills/statechart/SKILL.md#L1-L34)还支持 Lean 4 的证明过程，把定理依赖哪些引理、哪些步骤尚有缺口画出来。前一种图帮助人追查怎样走到了错误状态，后一种图帮助人检查证明依赖。看到一张图，不能推定指定配置下已经检查了全部目标行为，也不能推定所有证明义务都已完成。

[Open Pstack](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/README.md)是社区移植。[固定修订](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md#L7-L15)标明自身为 1.23.0，对应上游 0.15.50 的 `43fc4fd5`。共享技能目录可以减少重复维护，Claude Code 和 Codex 等宿主仍有各自的命令映射、启动方式、模型调用及读写限制。应从[该版宿主说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/docs/reference.md#L84-L93)和实际返回查是否具备委派工具，所需身份是否有效，哪项调用成功或失败。指定了某个模型，不等于已经取得证明当次实际执行者身份的回执。

移植记录[明确未带入](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md#L73)约 2.9 MB 的 `statechart/scripts/test/` 测试语料及模型检查输出。只取得移植包，就不能假定随包已有上游的反例。[来源说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/NOTICE.md#L7-L17)还列明七项来自 Cursor Team Kit 的技能和取自 Superpowers 的启动脚本适配。要复制、改写或分发某件材料，核对它实际来自哪个修订、有哪些许可及署名条件。保留[上游许可](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/LICENSE)不自动取得样本数据、其他组件或外部服务的使用权。

### 手册、插件与自动化各自能做什么

[AWS Samples 的 0.1.0 插件说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/.claude-plugin/plugin.json)把专业手册、导航技能和十四个角色的代理配置联系起来。直接阅读手册可以学习如何开展专业工作。用宿主执行命令，还要理解命令替使用者作了哪些假定。

[product-ideation-to-planning](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/product-ideation-to-planning.md#L5-L25)从手头材料或口述构想准备发现、定义、设计和规划所需的内容，预设途中不提问，用默认值和待定标记继续。若“找回原件”与“按现价重算”足以改变产品承诺，就要把这处分歧交给有权者明确。在此之前仍可整理两边共用的事实，不能拿默认值给后续实施定方向。

[drive-product-phase](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/drive-product-phase.md#L1-L40)先判断已有成果、部分完成和所缺材料，再由产品负责人和项目经理的代理配置组织专业工作。看板的[状态脚本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/templates/dashboard/update_status.py#L1-L13)按阶段、类别和文件名更新显示。要断定谁能签认、何种交件已经接受、受阻后由谁继续推进，还要查实际委任、同版交件、接收决定和有效的触发安排。

固定修订 `55797ac5` 的[手册主本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)有最小可行产品（MVP）成果卡。插件[导航技能的同级目录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/skills/ai-pdlc-navigator/content/phases/5-build/artifacts)能查到[集成测试结果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/skills/ai-pdlc-navigator/content/phases/5-build/artifacts/integration-test-results.md)，按同一路径却取不到对应的 `mvp.md`。这是两个源码位置的差异。如果获准读取主本，可以从同一修订补取所需依据。若实际环境只能读分发件，就要说明哪一项还不能判定。源码位置的比较本身不能说明一次安装最终取得或使用了哪些文件。

还有些能力靠事件触发。[PSTACK Benny](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/automations/benny/README.md)提供两份供 Cursor 配置的自动化源，一份分流 Slack 问题报告，另一份针对确认的缺陷复现并在条件允许时准备修复草案。它们不靠调用一个斜线命令启动。实际采用须明确触发事件、目标仓库、执行身份、消息可读范围、允许回复和修改的对象及失败后的处理责任。读到源文件不能推定监听已经启用，也不授予对外发信或提交变更的权力。

## 怎样证明技能值得继续维护

先分清两个问题。“这一次哪份方案较好”可以比较眼前的候选。“以后采用这项技能是否更好”要比较相近条件下采用和未采用时的结果，算上付出的代价。

[Chrome 团队的 Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L253)给出一种很具体的用法。输入法正在选字时，按回车可能只是确认候选字。若编辑器同时把文字提交出去，用户发出的就是未完成的内容。指导说明风险和办法，示例演示一种实现，预期行为区分选字和正式提交，[评估设施](https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L618-L639)用应用任务和浏览器观察检验实现。这几份材料服务不同的人。开发时取得一段指导，不意味着同时得到了作者用来评价它的全部设施。

### 先验证评价办法，再比较有无技能的结果

选择预期使用者确实会提出的任务，固定相同的起点、要求、可用时间、工具和资源条件。用能够独立判定的结果评分。比如，选字确认时不得提交，组合输入结束后明确提交应只发生一次。先用已知正确实现与会发生误提交的实现检验评分办法。如果两者都给满分，先修复评价办法。

[PSTACK Eval](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/eval.md)要求执行者看到自然任务，不预先看到评价细目或对照条件。评议者看到隐去执行者身份的实际成果，按同一尺度判断。结合获准查阅的本次执行记录，核实实际取用了哪份指导。原法还有跨模型候选和独立评议要求。若只想估计同一模型在有无指导时的差异，可固定模型作配对比较，明确这是为该问题设计的对照。不能把同时换了模型、工具和指导后的总差异全算给技能。

举一组**假设数字**。原有 20 组配对任务，18 组两边都有可评价的交件。双方都成功 11 组，仅有指导时成功 4 组，仅无指导时成功 1 组，双方都失败 2 组。完整配对中有指导的一侧成功 15 组，对照侧成功 12 组。净增加 3 组，仍有 1 组原本可完成的任务退化，值得单查原因。

其余 2 组各有一侧超时。应保留超时发生在哪一侧、哪一步，另侧交出了什么。如果问题是能否按时完成，超时本身就是结果，应按事先约定在全部 20 组中计入。只比较 18 组完成样本，不能替整批任务算按时完成率。若部分输出缺失，连该侧成功与否都无法查明，就保留未证范围。

最后看实际工作是否值得。作者要维护多少随件？每次使用要付出多少等待、审读和纠错时间？减少的是无关紧要的小改，还是一次难以挽回的错发？若团队已能稳定处理，新增说明只会拖慢选择，可以删减冗余指导。若收益集中在一种高损失条件，保留针对这种条件的入口可能更合算。

### 用能改变判断的原件维护方法

以后继者要解释“为什么没有报告错误”为例。[《研发规范与实践》0.1 的空覆盖说明](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/interpret-formal-verification/references/empty-coverage-readback.md)指向 `CounterInitPastHolds`。该[模型](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.tla)唯一候选初态为 x = 9，[配置](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/CounterInitPastHolds.cfg)用 Small 限制 x 小于 5，所查性质 Pos 为 x 不小于 0。[原判定轮](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPastHolds/verdict-1.out)记录生成一个候选、零个不同状态，未报告错误。由此不能说已经在有效状态上探索了预期的行为。

去掉名称末尾的 Holds，就换了另一份材料。`CounterInitPast` 的[配置](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/CounterInitPast.cfg)检查 NotNine，即 x 不能等于 9。[判定日志](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/verdict-1.out)明确报告初态 9 违反这条性质。[绘图日志](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out)却也有零个不同状态且未报错的提示。只留零节点的图，接手者就会把已知反例误判成没有失败。应保住模型、配置、判定轮与绘图轮各自的输出和用途。这里读取的是上游保存的结果，没有重新运行模型。 绘图运行的日志仍保留 NotNine 违例标签。

这个差别也说明技能怎样维护。若只移动样本，就从实际分发件查新位置能否取到同一份材料。若改变判法，拿上面两组相近输入试，看能否分别报告覆盖不足和初态违例。若只改发现方式，用未点名技能的委托和不该选择它的邻近任务，观察宿主实际选了什么。

### 把一次经验变成下一次行动

[How](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/how/SKILL.md)从源码解释实际调用、数据和责任边界。[Why](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/why/SKILL.md)从引入这项改变的讨论、提交和后来修订追查理由。[Teach](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/teach/SKILL.md)把两者组织成接任者能据以判断的说明。比如写恢复指引，[先查发布指向，再对账原请求](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/edit-technical-document/references/precise-writing-example.md)，能区分“从未生效”和“曾经生效、后来合法切回”。缺少请求原据时，先留在获准的只读对账范围。把这些条件删成“遇到异常立即回退”，就丢掉了决定能否写入的依据。

[Reflect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reflect/SKILL.md)从实际偏差提取今后仍成立、足以改变做法的经验。若方法已经说清而执行入口允许反复绕过约束，参考 [Correct](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/correct/SKILL.md)，先看能否调整结构或类型使错误难以发生。其余可静态判定的情形可以接入 Lint，依赖运行行为的情形用真实测试。只有确需专业判断时，再把能够区分两种做法的条件补进技能。提出改进建议和取得修改权限应分开处理。

中断时，借鉴[安全暂停](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/pause-safely.md)与[工作接回](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/session-pickup.md)的办法，保全已经完成的结果、在途动作、可读依据和下一步，先核未决效果再恢复。项目只允许交回草稿时，不能为暂停而擅自提交或推送。接手者从原目标与实物核清能沿用的部分，避免重复执行已经产生效果的动作。

同样要交清最后一步的边界。[Autopilot-stack](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/autopilot-stack.md)要求到已验证的候选为止，交回而不合入。[Shipping](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/shipping.md)则要求逐项取得非作者的实际验证，只在依赖连续满足的范围内依次整合。若改变了基底或实际补丁，先判明旧证据还覆盖什么，再复核受影响的组合。排队以后还要读回目标。项目没有选择整合，或本次没有整合权限，就停在实际可交的结果上。

把更新后的办法再交给另一位合格成员。如果他能在普通请求里选对方法，用约定的材料交出可判断的成果，在关键条件缺失时说明还可以做什么、必须在哪里停止，维护者才有依据说这项能力可以交给别人继续用。
