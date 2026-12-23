# Build　交付可用增量 {#phase-build}

> **本章要点**　Build 将设计落实为能与现有产品共同运行的增量。接手人员能找到对应的版本和配置，重现关键行为。

Build 交付的是实现及其实际组合：相互兼容的组件、构建制品、配置与依赖，以及表明实际行为的证据。开发人员依照已确认的需求、设计和工作条件实现；质量、可靠性与安全人员分别说明变更带来的影响和判断依据。进入 [Verify](./verify.md#verify-risk-backed-design) 后，团队据此检验拟开放的同一版本。产品增量被接收，与候选获准正式开放，是两个决定。

例如，网店刚显示“已为你保留”，仓库却还能把同一件货分给另一位顾客。网店保存了自提请求，仓库尚未锁定库存。两端各自的检查可以通过，合起来却没有兑现向顾客作出的承诺。实现时应让“已保留”取决于对应订单的有效锁定。若锁定结果未知，应允许核实进度。用同一件货的锁定记录和两位顾客的提示检查这项设计。

## 从有效设计到可交付的实现 {#build-engineering-realization}

在多个应用共同支持一项业务时，开发人员要确定业务对象经过哪些组件，哪一方能真正改变它，以及下游如何得知改变。浏览器显示了新状态，外部系统可能还没受理请求。

- **找出有效依据。** 从已采用的要求、设计决定和接口约定找到本次条款。检查旧客户端、在途事项和存量权益。新设计与旧义务冲突时，交给相应责任方处理。
- **实现共同的行为。** 在局部调试、同行评议和集成过程中，跟踪同一身份及其状态改变。正常路径、异常和恢复都要满足设计，不能为某一组测试数据单设例外。
- **交清结果与限制。** 原型源码可供研究，独立组件可供集成，产品候选才能支持相应的联合判断。接手者还需要确切的制品、接口、依赖、配置和运行条件。

普通规则可以用明确的类型、规格和测试表达。并发、重复请求或互斥失效后果严重时，可先对状态变化作[形式化分析](../topics/engineering/formal.md#eng-formal)。模型反例提示设计风险，还要核实它在真实实现中出现的条件。

## 从设计假设到实际行为

开发人员实现业务规则和接口，维护代码、依赖与生成说明，通过同行评议、自动化检查和集成试验辨认偏差。质量人员把典型任务、边界和过去失效条件变成能重复观察的测试。可靠性岗位核对日后能否查明故障范围，安全人员持续评估组件和变更带来的风险，根据影响范围处理问题。美国国家标准与技术研究院（NIST）的 [Secure Software Development Framework（安全软件开发框架，SSDF）](../lookup/sources.md#discipline-sources)强调把防护融入开发过程。本章据此把问题的发现和修复安排在每次变更中。

当两个部件都符合各自接口、合起来却做不成一件事，先查接口有没有写清同一对象、状态和时点。业务分析人员解决规则歧义，架构人员评估设计偏差，必要时更新设计决定。若新解释会改变用户权益，须重开 Define 的取舍。实现者无权靠默认值替人作出这种选择。

### 用同一规则连接规格、模型与实现 {#build-model-continuity}

沿用已有实现时，开发人员先确认代码对应的接口修订、依赖组合和调试入口。若多个应用共用同一服务，某一端能够单独运行，还不足以确定共同的实施起点。参见[开发技术基线](../topics/engineering/development.md#development-baseline)。

开发人员先确定本次应维护的规格：正在生效的业务承诺、已选定的设计、接口约定与工作项所列交验条件。不同形式的资料应当分别说明同一行为，而不是按方便程度挑一个照做。以“先询价，确认后才改期”为例，状态模型区分询价中、可确认、已改期和待核实；接口约定说明哪次调用改变原票状态；实现要把这些状态关联到同一笔改期，而质量人员要从有效规则与票务记录推出正确预期。用模拟对象运行了界面，只能交出被模拟范围的证据。

如果工作项没有说清谁负责保持原票有效，开发人员可以先实现不受影响的界面、准备独立测试数据，同时请业务分析师和架构师澄清责任。若确认外方能力根本不支持现行承诺，停止依赖这项保证的工作，由产品负责方处理承诺变更；独立部分可以继续。补清原规则、改变设计、重定用户权益，分别需要不同的决定和证据。

### 从改期原型到票务记录 {#ticket-evidence}

[接手设计方案](./architecture.md#design-handoff)时，要分清本地可以证明的行为和依赖外方才能证实的条件。以 [Design 选定的改期方案](./design.md#prototype-to-build)为例，旅客查看差价后可以退出，确认改期前原票应当仍能使用。原型能让人试着退出，却不能证明票务方保留了乘车资格。

开发人员要把同一张测试票的初始状态、询价时实际调用的接口、退出后的票务记录对应起来，注明使用的构建和环境。若联调时用模拟服务代替票务方，就要告诉[后续核验人员](./verify.md#return-paths)哪一步仍需向票务方求证。

## 从合入记录到接受增量 {#basis-work-build}

一个接口可以通过自身检查，却让调用方把“排队成功”解释为“业务完成”。开发人员要能从合入记录找回实际组合，质量人员从集成结果辨认哪些调用走到终点，架构人员解释接口行为是否仍符合当初的选择。前端也要区分[交互有反馈和业务已完成](./fields.md#web-response)。若只是说明遗漏，补清响应语义即可。若调用方已经据此触发不可撤回的动作，就要修复组合并追查影响。

[测试预期的来源](../organization/responsibility.md#post-work)也会改变结论。实现和自动检查若沿用同一份错误示例，集成成功也可能掩盖对外方规则的误解。

在产品增量的语境下，**Definition of Done（完成定义）** 规定相应增量必须达到的条件。[本批评议及其记录](./lifecycle.md#completion-and-acceptance)另有完成条件。代码已合入，只说明共同代码发生变化。要交付可用改变，还要能在实际组合里从入口完成任务，并说明对[已有用户和约定](./product.md#change)的影响。测试结果、关键观测、实际构建与配置、使用说明和限制，使下游能够重现判断。交出增量和允许正式使用，需要分别判断。

使用完成定义时先说清对象。修复是否生效、证据能否支持判断、约定记录是否完整要分别说明。测试报告如实记载了失败，也可能满足报告的完成定义。若该项失败违反增量的接受条件，完整报告仍不能证明增量可接受。

在 Amazon Web Services（AWS）的[增量接受示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)中，Product Owner（产品负责人）负主责，与 [Project Manager (Delivery)（项目经理）](../organization/team.md#role-project-manager)按接受条件共同确认哪些工作可以接纳，哪些要说明原因、退回待办。在自己的项目中，先查明谁有权接受这项交付。

**能独立兑现的部分，才可以单独接纳。** 如果顾客可以单独查询自提地点，且这项服务已经满足约定，就可以先接纳它。若要接纳的是“下单后为你保留最后一件货”，只交出下单页面还不够。让两位顾客同时下单，核对仓库把货锁给了谁、两人各自看到了什么。若只有一笔库存锁定记录，两人却都收到成功提示，这项承诺就没有兑现。

### 首期申请重试与重新申请 {#booking-build}

**教学推演**　组织者申请今天 14:00 至 15:00 的 A 会议室。设施方已经收件，回复却在途中丢失。组织者点了“重试”。即使页面只显示一条申请，设施方也可能收到两笔。

开发人员把提交、重试和查询接通。产品在首次发出前保存申请编号，重试沿用原编号。服务还要比较该编号下的申请内容。同一次点击的重传可以取回原结果，改了时段却沿用原编号时不能直接返回上一笔的“已受理”，也不能静默覆盖原申请。应按约定处理冲突，让组织者辨明需要查询原件还是发起变更。假设设施方支持按申请编号去重，对同一申请的两次请求即使同时到达，也只登记一笔。若对方没有这项保证，超时后应先核实原申请，查不清就提示“当前状态待核实”，不能直接再交一笔。

**把这次丢失回复的情形交给下一位验证者。** 在获准的联调环境中，等设施方登记后截住首次回复，再从原入口重试。交给 Verify 的材料应包括可运行的版本、接口配置和重现步骤。附上两次请求的编号和设施方对应的收件记录。验证者据此可以重做试验，核对两次请求是否只产生一笔申请。

再换一个条件。设施方已撤销原预约 R1，组织者决定为同一时段重新申请。这次要用新的申请编号。设施方若再次分配，才有新预约 R2。只按房间和时段去重，会把这次新申请挡掉。

[上一例　Plan](./plan.md#booking-plan)　·　[下一例　Verify](./verify.md#booking-verify)

## 增量、MVP 与制品的交付关系 {#build-increment-package}

在预订服务中，模拟“已收件”和“已分配”两种回复的交互原型，能检查组织者是否分得清两种状态。完成实际申请、识别同笔重试、查询设施方记录，并从用户入口展示正确结果，才形成可以独立接受的预订增量。后续可以再交新的查询方式或支持另一个受众，前提是它们满足原有保证；单独一个页面或接口，也可以是有价值的实现产物，但若依赖尚未接通，就不能按一个已经完成的用户结果接收。

本书所说的 MVP（Minimum Viable Product，最小可行产品）是围绕选定用户的问题形成的最小连贯可用产品，使团队能够从真实使用取得有意义的价值或反馈。在新产品建设的情境中，它通常是首期产品成果。已有产品探索新方向时，也可以围绕新问题形成 MVP。发布次数和版本名称不能决定产品是否满足这些条件。

在 [AWS MVP 原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)中，它是该样例的首轮产品版本，由实现、自动测试、观测等成果共同形成，并独立记录就绪判断。团队据此判断实际用户能否在规定条件下完成核心任务，而不只评价组成部分是否各自就绪。

探索原型和受控试验可以模拟某些尚未取得的依赖。如果本次目标已经要求使用者取得真实业务结果，这些模拟条件必须与实际能力明确区分，不能以模拟的业务成功代替真实产品履约。

交付 MVP 时，应说明用户实际可以完成哪些工作、必要条件、支持限制及相应依据。功能多少、视觉精细程度及原型代码能否复用，都不能单独决定成果是否属于 MVP。

[代码提交、构建记录和运行记录](./basis.md#basis-information)各有用途。代码提交显示源码的变化，构建记录说明怎样生成制品，运行记录则说明该制品在特定配置、数据和依赖下的表现。交接时要留下影响后续工作的[配置与变更依据](./practices.md#practice-16)，注明开关状态、接口版本、环境差异及限制；权限或凭据按受控方式取得，不抄入交接材料。源码相同而环境选择了另一接口，或者同一个构建标签实际对应不同制品，都要重新核对受影响结论。

![设施方已受理但答复丢失。按原申请标识重试后，核对设施方只有一笔申请记录。](../public/build-increment-package.svg)

*图　以预约申请重试为例，交验增量时要说明实际使用的制品、配置和依赖，给出两次请求与同一笔受理记录的对应依据。*

### 从制品找回实际实现条件 {#build-origin}

发布人员接手一份制品，需要从制品的内容标识找回产生它的构建、源代码修订和依赖。[GitHub 的制品证明](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations)是一种可以支持来源判断的工程办法。它帮助判断制品来自哪个仓库、工作流与构建，并不说明运行时另行载入的规则和数据是否正确。工程人员还要维护[构建产物、配置和运行状态之间的关系](../topics/workspace.md#governance-identity)。对 Web 产品，客户端、服务和数据共同决定实际业务行为，需要验证[端到端的业务约束](../topics/web.md#web-practice-contract)。

假设两处都装了同一程序，一处沿用旧状态映射，另一处启用了新映射。相同的文件可以把同一条旧记录显示为两种结果。开发人员交给 Verify 的材料还要能还原采用了哪套规则，以及哪些配置组合尚未试过。

### 可独立取得的候选 {#build-candidate-configuration}

工作树、[目标分支](../topics/work-environment/configuration.md#change-target)、构建和实际加载的配置分别回答谁改了什么、共同代码纳入了什么、生成了什么和现场运行了什么。合入只固定了其中一步。项目依据风险选择配置项和控制手段，工具本身不决定哪些组合适用。

开发人员应交出[受检候选](../topics/work-environment/configuration.md#inspected)及构建依据、自测覆盖和已知限制。质量人员按项目约定独立取件，在匹配的环境中评价。配置人员维护身份和差异，但不由此获得风险接受或开放权限。

### 库存导出的配置改变 {#build-export-configuration-example}

以下为独立合成教学例，未实际运行。库存产品 2.4 提供每日出入库明细。既有对账系统按位置读取：第一列物料编号，第二列入库件数，第三列出库件数。软件制品、业务输入、使用环境及适用要求均不变，实际加载的导出配置甲指定正确列序，配置乙却交换后两列。

开发团队首先要理解产品交付的是对账人员能正确使用的明细，不只一个成功下载的文件。页面请求正常、文件有三列、文件可以由对账工具打开，都不能证明入库和出库未互换。如果对账系统尚不可达，开发或集成人员可以交出已取得的文件及其适用范围的判断，不能把局部交件称为联合业务结果已成立。

[实际组合](../topics/work-environment/configuration.md#actual-combination)必须追到消费者。配置管理员登记乙，实例加载乙，对账系统读到文件，是三件事。若受控配置本身必须采用固定列序，乙已偏离规定。若约束针对最终文件，还要看中间转换是否恢复正确列序。缺少实际输出时，不能断言用户已经错账。

[增量实现与集成、配置与变更控制、基于风险的验证与回归防护](../topics/engineering/combination.md#eng-combination-8)分别交出候选、辨认组合、取得独立意见。下一章将说明[如何选出能区分两种行为的业务数据](./verify.md#verify-export-configuration-example)。

### 代办试点中可独立评价的 C7 {#booking-cancel-build}

在[前章](./plan.md#booking-cancel-plan) D2 批准的范围内，开发团队选择甲场地受控环境，依据 BL2 和 D3 技术设计实现代办入口。界面向组织者显示被确认的实际预约对象；服务保持本次请求身份、目标预约与适用确认条件；设施方在自己的业务决定边界核对目标、当前有效条件和授权；产品在收到正式权威结果后才能显示取消成立。旧确认不得对新预约自动生效。模拟设施方的组件可方便开发者研究界面和约定交互，但它不能证明真实设施方能作出这些动作。

这些实现责任不能任意割裂。如果设计已规定取消依据须匹配具体确认对象及授权条件，而实际实现只拿房间和时段调用取消机制，即使 API 返回成功也违反有效设计；如果外部服务不能以足够粒度表示实际对象或没有相称的授权核对能力，则是设计可行性或产品范围要重议的情况。开发者须报告真实缺口并继续与其独立的工作，不用在本地暗改义务或未经授权扩大设施方接口。

假设团队交出候选 **C7**，注明对应源码、构建、甲试点的配置和调用链，提供有权取得的入口。开发自测已覆盖普通单次取消和重复请求，但没有在用户确认后改变预约。该场景仍是明确的缺口。

下一步由质量人员[独立判断 C7 能否保护新安排](./verify.md#booking-cancel-verify)。若须修正实现，新候选 C8 保留与 C7 的变更关系，各自的制品和报告分开维护。

## 投入改变与交给 Verify 的依据

出现跨团队依赖、供方交付或成本偏差时，项目负责人组织解决并更新投入估计。若为了达到最小范围已经需要大幅增加投入，Product Sponsor（产品赞助人）须重议投入理由。产品可以缩小外围功能，但不能在仍称原承诺成立的同时删去必要保证。迭代中形成的改进动作和实际接受结果也要反馈到后续安排。

Chief（团队负责人）组织各专业检查增量能否[共同使用](./lifecycle.md#joint)，向 Verify 说明实际运行了哪个版本、使用了什么配置和依赖、观察到什么、哪些条件尚未试过。若 Personal Agent（个人智能体）受托追查遗漏的旧入口，可以指出哪些原承诺尚未覆盖，不能把隔离环境里的成功转述成外部服务已履行。工作结果与采用后的收益仍需分别观察。

## 教学推演　重复请求与支付结果的一致性 {#example-build}

顾客付款后网页没有回应，便又按了一次按钮。第一笔付款可能没有发出，也可能已扣款，只是回复没能送达。把支付按钮、订单服务和银行返回的结果接起来，才能判断重试该做什么。若界面只会让顾客重新付款，订单页即使显示正常，也还缺一项必要的保护。

让两笔金额相同的订单同时打开。一笔付款回执迟到，不能把另一笔订单改成已支付。对同一付款的重试，服务要能识别原操作、查明结果，避免重复扣款。顾客随后确实要付另一笔同额订单时，又不能仅凭金额和账户相同就把它当成重复请求。把[写入和重试](./fields.md#review-implementation)放在一起看，才知道哪些信息必须跨部件保留下来。

交给 Agent 跑测试时，注意谁判断了需要覆盖哪些旧路径。若工程师每次还须指出共享依赖，自动产出报告只说明执行方便了。[能独立选出受影响路径并解释结果](../evolution/autonomy.md#complete-work)，才改变了专业分工。

## 集成测试覆盖了哪些版本组合 {#integration-coverage}

新版客户端配新服务、旧版客户端配旧服务，付款测试都通过了。分批升级时，新版客户端还可能连到旧服务。旧订单在新客户端上再次打开时，还要能查到原来的付款记录。

先查[过渡期承诺支持哪些组合](./delivery.md#compatibility-window)，再核对集成报告中每次测试对应的[构建、配置和环境](./fields.md#configuration)。要判断[这次增量是否可用](#basis-work-build)，得看新客户端连到旧服务时重试会不会重复扣款。**没测过的组合，结果未知，不能据此宣称不支持。** 若承诺覆盖它，交给 [Verify](./verify.md#phase-verify) 时就要指出这项[尚未排除的回归风险](../evolution/professional-autonomy.md#regression-duty)，说明还需在该组合上模拟回执丢失并重试。

AWS 流程表同时列出 [QA / Tester（质量与测试专业）](../organization/team.md#role-qa-tester) 和 [Developer（开发人员）](../organization/team.md#role-developer)。[集成测试结果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)进一步明确，QA / Tester 对这份结果负主责，Developer 参与测试和排查。

例如，Developer 根据调用记录定位接口差异，交出修复和复现条件。QA / Tester 对照预期与实测结果，说明哪些新旧组合仍未覆盖。Chief 据此组织补测，或提出缩小本轮交付范围。即使交期迫近，Chief 也不能把专业人员标明的“未测”改成“通过”。


## Build 的来源与应用范围 {#basis-build}

[按专业角色查阅 Build 的成果与主责](../topics/roles/build.md#roles-build)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Build 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/README.md) · [固定流程原表第 392–428 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392-L428) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（31 项工作产物，6 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 评议进展 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [管理层进展简报](../topics/roles/build.md#aws-l392) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md) · [392](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392) |
| 汇报治理进展 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [治理决策简报](../topics/roles/build.md#aws-l397) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md) · [397](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L397) |
| 评估工作方法 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [过程改进行动](../topics/roles/build.md#aws-l399) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md) · [399](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L399) |
| 执行防御性检查 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Developer](../organization/team.md#role-developer) | [漏洞扫描报告](../topics/roles/build.md#aws-l400) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md) · [400](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L400) |
| 分流风险并跟踪处置 | [Security & Compliance](../organization/team.md#role-security-compliance) | [漏洞处置清单](../topics/roles/build.md#aws-l401) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md) · [401](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L401) |
| 交付最小可行产品 | [Developer](../organization/team.md#role-developer)、[Product Owner](../organization/team.md#role-product-owner) | [最小可行产品](../topics/roles/build.md#aws-l402) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) · [402](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L402) |
| 落实已分配事项 | [Developer](../organization/team.md#role-developer) | [已实现的工作项](../topics/roles/build.md#aws-l403) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md) · [403](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L403) |
| 实现产品功能 | [Developer](../organization/team.md#role-developer) | [功能代码](../topics/roles/build.md#aws-l404) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md) · [404](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L404) |
| 评议代码 | [Developer](../organization/team.md#role-developer)、[Security & Compliance](../organization/team.md#role-security-compliance) | [已评议代码](../topics/roles/build.md#aws-l405) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md) · [405](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L405) |
| 合并实现 | [Developer](../organization/team.md#role-developer) | [已合入主干的代码](../topics/roles/build.md#aws-l406) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md) · [406](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L406) |
| 静态分析代码质量 | [Developer](../organization/team.md#role-developer) | [代码规范与静态分析报告](../topics/roles/build.md#aws-l407) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md) · [407](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L407) |
| 实现运行监测 | [Developer](../organization/team.md#role-developer) | [已接入观测的代码](../topics/roles/build.md#aws-l408) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md) · [408](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L408) |
| 随实现更新接口说明 | [Developer](../organization/team.md#role-developer) | [自动生成的接口参考文档](../topics/roles/build.md#aws-l409) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md) · [409](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L409) |
| 编写自动化测试 | [QA / Tester](../organization/team.md#role-qa-tester) | [自动化测试套件](../topics/roles/build.md#aws-l410) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md) · [410](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L410) |
| 核验集成行为 | [QA / Tester](../organization/team.md#role-qa-tester)、[Developer](../organization/team.md#role-developer) | [集成测试结果](../topics/roles/build.md#aws-l411) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md) · [411](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L411) |
| 澄清要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [澄清后的要求](../topics/roles/build.md#aws-l412) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md) · [412](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L412) |
| 判断范围变化的后果 | [Business Analyst](../organization/team.md#role-business-analyst) | [变更影响报告](../topics/roles/build.md#aws-l413) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md) · [413](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L413) |
| 跟踪假设与收益 | [Business Analyst](../organization/team.md#role-business-analyst) | [假设与收益跟踪记录](../topics/roles/build.md#aws-l414) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md) · [414](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L414) |
| 提出要求疑点 | [Developer](../organization/team.md#role-developer)、[QA / Tester](../organization/team.md#role-qa-tester) | [需求问题记录](../topics/roles/build.md#aws-l415) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md) · [415](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L415) |
| 汇集架构状态 | [Architect](../organization/team.md#role-architect) | [架构进展报告](../topics/roles/build.md#aws-l416) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md) · [416](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L416) |
| 判断技术影响 | [Architect](../organization/team.md#role-architect) | [技术影响分析](../topics/roles/build.md#aws-l418) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md) · [418](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L418) |
| 协同解决设计问题 | [Architect](../organization/team.md#role-architect) | [设计指导讨论记录](../topics/roles/build.md#aws-l419) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md) · [419](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L419) |
| 核对实现与架构 | [Architect](../organization/team.md#role-architect) | [符合性发现](../topics/roles/build.md#aws-l420) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md) · [420](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L420) |
| 更新架构决定记录 | [Architect](../organization/team.md#role-architect) | [已更新的架构决定记录](../topics/roles/build.md#aws-l421) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md) · [421](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L421) |
| 整理周期进展 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [项目周报或双周报](../topics/roles/build.md#aws-l422) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md) · [422](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L422) |
| 协调变更影响 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [变更决策材料](../topics/roles/build.md#aws-l423) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md) · [423](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L423) |
| 更新风险与依赖 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [更新后的风险、假设、问题与依赖日志](../topics/roles/build.md#aws-l424) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md) · [424](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L424) |
| 协调跨队工作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [跨团队协调纪要](../topics/roles/build.md#aws-l425) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md) · [425](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L425) |
| 追踪预算消耗 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [预算消耗报告](../topics/roles/build.md#aws-l426) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md) · [426](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L426) |
| 管理合同与供方 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [供应商交付管理记录](../topics/roles/build.md#aws-l427) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md) · [427](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L427) |
| 评阅实际变更 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [经过评议的变更记录](../topics/roles/build.md#aws-l428) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md) · [428](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L428) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 解除跨组织阻碍 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [外部依赖得到疏通](../topics/roles/build.md#aws-l393) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md) · [393](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L393) |
| 控制范围改变 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [范围变更决定](../topics/roles/build.md#aws-l394) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md) · [394](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L394) |
| 用新事实复核投入 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Business Analyst](../organization/team.md#role-business-analyst) | [商业论证复核或重估](../topics/roles/build.md#aws-l395) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md) · [395](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L395) |
| 争取早期用户参与 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [设计伙伴承诺](../topics/roles/build.md#aws-l396) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md) · [396](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L396) |
| 评议并接纳增量 | [Product Owner](../organization/team.md#role-product-owner)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [增量被接受](../topics/roles/build.md#aws-l398) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md) · [398](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L398) |
| 排除技术阻碍 | [Architect](../organization/team.md#role-architect) | [技术阻塞解决](../topics/roles/build.md#aws-l417) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md) · [417](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L417) |

</details>

前一阶段　[Plan　落实执行与服务条件](./plan.md#phase-plan)　·　接着读　[Verify　验证与确认](./verify.md#phase-verify)

[Presentation 68 · 一次重试与另一次新申请](../presentations/team-development/index.md#slide-34)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
