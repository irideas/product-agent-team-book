# Verify　验证与确认 {#phase-verify}

> **本章要点**　Verify 通过验证判断特定产品组合是否满足适用要求，通过确认判断目标用户在预期条件下能否取得所需结果。两项判断各有依据，不能相互替代。团队据此给出专业意见，说明适用范围、待纠正的偏差及剩余风险，为重新设计、补足实现、成果接受或受控开放提供依据。

验证的依据来自早先的需求与设计、计划中安排的风险覆盖，以及 Build 交来的实际制品、配置和环境。质量人员检查实现，使用者确认能否完成任务，运行人员评估能否接手，合规人员判断适用要求是否得到满足。若依据不足，先分清是要求选错、方案不成立、实现有偏差，还是缺少决定性的观察，再[回到相应的工作](#return-paths)。具备开放依据时，团队把这些意见、对应版本和剩余风险交给 [Launch](./launch.md#basis-work-launch)。有权者据此决定开放范围，发布人员再核对实际开放情况。

继续使用 Build 的付款重试案例：新版已通过新订单的付款重试测试，客服也能查到旧订单的一次重试成功记录。如果第二条记录来自旧程序，两条记录都可能真实，但仍不能说明新版本能否识别已经付款的旧订单。开放给这批用户前，质量人员应针对旧订单迁入新版本的实际组合设计测试，从同一笔订单的原始付款结果推导正确预期，再检查候选实现。

## 符合要求与满足使用需要

Verify 是本书沿用的阶段名。验证与确认也用于前面的[需求与设计](./requirements.md#requirements-quality)。本阶段已有可辨认的产品组合，可以把早先的判断同用户实际操作的结果对照。

- **Verification（验证）** 判断需求、设计或实际产品等对象是否符合适用的规定要求。
- **Validation（确认）** 判断需求、设计或实际产品等在预期使用情境中能否满足真实需要。

对同一次试用，先分别写出规定的行为和使用者要办成的事，再比较实际观察能支持哪项结论。参见[要求与用途的关系](../lookup/sources.md#discipline-sources)。

质量人员组织功能测试和回归测试，协助业务人员判断用户能否完成真实任务。招募试用者时要覆盖主要使用情境。设计人员从完整操作检验视觉一致性和可访问性，技术写作者核对实际行为能否由说明正确引导。只选熟悉系统的内部参与者，可能漏掉首次使用者的困难。若某类用户没有被覆盖，就要说明结论的范围。

架构和可靠性人员核查性能、韧性、容量、故障处置与指标采集。开发人员演练迁移，发布人员核实部署路径和预发布环境，安全与合规人员依据实际适用要求评价控制。支持人员能否从允许取得的资料中分辨尚未完成和已经生效，关系到服务出现偏差时能否补救。观测失效时，不能把没有收到失败记录解释为全部通过。

[迁移演练](./delivery.md#migration)要能暴露总数相同却发生逐笔错配的问题。没有存量和迁移责任时，这一项可以不适用。

### 从符合性到使用需要和接受 {#verify-vv-judgment}

NASA 的[产品验证与确认解释](https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/)在系统工程中明确区别这两类问题。软件需求在定义阶段即可通过代表性使用情境的讨论、原型研究等进行确认（[NASA Requirements Validation](https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695440/SWE-055%2B-%2BRequirements%2BValidation)），设计及实现的工作产物也能在相应阶段受到验证。Verify 将这些分散的判断汇集到同一候选、用户范围和预定用途上。

若规格只要求收到设施方确认后十五秒内显示结果，产品可能完全达标，组织者却早已出发。查明迟到发生在设施方决定之前还是回传途中，才能判断应改业务安排、产品承诺还是实现。反过来，一名用户绕开服务打电话取得了正确答复，也不能证明服务符合要求。

**接受**由有权者对明确的成果和范围作决定。报告可以准确说明候选不合格，产品接收者正需要这样的报告。

### 独立意见的来源与限度 {#verify-independent-judgment}

软件质量需要把缺陷预防、合适的检查能力与最终判断组织起来。开发者了解代码及实现细节，适合承担设计/代码评议、局部调试和自测；质量专业人员可以从产品要求、用户实际任务、业务权威事实和风险出发建立相对独立的比较依据；合适的业务代表能从使用需要评价产品。有些责任和测试层级允许由同一实现者完成，有些有效要求必须有未参与实现的专业意见。同一个人或同一名智能体换一个岗位名称，不能因此证明专业判断独立。按照[ISTQB CTFL v4.0.1 独立测试原则](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)，不同独立程度各有作用，通常适合组合使用，并非所有局部检查都需要完全外部人员。实施工作与独立判断可以在同一个综合团队中协作。

隔离环境保护数据、权限与运行状态。判断的独立性来自适格人员能够取得确切候选，依据有效规则和独立业务记录提出自己的意见。两个人都用同一个错误程序产生预期，换两套环境仍会错。模拟依赖只能说明模拟条件下的表现。

既有自测、静态检查、形式化分析和专业报告可以在适用范围内沿用。若项目要求独立取件并复验特定行为，就得落实这些条件。原始依据缺失时，明确未决的判断及其影响，不能用重跑替代缺失的依据。

## 按产品风险选择能暴露错误的测试条件 {#verify-risk-backed-design}

检验设计从**要支持的决定**开始。以老用户切换新版为例，团队先明确必须保住的结果：旧订单不能漏认、不能重复办，授权用户仍能取得正确状态。随后选能区分两种行为的条件：同一订单重试和新订单恰好同额，看似相近，预期相反。

QA / Tester（质量与测试专业）规定拟检对象、阈值、观察条件和预期来源，业务分析人员用有效规则和事实数据说明预期为何成立；Developer（开发人员）提供可运行制品与定位手段；使用者与运行专业说明实际入口与恢复条件。项目经理再协调共用环境、夹具、修复与重测窗口。这些分工直接服务于判断，不以增加评审人数代替早期专业设计。

记录检验所指的产品版本、配置、环境、独立预期、实际观察和结论范围。面对没有取得预期结果的情形，先决定下一步该做什么。

| 事实 | 可以作出的判断 | 处置 |
|---|---|---|
| 查不到原扣款记录，不能比较重试前后 | **未检验**。这项要求仍然适用 | 取得独立记录或安排可观察的试验 |
| 该入口只读，按有效范围从不发起支付 | **这项扣款检查不适用**。保留范围依据 | 另查只读约束是否落实，不能把未覆盖的支付入口也排除 |
| 同笔已支付订单重试，确认发生第二次扣款 | **不符合**。已有反证 | 限制影响、处理重复扣款并修复，保留原不利结论 |

修复后依据变更影响确定[回归范围](./practices.md#practice-17)。原约定要求完整回归时，测试者无权自行缩减。若原先没有定义受众、承诺或成功标准，先返回相应的产品定义和设计工作。再找一个人按同一错误预期重跑，仍可能得出相同的错误结论。

![旧用户切换版本时，按原始支付记录核对新旧版本。已付款订单重试不得再次扣款，另一笔同额订单仍须正常办理。未检验和不适用分别记录。](../public/verify-evidence-fit.svg)

*图　从独立的支付记录取得预期，再核对切换版本和重试后的结果。*

### 测试层级与质量保证 {#test-levels}

[ISTQB 基础级大纲](https://www.istqb.org/certifications/certified-tester-foundation-level/)区分五个测试层级。继续看上面的付款重试，各层级能回答的问题不同。

- **组件测试**查看一段识别逻辑能否区分旧请求与同额新请求。
- **组件集成测试**查看订单和付款组件交互时能否传递并保留同一请求标识。
- **系统测试**在规定的依赖条件下检验整套产品，观察回执丢失、重新登录和再次查询后的订单与扣款状态。
- **系统集成测试**检验产品与外部支付系统之间的真实约定。模拟服务可以构造超时，但外方怎样识别重试，还需在与外方约定的环境中取证。
- **验收测试**由适当的业务代表或预期用户在有代表性的条件下确认能否查明付款结果、继续办理并避免重复扣款。

团队按风险和依赖选择测试层级，同一次试验也可以支持多项判断。测试属于产品质量控制。**质量保证**关注开发与测试过程能否预防和发现缺陷。例如，查询漏了已付款的订单，除了修复查询，还要纠正只从查询结果里抽样的做法。按独立支付记录查找应有订单，才有机会发现整笔遗漏。

### 修复确认与回归的不同任务

接着看 [Build 交来的付款变更](./build.md#example-build)。假设旧程序在银行已扣款、回执却丢失时，会把重试当成新付款。开发人员修正了识别重复请求的办法。下一次测试只付了一笔钱，能说明问题解决了吗？

**先重现原来的触发条件。** 在测试环境中，等支付方记账后截住第一条回执，再从原入口重试。查扣款记录和订单状态，确认只扣了一次，订单也正确显示为已付款。若这次回执立即到达，就没有试到原来出错的那一步。Confirmation Testing（修复确认测试）查的是原缺陷是否消除，前面说的 Validation 关心的是产品能否满足使用需要。

**再试一笔本来就应该成功的付款。** 同一个人紧接着支付另一笔同额订单。若新规则只按账户和金额去重，它会防住重复扣款，也会拦住这次正当支付。Regression Testing（回归测试）要查改变有没有破坏应当保持的行为。这里沿用 [ISTQB 基础级大纲 v4.0.1 第 2.2.3 节](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=30)的区分。

质量人员据此补充容易漏掉的测试。如果项目采用了 AWS [回归结果卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)的要求，还须在接近生产的环境中，对确切的发布候选运行完整回归测试集，说明每项接受条件由什么证据覆盖。影响分析能指出还缺哪些试验，[不能自行免掉已约定的检查](./engineering.md#method-choice)。

### 首期查询的业务依据与出发决定 {#booking-verify}

**教学推演**　组织者必须在 13:30 前决定是否让大家去 A 会议室参加 14:00 的会议。产品负责代交申请和转达答复，由设施方决定把房间分给谁。演示时，开发人员替模拟的设施方点了“同意”，页面随即显示“已订妥”。这次演示只说明页面会响应这条消息。

让一名符合条件的组织者用自己的权限，从平常的入口查询。质量人员在授权范围内另查设施方的原始记录，确定页面应显示什么，再看组织者实际看到了什么、据此会怎样安排出发。13:30 查明的分配可以支持当时的判断。要断言 14:00 一定能用，还须查[查询与保留使用权的界限](./requirements.md#expressing-requirements)及此后有无有效变更。下文[技术表现、用户所得与运行准备](#basis-work-verify)说明怎样分别取得三类依据。

- 若设施方只确认收到申请，页面却报“已订妥”，已有依据判定这项行为错误。
- 若查不到设施方对这笔申请的决定，不能据演示认定已经分配，也不能认定申请遭拒。
- 假定设施方的决定一经登记便生效。在获准的测试环境中，让设施方撤销原预约 R1，并为同一时段重新分配，形成有效预约 R2。把 R1 的取消通知延迟到 R2 确认以后再送达。组织者仍应能辨认 R2，且知道碰到不确定的消息该找谁核实。

在获准的试验条件下重现这些情况，可以判断受测版本能否帮助这类用户作决定。换了房间数据来源或用户权限，原结论就有一部分需要重查。

[上一例　Build](./build.md#booking-build)　·　[下一例　Launch](./launch.md#booking-launch)

### 用同一条记录检验实现与用途 {#verify-semantics}

在[自定义状态的教学推演](../topics/prototype.md#status-delivery)中，取一条旧记录，关闭原因未知。先在目标配置下迁移，再从旧客户端改标题。质量人员用迁移前的原始记录和生效的映射规则判断原因是否仍为未知。若直接把程序新生成的统计表当作预期结果，就无法发现程序自身的错分。

随后让负责统计的人从常用入口找出本周确已完成的事项。假如存储的原因正确，报表却把所有关闭项计为完成，前一步的数据核对依旧成立，用户却无法得到可靠的统计。要追查报表口径与显示设计，不能用前一项通过抵消后一项失败。

### 库存导出的独立判据 {#verify-export-configuration-example}

沿用 [2.4 库存导出的合成例](./build.md#build-export-configuration-example)。旧意见针对实例加载甲的组合。评价乙时，要固定制品与配置、业务日期、原始出入库单、导出文件及读取它的对账系统版本。

使用已知的一项物料：入库 12 件、出库 3 件，既有对账系统按第二列和第三列读取。业务人员从独立的进出库原始记录和有效列序约定推出正确预期；质量人员取得乙组合形成的文件及真实消费端解释。若文件为物料号、3、12而消费端仍按旧列序解释，则可辨认当前受检组合违反既有义务。若系统将乙的内部配置经正式设计转换后仍按正确约定交实际文件，则配置来源依旧需要配置专业判断，但不能由此报告真实用户错账。若只用入库 5 件、出库 5 件，即使交换两列也表现相同；这是选错区分条件的样例，不是自动扩大样本就能解决的设计问题。

甲报告仍描述当时的事实。没有改变的业务规则和原始单据可继续用来推导预期。乙的输出列序与消费端解释须重新判断。日期选择、下载等意见可以在[相应前提仍成立](../topics/engineering/combination.md#eng-combination-5)时沿用；若项目规定每个发行候选都要完整回归，这项义务保持不变。

## 代办试点的四项不同决定 {#booking-cancel-verify}

继续 [C7 的受控试点](./build.md#booking-cancel-build)。以下均为教学设定。质量人员取得固定候选，在甲场地的授权条件下对照业务规则与设施方记录。先让用户确认原安排，再改期生成新安排，最后提交旧确认。正常取消、重复请求和资格不足各有自己的预期，均无法代替这组条件。这里检验的是写入保护，首期 R1 通知迟到检验的是查询结果。

假设 C7 错撤了新安排。质量人员交出可核对的候选身份、操作次序、预期和原始记录。**D4**，担任 Chief 的成员按职责接受这份[指出缺陷的报告](../topics/decisions.md#case-evidence)，组织修正。**D5**，有权接收试点成果的业务代表拒收 C7。两人的结论一致，决定的对象不同。

接着根据真实根因安排修正。D3 要求有权取消的一方核对确认对象和有效授权。若接口能办到，程序却漏了核对，应回到 Build 修正实现。若负责实施者发现现有外部接口无法支持所需核对，必须回 Design 研究合法方案；若没有相称可行方案而产品承诺需改变，就由产品负责人在 Define 处理，不得仅增加本地提示或重新运行同一错误测试。相互独立的工作、原有可用行为及其他不受影响的试点准备可以继续，关键相依工作仍受当前事实限制。

假设修正后的 C8 已在规定环境取得缺陷消除、必要回归及其他条件的证据。**D6**，业务代表仅接受甲场地的受控试点成果。C7 的不利报告继续有效，不能改写为通过；BL2 的保护义务和对乙场地、长期授权的排除仍然有效。

![D4 接受报告与 D5 拒收 C7 可以同时成立。D6 接受受控试点成果 C8，D7 仍暂缓开放。](../public/r7p-decisions.svg)

*图　每行对应一种决定。读左侧的对象、中间的权责和右侧的结果，行号不代表固定审批程序。*

**D7**，产品负责人[暂缓对外开放](../topics/decisions.md#case-opening)，等场地方确认后再议。受任的 Delegate 取得答复后组织决策准备，Chief 提供工程条件。答复本身不授予执行权限。[Launch](./launch.md#phase-launch) 取得的是受控交付的边界、现行约束和待决事项。

## 从故障原因判断回到哪一阶段 {#return-paths}

旅客办理改期时只是查看了差价，还没确认就退出了。他说原票已经不能用了。先别急着改页面。对照 [Design 选定的行为](./design.md#prototype-to-build)与 [Build 交出的调用记录](./build.md#ticket-evidence)，核验人员要查明这张票在询价前是否有效，在哪一步失效。若只有退出成功的画面，原票能否使用仍然未知。

**图解**　每行从左向右读。根据查到的原因，沿箭头找需要重做的工作。改过方案或实现后，要对受影响的行为重新验证。

- **Build**　设计要求只查价格，开发人员却把询价接到了改签接口。修正调用后，再用同一条件核对票的状态。
- **Design**　实现遵循了设计，但所选接口一询价就会注销原票。即使代码完全符合接口说明，团队仍要另找能保住原票的办法。
- **Define**　若可行方案都无法兑现承诺，团队须说明限制及受影响的人群，由有权者决定是否改变范围或停止这项服务。旧承诺在有效变更前仍须履行。

![核实原票失效后，按原因分别回到 Build 修正调用、Design 改选方案，或 Define 重议承诺。](../public/return-paths.svg)

*图　同一项异常可能来自实现、设计或产品约定，纠正工作须回到原因所在。*

负责查证的 Worker（专业工作承担者）交出证据和未决问题，Chief（团队负责人）组织各专业判断哪些结论仍有效。若 Human Owner（人类负责人）与受任于 Delegate 类岗位的个人智能体共同履行 Product Owner（产品负责人）的职责，Delegate 要查明哪些旅客会受影响，比较替代方案的代价。遇到由 Human Owner 保留的取舍，须把证据和建议交给本人决定。若已经有旅客受损，[运行方要先保护受影响的人](./operate.md#phase-operate)，不能等到下一轮决定以后才补救。

## 技术表现、用户所得与运行准备 {#basis-work-verify}

**支付中断后，客服能请旅客再付一次吗？** 测试人员重放同一笔改期请求，只查到一次扣款。试用者也确实办完了改期，拿到了有效车票。可是故障演练暴露了另一件事。支付渠道没有回传结果时，值守人员查不到该笔交易，也找不到能及时核实的人。贸然要求旅客重新付款，可能让他多付一笔钱。

![改期请求重放只扣一次，试用者也拿到了车票。值守人员却无法查清中断交易，团队因此建议暂缓开放受影响的渠道。](../public/verify-scope.svg)

*图　局部行为正确时，尚未解决的服务风险仍会限制可开放范围。*

**三条箭头共同限制开放范围。** 三类证据可以并行取得。第一笔扣款是否生效仍然未知，客服就不能请旅客直接再付一次。团队据此建议暂缓开放受影响的渠道。有权者决定是否采纳及实际开放范围，其他渠道仍按各自的证据判断。

**用户验收。** 在 Amazon Web Services（AWS）的样例中，Business Analyst（业务分析师）[组织用户验收测试](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md)（User Acceptance Testing，UAT），记录参与者、工作情境和结果。Web 产品要让使用者从自己的设备和获准入口尝试真实任务。AI 助手可以整理结果、对照接受条件、指出尚未处理的缺陷。[验收与试用签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md)由质量与测试专业（QA / Tester）和产品负责人（Product Owner）中具有相应权限的签认人依据验收结果与缺陷处置情况作出。助手提供的材料不能代替本人签认。

**生产运行准备。** 在 Production Readiness Review（生产就绪评议，PRR）中，站点可靠性工程师、发布经理和架构师核实值守安排、服务目标、观测与回退能力。就改期服务而言，团队需要演示值守人员能否在承诺时间内查到交易结果，或将问题交给有权处置的人并得到答复。[接管服务的条件](../topics/operations.md#operations-takeover)需要日常运行人员在开放前参与确认。

若故障只影响一个地区，先查能否隔离该地区，以及已有用户能否继续得到支持。要在另一区域开放，仍要把适用范围交给[作出放行决定的人](./launch.md#basis-work-launch)。轻量试用可简化材料，不会使另一地区自动获得相同的运行条件。

### 已知问题与有限开放的条件 {#release-boundary}

假设试用者能按时在页面完成任务，大批量导出却会延迟。第一批用户可以在承诺期限内逐笔取回，另一批必须把整批结果交给外部机构才算办结。相同的缺陷对两批人的影响不同。验证人员要把延迟量、受影响任务、替代入口的实际容量和截止条件一起交给决策者。只写“有变通办法”会隐去第二批人的损失。

**替代办法确实可用时，可以提出有限的开放建议。** 第一批的替代路径已经验证，服务承诺仍能满足，且具备观察、支持和及时停止的条件。由有权者明确接受哪些影响、适用到何时、谁修复、哪些信号触发暂停。

**容量未知时，先看能否限制规模。** 只用少量请求试过替代入口，未证实高峰期容量。可以限定到已证实的规模，前提是实际能限制流量。做不到就保留未决，不能靠签字补足事实。

**有些义务不能豁免。** 第二批必须在法定期限内交整批结果，现有路径做不到。即使赞助人愿意承担商业损失，也不能凭这项意见免除该义务。把第二批排除在新功能之外，还须说明现有服务如何继续履行它已承担的责任。

[固定样例](../lookup/sources.md#release-basis)把生产就绪、合规意见和已知风险接受分开，在 Launch 才汇成是否执行的决定。有条件同意须写清先决条件。若换了配置、批次扩大或临时措施到期，要看原判断依赖哪些事实，先停受影响的动作，补证、收窄或退回修正。即使具备许可，也要到[真正开放的入口](./launch.md#basis-work-launch)另查执行结果。

## 质量、业务和运行意见的适用范围

用户接受、生产运行就绪、合规判断、已知问题的风险接受和开放日期，各自有对象与有权者。一份准确解释产品为何不合格的报告，可以完全满足核验委托。受检产品却仍然不适合开放。Delegate 可以说明收窄开放影响哪些人，Chief 负责综合实际可支持的范围，谁能[批准使用](./lifecycle.md#decision)另查权源。

准备开放时，要区分[提供专业材料、签认适用和授权执行](../organization/responsibility.md#release-responsibility)。能汇集用户试用证据的成员，未必有权代表用户作接受决定。

AWS 阶段概述将上市准备材料列在发布工作下。交付项目经理（Project Manager (Delivery)）定期汇总准备状态，发布经理（Release Manager）据此跟踪部署条件。Product Sponsor（产品赞助人）综合各方意见评估上市准备程度。资料由谁汇集，不能用来判定谁有权放行。

**首批用户已经选定，服务仍可能需要推迟开放。** AWS 的[首批用户示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md)由 Product Sponsor 和 Product Owner 确认首批人群，写明扩大范围的条件和退出或回退办法。团队把适用的版本、环境、待处理的问题和拟开放日期交给 [Launch](./launch.md#phase-launch) 的负责人，由有权者根据实际部署条件决定能否执行。即使名单没有变化，共用的付款服务一旦换版，团队仍须说明[原来的意见还能支持哪些判断](./lifecycle.md#acceptance)。

## 教学推演　能区分两种实现的测试设计 {#example-verify}

计费规则要求先把一个月的用量相加，最后才把费用四舍五入到分。另一种实现会先把每笔费用四舍五入，再相加。只用整分金额测试，两者完全一样。

试着算两笔各为 0.006 元的费用。按约定，合计 0.012 元，账单应收 0.01 元。逐笔取整则各收 0.01 元，合计 0.02 元。核验人员可以直接从有效计费规则和原始用量推出预期，再查实际账单。若只能确认账单生成成功，却看不到计费明细，还不能判断其中哪些运算符合规则。两份报告若都从同一个出错的计算程序取得预期，也可能把同一个错误判为正确。

核实金额以后还要看用户能否发现和纠正差错。若约定允许用户逐项提出异议，键盘使用者能打开第一笔费用，却无法转到下一笔，可沿用[上面的判断方法](#return-paths)。设计支持键盘而实现漏了按键处理，回到 Build。设计本身只考虑鼠标，回到 Design。若连哪些人须能独立完成操作都没说清，还得回到 Define。参见[质量工程的近例](./fields.md#review-quality)与[可访问性](./fields.md#access)。[更正输入后收到旧资格答复](../topics/web.md#input-and-response)的例子说明如何分别核实提示、操作恢复与后台受理对象。

即使换一个 Agent 执行原脚本，也不能补上预期值的独立依据。[回归意见](../evolution/professional-autonomy.md#regression-duty)要说明哪些预期独立成立、哪些承诺仍然未证。

如果先让新用户试用，老用户继续用旧版，迁移风险就消失了吗？两套程序可能共用一份付款记录。进入 [Launch](./launch.md#phase-launch)，先看团队能否把影响限制在准备开放的人群之内。


## Verify 的来源与应用范围 {#basis-verify}

[按专业角色查阅 Verify 的成果与主责](../topics/roles/verify.md#roles-verify)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Verify 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/README.md) · [固定流程原表第 472–500 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472-L500) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（22 项工作产物，7 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 评估上市准备 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [开放就绪综合评估](../topics/roles/verify.md#aws-l472) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md) · [472](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472) |
| 核对视觉实现 | [UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [界面视觉质量报告](../topics/roles/verify.md#aws-l477) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md) · [477](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L477) |
| 核验防护 | [Security & Compliance](../organization/team.md#role-security-compliance)、[QA / Tester](../organization/team.md#role-qa-tester) | [安全测试报告](../topics/roles/verify.md#aws-l478) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md) · [478](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L478) |
| 验证故障承受力 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[QA / Tester](../organization/team.md#role-qa-tester) | [韧性测试结果](../topics/roles/verify.md#aws-l479) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md) · [479](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L479) |
| 演练数据迁移 | [Developer](../organization/team.md#role-developer)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [迁移手册演练结果](../topics/roles/verify.md#aws-l480) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md) · [480](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L480) |
| 判断功能是否就绪 | [QA / Tester](../organization/team.md#role-qa-tester)、[Security & Compliance](../organization/team.md#role-security-compliance) | [功能就绪评估](../topics/roles/verify.md#aws-l482) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md) · [482](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L482) |
| 核验负载表现 | [QA / Tester](../organization/team.md#role-qa-tester)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Architect](../organization/team.md#role-architect) | [性能测试报告](../topics/roles/verify.md#aws-l485) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md) · [485](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L485) |
| 核查可访问性 | [QA / Tester](../organization/team.md#role-qa-tester)、[UI/UX Designer](../organization/team.md#role-ui-ux-designer) | [无障碍审查报告](../topics/roles/verify.md#aws-l486) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md) · [486](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L486) |
| 检查既有行为 | [QA / Tester](../organization/team.md#role-qa-tester) | [回归测试结果](../topics/roles/verify.md#aws-l487) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md) · [487](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L487) |
| 核查预发布部署 | [Release Manager](../organization/team.md#role-release-manager)、[QA / Tester](../organization/team.md#role-qa-tester) | [经确认的预发布环境](../topics/roles/verify.md#aws-l488) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md) · [488](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L488) |
| 排除部署阻碍 | [Release Manager](../organization/team.md#role-release-manager) | [稳定的构建部署流水线](../topics/roles/verify.md#aws-l489) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md) · [489](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L489) |
| 核对说明与实物 | [Technical Writer](../organization/team.md#role-technical-writer)、[QA / Tester](../organization/team.md#role-qa-tester) | [实测核对过的文档](../topics/roles/verify.md#aws-l490) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md) · [490](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L490) |
| 组织用户验收 | [Business Analyst](../organization/team.md#role-business-analyst) | [用户验收组织与结果](../topics/roles/verify.md#aws-l491) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md) · [491](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L491) |
| 招募并支持试用者 | [Customer Support / Success](../organization/team.md#role-customer-support)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [已招募的用户验收群体](../topics/roles/verify.md#aws-l492) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md) · [492](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L492) |
| 分流验收缺陷 | [QA / Tester](../organization/team.md#role-qa-tester)、[Developer](../organization/team.md#role-developer) | [已分类处置的用户验收缺陷](../topics/roles/verify.md#aws-l493) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md) · [493](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L493) |
| 确认收益能否测量 | [Business Analyst](../organization/team.md#role-business-analyst) | [收益衡量就绪报告](../topics/roles/verify.md#aws-l494) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md) · [494](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L494) |
| 确认指标事件真实发出 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer) | [经验证的关键指标遥测](../topics/roles/verify.md#aws-l495) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md) · [495](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L495) |
| 在验证环境查架构 | [Architect](../organization/team.md#role-architect) | [架构验证报告](../topics/roles/verify.md#aws-l496) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md) · [496](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L496) |
| 重估架构风险 | [Architect](../organization/team.md#role-architect) | [架构风险报告](../topics/roles/verify.md#aws-l497) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md) · [497](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L497) |
| 协调验证活动 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [验证执行计划](../topics/roles/verify.md#aws-l498) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md) · [498](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L498) |
| 定期汇总上市准备情况 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [开放准备进展材料](../topics/roles/verify.md#aws-l499) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md) · [499](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L499) |
| 跟踪缺陷决定 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [缺陷状态与处置安排](../topics/roles/verify.md#aws-l500) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md) · [500](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L500) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 批准首批开放范围 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [首批开放人群获批](../topics/roles/verify.md#aws-l473) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md) · [473](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L473) |
| 确定开放时间 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Release Manager](../organization/team.md#role-release-manager) | [开放日期承诺](../topics/roles/verify.md#aws-l474) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md) · [474](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L474) |
| 决定是否接受余险 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Security & Compliance](../organization/team.md#role-security-compliance) | [已知问题与风险接受决定](../topics/roles/verify.md#aws-l475) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md) · [475](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L475) |
| 预先沟通外部相关方 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [面向市场和分析师的预先说明](../topics/roles/verify.md#aws-l476) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md) · [476](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L476) |
| 审议生产准备 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Release Manager](../organization/team.md#role-release-manager)、[Architect](../organization/team.md#role-architect) | [生产就绪签认](../topics/roles/verify.md#aws-l481) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md) · [481](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L481) |
| 决定合规放行或暂缓 | [Security & Compliance](../organization/team.md#role-security-compliance) | [合规放行或暂缓决定](../topics/roles/verify.md#aws-l483) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md) · [483](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L483) |
| 确认用户验收或试用结论 | [QA / Tester](../organization/team.md#role-qa-tester)、[Product Owner](../organization/team.md#role-product-owner) | [用户验收或试用签认](../topics/roles/verify.md#aws-l484) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md) · [484](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L484) |

</details>

前一阶段　[Build　交付可用增量](./build.md#phase-build)　·　接着读　[Launch　开放服务与初期稳定](./launch.md#phase-launch)

<details>
<summary>用Presentation回看验证依据与放行取舍</summary>

[Presentation 88 · 规格符合性和真实可用性要分别确认](../presentations/team-development/index.md#slide-50)

[Presentation 87 · 修复确认和回归判断各有任务](../presentations/team-development/index.md#slide-49)

[Presentation 86 · 用独立的业务记录确定预期结果](../presentations/team-development/index.md#slide-48)

[Presentation 91 · Launch　许可、部署与用户访问](../presentations/team-development/index.md#slide-52)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
