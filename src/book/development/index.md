# 产品开发生命周期 {#development-cycle}

**产品开发生命周期（Product Development Life Cycle，PDLC）把产品机会、投入决定、工程实现和运行反馈联系起来。** 它是本书的专业主线。项目计划安排一定时期内的工作，[工程体系](./basis.md#basis-system)提供可供采用的方法，PDLC 则帮助团队持续跟踪产品目标及其实际成效。项目可以结束，用户对既有服务的需要仍会延续。

人和 Agent 共同工作时，一份产物的用途决定了下一项工作能从哪里开始。例如，一份有充分证据的可行性报告可以支持停止投入的决定。即使报告完全符合研究要求，工程团队也没有因此取得建设委托。[跨专业成果的依赖与接收](./lifecycle.md#result-relations)进一步区分专业意见、有效决定与实际履行。

产品定义（Define）确定了要求，还需要设计说明如何兑现。到了实现阶段（Build），开发人员要能辨认适用的要求版本、设计选择及生效范围。投入运行（Operate）后，运行人员还要查明哪些用户实际用到了这个版本。团队按[研发信息的效力与保存要求](./basis.md#information-authority)把决定、实施记录和使用结果关联起来，才能分清问题出在原来的承诺、实现还是实际开放条件。

## 阶段划分与使用范围 {#cycle-scope}

本书以 [AWS Samples 的 AI-PDLC 样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-9-phases)为参照。样例把产品定义、方案设计和实施准备分开，并将运行和迭代纳入生命周期。下图以 Web 软件产品为对象，说明本书对阶段依赖的理解。实际工作可以并行、回返或沿用已有成果，无须设置九道审批。

![九个阶段与反馈](../public/r3-pdlc-stages.svg)

*图 1　九个阶段与反馈。蓝线为典型成果接续，橙虚线示意运行所得可回到机会研究。序号用于组织说明，实际流程由依赖与证据决定。*

## 各阶段的专业目的、成果和用途 {#cycle-stages}

专业人员在作出判断时就要留下依据。研究意见、已生效的产品承诺、某次测试结果和用户现场的运行事实各有用途。后续团队沿[各阶段的原件](./basis.md#information-cycle)核对对象和适用范围，才能决定哪些工作可以沿用。

章节按专业问题安排，实际工作常有重叠。已有产品可以一边履行当前承诺，一边交付缺陷修正，另行研究新的机会。判断先后时，先说出下一项工作要用什么、前提何时才成立。各章末的 AWS 角色与成果索引可用于对照分工和裁剪条件。

### 同一产品的两次改变与一个独立的配置案例 {#cycle-case-paths}

先沿首期申请与查询追踪一个完整周期，再看产品增加代办取消时，哪些原有条件仍能沿用。库存导出是另一个产品的合成例，用于研究配置变化。三个例子均为教学推演。

- **首期申请与查询。** 从[出发前需要知道什么](./discover.md#booking-discover)到[四项要求](./define.md#query-requirements)，再看[同一安排的设计](./design.md#booking-design)、[联调条件](./plan.md#booking-plan)、[提交与重试](./build.md#booking-build)、[迟到通知](./verify.md#booking-verify)、[真实入口](./launch.md#booking-launch)、[门禁](./operate.md#booking-operate)和[实际出行](./iterate.md#booking-iterate)。R1、R2 是两笔预约，设施方负责分配和撤销。
- **后续单次代办取消。** 用户要委托助理改变预约。先查[研究与试点边界](./design.md#design-delegated-change)，再看[试点分工](./plan.md#booking-cancel-plan)、[候选 C7](./build.md#booking-cancel-build)、[报告、C7、C8 的不同决定](./verify.md#booking-cancel-verify)。D7 暂缓开放。[有限开放](./launch.md#booking-cancel-launch)和[暂停后的补救](./operate.md#booking-cancel-operate)另以后来取得许可为假设。
- **库存 2.4 导出。** [相同制品加载不同配置](./build.md#build-export-configuration-example)时，沿[独立业务预期](./verify.md#verify-export-configuration-example)推导哪些结论还能用。这个合成案例没有实跑，与预约产品无关。

### Discover　研究产品机会与真实问题 {#cycle-discover}

团队调查用户行为、反馈和市场变化，识别受影响的人群及其处境，估计解决问题的价值。把已知证据和待证假设分开，比较可选探索方向。交给 Define 的是有理由推进的机会，以及已知约束与可观察的初步成功信号。AWS 样例还要求判断机会与战略的关系，并决定是否为进一步投入提供资金。初步投入的范围由有效决定界定。 [详读 Discover](./discover.md#phase-discover)

### Define　确立产品目标与边界 {#cycle-define}

将机会转成团队可以共同理解的产品约定：服务谁、解决什么、本期包括与排除什么、如何判断有效。产出可追踪的需求与关键非功能要求、成功指标、范围或章程；涉及监管、成本、商业模式时显式写出相应约束。Design 从中取得目标、边界与取舍依据，Verify 从中取得判定标准。 [详读 Define](./define.md#phase-define)

### Design　设计体验与解决方案 {#cycle-design}

把已知需求变成可以实现并检查的方案。体验、架构、数据、接口、安全等专业分别交付关键决定和可核对的约束；复杂度或不确定性需要时，用原型回答一项事先说明的问题。Design 给 Plan 和 Build 的是边界明确、可解释取舍的方案，以及还须解决的风险。例如，观察目标用户怎样在原型中完成任务，可以帮助设计者选择交互方式。结论只适用于试过的路径与条件。生产环境的数据权限、服务容量和支持安排仍由相应专业人员落实。 [详读 Design](./design.md#phase-design)

### Plan　把方案编排成可执行工作 {#cycle-plan}

确定参与团队、环境、构建与交付路径、测试策略、运行目标及工作项。明确每项工作依赖哪些先行成果、由谁使用、在什么条件下可以开始；团队依据这些条件安排先后、判断可并行的范围。Build 获得可执行的工作和必要环境，Verify 获得测试策略，交付相关角色提前知道需要什么证据。 [详读 Plan](./plan.md#phase-plan)

### Build　形成可集成的实现 {#cycle-build}

依已确认的方案实现可运行增量，把代码、配置、测试、观测和必要文档纳入同一版本的交件。提交记录证明有变更；能支持 Verify 的是与目标、制品和环境标识一致的实现及其证据。真实运行暴露出接口、数据或约束不成立时，带证据返回相应决定，修订受影响范围。 [详读 Build](./build.md#phase-build)

### Verify　用证据判断是否符合要求 {#cycle-verify}

专业人员对照有效需求、风险和运行条件检查同一版制品，分别判断技术表现、用户任务和运行接手条件。功能、非功能、文档和运行能力各自使用与目的相称的证据，并清楚区分符合、不符合、未检验和需接受的剩余风险。有权者结合这些意见和剩余风险决定开放时间、范围与方式。 [详读 Verify](./verify.md#phase-verify)

### Launch　受控地向目标受众交付 {#cycle-launch}

发布和运行人员按授权落实开放范围、继续与停止条件、回退方案和接手安排，将制品部署到指定环境，核对实际开放人群并处理初期异常。Operate 需要收到正式版本、配置与支持入口等可用信息。一次部署成功说明制品到达相应环境；目标受众能够使用还需要交付路径和面向受众的证据。 [详读 Launch](./launch.md#phase-launch)

### Operate　持续提供并维持可用服务 {#cycle-operate}

观察服务可靠性、安全与合规状态、用户使用、支持和成本，按责任处理问题、恢复服务并保留状态变动记录。运行记录既帮助当下排查，也帮助团队在 Iterate 区分个别事件、实现缺陷、操作困难和需要调整的产品假设。 [详读 Operate](./operate.md#phase-operate)

### Iterate　用运行与用户证据决定下一步 {#cycle-iterate}

对照既定目标衡量实际效果，选择继续改进、改变方向、加大投入或退出，并明确理由与受影响范围。小的实现修正可以落回当前设计或实现；证据改变了目标人群、问题或价值判断，便带回 Discover 或 Define。迭代提供新的决策依据，不只是给待办增加条目。 [详读 Iterate](./iterate.md#phase-iterate)

## 专业角色对产品成果的贡献 {#cycle-roles}

在 AWS 样例中，Product Owner（产品负责人）在 Discover 准备投入论证（Business Case）。到 Define，Product Sponsor（产品赞助人）对获批的投入论证负主要责任。两处都须按实际权源确定谁能作出投入承诺。

[阶段主责分布表](../lookup/roles.md#role-matrix)列出每项成果的主要负责者和原卡依据。

[AWS 样例中的 14 种专业角色](../organization/team.md#aws-roles)共同支持产品开发。为便于理解产品成果由哪些专业共同支撑，本书按主要贡献归纳如下；各组并非 AWS 原分类，同一个 Role 也可服务多组成果。

- **产品方向与责任**　Product Sponsor、Product Owner。前者关注投入和方向，后者关注产品价值、范围取舍与工作排序。
- **需求与体验**　Business Analyst、UI/UX Designer。将问题、需求、体验和检验条件转成研发与检验可共用的依据。
- **工程实现与质量**　Architect、Developer、QA / Tester、Site Reliability Engineer、Security & Compliance。共同形成架构约束、实现、质量证据、运行能力和安全合规要求。
- **交付、运行与学习**　Project Manager、Release Manager、Technical Writer、Sales & Marketing、Customer Support / Success。支撑协调、发布、可理解的产品资料、面向受众的交付及使用反馈。

![产品方向与责任、需求与体验、工程实现与质量、交付运行与学习四组贡献处于同一层次，共同支撑产品成果。](../public/r3-pdlc-roles.svg)

*图 2　专业角色如何共同支撑产品成果。箭头表示不同专业对同一成果的贡献。*

Role 描述专业贡献，Post 明确组织持续承担的责任。Member 可以是人或智能体，具体任职另有期限与范围。批准、发布、风险接受等权力仍须有明确依据。以需求为例，Business Analyst 可以让需求可追踪，QA / Tester 可以判断检验是否覆盖，Product Owner 可以提出范围取舍；需求基线的批准权取决于组织的实际授权。

## 并行、回返与裁剪的依据 {#cycle-dependencies}

并行工作的前提是各自所需的输入已经具备，写入和结果之间没有冲突，共用资源也能满足同时使用的需要。例如开发团队处理已确定的接口契约时，体验专业可以完善不修改该契约的帮助内容。如果交互方案改变了同一接口的含义，开发者应暂停依赖这项约定的实现，待新契约生效后继续。其他不受影响的工作仍可进行。当运行证据推翻产品假设时，可以返回上游重做决定，无须重走不受影响的阶段。这样既尊重实际依赖，也避免把每次调整外溢成全团队返工。

![证据变化时，怎样决定继续、返回或等待](../public/r3-pdlc-evidence.svg)

*图 3　两组人员可以同时读取同一版获准使用的规格，在独立环境中并行工作。若都要用同一台独占设备，就要按可用时段调序。复用既有成果时，还须确认来源、适用范围、版本及当前状态。*

团队可以按风险、变化幅度、复用程度调整记录深度、责任分配和执行顺序。成熟服务的文字修订可以复用已有效的工程和发布条件；涉及数据、受众、运行或合规边界的变化，需要重新作相应的专业判断。裁剪的结果要说得清依据是什么、继承了哪些证据、哪些变化会让原判断失效。九阶段的价值在于使产品判断、专业工作成果和下一项工作的成立条件相互关联。新的事实出现时，团队据此识别受影响的决定和责任，保留仍然成立的成果。下一章讨论[专业成果的依赖与接收](./lifecycle.md#outcomes)。需要追查某个具体阶段时，可直接从 [Discover](./discover.md#phase-discover) 进入九阶段的专业应用。
