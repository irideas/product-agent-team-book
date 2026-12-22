# 团队组织与任职 {#topic-team}

产品负责人把预约服务的首期建设交给一支团队。首期项目结束后，谁负责改进服务？架构师离任时，谁能接续他的工作，又由谁决定可以向用户开放？

下面用同一项会议预约服务作教学推演。我们从产品和项目的范围出发，依次说明团队承担的责任、成员任职的条件、负责人授予的权限，以及实际工作留下的结果。本专题探索一种由产品负责人（Product Owner）与产品智能体团队（Product Agent Team）协作的组织方式。文中的数量限制适用于这个例子所取的组织方式，其他团队可依据自己的治理条件作不同安排。

## 产品归属和开发责任 {#team-scope}

先区分这项服务涉及的三个对象。

- **产品（Product）** 持续为用户提供价值。
- **项目（Project）** 为取得特定成果组织临时工作，有明确的投入与结束条件。
- **团队（Team）** 是承担专业成果责任、持续组织成员履责的组织。

三者可以在不同时间成立，也可以分别结束。

设想一家机构希望减少会议室重复占用。实际负责的人（Human Owner）先授权调查现行协调方式，尚无正式决定建设产品，也无需先设一个产品研发团队。研究可以得出不值得进一步投入的结论。若决定经营会议预约服务，就有了明确的产品 P；随后可确定首期建设 Project J 的范围、资源及结束条件，再组织 Product Agent Team T 承担该范围。既有专业团队也可先于 J 存在，再承担 P 的开发责任；三者可以同日决定，但没有固定的成立顺序。Team 是否实际能够开展工作，另取决于专业能力与工作环境。

首次建设结束后，P 仍在经营。如果 T 已接受持续开发责任，它可以继续改进 P，而不为每一个改动另设 Project。例如已运行的服务具有月报 CSV 导出功能，用户希望选择按 UTC+08:00 的当地自然月导出，同时保留旧默认规则。若已有产品团队的承担范围和资源足以覆盖这项改变，可以形成直接面向 P 的工作项（Work Issue），毋须再成立一个 Project。

![首期项目 J 和团队 T 都围绕产品 P。团队承接首期建设，另行承担持续开发。预约规则属于项目，月报变更直接属于产品。](../public/team-scope.svg)

图 1　项目结束后，团队能否继续开发产品，取决于虚线所示的持续责任是否生效。发布产品另需授权。

在本例的范围内，三种对象的稳定身份各自独立。

| 对象 | 属性 |
| --- | --- |
| Product | name: String [1] |
| Project（产品研发项目） | name: String [1]；product: `Ref<Product>` [1] |
| Team（本节的产品团队） | name: String [1]；product: `Ref<Product>` [1] |

名称用于显示，同名对象仍可分别指认。下文 `Ref<T>` 表示对 T 类型对象的引用，`URI` 标明可定位的依据，`DateTime` 表示日期与时间。`[1]` 表示恰好一个，`[0..1]` 表示至多一个，`[0..*]` 表示零个或多个，`[1..*]` 表示至少一个。Product 可先没有 Team 或 Project。本例不规定一款产品应由几支团队承担，也不规定跨产品项目和独立研究项目的归属。这里的 `Team.product` 仅适用于围绕一项产品设立的团队。归属关系不自动授予开发或发布权。实际承担应依据已经明确的范围、生效条件及决定，并在其期间持续成立。已承接工作的直接范围在 Product、Project、固定调查依据三者中择一。直接归属 J 的工作通过 J 得到 P，无需另存一个可能相互矛盾的产品引用。

**一款产品可以由多支团队开发。** 在会议预约服务中，预约业务团队对用户取消预约的完整结果负责，房间资源团队提供房间状态和接口支持。两队都可以跨越多个项目持续工作。双方要约定释放房间的时点、接口异常时保留的状态及谁负责恢复。影响产品目标的分歧交有权者决定。提供接口支持的一方只承接已约定的责任。

**共享能力也可以服务多款产品。** 同一位产品负责人可以分别委任同一位 Delegate 协助预约和访客登记，两份委任各有范围。两个产品可以共用一支维护框架、组件和运行设施的工程团队。共享团队对承诺的服务和维护结果负责，产品团队各自判断采用条件，并向自己的用户履责。共同改变涉及两款产品时，还要分别明确整体协调人、每一方承担的工作及改变原有承诺的权限。

## 专业角色、岗位与任职 {#team-posts}

- **Role（角色）** 描述某一专业领域的职责、活动和成果。不同团队可以采用同一版架构师（Architect）或测试人员（QA / Tester）的专业定义。
- **Post（岗位）** 是特定组织保留的承责位置。岗位可以暂时空缺，更换任职者后仍是同一个岗位。

![智能体 A 和 B 在团队 T 分别担任 Chief 岗 C 和 Worker 岗 W。两个岗位引用同一版 Architect 定义，承担不同的组织责任。](../public/team-roles.svg)

图 2　C 与 W 引用同一版架构师职责。两人可以作出专业判断，承担的组织责任取决于各自任职的岗位。

| 本节对象 | 定义项与类型 | 关系约束 |
| --- | --- | --- |
| Team | name: String [1]；product: `Ref<Product>` [1] | 当前单 Chief 模式有 1 个 Chief Post、0..* Worker Post |
| Post（团队内） | name: String [1]；postIn: `Ref<Team>` [1]；category: Chief \| Worker [1]；role: `Ref<Role>` [0..*] | Post 与 Role 的引用不是任职 |
| Role | name: String [1]；definition: URI [1] | 独立目录；由项目明确采用的定义版本 |
| 实际 Person / Agent | 已存在主体身份 | holds / heldBy 可多对多；每条实际任职由 holder: `Ref<Person\|Agent>` [1]、post: `Ref<Post>` [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1] 表达 |

岗位类别规定共通的组织职责与职权，专业角色说明该岗位承担哪些专业工作。一个 Role 可被不同团队的 Post 引用。Chief 即便没有兼任专业角色，也须具备组织协作的能力。仅设立一个 Worker 岗位，还需要配置专业职责并选任胜任的成员，才能承担具体专业工作。在这里采用的单 Chief 安排中，一个 Chief Post 同一时点最多一位有效担任者，可在无人担任时保留岗位；已经承接工作却没有有效担任者，需要解决履约条件。多 Chief 或共享代表权需针对实际组织设计。

**Member（成员）** 指人或智能体以某个组织成员的身份参与工作。例如 A 在团队 T 中是成员，仍沿用它原有的智能体身份。A 担任的岗位是 C。若 A 还参与另一组织，两边的成员关系和任职要分别说明。

[W3C 组织本体（ORG）](https://www.w3.org/TR/vocab-org/)的 **Membership（成员关系）** 是主体相对于组织和 Role 的成员关系，并不直接表达 Post 任职。沿任职关系 `holds` 和岗位所属组织 `postIn` 可以找到成员所属的组织；岗位的专业角色引用明确映射为 org:role 时，可进一步得到相应 Membership。仅有角色参考资料的链接，不能据之赋予成员该角色。同一成员兼任两个相同 Role 的 Post 时，仅凭成员关系仍不能确定每一份任职安排。有关 holds/heldBy 的原规范表述已由官方 [Errata 第一项](https://www.w3.org/2001/sw/wiki/Org_Errata) 澄清，Post 不因是岗位就自动是 Organization；ORG 并未规定两者互斥，实际应用可有理由同时赋两种类型。任职依据、实际生效及结束时刻是业务关系事实；Membership 的 memberDuring 不能作为 Post 任期字段。

### 同一专业角色在不同类别岗位中的使用

T 的 C、W 均引用 Architect，A、B 具备同样的相关专业胜任条件。C 是 Chief，W 是 Worker。

| 有效任职类别 | 直接承担的职责及职权 | 另外需要的专业条件或权源 |
| --- | --- | --- |
| Chief | 组织 T 已承接的整体成果；处理依赖、能力缺口与相互冲突的方案，有权在 T 内安排和调整工作主责岗位及接续 | 超出已确定范围的新承诺、产品默认规则改变、公开发布需相应权源；承担架构活动需适用专业配置与胜任条件 |
| Worker | 按承担范围形成专业结果，选择合宜方法、提出专业判断与异议；可按专门授权协调有关工作 | 调整他岗主责需另外明确授权；具体专业决定权受能力、实际独立性及专业规则限制 |

二者具有相同架构知识时都可形成专业方案。有效任职自带该类别的既定组织权责，不需要为每次常态内部组织安排重复取得授权；改变工作主责不改变任职或类别。谁能决定架构、作出独立的质量判断、接受风险或批准开放产品，取决于各项工作的专业要求和授权。

Chief 岗位可以配置 QA / Tester，Worker 岗位也可以配置 Architect，也可在适当条件下由同一成员兼任多项专业工作。若 T 仅有 A 一人担任 Chief，Team 的整体结果责任仍然成立。专业独立判断需要不同的实际活动主体或满足相应专业制度的独立性条件，兼任两个 Post 不自然得到两个独立判断人。AWS 原始 Role 中 Product Owner、Product Sponsor 的专业活动与实际治理决定也须区分。本书的 Product Owner 包含产品负责人职责及其组织承载，不因 Team 内某成员具有原始同名角色参照而转移。

专业目录选用 AWS AI-PDLC 十四角色与阶段成果为参照，并结合 SFIA 9、架构描述、测试等真实专业知识。Role.definition 的用途是确切读取适用目录定义；项目实际采用某版本后，不得因外部网页变化默默改变依据。Plan 需要从产品范围、架构和风险识别实际技能缺口、配置适当岗位和可胜任成员；技能目录代码和责任等级不等同岗位类别或自治等级。参见[十四个专业角色与阶段成果](./roles.md#role-matrix)和[通用工程体系](./engineering.md#topic-engineering)。

## 产品负责人的委任与授权 {#team-mandate}

产品负责人确定产品价值、方向和边界，持续作出取舍，并组织各方合作。Human Owner H 可以直接与 T 的 Chief 开展产品开发协作，此时没有 Delegate。H 也可与 Personal Agent 共同履责，并将一组持续的专业职责委任给 代理人岗位（Delegate）D。D 可以由多个成员承担，但该岗位既不在 T 中，也不具有天然无限权力。

持续委任、任职与授权分别解决三个问题。

1. 持续委任（Mandate）确定 D 承担的长期产品负责人侧职责及范围；
2. 有效任职（holds）确定当前实际承担者；
3. 有效业务授权（Authorization）确定谁在真实适用范围内可以作出哪一类有实际效力的决定或行动。其后的实际行为必须能辨认真实参与者及所据授权。

![负责人 H 可直接与团队协作，也可委任代理人岗位 D。D1 和 D2 共同任职，只有 D1 取得这次决定的授权，虚线记录 D1 已向团队表达决定。](../public/team-mandate.svg)

图 3　实线表示协作关系和授权。虚线记录 D1 已经表达一项获准决定，不能据此推定 D2 也有权代表负责人。

| 业务关系 | 必需表示的类型及信息 |
| --- | --- |
| 产品负责关系 | principal: `Ref<Person\|Agent>` [1]、product: `Ref<Product>` [1]、responsibility: URI [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1] |
| Mandate | principal: `Ref<Person\|Agent>` [1]、delegatePost: `Ref<Delegate Post>` [1]、product: `Ref<Product>` [1]、responsibility: URI [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1] |
| holds | holder: `Ref<Person\|Agent>` [1]、post: `Ref<Delegate Post>` [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1]；允许多个实际承担者 |
| Authorization | grantor: `Ref<Person\|Agent>` [1]、grantee: `Ref<Delegate Post\|Person\|Agent>` [1]、scope: `Ref<Product\|Project\|Work Issue>` [1]、允许行为与适用约束的固定依据 URI [1]、effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1] |

同一项决定可以同时规定委任、任职和授权，用一份可追溯的记录就能表达这些关系。同一份有效授权记录可以明确多项效果；实际需要区分不同委任、撤销、接续或决定范围时才有各自可引用的身份。例如，授权中应明确允许改变哪些产品规则、哪些取舍仍由负责人决定。

例如 T 已获得开发月报兼容变更 w2 的范围。D1/D2 可以研究真实需要、原有 CSV 格式约定和业务数据，形成产品准备及合理建议。假设 H 已明确许可 D1 代表负责人侧，在不改变旧默认、字段约定及既有投入的范围内确认 w2 需求取舍、与 A 商定接手条件，则 D1 可据此开展工作，无须为每次常态协作重新取得同一许可。D2 的调查并不自动赋予 D2 同样产品决定权。若 D1 离任，授予 D1 个人的决定权不能自动被 D2 获得；如果实际授权给稳定 D 岗位，则新任者须满足有效任职及共同履责安排，方可按原已成立授权接续。已经生效的决定在适用范围内继续有效，未决事项仍须由有权者处理。

**行权、下授与派工。** 假设 H 另行授权 D1 确定首批试用范围。D1 可以请 Chief 组织专业判断。若要把决定权也授给 Chief，D1 还须找到允许下授的授权条款或适用的组织规则。新的授权只能覆盖获准下授的对象、行为和期限，原有的限制仍然适用。Chief 另有独立权源时，按该权源判断。团队内部安排谁实施开放，不改变产品决定权。

**访问凭据。** 部署服务可以凭令牌识别调用者并准许技术操作，执行者仍要依据产品决定确认实际开放范围。反过来，产品负责人同意开放，也不能代替部署环境要求的访问控制。[RFC 8693](https://www.rfc-editor.org/rfc/rfc8693.html#section-1.1) 讨论令牌交换中的代表与模拟身份。确定业务上的授权关系，还须追溯授权依据，并在执行记录中辨明实际行动者和结果。

若D1 已代表 H 采取业务行动，可用 [W3C 溯源数据模型（PROV-DM）](https://www.w3.org/TR/prov-dm/) 的 actedOnBehalfOf 表达其真实发生；它并不是未来许可、充分业务授权或法律权力的证明。真实企业侧若存在 Organization，可将 Delegate 岗位映射到 ORG Post；个人协作未必存在独立组织，此时是本书的特殊岗位扩展，不宣称完全符合 ORG 的 Post 语义。D 属于产品负责人一侧。不预设一个 Delegate 岗位只能服务一个 Product 或一组共同担任者可各自对所有事项独立决策。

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
| Work Issue | name: String [1]；scope: `Ref<Product\|Project>` 或调查依据 URI [0..1]，三者择一；正式承接后 scope [1]，conditions: 明确结果条件或固定规格定位 URI [1..*] |
| 当前责任承担 | responsible: `Ref<Team\|Person\|Agent>` [0..1]；正式承接后相对于有效范围 [1]；Team 分支 mainPost: `Ref<Post>` [0..1]、supportedBy: `Ref<Team>` [0..*]；由人或智能体直接承担时不设置 mainPost；实际承接关系 effectiveFrom: DateTime [1]、effectiveUntil: DateTime [0..1]、basis: URI [1] |
| 实际 Activity（事实已知时） | performer: `Ref<Person\|Agent>` [1..*]；definition: URI [0..1]；work: `Ref<Work Issue>` [0..*]；started: DateTime [1]、ended: DateTime [0..1]；used/generated: URI [0..*]；executions: URI [0..*] |

尚未整理成具体工作的问题或建议，先留在来源记录或候选讨论中。形成可独立追踪的工作项时，至少要有一项明确的结果条件。调查任务可以把要回答的问题写成结果条件。工作项可以暂未承接，范围、负责者和开工条件仍待落实。正式承接后，必须明确适用范围及实际承担者。工作环境或依赖未就绪时，已承接的工作仍可能无法开始。

同一项工作由团队承担主责，或由人或智能体直接承担主责。两种安排择一。多个协作者不一定需要单独设 Work。只在需要管理独立专业结果、依赖及接续时才分解工作。

一个 Activity 可对多个 Work Issue 提供实际结果，也可在任何独立 Work 形成前发生。仅在实际活动和原生服务执行指向同一次工作、范围也一致时，才复用原生记录的标识。实际内容须能够固定定位，如仓库、commit 与路径，或者一项可辨认的构建运行及制品；URI 表示能解析到该实际版本及必要定位的值，不能引用不断变化的 latest 来解释历史决定。参与者或时间未知时保留事实缺口，不虚构非空值。实际代理活动需要时关联 actedOnBehalfOf 和有效授权依据，统一实际参与者称为 performer。

[W3C PROV-DM 对活动的定义](https://www.w3.org/TR/prov-dm/#concept-entity)强调活动在一段时间内发生。这里借用这一点区分实际发生的工作和描述做法的专业知识。

当 w1a 的原生执行中断，业务要求未达到而工作仍有效。若 W 更换任职者，holds 关系及真实参与者发生改变，w1a 和 W 本身持续存在；保留当前适用的固定规格、已保存的候选代码及未完成条件，才能组织继续。若原工作树已丢失，则须识别丢失的实际范围，不能将原生会话恢复当作开发内容已恢复。A2 的新候选需针对正确的预约规则和真实设计结果；两个局部结果都完成并不意味着集成已达到业务目标。正式上线、实际运行及产品价值又各有实际条件。专业评价针对适用要求与实际制品得到符合性结论；有权者再结合产品风险、开放范围与实际条件作出开放决定。

在团队内部，可以为工作项指定、调整或解除主责岗位。在任的 Chief 在团队已承接的范围内可以组织相应变化，Worker 在没有独立授权时不能单凭类别办理同类组织安排。解除内部主责不消除 Team 已承接的整体责任。这三种操作只改变团队内部的分工。业务决定、技术操作和对外承诺各有自己的适用条件。

服务的执行记录保留原生身份和状态。中断后如何判断原工作还有哪些结果未取得，见[服务执行与未完工作](./work-management.md#execution-and-work)。

## 产品开发各阶段的责任与条件 {#team-phases}

沿[产品开发生命周期（PDLC）](../development/index.md#cycle-stages)看，工作依据和责任都随阶段变化。Discover 可以先于正式 Product 和团队；Define 明确用户价值、产品范围、治理决定与有效要求；Design 形成适用专业方案；Plan 根据方案及风险设计真正的岗位、能力、授权和工作环境；Build 与 Verify 中通过有效专业条件组织实施、相互依赖和结果判断；Launch 需要有权开放及实际服务状态；Operate 与 Iterate 以长期产品责任、实际运行效果及持续改进为基础。Role、Team、Product Owner 及 Work Issue 等关系贯穿各阶段。工程体系和信息治理提供可复用的规范、固定的实际采用范围、制品和规格的来源及持续工作条件；运行结果并非由组织模型、工作关闭或仓库事件推出。

[组织章](../organization/team.md#posts)进一步讨论任职与独立判断，[产品责任与委任](./owner.md#topic-owner)说明产品取舍如何进入专业设计。上述局部关系足以解释同一产品的初次建设和持续改进、有效职责与专业结果、岗位更换与工作接续。特殊 Delegate 岗位的组织归属、共同代理和正式任免权源，多名 Chief 的职责划分、独立跨产品项目及需要独立专业决定的情形仍需各自依据组织和产品治理条件明确，不能从这些示例的数量约束推出。

## 专业参照与适用范围 {#team-references}

[Backstage 的技术资产归属关系](https://backstage.io/docs/features/software-catalog/well-known-relations/#ownedby-and-ownerof)用于查找维护者，目录中的归属记录不授予运行权限。[John Lewis 的共享平台实践](https://cloud.google.com/blog/products/application-development/simplifying-platform-engineering-at-john-lewis-part-two)展示了平台团队如何简化部署配置，同时让各产品团队继续构建和运行自己的应用。

- **组织和实际活动**　[ORG Recommendation](https://www.w3.org/TR/vocab-org/)定义组织、成员关系、岗位和角色。[PROV-DM](https://www.w3.org/TR/prov-dm/)描述活动、参与者以及使用和生成的结果。岗位的任职依据、有效期与具体授权按业务需要补充。
- **产品与项目**　[Scrum Guide 2020](https://scrumguides.org/scrum-guide.html)为产品责任提供参照，[PMI Project](https://www.pmi.org/about/what-is-a-project)解释项目的临时性。负责人一侧的代理人岗位与共同履责安排由本书提出。
- **专业工作与能力**　[AWS AI-PDLC 固定角色源 55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/README.md)用于追溯专业活动和成果，[SFIA 9](https://sfia-online.org/en/sfia-9/about-sfia)、[ISTQB CTFL v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf) 和 [IIBA Business Analysis Standard](https://www.iiba.org/knowledgehub/the-business-analysis-standard/)分别提供能力、测试和业务分析的专业参照。[GitLab Tech Lead](https://handbook.gitlab.com/handbook/engineering/careers/ic-leadership/tech-lead/)展示技术领导职责的一种实践。单 Chief 是这里选取的组织安排。
- **工作记录与工具执行**　[GitHub Issues REST](https://docs.github.com/en/rest/issues/issues)、[Codex App Server](https://developers.openai.com/codex/app-server) 和 [A2A Task lifecycle](https://a2a-protocol.org/v1.0.1/topics/life-of-a-task/)分别说明工作项、执行过程和任务状态的具体表达。产品团队仍须明确实际承担者、依据和结果。
