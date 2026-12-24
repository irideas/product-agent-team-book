# 工程决定为什么值得留下 {#notes}

接手者看到两个版本的读取器并存，准备删除其中一个。现行规格能告诉他还须支持哪些数据，却未必解释当初为什么保留那条看似多余的路径。若一项选择牵涉长期兼容、失败恢复或高代价的取舍，维护者需要能查到当时的约束、备选及舍弃理由。一次调试记录通常只需留在工作过程中。

从[工作接续](./work-management.md#record)进入时，先确定你要恢复的是什么。要取得现在的接口契约，查适用规格。要知道哪些数据确已迁移，查实际清单和处置结果。要判断某个条件消失后能否换一种做法，才需要重读当初的工程决定。

## 用不同记录机制保持长期的决策知识 {#decision-media}

持续研发需要的不是将所有材料归入一个统一日志，而是保存不同类型的专业依据。RFC、ADR、Agent Notes 和 Decision Log 都能承载部分决策知识，却并非概念上的同义词。

### RFC（Request for Comments） {#decision-rfc}

RFC 的价值在于让相关主体围绕一项具有重要影响的提案充分研究和表达意见：问题是什么、关注哪些不同目标、有什么可行选择、各方案的代价、尚未解决的条件和争议是什么。它特别适合需要跨专业或跨子系统共同判断的改变。研究过程中也可以修改提案，但采用时需要知道实际采用哪一稿和哪些条件。

不同组织的 RFC 制度有所区别，本书所指是工程团队用于开放评议的提案实践，不将所有 RFC 都等同于互联网技术标准。RFC 标题不能证明尚未决定，也不能证明获得批准；一份 RFC 经正式采用后可以成为重要的决定记录。团队需要保持实际意见和最终采用内容的联系。

### ADR（Architecture Decision Record） {#decision-adr}

ADR 用于记录具有重大架构影响的选择。此类选择常影响系统之结构、接口、依赖、关键质量属性或长期实现技术；未来的架构师和维护者仅从源码不容易获得其来由。好的 ADR 应能解释问题与范围、重要选择、相对理由和后果。它不能代替细致的现行架构、协议和行为规格。

AWS 的 ADR 指南将接受的 ADR 作为稳定历史记录，并允许后续决定替代；英国政府 GDS 的实践强调实际涉及专业成员参与、清楚的状态及在各团队落实后的维护。如果团队采用这些具体实践，应明确自身的记录维护规则，而不是将某个指南的状态名称强制赋予全部工程材料。

参阅 [AWS ADR过程](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html)、[AWS ADR实例](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/appendix.html) 和 [GDS架构决定实践](https://gds-way.digital.cabinet-office.gov.uk/standards/architecture-decisions.html)。

### Agent Notes {#decision-notes}

Agent Notes 是 DeepSeek Harness（DSH）组织长期工程提案、决定与取舍理由的机制。它服务于代码库演进。临时调查、会话记忆和普通进度各有自己的保存范围。

它回答的是：为什么仓库中的重要机制被设计成现在这样，当时还考虑过哪些合理办法，为什么没有采用，未来什么改变会使得原选择值得重新讨论。当代码、现行文档、测试已经充分表达这些知识且无需额外长期理由时，不重复创建记录。Agent Notes 不因为某个 Agent 工作过就应该增加一条，也不以任务规模和固定数量作为准入条件。

项目中的一份架构类 Agent Note，可以发挥 ADR 的作用；提案中的 Note 也可发挥 RFC 的作用。除此之外，Agent Notes 可以保存具有长期价值的功能、缺陷修正、简化、过程及测试决定，专业范围比纯架构决定更广。这种重叠不意味着在采用该机制的项目中需要同时编写数份独立主记录。

### Decision Log（决策日志） {#decision-log}

Decision Log 为团队提供找回实际选择及其后续处置的查阅机制。小型项目的简明决定条目可以直接成为决定原件；复杂事项可指向完整提案、权威批准、决定记录、受影响对象等。日志的组织单位是需要辨认的实际决定，而不是所有会议或 Agent 的每一段工作。

若项目已经建立足够明确、可搜索的决定记录树，就可能不必再维护一张独立集中索引。组织也可能因合同、治理会议或跨团队决定的实际需要保留日志；这要求它有真实独有用途，不能重复保存另一处可以独立修改的决定结论。参阅[为什么取消集中式索引](#dsh-evidence)。

## DSH Agent Notes 的真实设计及应用 {#dsh-notes}

### 准入、生命周期和分类 {#dsh-entry}

DeepSeek Harness 的固定公开源显示，其 Agent Notes 设在 `.agents/notes/`，由独立 README 与 AGENTS.md 规定文件创建、检索、分类、维护及归档。以下是这一具体实践的设计，而不是所有决定记录的通用强制标准。

以下以 [DSH 固定源码说明](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/README.zh.md)（`9e7a0955`）、[根规则](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/AGENTS.md)、[实施规则](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/AGENTS.md)和[冻结档案规则](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/archived/AGENTS.md) 为准。对照[产品研发实践中的采用说明](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/11-agent-notes.md)时，须区分上游制度和具体项目的选择。

文件路径体现生命周期和专业分类。`.agents/notes/{lifecycle}/{class}/yyyy-mm-dd-topic-title.md`

日期表示议题提出时间。三个活跃目录各有用途。
- **proposed**　仍待实施前评议或尚未完整实施的提案，不能因获同意或部分完成而直接进入 implemented。
- **implemented**　已经实际交付的工程选择及其理由。与交付内容的事实保持一致，但不得擅改原决定本身。
- **rejected**　经讨论已明确否决、保留理由还能避免未来重大错误的提案。按原提案保留当时的比较，在状态行写明否决依据并冻结。未被采纳的日常草稿无须逐一留作此类记录。

**独立冻结区**　`archived` 保存已退出当前指导用途的历史实施记录。记录保留原来的实施身份，另记归档信息。冻结档案不参与三个活跃目录之间的日常变更。

类别共有六种：feature（功能）、bug-fix（缺陷修正）、simplification（简化）、architecture（架构）、process（过程）、testing（测试）。分类依据是决定所涉及的专业问题，不是由谁编写或哪一个生命周期阶段形成。

在这个项目中，维护者从生命周期目录进入类别，按日期和主题检索，明确不另建集中式 `INDEX.md`。这使新旧决定的相互引用格外重要。若查询结果只有旧文件，应沿文件中的替代关系查到现行选择。[取消集中索引的工程理由](#dsh-evidence)保留在原项目的历史决定中。

上游采用英文、中文、配对记录三文件组。一个采用单一中文文稿的项目可以保留这种专业思想与路径设计，同时适配自己的格式检查及归档机制；不能直接照搬三文件配对脚本后声称单一中文资产已经合规。

### 专业内容、维护与归档 {#dsh-maintenance}

Note 的必要内容围绕实际决定：说明真实问题、选择（若尚未决定则是提案）、合理备选、取舍理由和后果；必要时说明确定的实现事实及预期或实际的专业评价依据。形式随实际情况区别，不能以栏目齐全代替充分的专业推理。

DSH 用固定标题和状态行区分记录的用途，要求活跃记录的路径、状态和正文一致。正文先以 `Problem` 说明问题及动机，读者即使尚不知道选中了哪个方案，也能理解为什么需要决定。协议、数据模型或恢复机制等内容可以按议题组织。`Alternatives considered` 只写实际考虑过的备选和落选理由。对 2026 年 7 月 5 日格式规范生效前、确实无法重建备选的旧稿，项目另有明确的缺失标记，不能按后来知识补造当时的比较。

以兼容策略为例，提案应说明打算支持哪些旧格式、怎样判断可接受、有哪些风险。实施记录则要写明交付的真实选择、取舍和后果，撤去已经失去意义的待办计划和候选条件。若方案被否决，应保存当时的主张及否决理由，不能把后来采用的办法追写成原提案。这些区别使维护者能分别回答“准备怎样做”“实际交付了什么”和“为什么没有采用”。

例如当前缺陷的修正已经从现行测试和规格完全明了，不产生新的长期选择，不必新增 Note。反之，即使是很小的代码改动，如果引入后续版本长期依赖的兼容策略或保护规则，也可能值得记录。首次建立产品时，正常产品规格和架构设计是主要成果，不应该为了建立 Notes 库重复文稿；若确有重要且将持续影响产品演进的独有取舍，仍适用准入原则。

**事实订正与决定替代。** 先找出负责说明该项决定的记录。同一决定只调整了代码位置、名称或实现结构，就在同一次变更中订正相应 `implemented` 记录的事实。技术选择改变时，另立新记录。若只替换默认传输方式，仍需读取旧数据或履行旧协议，原决定只是部分被替代。两份记录应互链，分别注明仍有效的范围。

只有完整取代旧决定，才可考虑把旧实施记录合并到现行记录。合并前要保全旧稿独有的动机、备选、后果、必要验证和已知覆盖缺口，修复入站链接，并一起处理中文对照稿和一致性记录。不能把旧决定改写成相反的结论，或只让读者去 Git 历史里寻找依据。

**何时仍要保留活跃记录。** 假设系统停用了旧的写入入口，但仍要读旧协议、恢复历史记录，或仍须阻止低权限客户端覆盖较新的数据。接手者仍需要原来的协议边界、安全规则和明确禁止的行为。若否决的功能只能在具备某种隔离条件后重新引入，还应保存当时的限制和重新讨论它的条件。不能根据文件年龄、篇幅或数量配额决定归档。

**冻结保护。** DSH 只将完整实施、已少有现实指导作用但仍有历史价值的决定移入归档。提案不能直接归档。归档时英文稿、中文对照稿和一致性记录一起移置，保留 `Status: implemented`，两种语言的记录紧随状态行写明同一归档日期，更新配套记录并处理入站链接。冻结后禁止日常订正、重排或移动。项目用 `dsh-archive-agent-notes` 支持归档，用[冻结检查](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/scripts/verify-archived-agent-notes.ts)保护文件配对、元数据和已封存的内容。这些检查保护历史记录的完整性。已归档的记录可供查证历史，当前行为仍要查有效规格和实际实现。

**归档资格与实际移置是两件工作。** 对照[研发规范中的归档方法](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/11-agent-notes.md)，先查原范围是否已经完整实现、还有谁依赖旧约。只要受支持的恢复入口仍需这项兼容判断，记录就仍有现行用途。缺少退出依据时，归档资格待定。已知决定将来才生效，与不清楚是否生效也要分开处理。

真正移置前，确认处理许可、原件身份、目标位置及其占用情况。现行入口要能取得仍适用的决定，历史入口要能回到原有记录。若项目要求保留冻结原体，后来补充的关系写在获准的外部说明中。归档不会终止尚存的用户义务。

**保留同期理由。** 例如，维护者发现当前代码拒绝读取某种旧格式，可以据此说明眼下的行为。要解释当初为何舍弃兼容方案，须找到当时的提案、比较结果或评议。找不到就留下这个缺口。后来发现的性能问题可以成为新的重议依据，不能追写成当初的动机。

DSH 的[统一格式决定](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/archived/process/2026-07-05-uniform-agent-note-format.md)和[冻结设计](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/implemented/process/2026-07-26-frozen-agent-note-archive.md)把一部分约束交给工具。格式检查能发现状态或配套文件不符，冻结检查能识别受保护记录的改动。一个方案是否值得长期保存、备选是否真实可行，仍由相关专业人员判断。

[对照一组真实的实施、否决与局部替代记录](#dsh-evidence)，看决定与实现各在哪些范围仍然有效。

## 从 DSH 原始笔记辨认决定的适用范围 {#dsh-evidence}

以下依据 DeepSeek Harness（DSH）的公开工程笔记和对应变更。它们说明原项目怎样维护取舍。是否适用于另一个产品，由采用者重新判断。

**索引与维护成本。** DSH 的 2026-07-19 决定说明，集中生成的 Agent Note 索引重复了文件路径编码的分类、状态、日期和标题；彼此无关的工作分支创建或移动文件时，却同时修改这个共享文件，形成持续合并冲突并引入维护脚本成本。团队选择直接采用目录树和搜索以保持可发现性，舍弃集中时间排序的方便。这是一项关于知识组织机制的工程决定，而不是“没有索引更简洁”的抽象经验。原决定后来成为冻结历史记录，当前 README 本身仍承担规范入口责任。参阅[取消索引](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/archived/process/2026-07-19-remove-generated-agent-note-index.md)。

**局部替代的效力。** 2026-08-10 的会话日志版本决定建立整数版本、未知事件的处理、读取方向及历史代际保全机制。2026-10-08 的后续决定改变了何时增加格式版本，由结构变化条件转向旧读取器实际兼容行为。原记录明确链接后继记录，并明确保留未被改变的部分，包括整数标识、未知事件约束、读取拒绝及历史代际保护。维护者不能只读较晚的文件，就认为整套旧决定不再适用。对照[三次版本记录](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/work-environment/configuration.md?plain=1#L66-L70)，9 月 18 日兼容基线为 V4，发布登记仍为 V3。10 月 3 日两者均为 V4。10 月 8 日仍登记 V4，但已明确判断兼容性的依据。这是格式版本、决定及发布事实不同步的真实例子，不是产品需求基线本身。参阅[V4原决定](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/architecture/2026-08-10-session-log-version-mechanism.md)、[读取兼容性新决定](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/process/2026-10-08-session-reader-compatibility-review.md)。

**授权等待的截止条件。** DSH 2026-12-15 的 blocking question deadlines 研究的是两类不同的用户问题：一般前台问答等待结束后，还可能接受之后到达的回答；阻塞式批准请求在截止条件成立后，必须拒绝晚到的答案。原决定把两类时间机制分开，允许观察期限而不改变期限。暂停期限的动作并不赋予许可，授权仍然待定。原记录还保留共用计时器及让客户端独自处理超时两个备选及代价。项目源码和测试定义体现这一行为，但仅从这些源文件不能推出所运行的所有制品均已执行相应测试或实际发布。实际等待、问题状态与具有业务效力的决定各有依据。采用者须按本产品的授权约定确定截止条件。参阅[授权问题截止](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/implemented/feature/2026-12-15-blocking-question-deadlines.md)。

[消息节点工厂的实施变更](https://github.com/deepseek-ai/deepseek-harness/commit/ba452cf919061c5869deb6ab7e8816928e9dace5)则展示了提案到实施的转变。记录移出提案目录，预期接受条件改为实施证据，同时保存备选和取舍。这次提交可证明记录和代码的变化，不能证明用户已取得发布版本。

DSH 2026-06-20 拒绝静默截去中断轮次尾部的提案也是一项长期知识：尽管截去未完成部分能简化恢复机制，一个中断轮次仍可能含大量已经发生的实际工作和重要工具输出。保存拒绝理由使未来成员能够理解为何不采用看似简单的办法，而不把被拒绝方案误认为现行实现。参阅[拒绝中断尾部截断](https://github.com/deepseek-ai/deepseek-harness/blob/9e7a0955611d0ce6ad198b8b750cbb90ee1d120b/.agents/notes/rejected/simplification/2026-06-20-truncate-interrupted-turns.md)。

查阅历史提案时，先还原作者当时要保护的性质，再查后来的有效要求与实际实现。否决理由也能帮助团队识别风险，不能从否决这一种办法推断问题已经解决。

### 限定一项决定实际改变的范围 {#persistence-choice}

[《研发规范与实践》0.1 对 DSH 会话持久化决定的分析](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/cases/dsh-session-persistence-decisions/README.md)记录了一项容易误读的改变。第一方持久化只保留 JSONL 实现，维护者需要分别判断三件事。

| 专业问题 | 需要查明的依据 | 这一改变能支持的结论 |
|---|---|---|
| 持久化服务由谁定义 | 接口边界和曾经讨论过的合包方案 | 减少实现种类并未决定服务接口要并回会话包 |
| 随仓库交付哪些权威存储实现 | 实际采用的存储决定和当前实现 | 第一方权威实现收敛到 JSONL |
| 消费者怎样查询历史会话 | 查询所依赖的派生索引与数据来源 | 保留 SQLite 查询索引与上述改变可以相容 |

若同时删除旧提案被拒绝的理由，接手者就会失去判断服务边界的依据。此时只需要查明同一选择在各修订中的效力，未必需要新写一份记录。[核实和维护](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/maintain-agent-notes/SKILL.md)与[归档](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/archive-agent-note/SKILL.md)分别处理仍在使用的工程选择和退出当前使用后的保存责任。使用其方法前，先核清项目实际的记录约定。

[回到工程笔记的维护](#dsh-maintenance)　·　[回到工作接续](./work-management.md#record)

## Agent Notes 与工程决定的延续 {#agent-notes}

接手一项变更时，先从有效契约查出必须保持的行为，再用 [Agent Notes](#dsh-notes) 找到决定和当时未选用的方案。追到真实改动，判断设计假设今天是否仍然成立。已有 [ADR 或其他决定记录](#decision-media) 能承担这项工作时，可以直接维护那份原件。

假设旧版和会话登记原先共用一个事务，团队选择在读取当前版本时同时登记保护。后来把内容放到另一个存储，删除可以绕开本地事务。接手者应保留“会话有效时仍能取得所绑定版本”的产品要求，重新比较保护协议和删除路径。仅写“已修复旧版清理”无法说明旧方案为什么成立、什么条件一变就得重议。见[这一交错的具体时序](./behavior.md#design-race)。

- **提出选择**时记录影响范围、可行替代、取舍与未知条件。保留未采纳方案的理由，有助于条件改变时重新比较。
- **形成决定**时指向有权者实际采用的范围和依据。提案、采用、实现和正式生效各需相应事实。日常进度和会话记忆不能代替工程决定。
- **更新实现事实**时记录制品、观察和限制。修复实现并不当然反转原来的架构决定。
- **部分或全部替代**时说明新旧决定分别适用于哪些对象，保留旧版用户的有效依据，并让受影响的调用方知道哪些判断需要重议。归档保留历史来由，不能替仍在使用的版本撤销责任。

这是维护决策知识的方法。产品团队仍须确定哪些文件、哪些决定具有实际效力，不能仅凭笔记所在目录推断正式授权。详见[产品中的决定与工作记录](./work-management.md#record)。
