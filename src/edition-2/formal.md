# 形式化建模与验证 {#eng-formal}

**形式化建模使团队能够精确讨论允许的行为和必须保护的性质。** 若一项设计只在某个极短的操作间隙出错，常规演示很难暴露这个间隙。设计人员可以先研究哪些交错可能发生，找出足以改变设计的反例，再决定实现需要什么保证。

## 形式规格、模型与验证 {#formal-purpose}

**Formal Method（形式化方法）** 使用具有明确定义语法和数学语义的语言与推理手段，对系统所允许的行为、所需的性质或程序语义作精确描述和分析。**形式化规格**指这样的描述。**形式化模型**是针对所研究问题选择的抽象系统及其条件。**形式化验证**是以数学推理或符合该问题的工具分析命题与对象间的关系。模型只表达选定的现实条件，也不保证写入的业务规则本身正确。

在软件工程中，应将四个工作问题独立辨认：

1. **对象和义务定义。** 是否真的必须保证一次阅读同版？只针对活跃会话还是永久可恢复？谁有权撤销访问权？明确的是用户结果及有效约定。这一步需要产品和业务判断，不由模型检查器决定。
2. **抽象和设计。** 选择足以表示这些义务的实体、变量、状态、动作及约束，比较不同系统职责和协调方式。建模可能改变设计。在系统设计未定时也可以做，不必等写完代码。对已经存在的代码则应追其实际入口、原子性和持久化条件，区别拟议设计与真实现况。
3. **性质分析。** 对精确命题和给定模型/实际代码进行适合的推理，辨认反例、成立范围、剩余义务和未证条件。这里形式规格可以表达要保证的结果和拟议行为，但实现是否细化允许的行为仍是另一命题。
4. **工程实现。** 将领域对象、守恒性质、协调条件落实到真实 API、状态使用点、存储/事务、权限、实例及外部依赖。提供相应的测试、配置、观察和业务证据，维护模型和实现关系。数学模型正确不表示产品已经运行、更不表示用户得到成果。

**系统状态与状态值不能混淆。** 在 TLA+ 等状态转换形式化方法中，系统状态是当前所有被模型选择的变量的取值组合，例如 `current=V2`、`readerA=V1`、`retained={V1,V2}`。人读的“已发布”常只是某个业务对象的生命周期标签或产品界面投影，远小于全局状态。两个图面都叫“已发布”的系统状态，可能具有不同的有效读者和可回收资源。若因此允许的下一动作不同，不能在专业分析中把它们视为同一个状态。

**动作与事件也不能混淆。** 用户点击打开、发布消息到达、服务核对授权、存储创建绑定或实际删除，是不同事实。领域事件记录领域中已发生且需要辨明的事实，不限于外部输入或信号，内部作出有效决定和数据实际删除也可能是事件。动作表示特定条件下可能发生的行为。在 TLA+ 中，动作是当前状态与后继状态这一对状态上的谓词；它描述允许的状态关系，也可约束变量保持不变，并不是一次命令式调用或必然只发生一次。具体系统的一次 RPC 可能在客户端看来只有一次调用，却包含多个可能与其他操作交错的状态变化。

## 依据研究对象选择方法 {#formal-choice}

先找出不解决就会改变产品选择、架构或用户风险的难点，再选能够回答它的最小充分手段。

- **确定的普通业务条件、局部界面**：清楚规格和数据类型、代码评议、代表性及边界测试足够的，不强制形式模型。如有一个明确规则“退回工作项显示原因”，直接定义行为及用户能看到的结果即可。把全部简单表单转成 TLA+ 会产生大量无价值的抽象工作。
- **生命周期、状态及业务禁止组合**：先用领域模型/类型、状态机和状态转移约束组织代码。消除可表示的坏状态，统一真实状态所有者。分支多并不直接证明必须模型检查，正确数据结构常能消去无关分支。状态总数、相互交错、边界故障会令普通人漏分析时再用形式行为模型。
- **并发/重试/恢复/分布式协议、跨部件共同效果**：若“各动作都正确，但一个意外的交错破坏保证”，TLA+ 等状态-行为形式规格及模型检查通常合适，能精确表述初态、允许的动作、坏状态或进展问题。先设计所需原子性、控制边界和可见结果，不能在模型里擅自合并现实分离动作。对简单的事务约束可直用设计及已有正确事务能力，不强制建大模型。
- **数据函数、算法边界、溢出、代码内存安全**：若需保证真实代码的所有输入或指明有限域，可选直接针对代码语义的工具，例如 CBMC 的有界代码验证或合适的 SMT 方法。普通有限量值输入也可以调用真实函数并另算预期，属于有限域行为测试，不因穷举就称为形式证明。不要将真实计算函数抄作手工模型后证明它正确，实际待判断对象却未被检查。
- **任意输入/规模的定理**：有限枚举可能无法回答任意规模，使用适用的数学证明方法（可含 TLAPS、Lean 等，工具取决于数学命题及工程生态），按实际定理、量化、假设、依赖、已完成义务和可信基说明范围。证明系统不同，不统称为 TLC 或同一种形式方法。普通的手工逻辑推演可提供设计理由，但不能报为机器验证。
- **产品的体验与实际价值**：模型不能替代用户研究、可用性、市场和持续运行结果。可形式化授权、数据一致性和过程条件，但为何用户喜欢一种新方式、投资是否值、UI 是否舒适需要实际专业证据，不能从逻辑可满足推出业务价值。

## TLA+ 对系统行为的描述 {#formal-language}

TLA+ 由 Leslie Lamport 创制，以集合论、逻辑和动作时间逻辑（Temporal Logic of Actions）为基础，用数学方式描述系统的允许行为。可读原始资料 [The Specification Language TLA+](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/12/The-Specification-Language-TLA.pdf)、[TLA+ 高层说明](https://lamport.org/tla/tla.html)、[Specifying Systems](https://lamport.org/tla/book.html)。它不是软件的实现语言，也不是专为测试用例而发明的 DSL。一个 TLA+ 规格通常是一组允许状态序列的约束，由设计和所求性质共同形成可独立讨论的模型。

- `VARIABLES` 描述可变化的系统事实。`CONSTANTS`描述某一模型实例不变的参数，例如版本集合、读者集合。模型中的集合/函数可以表达很多逻辑关系，不必用现有程序语言的类、线程或文件格式原样重写。
- `Init` 定义初始状态谓词。`Next` 通常是若干允许动作的析取。动作是对一对前后状态的关系。无撇变量表示当前值，带撇变量表示后继值，如 `current' = v` 约束后继值。每个没改变的变量仍应明确限制为保持原值，避免无意放任后继可取任何值。
- `Spec == Init /\ [][Next]_vars` 是常见的行为规格：初态满足 Init，随后每一步满足允许的动作，或相对所选变量不变（停顿步，stuttering）。这使抽象层和实现层可以有不同的内部动作数。不是说真实系统可以任意违反时间或服务响应约束。
- <strong>Safety（安全性质）</strong>排除不应发生的行为。**状态不变量**是某个状态谓词对所有所覆盖可达状态都成立，是重要的安全性质表示方式，但有些安全性质涉及历史关系或步（如不可重复实际扣款），需准确建模历史/身份才能表达为不变量。
- <strong>Liveness（活性性质）</strong>说明在明确前提下应有某种最终进展，例如有效请求最终取得明确结果。它不是“必须两秒完成”。在无限行为中“最终”可能没有固定时间上限。适用公平性及环境条件（例如外部服务终将可用、一直有执行资格的操作不能永远被跳过）。弱公平性针对持续启用却永不发生的动作排除该行为。强公平性针对无限反复启用却始终不发生的动作施加更强约束。不要为了让活性通过，直接假定实际客户必须结束会话、网络一定恢复或运行者永远公平。若产品承诺时限，需要真实时间变量/超时动作、调度和容量条件，并使用适当方法。仅有 `Eventually` 不足。
- **Refinement（细化）**：低层模型/实现的行为在所定义的映射下满足高层规格。细化可能把多个实现操作映射为一个高层动作，也可将隐藏的内部步骤映射成高层停顿。所选原子动作是否可实现、写入是否持久及外部效果是否一致均需独立工程依据。两个模型分别通过若干不变量，不自动证明一个细化另一个。

工具区分：**TLC** 对给定模型配置的状态空间进行探索、检查所配置的性质。有限模型中完全探索且有意义的覆盖可提供该模型/性质范围的强证据。**TLAPS** 支持对 TLA+ 定理进行演绎证明。**PlusCal** 是可翻译成 TLA+ 的算法表示，需要理解生成的状态变量和动作语义。**SANY** 用于形式文本的语法及语义检查，解析成功只说明文本通过相应检查。工具产生反例可以帮助发现设计错误，不代表自动修改设计或系统。参考[TLA+ Toolbox 论文](https://lamport.azurewebsites.net/pubs/toolbox.pdf)，[Safety, Liveness and Fairness](https://lamport.org/tla/safety-liveness.pdf)及[TLC 指南](https://docs.tlapl.us/using:tlc:start)。

### 怎样读一份证明或模型检查报告 {#formal-proof}

先把问题写成一句可以被反驳的命题。例如，“登记仍然有效的每个会话所用版本都在保留集合中”。选择不同方法，需要交给接手者的证据也不同。

| 方法 | 首先读什么 | 结论的边界 |
|---|---|---|
| 手工推演、有限枚举 | 初态、允许的动作、实际列出的路径、有没有漏掉某种次序 | 一条合法反例能推翻原命题。只枚举选好的次序，不能说明所有可达行为 |
| TLC 模型检查 | 实际模型和配置、状态约束、被检查的性质、探索是否完整、原始反例 | 可说明给定配置内是否发现违例。用两个读者得出的结果，不能直接推广到任意数量 |
| TLAPS 演绎证明 | TLA+ 定理、假设、分解后的证明义务及其解决情况 | 要看所需义务是否都已证明，尤其是初态和每一类动作如何保持性质 |
| Lean 4 定理证明 | [Lean](https://lean-lang.org/doc/reference/latest/) 中的定义、定理、依赖引理及使用的公理 | 内核检查的是形式化陈述及其证明。要查是否有占位证明、未说明的假设或与实际问题不同的定义 |

以保留性质为例，若要作归纳证明，可以先证明初态满足要求，再分别证明发布、登记、结束和回收都保持要求。如果在“登记”这一步用到了“当前版一定存在”，这个辅助条件也须有依据。**证明图**可用来追踪目标定理依赖哪些引理，缺哪一环。**状态图**展示系统可能处在哪些状态、允许怎样转移。证明图中的一条边没有给出会话从一个状态进入另一个状态的路径，模型中也不会因画出一条边就自动获得证明。

把同一问题交给可满足性模理论（SMT）求解器时，可以查询“是否存在满足前提的状态和一次允许的回收，使仍有绑定的版本被删”。若这一查询不可满足，就排除了这种**单步**违例。还须检查前提本身可满足、初态符合要求、其他动作也保持要求。若省去可达性条件，求出的见证可能来自不可达状态，需要沿允许的动作从初态复核。

## 阅读会话的版本保护 {#formal-session}

沿用[阅读与回收的设计](./behavior.md#design-reading)。教学系统允许发布新版本，同时保护活跃会话使用的旧版本。这里把每个读者槽位视为至多一个并发会话，释放后可以重用。若同一人同时打开两份内容，应按独立会话分配槽位，不能用同一账号覆盖另一份绑定。

设初始只有 V1。发布新版本后，目录改指新版。成功开始阅读的动作在同一步内选定当前版本并登记保护。结束会话释放绑定。回收只能删除既非当前、也没有被绑定的版本。每个版本身份只发布一次，避免把旧身份分配给不同的内容。

这个教学模型故意只研究版本选择、会话绑定和保留关系。不表示网络包、字节内容、真实用户身份授权、文件写入失败、时间和事务实现。不对它们作任何形式保证。假定版本不可变且只有发布动作可以加入已完整可用的版本，关闭代表有效的结束。实际撤权和每一页的内容一致性仍需单独的契约与证据。

下面给出教学规格。可以先沿着一个动作读它。`Collect(v)` 的前三项规定回收资格，随后只从保留集合中移去 v。`UNCHANGED` 明确禁止这一动作同时改变目录、发布历史或会话。

```text
---- MODULE VersionedReading ----
CONSTANTS Revisions, Readers, First, None
ASSUME /\ First \in Revisions
       /\ None \notin Revisions
VARIABLES current, retained, issued, binding
vars == <<current, retained, issued, binding>>

Init == /\ current = First
        /\ retained = {First}
        /\ issued = {First}
        /\ binding = [r \in Readers |-> None]

Publish(v) == /\ v \in Revisions \ issued
              /\ current' = v
              /\ retained' = retained \cup {v}
              /\ issued' = issued \cup {v}
              /\ UNCHANGED binding

Begin(r) == /\ binding[r] = None
            /\ current \in retained
            /\ binding' = [binding EXCEPT ![r] = current]
            /\ UNCHANGED <<current, retained, issued>>

End(r) == /\ binding[r] # None
          /\ binding' = [binding EXCEPT ![r] = None]
          /\ UNCHANGED <<current, retained, issued>>

Collect(v) == /\ v \in retained
              /\ v # current
              /\ \A r \in Readers : binding[r] # v
              /\ retained' = retained \ {v}
              /\ UNCHANGED <<current, issued, binding>>

Next == \/ \E v \in Revisions : Publish(v)
        \/ \E r \in Readers : Begin(r)
        \/ \E r \in Readers : End(r)
        \/ \E v \in Revisions : Collect(v)

TypeOK == /\ current \in Revisions
          /\ retained \subseteq issued
          /\ issued \subseteq Revisions
          /\ binding \in [Readers -> (Revisions \cup {None})]

CurrentRetained == current \in retained
ActiveRetained == \A r \in Readers :
                  binding[r] # None => binding[r] \in retained

StableBinding == \A r \in Readers :
                (binding[r] # None /\ binding'[r] # None)
                => binding'[r] = binding[r]

Spec == Init /\ [][Next]_vars
StableBehavior == [][StableBinding]_vars
====
```

- **版本身份与内容**　`current` 指向当前版本，`issued` 保留已分配过的身份，`retained` 表示仍保有数据的版本。`Publish` 只表示完整版本就绪后的正式切换，实际文件上传和发布失败要在实现设计中处理。
- **保护和回收**　`binding` 保存各槽位的绑定，`None` 表示没有活跃保护。`Begin` 同时取得版本与保护，`End` 表示合法结束。若删除分两步进行，应确保标记待删除后不能再给同一版本建立保护。
- **状态与变化**　`CurrentRetained` 和 `ActiveRetained` 要求当前版本和活跃绑定指向的版本都有数据。`StableBinding` 限制相邻两步仍保持活跃的同一槽位，`StableBehavior` 将这项约束用于整个行为。假如实现把正在使用的会话从 V1 改绑到仍保留的 V2，保留不变量依然成立，稳定性却已被破坏。

**手工归纳。** 初态保留当前版本且无人绑定。发布会保留新版本并保持旧绑定。开始阅读只能绑定到保留中的版本。结束会话不会删除任何数据。回收不能移除当前版本或任何仍有绑定的版本。因此，在这些动作和停顿步下，两条保留性质得以保持。再看连续两步都有效的绑定，只有开始和结束能改变它，而前者要求原来无绑定、后者使新值为空。故活跃期间不能直接换版。

上述推理没有保证旧版最终一定回收。只要读者可以永久持有旧会话，或清理任务可以一直得不到执行，数据就可能一直保留。要讨论资源上限，还须说明合法到期规则、调度与回收容量。

### 拆开选版与登记后的反例 {#formal-race}

在分两步的候选设计增加 `selected` 变量：`Select`选当前 V1 但不创建受回收规则承认的保护，`Attach`稍后把 `selected[R1]` 写入 `binding[R1]`，未重新查它是否保留、是否仍为获准条件。于是存在如下**手工构造的合法抽象轨迹**：

1. 初态 current=V1、retained={V1}、无保护。R1 选择 V1，尚未建立绑定。
2. 发布 V2，current=V2、retained = {V1, V2}。
3. 清理模块按已有绑定查找，发现对 V1 无保护，删除 V1，retained={V2}。
4. R1 登记绑定 V1 成功。`ActiveRetained`立即不成立。用户从 V1 的会话获取内容时可能失效。

这是按错误设计手工列出的路径。若实现实际分开读取和登记，就要说明对应哪个协调点，证明在回收先取得资格时，登记一定失败并且不会确认成功。抽象规格中的单个动作不能替代这项设计。

## 从规格到实际工程 {#formal-implementation}

**对象映射。** 客户端取得可辨认的会话，服务保存其作用域、有效期限和版本绑定。内容存储还需维护该版本的不可变文件清单。生产中的多租户身份、撤权、重连和合法结束另有规则。受保护与有权访问是两件事。

**动作映射。** 若使用数据库事务，应写清哪些读取与写入处在同一事务、采用何种隔离以及回收进程如何共享这一约束。若以条件更新争取保护，失败时不得继续确认旧版。在不同存储间先标记、后物理删除时，要解释故障中断后由谁接续，以及旧读操作何时真正结束。

**行为证据。** 用受控调度让一次发布和回收恰好落在选版与登记之间。按选择的契约观察用户得到受保护的原版、允许的重选，还是明确失败。若对外已确认成功而读取不到内容，必须查明哪个实际入口违背了协调条件。受控实验覆盖了这个交错，其他行为仍要另找依据。

**维护责任。** 产品方明确保护期限与合法退出条件。架构设计者和开发人员共同维护模型到实现的对应，独立评价者从有效要求得出禁止结果。变更存储边界、缓存策略、删除时点或会话语义时，应识别受影响的假设。原要求本身存在冲突时，由有权者重议承诺。

## 分析结果的适用范围 {#formal-limits}

配套教学设计给出了拟议方案和刻意拆开选版与登记的错误方案，分别配有有限配置。拟议方案以两个版本和两个会话槽位为例，拟检查类型约束、当前版本保留、活跃绑定保留及绑定稳定性。结构、会话状态、业务活动和错误交互四种图分别帮助解释选择。**这两份教学模型只作手工推演，尚未用 SANY 解析，也未运行 TLC。** 使用者如需实际分析，应先确认模型与配置对应、初态可达、预期路径没有被约束排除，再解释具体检查结果。

- **模型结果不等实际实现结果。** 先识别实际加载的模型、配置及有效初态，实际检查哪些命题、变量和值域、工具版本、模式及停止原因。受限行为之外未查。若看到反例，则按所问命题、首个违例状态/步骤、触发条件及相应用户损失解释，并追实际对应。不能把不可实现的抽象路径称现实事故。
- **空覆盖/假设排除所问行为必须区分。** 可能因为约束排除了全部初态，或性质前件在范围内从不成立，这与“所有有意义的实际情形都满足要求”不同。例如设置读者集为空则版本回收可能完全好看，却没研究任何阅读者的保护。只设一个版本也可能排除发布后回收的真正竞争。
- **部分、模拟与有限域完整探索要分开。** 模拟和受界限或资源限制而提前停止的运行没有穷尽该模型。对已选定有限模型的有意义完整探索，即使未见反例，也不扩展到界外、不同约束、不同权限、真实生产环境或实际程序全部路径。若使用对称性或约束裁剪，须知道它对性质和可达范围的意义。
- **性质独立。** 检查未发现状态不变量错误，不能自动推出活性、时间要求或其他安全性质。未启用的断言没有结论，资源不足、工具不能执行或解析成功都不等通过。合法终态、真正死锁/未定义路径、部分探索及缺证分别说明。判断多个性质时保持各自原件和范围，不以最后一次绿灯改写早先真实失败。
- **工具证据与呈现独立。** 图、摘要、CLI 退出码可以帮助定位和沟通，不能替代原始分析结果，也不证明系统已部署、用户可用。对于 SMT 查询尤其查实际提问：`sat`在所问谓词和编码下给存在见证，如果问“是否存在违反者”，见证就是反例。`unsat`才排除该编码范围内的反例。若编码合法域为空则要澄清适用性，`unknown`不能译作通过。对演绎证明应确认实际定理及依赖、假设和尚未解决的证明义务，不以构建成功或含额外公理的占位证明代替真正目标命题。对 CBMC 等有界代码验证工具注意实际程序路径、展开上界、断言及依赖替身。
- **模型、实现和证据须能对应。** 记录性质对应的具体对象、源码/模型/配置版本、受检层、实际命令和输出。后续差异若确实与该性质和受检条件无关，可保留既有证据及原同步点，明确为何无需重跑。若模型从旧设计更新，模型层同步不冒充实现层已对应。有授权的产品规则改变需保存旧义及当前范围，不为过关而修改性质或排除关键行为。

参照[两个参与者产生不同结论和初态被全部排除的实际语料](#finite)。前者给出违反承诺的路径，后者提醒我们先看有多少状态真正进入了探索。

[《研发规范与实践》中的形式化方法](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/05-formal-modeling-and-verification.md)进一步讨论了结果解释。决定是否为产品保留这项资产时，还要判断协议是否持续演进、谁能维护实现映射，以及哪类变更会使旧分析失效。

[返回通用工程体系总论](./engineering-system.md#engineering-fields)

## 从 PSTACK 上游日志判断模型检查的覆盖范围 {#finite}

以下依据 Cursor PSTACK 固定修订 b7b93c36 的模型、配置和原始日志。先查被检验的性质，再比较进入探索的状态与停止原因。这里没有重新运行上游模型，日志也不属于本书的阅读会话模型。

- [TwoPhase](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase) 中，只要有一个参与者已准备就允许提交。在两个参与者的[原始输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out)中，`TCConsistent` 被违反。先是一方提交，另一方仍在工作，随后另一方中止。此时已找到 52 个不同状态，队列中还有 16 个。一条反例已经足以否定这项一致性保证。[修改版](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed)要求所有参与者准备完毕。[修订后的输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out)记录了 56 个不同状态，队列清空，未再报告违例。更大规模和其他故障条件需要各自的依据。
- [CounterInitPast](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast) 的初始值 x = 9 被 `Small` 约束排除。[运行输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast/ChartRun.out)显示生成数为一，不同状态数为零。虽然同样报告未见错误，读者也没有获得任何一条实际路径的保证。类似地，把读者集合设为空，活跃会话都能取回内容的命题就失去了判别力。

[回到形式化结果判读](#formal-limits)　·　[原版与移植版各带了什么](./methods.md#method-port)

## 教学原件 {#formal-materials}

### 阅读保护与旧版回收的两种设计 {#formal-source-models}

先读两个模型中的 `Collect`。回收只能识别已写入 `binding` 的保护。正确性问题在于，从读者选定版本到开始使用之间，是否存在一个能让回收合法发生的间隙。对照 `VersionedReadingRace` 里的 `Select` 和 `Attach`，沿上文的人工轨迹逐步写下当前版本、保留集合、选中值和绑定值。再看另一设计把哪两个动作放在一起。这也解释了为何实现时要向真实的存储与回收机制追问原子性。

下列 TLA+ 原件及两份有限配置使用合成的两名读者和两个版本。核对配置实际选取的初态、状态不变量和行为性质。两种设计的差别来自允许的动作，不能靠缩小初态或不检查某项性质消除反例。这里保留人工推演，**未运行 TLC**。

四份图源分别回答哪些对象互相依赖、一个会话怎样变化、一次阅读经过哪些动作、一次特定的交错怎样失败。这里的阅读活动图表示服务如何办理请求，和[团队如何形成设计的工程活动图](./behavior.md#design-activity)用途不同。阅读活动图将版本保护和本次读取权利分开。即使旧版仍被保留，也不能凭缓存绕过撤权。模型没有描述具体授权过程，图示路径也不能证明所有交错都安全。

<details><summary>先选版、后绑定 · VersionedReadingRace.tla</summary>

~~~text
---- MODULE VersionedReadingRace ----
\* Original intentionally flawed model. The split Select/Attach permits a
\* stale reference. This is a teaching counterexample, not deployed code.
CONSTANTS Revisions, Readers, First, None
ASSUME /\ First \in Revisions
       /\ None \notin Revisions
VARIABLES current, retained, issued, binding, selected
vars == <<current, retained, issued, binding, selected>>

Init == /\ current = First
        /\ retained = {First}
        /\ issued = {First}
        /\ binding = [r \in Readers |-> None]
        /\ selected = [r \in Readers |-> None]

Publish(v) == /\ v \in Revisions \ issued
              /\ current' = v
              /\ retained' = retained \cup {v}
              /\ issued' = issued \cup {v}
              /\ UNCHANGED <<binding, selected>>

Select(r) == /\ binding[r] = None
             /\ selected[r] = None
             /\ current \in retained
             /\ selected' = [selected EXCEPT ![r] = current]
             /\ UNCHANGED <<current, retained, issued, binding>>

\* BUG: no check that the previously selected data is still retained.
\* Selection has not acquired any protection recognized by Collect.
Attach(r) == /\ binding[r] = None
             /\ selected[r] # None
             /\ binding' = [binding EXCEPT ![r] = selected[r]]
             /\ selected' = [selected EXCEPT ![r] = None]
             /\ UNCHANGED <<current, retained, issued>>

CancelSelection(r) == /\ selected[r] # None
                      /\ selected' = [selected EXCEPT ![r] = None]
                      /\ UNCHANGED <<current, retained, issued, binding>>

End(r) == /\ binding[r] # None
          /\ binding' = [binding EXCEPT ![r] = None]
          /\ UNCHANGED <<current, retained, issued, selected>>

Collect(v) == /\ v \in retained
              /\ v # current
              /\ \A r \in Readers : binding[r] # v
              /\ retained' = retained \ {v}
              /\ UNCHANGED <<current, issued, binding, selected>>

Next == \/ \E v \in Revisions : Publish(v)
        \/ \E r \in Readers : Select(r)
        \/ \E r \in Readers : Attach(r)
        \/ \E r \in Readers : CancelSelection(r)
        \/ \E r \in Readers : End(r)
        \/ \E v \in Revisions : Collect(v)

TypeOK == /\ current \in Revisions
          /\ retained \subseteq issued
          /\ issued \subseteq Revisions
          /\ binding \in [Readers -> (Revisions \cup {None})]
          /\ selected \in [Readers -> (Revisions \cup {None})]
          /\ \A r \in Readers :
             (binding[r] # None => selected[r] = None)

CurrentRetained == current \in retained
ActiveRetained == \A r \in Readers :
                  binding[r] # None => binding[r] \in retained
StableBinding == \A r \in Readers :
                (binding[r] # None /\ binding'[r] # None)
                => binding'[r] = binding[r]

Spec == Init /\ [][Next]_vars
StableBehavior == [][StableBinding]_vars
====
~~~

</details>

<details><summary>先选版、后绑定 · VersionedReadingRace.cfg</summary>

~~~text
\* Teaching configuration, not executed. Model values below are synthetic.
CONSTANTS
  Revisions = {v1, v2}
  Readers = {r1, r2}
  First = v1
  None = noRevision
SPECIFICATION Spec
INVARIANT TypeOK
INVARIANT CurrentRetained
INVARIANT ActiveRetained
PROPERTY StableBehavior
~~~

</details>

<details><summary>选版时取得保护 · VersionedReading.tla</summary>

~~~text
---- MODULE VersionedReading ----
\* Original teaching model. No TLC result is asserted in this package.
CONSTANTS Revisions, Readers, First, None
ASSUME /\ First \in Revisions
       /\ None \notin Revisions
VARIABLES current, retained, issued, binding
vars == <<current, retained, issued, binding>>

Init == /\ current = First
        /\ retained = {First}
        /\ issued = {First}
        /\ binding = [r \in Readers |-> None]

Publish(v) == /\ v \in Revisions \ issued
              /\ current' = v
              /\ retained' = retained \cup {v}
              /\ issued' = issued \cup {v}
              /\ UNCHANGED binding

Begin(r) == /\ binding[r] = None
            /\ current \in retained
            /\ binding' = [binding EXCEPT ![r] = current]
            /\ UNCHANGED <<current, retained, issued>>

End(r) == /\ binding[r] # None
          /\ binding' = [binding EXCEPT ![r] = None]
          /\ UNCHANGED <<current, retained, issued>>

Collect(v) == /\ v \in retained
              /\ v # current
              /\ \A r \in Readers : binding[r] # v
              /\ retained' = retained \ {v}
              /\ UNCHANGED <<current, issued, binding>>

Next == \/ \E v \in Revisions : Publish(v)
        \/ \E r \in Readers : Begin(r)
        \/ \E r \in Readers : End(r)
        \/ \E v \in Revisions : Collect(v)

TypeOK == /\ current \in Revisions
          /\ retained \subseteq issued
          /\ issued \subseteq Revisions
          /\ binding \in [Readers -> (Revisions \cup {None})]

CurrentRetained == current \in retained
ActiveRetained == \A r \in Readers :
                  binding[r] # None => binding[r] \in retained

StableBinding == \A r \in Readers :
                (binding[r] # None /\ binding'[r] # None)
                => binding'[r] = binding[r]

Spec == Init /\ [][Next]_vars
StableBehavior == [][StableBinding]_vars
====
~~~

</details>

<details><summary>选版时取得保护 · VersionedReading.cfg</summary>

~~~text
\* Teaching configuration, not executed. Model values below are synthetic.
CONSTANTS
  Revisions = {v1, v2}
  Readers = {r1, r2}
  First = v1
  None = noRevision
SPECIFICATION Spec
INVARIANT TypeOK
INVARIANT CurrentRetained
INVARIANT ActiveRetained
PROPERTY StableBehavior
~~~

</details>

<details><summary>结构与职责 · 01-structure.mmd</summary>

~~~text
flowchart LR
    R[读者] -->|申请和读取| UI[文档界面或API]
    E[编辑者] -->|请求正式发布| PUB[发布模块]
    UI -->|创建及读取会话| READ[阅读会话服务]
    READ -->|查询实际访问资格| AUTH[授权系统]
    READ -->|查询当前版本| CATALOG[(发布目录)]
    READ -->|建立与读取保护| SESS[(会话记录)]
    READ -->|按绑定版本读取| STORE[(不可变版本内容)]
    PUB -->|切换当前版本| CATALOG
    PUB -->|提供已就绪的版本| STORE
    GC[保留管理与清理模块] -->|查询当前版本| CATALOG
    GC -->|查有效保护| SESS
    GC -->|有条件清理| STORE
~~~

</details>

<details><summary>会话状态 · 02-session-state.mmd</summary>

~~~text
stateDiagram-v2
    [*] --> New
    state "未创建" as New
    state "有效：绑定指定版本" as Active
    state "合法结束" as Ended
    New --> New: 拒绝或未成立
    New --> Active: 创建且取得版本保护
    Active --> Active: 读取或合法续用同一版本
    Active --> Ended: 关闭或合法到期或有效取消
    Ended --> [*]
~~~

</details>

### 阅读请求的活动与异常时序 {#reading-source}

先从 `03` 的读取授权分支找出返回章节的必要条件，再用 `04` 判断为什么即使授权有效，也可能取不到原版。两份图源解释的都是教学设计。

<details><summary>阅读活动 · 03-reading-activity.mmd</summary>

~~~text
flowchart TD
    S([开始一次阅读申请]) --> A[读者：提交阅读申请]
    A --> B[服务：查可用访问资格]
    B --> C{有资格?}
    C -->|否| D[返回明确拒绝]
    C -->|是| E[服务：确定版本并取得保护]
    E --> F{保护实际成立?}
    F -->|否或未知| G[返回失败或明确待查状态]
    F -->|是| H[返回有效会话标识]
    H --> I[读者：请求章节]
    I --> Q[服务：按当前有效条件核对本次读取权利]
    Q --> R{本次读取获准?}
    R -->|否或不明| T[按约明确拒绝或待查，不返回章节内容]
    T --> P
    R -->|是| J[服务：按会话绑定版本读取]
    J --> K{取得本次所需内容?}
    K -->|否| L[返回可辨明的失败或待查]
    K -->|是| M[返回该版本内容]
    M --> N{继续有效会话?}
    N -->|是| I
    N -->|合法结束| O[按约关闭或到期处理]
    D --> Z([本次请求或会话处理结束])
    G --> Z
    L --> P[按真实失败性质处理后续]
    P --> Z
    O --> Z
~~~

</details>

<details><summary>错误交错时序 · 04-unsafe-interleaving.mmd</summary>

~~~text
sequenceDiagram
    participant A as 读者R1
    participant S as 会话服务
    participant C as 发布目录/会话记录
    participant P as 发布管理
    participant G as 清理模块
    participant D as 版本内容存储
    A->>S: 申请开始阅读
    S->>C: 查当前版本
    C-->>S: V1（尚未建立保护）
    P->>D: 提供已就绪的V2
    P->>C: 当前版本切至V2
    G->>C: 查V1是否有活跃保护
    C-->>G: 当前为V2且无V1活跃绑定
    G->>D: 删除V1内容
    S->>C: 错误地登记R1绑定旧选择V1
    C-->>S: 记录写入
    S-->>A: 返回会话成功（错误承诺）
    A->>S: 使用会话读取章节
    S->>D: 读绑定版本V1
    D-->>S: V1内容不存在
    S-->>A: 无法取得受保护版本
~~~

</details>


[核对原模型、使用条件和反例](https://github.com/irideas/product-agent-team-book/tree/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading)　·　[回到系统的请求路径](./behavior.md#reading-activity)　·　[在多种方法中选择](./methods.md#method-pstack)
