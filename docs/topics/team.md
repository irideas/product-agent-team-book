# 团队组织与任职 {#topic-team}

产品负责人把预约服务的首期建设交给一支团队。首期项目结束后，谁负责改进服务？架构师离任时，谁能接续他的工作，又由谁决定可以向用户开放？

下面用同一项会议预约服务作教学推演。我们从产品和项目的范围出发，依次说明团队承担的责任、成员任职的条件、负责人授予的权限，以及实际工作留下的结果。本专题探索一种由产品负责人（Product Owner）与产品智能体团队（Product Agent Team）协作的组织方式。文中的数量限制适用于这个例子所取的组织方式，其他团队可依据自己的治理条件作不同安排。

## 产品归属和开发责任 {#team-scope}

先区分这项服务涉及的三个对象。

- **产品（Product）** 持续为用户提供价值。
- **项目（Project）** 为取得特定成果组织临时工作，有明确的投入与结束条件。
- **团队（Team）** 是承担专业成果责任、持续组织成员履责的组织。

三者可以在不同时间成立，也可以分别结束。

设想一家机构希望减少会议室重复占用。实际负责的人（Human Owner）H 先授权调查现行协调方式，尚无正式决定建设产品，也无需先设一个产品研发团队。研究可以得出不值得进一步投入的结论。若决定经营会议预约服务，就有了明确的产品 P；随后可确定首期建设 Project J 的范围、资源及结束条件，再组织 Product Agent Team T 承担该范围。既有专业团队也可先于 J 存在，再承担 P 的开发责任；三者可以同日决定，但没有固定的成立顺序。Team 是否实际能够开展工作，另取决于专业能力与工作环境。

首次建设结束后，P 仍在经营。如果 T 已接受持续开发责任，它可以继续改进 P，而不为每一个改动另设 Project。例如已运行的服务具有月报 CSV 导出功能，用户希望选择按 UTC+08:00 的当地自然月导出，同时保留旧默认规则。若已有产品团队的承担范围和资源足以覆盖这项改变，可以形成直接面向 P 的工作项（Work Issue），毋须再成立一个 Project。

![首期项目 J 和团队 T 都围绕产品 P。团队承接首期建设，另行承担持续开发。预约规则属于项目，月报变更直接属于产品。](../public/team-scope.svg)

图 1　项目结束后，团队能否继续开发产品，取决于虚线所示的持续责任是否生效。发布产品另需授权。

在本例的范围内，三种对象的稳定身份各自独立。

| 对象 | 属性 |
| --- | --- |
| Product | name: String [1] |
| Project（产品研发项目） | name: String [1]；product: `Ref<Product>` [1] |
| Team（本节的产品团队） | name: String [1]；product: `Ref<Product>` [1] |

名称用于显示，同名对象仍可分别指认。下文 `Ref<T>` 表示对 T 类型对象的引用。`Actor` 引用实际行事的人或智能体，沿用其原有身份。

`URI` 标识资源。表中 `ContentLocation` 表示[固定内容的位置](./workspace.md#governance-use)，须能定位确定版本，必要时还要指明条款。会随修订变化的网址只能提供导航。

`DateTime` 表示日期与时间。`[1]` 表示恰好一个，`[0..1]` 表示至多一个，`[0..*]` 表示零个或多个，`[1..*]` 表示至少一个。

Product 可先没有 Team 或 Project。本例不规定一款产品应由几支团队承担，也不规定跨产品项目和独立研究项目的归属。这里的 `Team.product` 仅适用于围绕一项产品设立的团队。归属关系不自动授予开发或发布权。实际承担应依据已经明确的范围、生效条件及决定，并在其期间持续成立。

**团队承担的范围。** 在上面的例子中，T 与首期项目 J 的承担关系到期后，团队能否接手月报变更，要查 T 对产品 P 的持续责任是否仍然有效、是否涵盖月报。仅凭团队归属或旧工作项的负责人都无法判断。

| 关系 | 范围与效力 |
| --- | --- |
| 团队承担 | team: `Ref<Team>` [1]、scope: `Ref<Product\|Project>` [1]、responsibility: ContentLocation [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] |

每次承担都要能查到职责条款和生效依据。围绕单一产品设立的团队承担项目工作时，项目所属产品须与团队所属产品一致。同一范围内可以有不同团队分工，各自按实际职责和期间承担。

具体工作项的直接范围在 Product、Project、固定调查依据三者中择一。直接归属 J 的工作通过 J 得到 P，无需另存一个可能相互矛盾的产品引用。

**一款产品可以由多支团队开发。** 在会议预约服务中，预约业务团队对用户取消预约的完整结果负责，房间资源团队提供房间状态和接口支持。两队都可以跨越多个项目持续工作。双方要约定释放房间的时点、接口异常时保留的状态及谁负责恢复。影响产品目标的分歧交有权者决定。提供接口支持的一方只承接已约定的责任。

**共享能力也可以服务多款产品。** 同一位产品负责人可以为预约和访客登记分别作出委任，由同一个代理人岗位（Delegate）承担两项产品工作。两份委任各有范围。两个产品可以共用一支维护框架、组件和运行设施的工程团队。共享团队对承诺的服务和维护结果负责，产品团队各自判断采用条件，并向自己的用户履责。共同改变涉及两款产品时，还要分别明确整体协调人、每一方承担的工作及改变原有承诺的权限。

## 专业角色、岗位与任职 {#team-posts}

- **Role（角色）** 描述某一专业领域的职责、活动和成果。不同团队可以采用同一版架构师（Architect）或测试人员（QA / Tester）的专业定义。
- **Post（岗位）** 是相对稳定的承责位置。岗位可以暂时空缺，更换任职者后仍是同一个岗位。本书用同一种岗位定义说明产品负责人一侧的 Delegate 和团队内部的 Chief、Worker。
- **岗位类别（PostCategory）** 规定同类岗位共同承担的组织职责和可行使的职权。每个具体岗位只属一个类别，可以按需配置多种专业角色。
- **任职关系（Post Holding）** 指明谁在什么期间依据什么安排担任具体岗位。任职生效后，任职者就在适用范围内承担岗位已有的权责。

![智能体 A 和 B 在团队 T 分别担任 Chief 岗 C 和 Worker 岗 W。两个岗位引用同一版 Architect 定义，承担不同的组织责任。](../public/team-roles.svg)

图 2　C 与 W 引用同一版架构师职责。两名任职者可以作出专业判断，承担的组织责任取决于各自任职的岗位。

| 对象或关系 | 定义项与类型 | 关系约束 |
| --- | --- | --- |
| Team | name: String [1]；product: `Ref<Product>` [1] | 当前单 Chief 模式有 1 个 Chief Post、0..* Worker Post |
| Post | name: String [1]、category: `Delegate \| Chief \| Worker` [1]、belongsTo: `Ref<Person\|Organization>` [1]、role: `Ref<Role>` [0..*] | Chief 和 Worker 归属实际团队 T（Team 是一种 Organization）。Delegate 归属负责人侧的个人或实际组织，如本例的 H |
| Role | name: String [1]、definition: ContentLocation [1] | 专业目录独立维护。岗位引用确切的角色定义版本，采用范围由项目或产品确定 |
| Post Holding | holder: `Ref<Person\|Agent>` [1]、post: `Ref<Post>` [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] | 沿用人或智能体的已有身份。一个主体可兼岗，一个岗位可先后换任或按适用规则由多人共同担任 |

这里的 `belongsTo` 只说明岗位设在哪一侧、由谁保留。例如 H 可以长期保留代理人岗位 D，分别确定 D 承担哪款产品的哪些工作。个人协作中直接记 D 归属 H，无需为此虚设组织。有实际组织时，团队或机构的岗位归属可以对应 W3C ORG 的 `postIn`。个人保留岗位是本书的扩展。参见[模型对象清单中的岗位与任职](../lookup/models.md#model-post)。

**Member（成员）** 指人或智能体以某个组织成员的身份参与工作。例如 A 在团队 T 中是成员，仍沿用它原有的智能体身份。A 担任的岗位是 C。若 A 还参与另一组织，两边的成员关系和任职要分别说明。

[W3C 组织本体（ORG）](https://www.w3.org/TR/vocab-org/)的 **Membership（成员关系）** 是主体相对于组织和 Role 的成员关系，并不直接表达 Post 任职。在实际组织中，沿任职关系 `holds` 和岗位所属组织 `postIn` 可以得到主体与组织的 `memberOf` 关系。岗位的专业角色引用明确映射为 org:role 时，可进一步得到相应 Membership。仅有角色参考资料的链接，不能据之赋予成员该角色。同一成员兼任两个相同 Role 的 Post 时，仅凭成员关系仍不能确定每一份任职安排。有关 holds/heldBy 的原规范表述已由官方 [Errata 第一项](https://www.w3.org/2001/sw/wiki/Org_Errata) 澄清，Post 不因是岗位就自动是 Organization；ORG 并未规定两者互斥，实际应用可有理由同时赋两种类型。任职依据、实际生效及结束时刻是业务关系事实；Membership 的 memberDuring 不能作为 Post 任期字段。

### 同一专业角色在不同类别岗位中的使用

下面比较三类岗位的组织权责。代理人岗位 D 属于 H 一侧，承担产品工作。团队 T 中，智能体 A 担任 Chief 岗位 C，智能体 B 担任 Worker 岗位 W。两岗都配置了同一版 Architect，A 和 B 具备同样的相关专业胜任条件。

| 岗位类别 | 有效任职后承担的共同职责与职权 | 另外需要的条件或权源 |
| --- | --- | --- |
| Delegate（代理人） | 在委任范围内澄清意图、组织产品研究和方案比较，有权协调已交办的工作、追踪产品结果并向负责人提出取舍建议和异议 | 代表负责人作出产品决定、改变承诺或下授权限，各须相应依据。多人共同任职时按分工行使职权 |
| Chief | 对 T 已承接的整体成果负责；处理依赖、能力缺口与相互冲突的方案，有权在 T 内安排和调整工作主责岗位及接续 | 超出已确定范围的新承诺、产品默认规则改变、公开发布需相应权源；承担架构活动需适用专业配置与胜任条件 |
| Worker | 按承担范围形成专业结果，选择合宜方法、提出专业判断与异议；可按专门授权协调有关工作 | 调整他岗主责需另外明确授权；具体专业决定权受能力、实际独立性及专业规则限制 |

A 和 B 都可以提出架构方案。出现跨岗位依赖时，A 可依 Chief 的既有职权安排主责和接续，常态内部安排无需逐次重新请示。B 可以指出方案的技术缺陷，提出异议和替代方案。架构决定、独立质量判断、风险接受和产品开放分别依据相应的专业要求和授权。

在这里采用的单 Chief 安排中，C 同一时点至多一位有效任职者。C 可以空缺。若 T 已经接下工作，则须及时落实统筹和接续条件。即使不兼任某项专业工作，Chief 仍需具备组织协作的能力。Worker 岗位要实际承担专业工作，也须先配置相应职责并选任胜任的成员。

Chief 岗位可以配置 QA / Tester，Worker 岗位也可以配置 Architect，也可在适当条件下由同一成员兼任多项专业工作。若 T 仅有 A 一人担任 Chief，Team 的整体结果责任仍然成立。专业独立判断需要不同的实际活动主体或满足相应专业制度的独立性条件，同一成员兼任两个岗位，仍然只有一个实际判断主体。AWS 原始 Role 中 Product Owner、Product Sponsor 的专业活动与实际治理决定也须区分。本书的 Product Owner 包含产品负责人职责及其组织承载，不因 Team 内某成员具有原始同名角色参照而转移。

专业目录选用 AWS AI-PDLC 十四角色与阶段成果为参照，并结合 SFIA 9、架构描述、测试等真实专业知识。Role.definition 的用途是确切读取适用目录定义；项目实际采用某版本后，不得因外部网页变化默默改变依据。Plan 需要从产品范围、架构和风险识别实际技能缺口、配置适当岗位和可胜任成员；技能目录代码和责任等级不等同岗位类别或自治等级。参见[十四个专业角色与阶段成果](./roles.md#role-matrix)和[通用工程体系](./engineering.md#topic-engineering)。

## 产品负责人的委任与授权 {#team-mandate}

产品负责人确定产品价值、方向和边界，持续作出取舍并组织各方合作。H 可以直接与担任 Chief 的 A 协作，此时无须设立代理人岗位。H 也可以与 Personal Agent 共同履责，把产品 P 的部分持续工作委任给代理人岗位 D。H 仍承担原有产品责任，T 对已承接的专业成果负责。

以月报兼容变更 w2 为例，假定 T 已承担 P 的持续开发，改动也在已知资源约束之内。具体分工如下。

1. **持续委任（Mandate）**　H 委任 D 研究 P 的真实需要、组织方案比较并跟进实施。D 归属 H 这一事实本身没有指定产品或委任范围。
2. **任职关系（Post Holding）**　两名智能体 D1、D2 共同担任 D。D1 协调产品选择，D2 调查原有 CSV 格式和数据使用情况。两者各有任职期间和分工。
3. **业务授权（Authorization）**　H 另明确允许 D1 在不改变旧默认规则、字段约定和既有投入的范围内确认 w2 的需求取舍，与 A 商定接手条件。D2 可以提出建议。共同任职并未赋予 D2 同样的决定权。
4. **实际代表行为**　假定 D1 已在授权内确定新增当地自然月选项，并代表 H 向 A 说明决定。作出选择、向团队传达、团队实际接下工作，各有可以核实的事实。如果 D1 仅转述 H 已作的决定，决定者仍是 H。

![代理人岗位 D 归属 H。D1 和 D2 共同任职，只有 D1 获得本次决定权。D1 代表 H 向担任 Chief 的 A 表达决定。](../public/team-mandate.svg)

图 3　实线说明岗位归属、委任、任职及授权。虚线记录 D1 代表 H 行事的事实，授权须另查依据。若 D1 只转达 H 的决定，决定人仍是 H。A 代表团队接收这项决定。

| 业务关系 | 必需表示的类型及信息 |
| --- | --- |
| 产品负责关系（本例） | principal: `Ref<Person>` [1]、product: `Ref<Product>` [1]、responsibility: ContentLocation [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] |
| Mandate | principal: `Ref<Person>` [1]、delegatePost: `Ref<Post>` [1]，类别限 Delegate、product: `Ref<Product>` [1]、responsibility: ContentLocation [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] |
| Post Holding（D1 与 D2） | 沿用[任职关系](#team-posts)的定义。D1 和 D2 各有一条实际任职关系，均指向 D |
| Authorization | grantor: `Ref<Person\|Agent>` [1]、grantee: `Ref<Person\|Agent\|Post>` [1]、scope: `Ref<Product\|Project\|Work Issue>` [1]、conditions: ContentLocation [1]（允许的行为及适用约束）、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] |

`basis` 指向作出安排的有效决定或适用制度的具体条款。`responsibility` 则指出承担哪些职责。委任、任职与授权可以写在同一份决定中，分别指明范围、保留事项和生效期间。能否行权，取决于当时的有效条件。若需分别追踪变更、撤销或接续，可以直接引用其中相应的条款。

本例以 H 为委任人。若岗位设在实际机构中，还须辨明谁有权代表该机构作出委任或授权，以及权力从何而来。机构名称无法代替实际行动者。本例未规定智能体可独立成为产品责任主体或委任人。

**授权给谁。** H 在本例中授权给 D1 本人。同一人换岗后能否继续行权，取决于该项授权是否限定了任职条件。授权也可以指向一个具体岗位。Delegate、Chief 和 Worker 岗位都可以在权源允许的范围内获得业务授权。行权时须核对岗位的类别与归属、当时的任职及分工、授权范围与期限。

例如，A 在 C 岗位上安排 T 已承接的工作，行使的是团队采用的 Chief 类别规则赋予任职者的常态职权。若 A 还要改变产品承诺或对外开放服务，须另有适用的授权。能否执行相应操作，还取决于环境许可。

### 换任与共同履责 {#team-succession}

D1 离任后，授予 D1 本人的权力不会转给 D2。若 H 原先明确授权给稳定的岗位 D，继任者符合原授权规定的任职、分工和适用条件时，可以按该项仍然有效的授权接续。需要共同决定时，按已有规则辨认哪些人的意见必须同时具备。未规定共同决定方式时，不能由参与人数推断表决规则。已生效的决定在其适用范围内继续有效，未决事项仍须由有权者处理。

### 行权、下授与派工 {#team-delegation}

假设 H 另行授权 D1 确定首批试用范围。D1 可以请担任 Chief 的 A 组织专业判断。若要把决定权也授给 A，D1 还须找到允许下授的授权条款或适用的组织规则。新的授权只能覆盖获准下授的对象、行为和期限，原有的限制仍然适用。A 另有独立权源时，按该权源判断。团队内部安排谁实施开放，不改变产品决定权。

**访问凭据。** 部署服务可以凭令牌识别调用者并准许技术操作，执行者仍要依据产品决定确认实际开放范围。反过来，产品负责人同意开放，也不能代替部署环境要求的访问控制。[RFC 8693](https://www.rfc-editor.org/rfc/rfc8693.html#section-1.1) 讨论令牌交换中的代表与模拟身份。确定业务上的授权关系，还须追溯授权依据，并在执行记录中辨明实际行动者和结果。

**实际代表谁。** [W3C PROV-DM 的代表关系](https://www.w3.org/TR/prov-dm/#term-delegation) `actedOnBehalfOf` 连接两个主体，并可限定适用的实际活动。本例中，D1 代表 H 向 A 表达决定。若把这次表达记作活动 F，F 的执行者（`performer`）是 D1，代表关系从 D1 指向 H，F 限定该关系适用的场合。只有发送记录时，可查明发送账户和内容，未必能辨认实际行动者。核实代表关系仍需相应依据，判断权限还要查当时有效的授权。

## 工作项、专业活动与执行记录 {#team-activity}

承担产品开发工作，意味着对明确范围内的专业工作和结果负责。读者可以从三个层次追踪履责情况。

- **工作项（Work Issue）** 记录需要独立追踪和持续履责的工作。
- **专业活动（Activity）** 在这里指成员实际开展的一次专业工作。九阶段索引只说明这类工作通常如何开展、需要取得什么结果。
- **工具执行记录** 说明服务怎样运行。

一次活动可能涉及多次工具执行，工作项也可能跨越多次活动。

![两项实现分别留下候选 B 和 B2，评价人员依据适用规格对两者及其组合得出专业结论。有权者结合实际开放条件与风险作决定。](../public/team-result.svg)

图 4　虚线表示活动中断后的接续。专业评价给出符合性结论，开放决定还取决于授权、适用范围和现场风险。

| 本节对象 | 核心表示 |
| --- | --- |
| Work Issue | name: String [1]；scope: `Ref<Product\|Project>` 或固定调查依据 ContentLocation [0..1]，三者择一；正式承接后 scope [1]，conditions: ContentLocation [1..*]（需求表达、调查问题或处置条件） |
| 当前责任承担 | responsible: `Ref<Team\|Person\|Agent>` [0..1]；正式承接后相对于有效范围 [1]；mainPost: `Ref<Post>` [0..1]，仅在团队承担时使用，须为该团队的 Chief 或 Worker 岗位、supportedBy: `Ref<Team>` [0..*]；effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: ContentLocation [1] |
| 实际 Activity（事实已知时） | performer: `Ref<Person\|Agent>` [1..*]；definition: ContentLocation [0..1]；work: `Ref<Work Issue>` [0..*]；started: DateTime [1]、ended: DateTime [0..1]；used: ContentLocation [0..*]、generated: ContentLocation [0..*]；environment: 实际环境标识或原生定位 [0..*]；executions: 原生执行记录定位 [0..*] |

尚未整理成具体工作的问题或建议，先留在来源记录或候选讨论中。形成可独立追踪的工作项时，至少要有一项明确的结果条件。调查任务可以把要回答的问题写成结果条件。工作项可以暂未承接，范围、负责者和开工条件仍待落实。正式承接后，必须明确适用范围及实际承担者。工作环境或依赖未就绪时，已承接的工作仍可能无法开始。

同一有效范围内，工作项可以由团队主责，也可以由人或智能体直接主责。团队承接时，主责岗位 `mainPost` 只能从该团队内部选取。即使 D1 代表 H 发出了安排，D 也不能因此成为 T 的内部主责岗位。若 D2 直接承担一项需单独跟进的调查，就记录 D2 及其承担依据。多位成员共同协作，仅在需要独立管理专业结果、依赖和接续时才分解工作项。

一次 Activity 可以为多个工作项提供结果，也可在任何独立工作项形成前发生。只有当实际活动和原生服务执行的边界完全相同时，才可以复用原生执行标识。同一次工具执行可能支撑几项活动，单凭执行记录不能确定实际工作范围。参与者或时间未知时，保留事实缺口。

例如，仓库、commit、路径和条款位置可以确定具体规格。取到文件只说明文件可用。若要追查实现与要求为何偏离，还要根据[实现记录或测试依据](./prototype.md#design-use)，分别指出开发人员采用的业务规则和测试人员据以判断的条款。仅凭最终行为恰好符合要求，无法反推当时用过哪条规格。

[W3C PROV-DM 对活动的定义](https://www.w3.org/TR/prov-dm/#concept-activity)强调活动在一段时间内发生。这里借用这一点区分实际发生的工作和描述做法的专业知识。

**预约规则的接续。** T 承接项目 J 的预约规则工作 w1，C 负责统筹。需要分别跟踪的并发约束 w1a 和取消后释放名额 w1b 各有自己的结果条件。T 指定 W 主责 w1a。实现活动 A1 随本次工具执行中断而结束，尚未达到的要求仍然有效。若 W 换任，任职关系和实际参与者随之改变，w1a 与 W 仍保留原有身份。

接手者依据适用的规格与设计 S、已保存的改动和未完成条件，在活动 A2 中继续实现并形成候选 B（图 4 中的 B 指制品）。若原工作树丢失，应先辨认尚未保存的改动。即使会话可以恢复，这些改动仍可能无法取得。另一项活动 A3 为 w1b 形成候选 B2。

专业评价 Q 依据 S 检验 B、B2 及其组合，形成专业结论 R。两个局部结果分别达标，仍须确认并发情况下取消操作是否释放了正确的名额。有权者结合 R、风险和现场条件决定是否开放。实际部署、用户能否使用和产品带来的价值，还要分别取得依据。

在团队内部，可以为工作项指定、调整或解除主责岗位。担任 Chief 的成员在团队已承接的范围内可以组织相应变化，担任 Worker 的成员在没有独立授权时不能单凭类别办理同类组织安排。解除内部主责不消除 Team 已承接的整体责任。这三种操作只改变团队内部的分工。业务决定、技术操作和对外承诺各有自己的适用条件。

服务的执行记录保留原生身份和状态。中断后如何判断原工作还有哪些结果未取得，见[服务执行与未完工作](./work-management.md#execution-and-work)。

## 产品开发各阶段的责任与条件 {#team-phases}

沿[产品开发生命周期（PDLC）](../development/index.md#cycle-stages)看，工作依据和责任都随阶段变化。Discover 可以先于正式 Product 和团队；Define 明确用户价值、产品范围、治理决定与有效要求；Design 形成适用专业方案；Plan 根据方案及风险设计真正的岗位、能力、授权和工作环境；Build 与 Verify 中通过有效专业条件组织实施、相互依赖和结果判断；Launch 需要有权开放及实际服务状态；Operate 与 Iterate 以长期产品责任、实际运行效果及持续改进为基础。Role、Team、Product Owner 及 Work Issue 等关系贯穿各阶段。工程体系和信息治理提供可复用的规范、固定的实际采用范围、制品和规格的来源及持续工作条件；运行结果并非由组织模型、工作关闭或仓库事件推出。

[组织章](../organization/team.md#posts)进一步讨论任职与独立判断，[产品责任与委任](./owner.md#topic-owner)说明产品取舍如何进入专业设计。上述局部关系足以解释同一产品的初次建设和持续改进、有效职责与专业结果、岗位更换与工作接续。共同负责人之间的分工、机构委任和任免的权源、多人代理的共同决定规则，多名 Chief 的职责划分、独立跨产品项目及需要独立专业决定的情形仍需各自依据组织和产品治理条件明确，不能从这些示例的数量约束推出。

## 专业参照与适用范围 {#team-references}

[Backstage 的技术资产归属关系](https://backstage.io/docs/features/software-catalog/well-known-relations/#ownedby-and-ownerof)用于查找维护者，目录中的归属记录不授予运行权限。[John Lewis 的共享平台实践](https://cloud.google.com/blog/products/application-development/simplifying-platform-engineering-at-john-lewis-part-two)展示了平台团队如何简化部署配置，同时让各产品团队继续构建和运行自己的应用。

- **组织和实际活动**　[ORG Recommendation](https://www.w3.org/TR/vocab-org/)定义组织、成员关系、岗位和角色。[PROV-DM](https://www.w3.org/TR/prov-dm/)描述活动、参与者以及使用和生成的结果。三类岗位的划分、个人保留代理人岗位的安排、任职依据、有效期与具体授权由本书结合业务需要说明。
- **产品与项目**　[Scrum Guide 2020](https://scrumguides.org/scrum-guide.html)为产品责任提供参照，[PMI Project](https://www.pmi.org/about/what-is-a-project)解释项目的临时性。负责人一侧的代理人岗位与共同履责安排由本书提出。
- **专业工作与能力**　[AWS AI-PDLC 固定角色源 55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/README.md)用于追溯专业活动和成果，[SFIA 9](https://sfia-online.org/en/sfia-9/about-sfia)、[ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) 和 [IIBA Business Analysis Standard](https://www.iiba.org/knowledgehub/the-business-analysis-standard/)分别提供能力、测试和业务分析的专业参照。[GitLab Tech Lead](https://handbook.gitlab.com/handbook/engineering/careers/ic-leadership/tech-lead/)展示技术领导职责的一种实践。单 Chief 是这里选取的组织安排。
- **工作记录与工具执行**　[GitHub Issues REST](https://docs.github.com/en/rest/issues/issues)、[Codex App Server](https://developers.openai.com/codex/app-server) 和 [A2A Task lifecycle](https://a2a-protocol.org/v1.0.1/topics/life-of-a-task/)分别说明工作项、执行过程和任务状态的具体表达。产品团队仍须明确实际承担者、依据和结果。
