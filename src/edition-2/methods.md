# 专业方法与技能工程 {#eng-methods}

**专业方法描述如何作出可靠判断。技能包把一部分方法及其依赖交给执行者。岗位能力则体现在成员能否在具体条件下把工作做好。** 选择一种现成做法时，应从工作中最容易失守的判断出发，再决定取用哪些指导、样本、工具和执行条件。

## 从实际专业问题选择方法 {#method-pstack}

[Cursor PSTACK](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/README.md)由 Lauren Tan 发起。以固定修订 b7b93c36 为例，其中有 59 个技能主文，包含 24 个专业原则，另有 22 篇 Poteto Mode 工作方法以及工具、示例和测试语料。原则帮助人辨认反复出现的设计问题，具体工作方法给出处理步骤和交件，工具让特定判断可以重现。单凭这些数量无法判断一个团队具备什么能力。

假设一项月报服务要作出改变。客户要求账单能在费率变化后重新下载。原系统按今天的费率重新计算历史交易。下面根据工程问题选用方法，示例中的业务决定由产品方作出。

### 确定要保护的结果 {#method-reframe}

[重新界定问题](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reframe/SKILL.md)时，先找出会改变架构的不同解释。用户要重现当时交付的原账单，还是按今天的规则重新估算？两者可以使用相同的下载按钮，却依赖不同事实。用同一笔交易先后调整费率，分别给出两种计算结果，让产品方看到差异，才能确定要承担的责任。

[原型](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/prototype.md)可用最少必要输入演示历史账单与重算结果的差异。若真正未知的是能否恢复历史费率，就应先取得可用的数据样本，查清修订与交易能否关联。做出一套漂亮的下载界面仍然无法回答这个问题。

### 选择结构、组织实现和变更 {#method-build}

[Architect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md)提示设计人员先追踪实际调用者、类型和状态归属，再比较真正不同的结构。保留原账单文件，可以忠实重现当时交付的内容，却未必支持按项目解释金额。保留交易、被采用的费率和计算规则修订，可以重新计算，但仍须保护舍入、时区和历史计算条件。若产品同时承担原件交付和差异解释，就需要分别设计两类资料的保存责任。

在[实施方法集](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks)中，功能建设、重构和修复各有不同目标。

- **新增功能**沿一笔有代表性的交易贯通账单生成、保留、授权读取与实际下载。先稳定共享契约，再分开处理相互独立的入口。
- **重构**在对外行为保持不变的条件下改变内部组织。先固定既有可观察行为，逐步替换，并保留新旧结果的比较。若旧行为本来违背承诺，应把纠错依据单独说清。
- **缺陷修复**找出首次产生差异的位置。若历史费率从未保存，给下载按钮加重试无法恢复数据。受影响的旧账单还要另行确认能够恢复到什么程度。
- **数据迁移**要说明源值怎样解释、目标缺失时能否继续、迁移窗口内新增交易由谁接收，以及何时具备切换和退回条件。只迁移一份冻结快照不能证明新端能接续办理。

### 分开调查运行、执行与性能 {#method-diagnose}

月报迟到，可能是费率服务超时、批处理未启动、软件性能退化，也可能是智能体按过期说明重复生成。先分清要调查的对象和已经取得的资料。

- **正在运行的软件**　[PSTACK Runtime Forensics](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/runtime-forensics.md) 从实际进程的症状入手。例如，查明生成账单的进程何时开始大量占用 CPU，取得相应调用或内存资料，再把热点与源码、实际输入和运行机制联系起来。采集必须满足适用的授权与安全条件。
- **已有的性能资料**　[Trace Forensics](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/trace-forensics.md) 从取得的 CPU 性能剖析资料、跟踪文件、进程采样报告或堆快照入手。按资料能说明的范围分析调用热点、线程等待或对象保留，结合可取得的符号信息对应源码。若采样只覆盖费率调用之后的处理，就无法据此断言此前的服务没有超时。可以保留有依据的解释及其限制，再决定是否需要重跑。
- **智能体实际做过的工作**　查[执行记录](./work-management.md#issue)，追查当时读取的依据、指令、工具调用和实际业务效果。例如，智能体按旧说明把已生成的月报当作未处理，因而再次启动批次。一次工具调用耗时很长，本身无法解释软件的性能瓶颈。

调查结果用来确定应改变设计、实现还是工作安排。若要改进性能，还须在相同业务负载和正确性约束下比较候选，保留发生退化的样本。取得诊断资料的权限不自动包括重执行业务、修改生产进程或部署修复。

一次有用的调查还可以成为[行为验证方法](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-verification-skill/SKILL.md)。例如，把变价前后同一笔交易的两个结果交给独立的判定程序。规则改为允许补开更正账单后，需要[维护判定依据](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-verification-skill/SKILL.md)，使合法更正和无意改写历史仍可区分。并发覆盖问题则可采用[形式化分析](./formal.md#eng-formal)。稳定禁止的依赖可以进入[结构约束或 Lint](./lint.md#governance-lint)。

### 让验证方法随系统一起变 {#maintain-verification}

检验“用户还能下载原账单”时，按真实功能入口追到下载物，比较当时的金额、单位和费率。用一笔获得授权的更正作对照，确认判定程序不会把合法改变一并挡掉。维护者要知道哪些功能共用这条路径、实际选用哪份预期、哪些结果必须由业务人员解释。系统换了导出器，先核实旧的观察办法还能否辨认原件。

若问题是“重算、更正和下载并发时，能否读到一半新、一半旧的数据”，就要考虑[创建形式化验证方法](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-formal-verification-skill/SKILL.md)。从真实写入路径辨认可能交错的动作，说明原子边界，给出禁止出现的结果。维护者应能从这项性质找到所涉及的实现、分析配置、命令、原始结果和未覆盖条件。若风险仅在一个数值函数的舍入或溢出，分析实际代码的值域通常比另建并发模型更有用。

[维护这类方法](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-formal-verification-skill/SKILL.md)时，先查承诺有没有变。承诺未变而新版允许混读，就要修实现。实际数据已拆到两个存储，模型仍假定一次事务能覆盖两处，就要重建对应关系。若只是入口换名，应更新定位并解释哪些旧证据仍适用。不得为了消除反例而删掉仍属合法的行为。参见[形式化结果的适用范围](./formal.md#formal-limits)。

### 让独立意见真正改变设计 {#methods-disagreement}

如果争议集中在“保存账单文件”和“按历史事实重算”，可以借鉴 PSTACK 中比较独立方案的办法。把同一份约束和有判别力的旧账单交给两位设计者。要求各自解释存量资料不足、撤权、部分退款和舍入变化会产生什么后果。让评议者用对方最难支持的例子检验方案，最后由负有相应责任和权限的人说明取舍。让两个执行者重复同一份推理，得不到这种互补信息。

影响分析还要追踪哪些消费者会读取新账单，哪些依赖交易时点的费率，哪些要原样展示当年的法定文本。把已经足够独立的工作分开实施，保留一次共享数据结构的合成责任。只在决策代价和差异足以支持额外投入时才组织多方案竞争。

同一项变更可以提出三种不同的专业委托。

- **形成备选设计**　[Arena](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md) 让参与者围绕共同目标独立提出方案。选择能自洽的基础方案后，再判断其他方案的长处能否吸收。例如，保留原账单和另出更正账单可以并存，但不能让重算结果悄悄覆盖原件。
- **评议既有方案**　[Interrogate](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md) 组织相互独立的质疑，原方法要求用实际运行支持发现。研究中暂时没有条件复现的疑点，应单列为待查问题。评议者应指出哪条承诺会在什么条件下落空，不必再交另一套实现，也不能代有权者接受当前方案。
- **确定影响范围**　[Blast Radius](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/blast-radius/SKILL.md) 从变化点追查实际依赖。账单导出程序可能没有直接引用费率计算模块，却会读取被重算覆盖的共用记录。还应追查回调、持久状态及下游消费者，说明影响怎样传播。原方法还要求运行真实代码，检验决定这一改动是否安全的关键假设。

### 什么时候值得为一次变更画图 {#representation}

若旧账需要重算，先查谁保管历史费率、谁有权更正、谁据此入账。用系统活动图从请求走到实际入账，标明缺少历史费率时停在哪里。改用状态图，问题就变成了同一份账单能否从已交付变成已更正、原件怎样保留。改用时序图，才能明确更正和下载相遇时，哪一次读取可能拿到不一致的两个文件。

只要一条允许的时序产生不应出现的结果，就有理由改设计。若有多种合法交错，仅凭一条成功时序还不能信任新方案。可以缩小研究对象，用[版本化阅读的形式规格](./formal.md#formal-session)那样的办法，检查取得版本与回收是否协调。若问题出在“用户需要重算还是原件”尚无共同判断，先回到[需求与规格](./requirements.md)，模型不能替使用者选定目标。

## 原版、移植版与运行环境 {#method-port}

[较早的上游修订](https://github.com/cursor/plugins/commit/d457567332aa6989e753ea289f30ea2bfbc80bc0)已将 TLA+ 用于事件顺序问题。2026 年 11 月的 b7b93c36 中，[Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)将模型检查结果与状态图关联。2026 年 12 月的[后续修订 48669ee2](https://github.com/cursor/plugins/tree/48669ee2546d78385e7ef9373fa389050f03b910/pstack)还包括 Lean 4 证明图、引理依赖和缺口表达。状态图帮助解释可达状态和反例，证明图帮助追踪定理依赖和未完成的证明义务。图形相似，支持的推断不同。

[Open Pstack](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md)是社区维护的移植版，能让 Claude Code、Codex 等宿主取用相应能力。该修订的移植版 1.23.0 对应上游 0.15.50。共享技能目录之外，还要处理宿主命令、可用模型、不同工作的读写权限及运行失败。项目设计指定某个模型，和当次服务实际返回可辨认的模型信息，证明的事项不同。无法取得实际运行身份时应保留这一限制。

移植记录明确排除了 `statechart/scripts/test/` 下约 2.9 MB 的上游测试语料。复用移植版的图形入口，仍需回到原版才能研究[两阶段提交的原始反例](./evidence-case.md#finite)。[来源说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/NOTICE.md)还区分了来自 Cursor Team Kit 的七项技能和源于 Superpowers 的部分适配。采用时分别记录方法出处、实际取得的内容、宿主限制和本项目补足的能力。

## 选择性采用协作与实施方法 {#method-superpowers}

[Superpowers 固定版](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195)把澄清、设计、计划、测试驱动、分工、调查与审读组织为可组合技能。采用者可以根据月报工作的实际难点分别选择。

1. **澄清与计划。** 查清“恢复原件”和“重算”的区别后，将有效选择分解为需要改变的契约、文件、可独立交付的工作和相互依赖。对已经明确的局部格式修正，沿现行规格直接处理即可。
2. **独立与共享工作。** 假设一个成员修改下载权限，另一个成员编写原件读取逻辑。若两项实现都要改变账单身份，先对齐身份与兼容关系。分离工作树可以隔离文件编辑，无法解决冲突的业务语义。
3. **不同专业评价。** 规格符合性关注是否恢复了约定的账单。实现质量关注旧版保护、权限和可维护性。可以先写会暴露历史改写的失败例，再实现保护，但测试本身不赋予原规则权威性。
4. **执行偏差。** 如果反复按现价计算，先从最早读错的输入追查。方法未被发现、读到错误修订、实际费率缺失和新旧要求矛盾，需要不同的补救。执行轨迹有助于还原一次行动，长期取舍理由另见 [Agent Notes](./notes.md#agent-notes)。

## 写给下一位要作决定的人 {#engineering-writing}

接任者问“为什么不能直接重算”，可能是在找计算入口，也可能需要知道客户当初拿到的金额为什么仍然有效。工程文稿应让读者找到足以改变行动的依据。PSTACK 的几种方法适合处理不同的工作。

- [How](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/how/SKILL.md) 帮助解释系统怎样运转。沿实际下载请求找到身份校验、历史版本选择、文件读取和返回结果，标出哪些路径仍会调用计算服务。
- [Why](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/why/SKILL.md) 追问现状的来由。查当时的决定和变更，说明为何保留历史费率、当时否决了什么。若只能从代码推断，就把推断与当时的真实理由分开。
- [Teach](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/teach/SKILL.md) 面向还没有这套知识的人。先让他分别取得原件和重算结果，改变费率后再请他判断哪个结果可交给客户，并解释依据。由此看出须补业务概念、系统关系还是操作办法。

写操作说明时，把“出错就恢复”具体到谁有权处置、从哪个事实判定原请求是否已经生效、什么情况下必须停下。可对照[一份恢复说明的修改](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/edit-technical-document/references/precise-writing-example.md)。若结果未知，先查原请求，不能仅凭超时重新提交。

[Show Me Your Work](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/show-me-your-work/SKILL.md) 留下当次选择、理由和证据。[Reflect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reflect/SKILL.md) 则从经历中提炼会改变今后做法的经验。若多次误用今天的费率，先查能否把“原账单”和“重新估算”分成两个明确的操作，再考虑怎样防止误用。需要跨版本保留的决定理由交给[长期决定记录](./notes.md#dsh-entry)，能由结构阻止的错误交给[工程控制](./lint.md#governance-prevent)。保留整段会话不能替代这两项工作。

## 从方法形成可独立使用的技能 {#method-package-design}

设计技能前，先试着将一项专业工作单独交给一位具备相应能力、没有参加方法编写的人。例如，请他依据模型和探索结果解释“为什么没有发现违例”。若交件需要说明实际探索到了哪些状态，就要能取得模型、配置、执行条件与结果。若任务只是说明一种可能的反例，用指定模型和一条可复核的人工轨迹就能完成。两份交件的证据要求不同，不能用同一个“验证通过”代替。交付者从[独立采用者的试用](./adoption.md#independent-adoption)中可以找出遗漏的前提。

技能并不是每一个操作步骤的另一种命名。一个值得独立维护的技能，通常应该支撑能够稳定委托、形成实际交件，并需要较完整专业判断的一类工作。

例如“分析一个已存在实现的变更影响”是一类可以独立委托的工作。它需要理解有效规格、实际差异、消费方和变更后果，并交付专业分析意见。

“检查 CSV 有多少列”只是其中可能的一项操作，不应为了实现技能颗粒度细化而独立命名为一个复杂技能。

《研发规范与实践》0.1 的 [技能编制与维护](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/12-skills-authoring-and-maintenance.md) 已经形成三个判断：

- 这项工作能否单独委托？
- 交件能否单独使用和判断？
- 完成该工作依靠的核心专业判断是否具有内在一致性？

适当的技能分解应遵循这些真实目的，而不是围绕文件、脚本、工具或者执行步骤任意划分。

### 构成实际可使用的技能包 {#eng-methods-1}

采用 [Agent Skills 格式](https://agentskills.io/specification) 时，技能包可以包括：

- 用于发现和选择技能的元数据。
- 说明适用工作、输入、方法、分支和交件的正文。
- 供必要专业问题查阅的参考资料。
- 可重用的模板、合成例子及其他资产。
- 真正承担专业工作的脚本或工具。

并非每个技能都需要所有目录。一项专业判断也不应因为有几个附属文件就失去自包含。

应明确区分本包必要资源、具体项目提供的信息及外部资料。用户要委托一项工作时，其必要专业步骤和基础判断不能藏在未经声明的外部依赖里。

[Superpowers 的技能编写方法](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md) 区分专业技术、思考模式及参考资料用途，并特别研究如何针对实际执行困难编写有效的步骤、判断及停止条件。

该方法给出的启发不是所有技能都必须执行固定测试驱动流程，而是技能设计本身应围绕实际需要解决的问题，并能解释它为什么有效。

### 技能的存在、启用、实际使用和净收益不同 {#eng-methods-2}

Google Chrome 的 [Modern Web Guidance 作者库](https://github.com/GoogleChrome/modern-web-guidance-src/tree/473cb7037e079edfb101076a6e30c33c9d4050cd) 提供一个真实的专业技能工程实例。

它将技术指南、示例实现、应当出现的实际行为及公开评估设施分开维护。编码智能体运行时所取得的指南，并不等于作者的全部评估资源。

以其输入法指导为例：

- 指南帮助编码智能体理解如何避免输入法选字时的回车触发正式提交。
- 示例提供一种实际实现方式。
- 预期行为描述哪些操作应该提交、哪些操作不应该提交。
- 评估设施可以从实际运行行为检查实现效果。

这一知识体系解决的是如何将成熟 Web 技术与智能体的工作方式连接起来。

此外，公开配对评估还提供了研究技能贡献的方法：让相同起点、相同提示和相同模型在有无技能的条件下完成工作，明确评分项、异常样本和比较范围。

结果的解释仍需谨慎：

- 是否安装了技能与是否实际读取技能不同。
- 是否读取技能与技能内容是否正确不同。
- 是否遵照技能与产品最终行为是否成立不同。
- 产品行为改善与技能投入是否产生足够净收益，也不是同一个判断。

这也是为什么技能包工程不能停留在格式检查或技能安装数量。真正的目标是提高团队在相应专业工作中的能力和实际产出质量。

例如有 20 组配对任务，18 组有双方完整结果，其中使用指导的实现有 15 组达到要求，对照侧有 12 组。还需辨认哪些任务从失败变为成功、哪些反向退化。两组单侧超时的任务须保留原因及归属，不能从两边都剔除后推断总体完成率。这里是说明分母的假设数字。真实收益还要考虑交接、错误更正、持续更新和对专业人员的额外占用。

[PSTACK Eval](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/eval.md) 关注方法、提示或技能变化能否改善智能体的工作。Arena 可帮助选择一份合用的候选，胜出的单件成果却无法说明所用方法对其他任务也有效。比较时应保留真实任务和可比条件，避免把预期答案或评分偏好提前透露给执行者。评议者结合实际采用的依据、行为和交件解释差异，不能只看模型名称或执行者自述。若技能本身已经用错对象或缺少必要文件，先纠正这些问题，再按判断的代价选择是否做配对实验，无需照搬原宿主和模型组合。

每次选择具体资产时，还要按目标版本确认其适用说明和分发许可。即使方法可借鉴，也不能推定示例、脚本、外部模型与图片具有同一许可。

## 专业手册在执行工具中的用法 {#aws-host-example}

AWS Samples 的 [Claude Code 插件 0.1.0](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/.claude-plugin/plugin.json)把专业手册、导航技能和十四个角色的代理配置一同分发。手册可以独立阅读，以下两条命令则利用特定宿主的执行能力组织工作。

- [`product-ideation-to-planning`](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/product-ideation-to-planning.md) 从已有材料或口述构想出发，准备从 Discover 到 Plan 的成果。它预设不中途提问，采用默认值并把未知项标为待定。遇到足以改变产品方向的歧义，本书的代理人应及时澄清，以免团队沿错误假设继续投入。
- [`drive-product-phase`](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/commands/drive-product-phase.md) 从现有产品、仓库或材料出发，由产品负责人和项目经理的代理配置协调工作。先辨认哪些成果已经具备、哪些只完成了一部分、哪些仍缺，再向指定阶段或成果推进。

命令中的角色配置描述执行分工。实际成员能否胜任，谁有权采用方案、签认成果，仍取决于具体团队和产品的安排。代理可以准备决定材料，不能据此代替有权者决定。

[看板状态脚本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/templates/dashboard/update_status.py)按阶段、类别和文件名更新状态，方便读者定位成果。要判断某次交付有无得到接受，须回到实际版本和接受依据。若到期仍无结果，团队还需要可靠的触发和处理安排，不能指望下一次有人打开看板才发现遗漏。

**知识主本、分发内容、环境启用与实际取用**各有依据。上述固定版的[手册主本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)有最小可行产品成果卡。对照[插件中导航技能的同级目录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/plugin/skills/ai-pdlc-navigator/content/phases/5-build/artifacts)，能找到集成测试结果卡，找不到对应的 `mvp.md`。这项差异只发生在所比较的源码目录中。

若成员获准从主本读取并实际用了适用版本，分发目录的缺项未必影响判断。若当前环境只能读取旧缓存，成员就要说明哪些条件尚不能核实。调查时应沿着主本修订、实际取得的包、目标环境启用的配置，追到本次工作引用的具体内容。

以上依据固定版本的源码说明宿主如何使用专业知识，未据此判断插件的运行效果。

### 自动化的触发和权限 {#methods-automation}

[PSTACK Benny](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/automations/benny/README.md) 提供两类供 Cursor 配置的自动化源，分别支持在 Slack 中分流问题报告，以及对已确认缺陷进行复现并在条件允许时起草修复。它们由事件触发，不属于用斜线命令直接调用的技能。采用方必须指定触发事件、目标仓库、执行身份、可读取的消息范围以及允许回复或修改的内容。即使团队能读到源文件，也不能推定自动化已经启用，更不能据此代为发信或提交修复。

## 长期维护技能及其随件 {#methods-maintain}

[《研发规范与实践》的技能目录](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/README.md)把解决专业问题的方法、解释性材料与填写样件组织在一起。以行为测试为例，设计测试的人需要判断用什么输入和观察区分正确与错误，维护测试设施的人则要持续提供可复用的入口与稳定条件。一个团队可以由同一人承担两项工作，仍应允许后续团队只取用其中一项。

一次改动若把失败示例搬到新目录，要从独立取得的包出发，确认指导中的定位仍能找到原先用于判别的条件。若改变了方法本身，则需要比较旧问题和新反例，看旧用法会不会造成错误。若只调整宿主入口，还要检查成员能否在合适的任务中发现方法，是否误用于相邻但不适用的工作。三种改变需要保留的证据不同。

例如，[形式化结果判读中的空覆盖说明](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/interpret-formal-verification/references/empty-coverage-readback.md)支持解释为何未见违例仍可能没有有效探索。交付者若只留技能名、删掉帮助辨认这种失败的原始条件，接收者就失去了关键的专业判断。

[返回通用工程体系](./engineering-system.md#engineering-fields)
