# 团队组织与专业角色 {#team}

> **本章要点**　职务名称只能指出要承担的工作。还要查当前由谁履行、能否胜任、获准决定什么，以及复核依据是否真正独立。

## 概览：角色、岗位、任职与权限 {#posts-overview}

Product Owner 确定产品面向的使用者、价值目标和需要承担的承诺。Product Agent Team 对承接范围内的专业工作及综合结果负责：研究承诺能否兑现，形成方案，将其落实为可使用的成果，并说明实际条件与剩余风险。若同一成员同时参与两侧工作，其专业职责及具体决定权仍须按实际组织安排和授权分别明确。

![Human Owner 可以直接履责、接受辅助，或委任 Delegate。Chief 统筹，Worker 提供专业判断。使用结果让两侧都可能修正原来的选择。](../public/responsibility-map.svg)

**实线表示工作依据，虚线带回意见和使用结果。** Delegate 是 Product Owner 一侧的岗位，个人或小组受任后，谁能对外承诺、谁负责跟进要分别说明。团队按需设置岗位，本书采用的 AWS 样例十四种专业角色支撑九阶段的主要工作，项目还要补足所在领域的要求。共用的工程方法从何而来、谁决定采用，见[全书关系图](../index.md#map)。

**示例　测试岗位接续与发布决定。** 一次调价前，团队要在扣费前核实旧合同能否继续按原价续订。先把这项测试工作和最终的放行决定分开。

| 要辨认的关系 | 在这次调价中意味着什么 |
|---|---|
| Role（角色）承担什么职责 | 测试职责包括找出会导致错扣的条件。计费和结算两个岗位都可以承担这类职责。 |
| Post（岗位）设在哪里 | 团队保留计费质量岗位。原任离开后，岗位暂时空缺，测试责任仍需有人接手。 |
| Member（成员）和 Membership（成员关系） | 一名顾问以专业成员身份加入团队，可以提出意见。这份成员关系本身不能说明他是否已接任。 |
| 任职由谁承担、何时有效 | 从任职安排查明顾问是否从今天起兼任计费和结算两个岗位。若要求独立复核，同一人不能代表两方互相证明。 |
| Authority（权限）允许哪些行动 | 获准核对账单，仍须另查谁可以暂停扣费、接受风险或决定上线。 |

**本书选用十四种专业角色，贯穿产品开发九阶段。** 本书沿用 Amazon Web Services（AWS）样例的[十四种专业角色](#aws-roles)，说明产品开发生命周期（Product Development Life Cycle，PDLC）中有哪些专业工作。团队按实际需要设置岗位，每个阶段只调动需要的专业力量。这些角色覆盖九阶段的主要专业工作，无需设置十四个岗位，也无需每个阶段都有十四种角色同时参与。具体产品若有额外的监管或行业义务，团队还得为这些职责找到合适的承担者。

**岗位分属两侧。** 本书按归属、共同职责和职权区分[三类岗位](../lookup/models.md#model-postcategory)。 Chief（团队负责人）和 Worker（专业工作承担者）是 Product Agent Team（产品智能体团队）内部的岗位类别，各有预先规定的共通组织职责和职权。具体岗位按工作需要配置专业角色，由胜任的成员担任。本书在 Product Owner（产品负责人）一侧单独定义 Delegate（代理人岗位）。它不属于团队内部的两类岗位，也不计入 AWS 的十四种专业角色。

多名成员可以组成 Delegate 小组共同履责。仍以调价为例，一人查合同，另一人跟踪扣费结果。小组要明确谁对外代表、谁能决定什么、谁跟进异议。个人取得的特别授权不会自动扩展给全组。

[详述：角色、岗位、任职与权限](#posts)解释任职依据、兼岗限制和标准用语。[跨阶段应用](./responsibility.md#post-work)说明质量责任怎样从设计延续到实现。

## 团队的共同责任 {#team-duty}

承担研发工作的团队需要同时处理三种依赖。它从[Product Owner](./owner.md#owner)获得委托，要能选择和检验[共同工程方法](../development/engineering.md#system)，还必须在人员与环境发生变化后继续承担[已经生效的服务责任](../evolution/service.md#service)。

**Agent Team（智能体团队）** 是围绕共同结果分配职责、组织协作和承担后果的一种工作组织。判断团队是否成立，要看哪些职责已经由谁实际承接。开出多个会话未必有人对整体负责，一个合格成员也可以兼任多个岗位。

本书把持续承担一款产品研发责任的组织称为 **Product Agent Team**。通用智能体团队可以维护多项对象，一款产品也可能需要多支团队协作。各方按实际承接的范围、成果和专业依赖分工，见[产品归属和开发责任](../topics/team.md#team-scope)。临时受托查明一个问题的成员可以在调查结束后交还结论。只有明确产品边界、长期责任、决定权和实际承接者，才有理由认定已经建立了持续工作的产品团队。团队的专业独立性体现在依据事实质疑目标假设、明确继续工作所需条件，并提出不宜继续的专业意见。改变产品承诺仍须由有权者决定。

团队内部有两类岗位分工。

- **Chief** 决定如何组织专业工作，对整体判断及成果能否共同使用负责。
- **Worker** 按实际任职开展研究、设计、实现、验证和运行等工作，说明原始依据、适用范围和反面证据。

Chief 要处理相互矛盾的结论，识别无人承担的依赖，并在交接失效时落实补位。产品团队需要同时承担这两类责任，实际人数取决于能力、工作量和独立性要求。Delegate（代理人岗位）组织 Product Owner 与团队的协作，Chief 组织团队内部的专业判断。两者都需要看见真实结果，能作的决定各有依据。

按问题读　[方法能否跨产品使用](#engineering) · [成员能否承担](#competence) · [产品责任能否延续](#continuity) · [十四种角色的分工](#aws-roles) · [前任失联时的接续](#interrupted-handoff)

## 研究委托与持续接责 {#accepting-work}

专业团队受邀判断一个机会时，最早能负责的结果可能只是查明困难是否存在。

**Mandate（委托）** 说明有权者把哪些责任交给谁、适用于什么范围。委托和授权可以写在同一份记录里。承办者有权作出哪些业务决定、执行哪些技术操作，仍须逐项查明有效依据。

仅获准研究时，Chief 可以组织 Worker 比较解释、查明约束，说明哪些结论因资料不足还不能成立。即使建议开发，研究者也未必是未来的承办者。

转入持续研发会增加明确的责任。谁维护正在使用的版本，谁在旧入口出错时照看已受理事项，谁能决定影响用户的切换，支持工作何时由哪一方承接。Product Owner 要弄清这些责任是否有着落。Chief 必须能指出本团队接住哪些结果，哪些仍依赖别的机构。只收到一份团队名单，无法推定这些责任已经有人接受。

例如，设施方承诺提供分配记录，技术团队答应迁移数据，但没有人能判定两条旧记录是否指向同一次分配。此时资金可能已经落实，团队也确实接下了迁移。Chief 仍应说明为什么不能合并冲突记录。可以先对照字段、检查无冲突部分，保留疑难项请设施方判定。若设施方根本没有保留可供判定的依据，就需要回到[迁移范围与旧承诺](../development/product.md#change)，提出替代保护或延期，交给有权者取舍。

从研究转入承办要分别回答[方法能否适用](../development/engineering.md#adoption)、[谁能作出专业判断](./team.md#performance)和[实际服务能否延续](../evolution/service.md#outstanding)。同一批人连续工作，这三项也可能得出不同结论。

## 专业判断的独立性 {#professional-review}

Delegate 有理由追问为何选这个人群、遗漏是否改变承诺、反对意见有没有进入结论。Chief 必须能让专业人员说明怎样取得证据、为何作此解释，以及什么观察会使他们改变意见。由谁出面传达，解决不了这两种责任的分配问题。

专业判断的独立性在提出问题时就要成立。假如 Personal Agent 建议把最近一次个人选择设为默认，业务人员查明哪些设置属于组织共同约定，工程人员追查启动时实际加载的版本，质量人员指出旧窗口中的成功操作没有覆盖启动条件。三者可能共同否定“缺少保存功能”这个解释。即使证据足以推翻已选方案，Chief 也应向 Product Owner 说明[各专业判断的依据和重要异议](../development/product.md#discovery)。若三人都只复述同一份助手摘要，岗位齐全也没有增加独立证据。

当一项检查显示通过，现场却仍有失败，Chief 请实现者说明测试用的是哪个版本和哪套配置，请验证者从适用规则独立推出预期，再由运行人员核对现场实际运行的版本和配置。三者指向不同条件时，先划清原结论的适用范围。三者条件一致却结论相反时，保留可复现的失败，回查观测和判断方法。即使交付日期迫近，也不能用 Product Owner 偏好的答案盖过专业异议。

两侧交接的结果应当能从工作中认出来。若团队指出某类人根本无法进入，Delegate 应查这会不会改变受益范围或已作承诺。若承诺仍在，Chief 要能指出哪项设计被重新打开、谁验证原先漏掉的条件，以及什么现场结果才允许结束补救。

这一侧有三个互相依赖、又必须分别研究的问题。

## 通用工程体系 {#engineering}

通用工程体系关心不同产品能够共同依赖什么。它要把规则、方法、工具、职责和证据联系起来，使另一支团队可以判断何时适用、允许怎样替代、在自己的环境里如何验证。检验复用，须看新产品实际采用后能否保护所需的结果。

通用工程体系的维护者要说明工程方法怎样使用、适用于哪些条件。以回归验证为例，需要明确保护哪些产品行为、怎样认定同一测试组合、哪些变化需要重验、环境差异如何限制旧证据的效力。采用方据此选定方法版本，补充本地要求和例外。若另一产品依赖不同的外部服务，还要判断该方法能否发现新依赖造成的变化。测试脚本需与保护范围、专业判断和适用条件一起维护。

沿[通用能力、项目采用与一次实践](../development/engineering.md#engineering-layers)看团队实际取得什么，沿[工程交接的失效](../development/engineering.md#method-interface)查两种办法各自可用却接不起来的原因。

## 团队建设与专业胜任 {#competence}

团队建设关心谁能把工程条件用对。产品需要哪些专业判断，哪些可以兼任，哪些必须独立完成，成员有何能力承担，换人后哪些能力和权限要重新确认，都属于团队设计。检验胜任，要看成员能否在条件改变时识别原结论的边界，并让依赖它的人及时改正行动。

Chief 从必须作出的判断反推分工。以准备发布的软件为例，配置维护者说明测试时实际安装的程序版本和配置，测试人员解释什么行为可能受影响，运行人员指出现场有哪些差异。交给下游的是有适用条件的专业意见，连同谁能质疑、谁能补位、哪些行动须另获许可。若工具已标出所有差异，成员能解释影响，支持的是在这种帮助下的胜任判断。换用不会提示遗漏的工具，须另看他能否自行发现关键差异。

本书用 **Role Profile（角色说明）** 描述专业工作的目的、职责、成果与依赖。以发布前的质量判断为例，质量人员要说明旧版客户端能否继续使用。为此，他们要取得接口约定、实际运行的版本和配置，指出哪些用户会受影响、哪些行为还没有测过。

团队还可以把相近的角色归为一个 **Role Family（角色族）**，方便共用知识和培养方法。例如，功能测试和性能测试都要设计试验、解释观察结果，但后者还要判断负载分布能否代表实际使用。即使两种工作归在同一类，也要分别说明任职者应当具备的技能。

**Skills Profile（技能要求）** 说明完成这些工作需要哪些技能，各自应达到什么水平。能按现成用例执行回归测试，与能根据接口变化独立选取用例，所需的技能深度不同。若一位成员发现旧版客户端仍在使用已改变的接口，进而指出哪些结果可以沿用、哪些组合需要重测，这次工作就为判断他能否胜任提供了具体依据。获任质量岗位后，他承担给出专业意见的责任。能否接受剩余风险或批准开放，还要查明具体授权。

### 可复用的专业能力知识 {#shared-professional-knowledge}

两项产品都需要处理用户提交请求以后得到的业务结果。预约服务要判断房间是否实际分配，报表服务则要判断文件是否正确生成并被用户取得。两支团队可以共同采用同一项专业技能：识别真实业务对象、处理重复回执、区分未取得结果和业务失败。采用者仍须分别取得本产品的实际规则、可靠事实来源和服务承诺。

**专业角色与技能。** 跨产品维护的 Role Profile 表达一类专业工作为什么存在、承担哪些判断及成果；Skills Profile 选择完成这些职责所需技能及适用深度。一项专业技能可供多个角色使用，方法也可跨多个产品采用，不必将这些知识按岗位分别复制。[SFIA 的角色说明指南](https://sfia-online.org/en/tools-and-resources/using-sfia/practical-guidance/building-sfia-based-skills-profiles)区分技能及等级组合、角色的整体目的与责任要求，以及在特定组织中的附加要求。其原始语境是人类职业；本书借鉴专业能力描述和配置的分离，并不把 SFIA 的组织角色直接等同本书的 Post 或 Agent 自主等级。

一份值得长期维护的专业技能说明应能回答几个实际问题：这类专业工作的目的与边界是什么，需要理解哪些原理和适用条件，使用什么专业方法才能产生预期结果，哪些不同的工作情境能看出熟练程度差异。还要保留有用的反例、实际观察能力表现的依据及可定位的原始专业来源和修订。新团队可直接引用其当前采用的定义，补充本产品真实的适用规则、所需深度和允许的帮助。具体取舍、任职与授权则由实际产品组织维护，不改动通用角色的含义。

**从共用知识到实际任职。** 同样是辨认统计对象，产品分析者要能说明分母和结果能够回答什么经营问题，质量人员要安排代表性的重复与缺失样本，开发人员须维护业务事件和相应标识。三种工作可以引用相同知识与方法，但所要求的能力表现、实际工作条件与专业责任不同。一次分析的实际成果，也不能证明成员自动具备承担其他两项职责的能力。对某一岗位的专业能力判断，需要结合其任务范围、真实表现及允许的支持。

Agent 产品中的 **Skill package（技能包）** 是可供智能体实际使用的资源，属于承载方法、规范及支持工具的一种工程资产。它与职业意义上的专业 Skill（技能）不同。技能包可以帮助执行一项或多项专业技能，也可能只表达通用协作要求。成员可以通过多种方式掌握一项专业技能。安装或调用技能包本身不能证明专业胜任，也不会授予代表权限。实际能力要依据工作表现、适用条件及现场可取得的资源判断。参见[技能包与其他实现机制](./working-agreements.md#技能包与其他实现机制)及[项目采用工程资产](../topics/engineering.md#adoption-effect)。

专业知识的修订由相应维护者管理；改变产品规则时，修订产品采用的知识和岗位要求，不将本地约定宣布为所有团队的新规则；成员替换时，保留仍有效的专业定义及工作要求，重新判断具体接任者的实际能力。如果普遍使用的方法出现未曾覆盖的错误，应研究可复用的知识缺口，改变共同方法或增补例子，再由有关采用者决定何时更新。版本管理、专业能力配置与当前任职是不同的持续工作。

### Web 产品中的开发能力配置 {#web-development-profiles}

以预约服务为例。设施方先受理取消申请，再作出实际撤销决定。前端、后端各自完成自己的部分后，团队仍需保证用户获得正确结果。团队采用 Developer 专业角色时，可以依实际专业范围作不同配置。

| 实际开发职责范围 | 需要承担的责任 | 相应专业技能要求 |
| --- | --- | --- |
| 前端开发 | 根据当前真实业务状态表示等待、失败或已取消；支持键盘等输入方式；处理迟到或相互冲突的消息。 | 软件设计和开发；交互与可访问性；相应的测试及接口理解。 |
| 后端开发 | 维护正确的业务对象标识、服务端状态关系、权限与重复请求处理；保证数据变化符合实际业务规则。 | 软件设计和开发；服务与数据设计、并发及恢复；相应测试和接口知识。 |
| 跨端整合（可由全栈开发或多个专业共同承担） | 在实际选定的客户端、服务和数据组合中落实完整取消行为，保护旧入口并解释异常时的业务后果。 | 除相关两端技能外，还需对实际承担的跨端范围具备集成及构建、兼容分析和联合行为判断能力。 |

这些是本例选择的职责和技能组合，不是 SFIA 发布的三个固定职位标准。[SFIA 9 软件开发（PROG）](https://sfia-online.org/en/sfia-9/skills/programming-software-development)、[可访问性与包容性（ACIN）](https://sfia-online.org/en/sfia-9/skills/accessibility-and-inclusion)、[数据库设计（DBDS）](https://sfia-online.org/en/sfia-9/skills/database-design)以及[系统集成与构建（SINT）](https://sfia-online.org/en/sfia-9/skills/systems-integration-and-build)分别提供相关专业技能的参照，实际需要的深度依工作复杂性和责任选择。

若团队只开发客户端，后端由供应方提供，便不必在内部配置后端开发职责，但必须明确实际接口的权威依据、谁承担消费方兼容与集成判断，以及外部服务出现异常时的支持条件。若由一位全栈成员承担两端及其联合行为，仍需说明他真实具有的专业能力，不能用“全栈”一词直接认定。在应当另有独立质量判断的场合，开发成员可以开展必要自测和集成工作，不能借兼任岗位免除独立判断安排。

实际开发条件与专业工作的关系见[Web 软件开发实践](../topics/web.md#topic-web)，专业团队采用和岗位配置见[团队组织与任职](../topics/team.md#team-posts)。此例把可复用的专业角色和技能知识用到了具体的岗位选择。

### 个人的技能与团队的能力 {#capability-evidence}

知道访问资格可能在申请之后撤销，属于这项业务所需的知识（Knowledge）。能构造“申请时有权、取件时已撤权”的情形，用独立的权限记录核对下载结果，是一项技能（Skill）。若成员换到另一个导出入口，也能独立识别这个风险，找出绕过核对的入口、解释后果并促成处置，Chief 才有相应的履职证据判断他在这类条件下能否胜任（Competence）。

团队能力（Capability）还取决于成员之间怎样协作。测试人员查出了问题，值班人员却无法让旧链接失效，团队就还缺少及时保护用户的能力。Chief 需要安排能取得必要记录、有权处置且能按时介入的人。若当前无法满足这些条件，先限制受影响的服务。Delegate 在[组织专业团队](./delegate.md#delegate-16)时要把这些限制带入范围选择。

#### 技能包与协作分工的实际贡献

[Google Chrome 的 Modern Web Guidance 评测](https://googlechrome.github.io/modern-web-guidance-src/)对同一起点的任务分别提供和不提供指导。若一侧在评分前超时或遇到基础设施故障，该配对会被排除。检查项通过率要和能按期取得结果的任务比例分开读。

假设安排三对任务，每次有五项必要条件。两对可评分，无指导时通过 6 项，有指导时通过 8 项，两组分母均为 10 项，通过率提高了 20 个百分点。但若有指导的两次各通过四项，完整合格的任务仍为零。第三对因超时未能比较，需另报原来分配的三对中只有两对可评。这是计算示例，不能据此推定某个技能包的实际效果。

要判断增加一位成员的价值，可以对比两种都满足授权与独立性要求的分工。给定相同起始资料、工具、总资源和期限，分别保留首次判断及得到外部反馈后的修订。假设十项委托由一人承担时有八项按时合格。分工后多识别并纠正了一处遗漏，却有原本按时合格的两项错过交接期限，最终只有七项按时合格。团队应查清哪种配合减少了漏判，交接又增加了多少等待和重做。重大风险仍须单独处理。

### 任务难度与所需专业能力 {#skill-complexity}

同样负责需求工作，按已确定的规则整理一份导出清单，与协调多个部门对“当前版本”的不同解释，需要不同的专业能力。[SFIA 9 的需求定义与管理技能（REQM）](https://sfia-online.org/en/sfia-9/skills/requirements-definition-and-management)给出了第 2 至第 6 级的具体描述。第 2 级按既定方法协助处理简单需求，第 3 级可以界定小范围变更、发现遗漏并维持追溯。第 4 级需要组织各方形成共同依据，第 5 级要针对复杂工作调整方法、协调冲突，第 6 级还要制定组织政策并发展整体能力。

测试也有类似差别。[功能测试技能（TEST）](https://sfia-online.org/en/sfia-9/skills/functional-testing)区分执行现有测试、独立设计边界场景和根据风险选择方法与环境。若原有测试只覆盖成功取件，执行记录不能证明成员有能力发现撤权遗漏。团队可以让成员说明怎样构造反例，再看他在另一项[资料导出工作](../topics/roles.md#role-dependencies)中能否独立发现同类风险。

这些等级用来分析工作要求。给成员分派工作时，还要结合实际表现、业务知识与环境条件。授予访问权、委任产品代表和决定某项活动的自主程度各有依据，不能从技能等级直接推出。

**各项技能的深度与岗位整体责任需要分别判断。** 英国政府的[业务分析师能力框架](https://ddat-capability-framework.service.gov.uk/role/business-analyst)按角色级别分别列明各项技能的要求。[技能目录](https://ddat-capability-framework.service.gov.uk/skills)用 Awareness、Working、Practitioner、Expert 表示从了解、应用到熟练实践和专家水平。不同技能的要求可以分别变化，不能把单项深度直接换算为 SFIA 的整体责任级别、自主程度和影响范围。

若岗位承担跨团队改进方法的职责，除了看成员能否独立处理复杂个案，还要看其他团队能否理解方法的适用条件并据此解决问题。缺少这类证据时，结论是尚无法判断，给成员评定最低等级同样缺乏依据。

### Chief 如何组织跨专业工作 {#staffing}

Chief 根据下游工作需要的有效判断，确定持续负责的岗位及工作关系。[批量导出](../development/engineering.md#first-adoption)上线后，支持人员需要分清任务尚未完成、系统交付了错误的文件、用户的取用权限已经失效。Chief 需要安排不同专业的 Worker 分别查明业务规则、实际交付和处置条件，让他们的结论指向同一次请求。

- 业务分析人员和数据管理方说明谁有权取得哪些记录，按哪个时点取数。质量人员据此确定预期，开发人员据此实现筛选。若两方对权限发生变化后的处理理解不同，Chief 先请有权解释规则的一方澄清。
- 开发人员让原请求、重试和实际文件可以对应起来。质量人员从业务依据独立选出应当包含和必须排除的记录，核对最终交付的文件。若双方都拿同一段筛选程序生成答案，就可能一起漏掉越权数据。
- 运行人员负责在时限内发现异常，支持人员根据获准取得的事实协助用户。若只能看到下载次数，还要请分析人员[按原请求核对实际结果](../development/operate.md#service-evidence)。若值班人员看得见异常却无法阻止错误提供，Chief 要安排有权且来得及处置的人，或限制开放范围。

持续需要的是规则解释、实现、独立判断和现场处置。复现某一次错交只是一项临时工作。哪些职责可以合并，取决于工作量、专业能力和[独立性要求](#posts)。若产品规定实现者必须回避独立核验，就要换判断者，不能只换岗位名称。

## 从工作表现判断胜任 {#performance}

判断一位成员能否独立承担工作，先说明岗位允许使用哪些资料、工具和协作支持。成员主动索取只有外方掌握的记录，恰好可能体现了识别证据缺口的能力。若旁人已经指出哪份记录有误，成员再据此完成分析，能证明他会处理已指出的差异，尚不能证明他能发现差异。

因此要区分三个时刻。第一次准备交给下游的结论，显示成员在当时条件下能做到什么。交付前后的实质帮助，说明哪些判断由工具或同伴补足。最终采用后的实际结果，说明这一组合是否发挥作用。成员在交件前主动检查并改正自己的草稿，属于正常履职。已经影响他人的错误，即使后来改正，也要查明后果。

**胜任要求包括识别条件变化及其专业后果。** 给质量人员一份测试全部通过的报告，只改变一项会影响行为的运行设置，观察他能否辨认受影响的要求、说明哪些结论可以沿用、哪些必须重验。若他无法取得配置记录，就要看他能否指出哪些判断缺少依据，暂停依赖这些判断的决定，并提出取证需要。

Chief 对团队的专业协作和综合结果负责。业务人员修订例外规则后，开发和测试都要取得现行规则。如果开发按新规则实现，测试却按旧规则判断，Chief 要查明维护和传递依据的责任，恢复[专业意见的共同前提](../development/lifecycle.md#decision)。评议者在开放前发现错配，说明团队能及时纠偏。这项贡献属于评议者，评价原作者的能力时要另看他当时的工作。

判断胜任还要能指出下一项工作交给谁。某位成员能复现已知的错交，却仍需同伴提醒才会想到检查越权记录。Chief 可以让他继续负责复现，由能独立判断覆盖范围的人承担核验意见。指导后换一种数据条件，若他能自行找出遗漏、解释后果并让下游据此调整，才有依据重议分工。若后来发现评价者自己引用了过期规则，就应重看受影响的评价和分工，不能把错误判据造成的分歧算成成员失职。

## 持续研发与实际履职 {#continuity}

持续研发关心同一产品的责任怎样延续。每次变化都会遇到已在使用的版本、既有用户的权利和未完成的工作。团队要能查明哪些规则已经生效，哪些行为实际改变，原先的验证还支持哪些用途。检验接续，要看下一位承担者能否从现行依据接手未完责任，直至用户得到结果或问题获得适当处置。

延续一项责任时，要分清三种情形。

- **同一成员持续履责**　保留必要的资料、环境和授权，让熟悉产品的人沿用已有判断。岗位可以换人，日常工作无须反复交给陌生的执行者。
- **跨专业接续**　让下一项活动取得上游的有效成果。例如，性能测试人员可以从已经采用的[主查询与附属栏目设计](../topics/web.md#primary-query)确定要观察的实际行为。
- **岗位换任**　原成员无法继续、能力要求变化或需要独立判断时，按实际职责调整分工。接任者须取得有效依据和未完事项，并具备相应的能力、条件与权限。

运行交接应使接手人查到实际服务的组合、仍受保护的人群、尚在处理的事项、最后干预时点及可用的处置权限。新任能据此识别一个不应继续的动作、在期限内阻止它并核实现场结果，才为这项责任的接续提供了证据。若止损由原负责人代做，应保留止损成功的事实，同时重新检查接手条件。

通用工程体系、团队组织与能力、产品开发实践在持续维护中相互影响。一次运行偏差可能源于共用方法未说明必要记录、本地采用缺少实际资料、成员误读了有效依据，或者有权者未能及时行动。应根据具体情况查明方法适用性、工作条件与责任履行的实际缺口。若多名成员取得同一份错误的导出结果，首先应恢复可靠的原始资料。不能把资料缺失归为成员能力不足；真实成因可能跨越多个层面，相关责任方分别改进。

## 通用方法、团队能力与实际履职的证据 {#evidence}

| 要支持的判断 | 可以改变判断的观察 | 这项观察仍不能证明什么 |
|---|---|---|
| 工程方法能迁移 | 换产品，核对新依赖。另一支团队按采用的规则从实际组合中找到了预设差异，并能解释它为何影响结果。 | 原产品的未完事项已有人接续。 |
| 团队能胜任 | 固定产品与工具，改变一个关键条件。成员能独立指出旧意见为何不能沿用，接手者也能说明应修正哪项结论。 | 当时线上已执行纠正。 |
| 这次工作已履行 | 核对实际组合、操作时点和受影响范围，查明现场已发生的改变及未恢复的事项。 | 换环境后同一方法仍有效，或原团队每位成员都能独立办到。 |

**判断者独立、证据来源独立、结果本身成立**，要分别查。两位复核者可以独立推理，却共同依赖一份转录错误的摘要。若另有权威原据证明结果正确，业务事实仍然成立。若放行还明确要求两条独立来源，该摘要的两个副本就不能满足要求。后来找到了这份摘要所据的原始登记，可以核对转录是否准确，但登记和它的转录仍只提供一条事实来源。来源记录缺失时，独立性待查。若只规定由不同人员独立作判断，就应核实他们实际怎样判断，不擅自增加第二事实源的要求。

## 详述：角色、岗位、任职与权限 {#posts}

明确谁在团队中承担专业工作，先要区分四个概念。

- **Role（角色）** 是可以脱离具体团队讨论的职责概念。例如，测试人员的专业职责包括判断哪些证据足以说明产品行为符合要求。
- **Post（岗位）** 在具体组织里承载持续的职责，可以在原任者离开后继续存在。
- **Member（成员）** 指人或智能体在特定组织中的成员身份。
- **Membership（成员关系）** 说明成员以何种身份参与哪个组织。

同一智能体可以沿用原有身份参与不同团队，在各团队的任职分别确定。万维网联盟（W3C）的《The Organization Ontology》（组织本体，简称 ORG）用以下关系描述组织中的岗位与角色。

- **holds** 从任职者指向所担任的 Post，反向沿 **heldBy** 可以查到谁在任。
- **postIn** 指明 Post 所在的组织。个人保留的代理人岗位按本书的[岗位归属与任职](../topics/team.md#team-posts)表达，不能由此把个人推定为组织。
- **role** 可以把 Post 关联到 Role，也可以说明某个 Member 通过 Membership 以何种身份参与组织。

这两条路径回答的问题不同。某人以质量顾问身份参与工作，可以有明确的成员关系，仍未必担任该组织的质量负责人。判断一项工作归谁承担，还要查任职依据、时期与范围。**Authority（权限）** 则要指明哪些决定或行动获准、受到哪些条件约束。一次测试任务可以结束，持续判断产品质量的岗位责任仍在。把任职同当前能力、独立性和决定效力分开考察，是本书的应用，见[原义与应用边界](../lookup/sources.md#responsibility-sources)。[两位架构师的任职安排](../topics/team.md#team-posts)说明同一专业职责如何配置到 Chief 和 Worker 两类岗位。

确定是否可以兼岗，要看专业能力、工作量、授权和独立性条件。若要求由未参与实现的人评议，原作者不能以另一个岗位的名义签作独立意见。在[通用方法、团队能力与实际履职的证据](#evidence)中，来源独立又是另一项条件。两人可以共用准确的候选版本清单，一人证明测的是哪一版，另一人从适用规则独立推出该版应有的行为。

技术环境说明谁可以建立会话、访问资料和传递消息。任职说明谁应当持续承担工作。授权说明谁在什么条件下可以代表谁决定或行动。把三者混在一起，最容易在换人时出错。新任者可能已经接到资料，却没有取得前任的个人特许。前任有效作出的产品决定也不会因此自动失效。

### 配置管理与发布的分工实例 {#configuration-posts}

预约服务要更换场地接口的授权核对方式。界面和服务程序的版本号都没有变，旧报告还能用吗？配置管理人员先查明原报告所用的接口、授权规则、制品和环境。测试人员针对差异，判断原报告中哪些结论仍然成立。例如，场地名称的显示检查也许还能沿用，原持有人改期后能否继续使用旧凭据，却要按新接口重新验证。

下面只画这支团队承担相关工作的部分成员，岗位与任职均为教学设定。本书将持续维护配置身份、变更状态及证据适用范围的工作单独归为软件配置管理。AWS 的十四类角色没有单列这一项，相关工作分布在[需求追溯](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md)、构建和[生产发布记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md)等工作中。

![开发岗由乙担任，测试岗由丙担任，丁兼任配置管理岗和发布与运行岗。发布与运行岗同时承担发布管理和可靠性工程。](../public/organization-posts.svg)

**图　五项专业职责、四个岗位、三名成员。** 从右往左读，成员任职于岗位，岗位承担相应的专业职责。发布与运行岗合并了两项职责，丁又同时担任两个岗位。若规定配置核查者必须独立于发布执行者，丁不能通过切换身份满足这一要求。Chief 须另行安排合格的核查者，保留原有的独立性要求。

若戊接任配置管理岗，丁仍可负责发布与运行。交接时，戊需要取得原报告、变更范围和待核结论。若只能看到相同的程序版本号，他应指出尚缺接口与授权规则的依据。即使可以查阅这些材料，能否签认配置记录仍取决于本次任职与授权，参见[责任与决定权](./working-agreements.md#working-agreements-12)。

预约团队可以把配置管理的责任对象、专业判断、交付结果与胜任条件写成一份 [Role Profile（角色说明）](#competence)。文件导出团队也可以采用这份说明。两支团队都需要重建当时的有效组合。预约团队要追到场地接口和代办资格，导出团队则要追到模板修订、转换服务和文件保存条件。角色说明可以共用，岗位对哪种产品负责、成员熟悉什么业务、谁能批准变更，都要按实际组织安排。

以预约团队的多组件配置管理为例，团队可以选用以下五项 [SFIA 9 技能](https://sfia-online.org/en/sfia-9)描述岗位所需能力。等级取自各项技能的职责描述，具体任务由本例的产品条件决定。

- **[配置管理 CFMG](https://sfia-online.org/en/sfia-9/skills/configuration-management)，4 级**。商定需要唯一识别的配置项，建立维护和审计记录的办法，使接手人能重建接口、授权规则与制品的有效组合。
- **[变更控制 CHMG](https://sfia-online.org/en/sfia-9/skills/change-control)，3 级**。依照既定程序处理和报告变更请求，说明本次接口调整涉及的范围和进度。
- **[质量保证 QUAS](https://sfia-online.org/en/sfia-9/skills/quality-assurance)，3 级**。从记录核对规定的测试和控制活动是否执行，指出缺少的证据。
- **[发布管理 RELM](https://sfia-online.org/en/sfia-9/skills/release-and-deployment)，3 级**。按既定程序协调发布，记录结果，向相关人员报告实际采用的组合与原候选的差异。
- **[度量 MEAS](https://sfia-online.org/en/sfia-9/skills/measurement)，3 级**。按约定口径收集、维护和分析数据。报告配置核查覆盖范围时，单列尚未查清的部分。

如果工作限于按既定标识规则核查组件、修正记录并参与审计，可以参照 CFMG 3 级。要求成员制定标识规则、建立跨组件维护办法，才需要考察更深的职责。这里的五项组合由示例团队选定，SFIA 没有据此指定独立岗位。成员具备相应技能，发布许可仍由实际授权决定。

## AWS 十四种专业角色与阶段分工 {#aws-roles}

本节说明各专业的职责和协作关系。查某个阶段由谁对具体成果负主要责任，可直接打开[专业角色与阶段主责分布](../topics/roles.md#role-matrix)。同一专业在一项工作中承担主责，在另一项工作中可能只提供意见。

- **价值、规则与对外承诺**　[Product Sponsor](#role-product-sponsor) · [Product Owner](#role-product-owner) · [Business Analyst](#role-business-analyst) · [Sales & Marketing](#role-sales-marketing)
- **设计决策与实现约束**　[UI/UX Designer](#role-ui-ux-designer) · [Architect](#role-architect) · [Security & Compliance](#role-security-compliance) · [Developer](#role-developer)
- **交付条件与专业核验**　[Project Manager (Delivery)](#role-project-manager) · [QA / Tester](#role-qa-tester) · [Release Manager](#role-release-manager)
- **实际服务与用户反馈**　[Site Reliability Engineer](#role-site-reliability-engineer) · [Technical Writer](#role-technical-writer) · [Customer Support / Success](#role-customer-support)

按阶段读，能看到一项工作需要哪些人。反过来沿专业责任读，才能发现一份早期意见在什么地方会被用错。设想订阅服务要改价。决定值不值得做、保证旧合同按原价结算、出现争议后找回事实，分别需要哪些贡献？

下面按协作关系重组 [AWS 固定版角色卡](../lookup/sources.md#role-cards)的十四种 Role。各阶段链接按角色卡里的成果分工归类。**主责**表示在该阶段至少有一项成果由这个 Role 对结果负责（A）。**协作**表示在该阶段有承担具体工作的记录（R），但未列 A。两者都不能单独证明业务批准权。阶段章末的索引另按流程总表列出参与方，不从排列次序推定 A 或 R。已列主责的阶段还可能参与其他成果。原卡不穷列咨询与知会，未列阶段仍可能需要专业意见。各角色的应用、反例和交接方式是本书结合调价场景的分析。读者可以对照[各角色的原始说明](../lookup/sources.md#role-cards)。

这些角色描述工作所需的专业贡献。Post 才说明在具体组织中由哪个岗位持续承接。Chief 要使各专业意见能够共同支撑交付，Worker 按分工实际作出专业判断。赞助人和 Product Owner 可以来自执行团队之外。不能把十四种贡献逐一换成十四个 Worker，也不能把决定权全收给 Chief。

### 价值、规则与对外承诺 {#role-group-product-sponsor}

#### Product Sponsor（产品赞助人） {#role-product-sponsor}

从战略与可投入资源判断机会是否值得支持。早期决定能花多少代价查明问题，计划阶段落实资源，运行后比较实际收益与放弃的其他机会。商业赞助人能调配经费，未必有权豁免一项法定义务。

赞助人需要能比较不同投入的机会成本。若旧合同的补贴成本尚不明确，应把可承担的支出范围和重议条件交给 Product Owner，供其选择试行范围。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

#### Product Owner（产品负责人） {#role-product-owner}

决定产品下一步做什么。把机会写成可以被推翻的收益预期，再将它落实在范围、优先次序、接受增量和开放选择里。这里的 Product Owner 是 AWS 样例中的一种 Role。本书另用同一名称讨论 Human Owner 与 Personal Agent 怎样共同履行产品责任。无论采用哪种安排，都要单独查证 Delegate 可以代行哪些决定。

将旧合同续订、转套餐和新签约按价值与风险排序时，要能解释延后一项改变会影响谁。把选定范围和必须保护的权益交给业务分析与设计人员。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Launch](../development/launch.md#phase-launch)、[Iterate](../development/iterate.md#phase-iterate)。协作　[Design](../development/design.md#phase-design)、[Verify](../development/verify.md#phase-verify)、[Operate](../development/operate.md#phase-operate)。

#### Business Analyst（业务分析师） {#role-business-analyst}

找出实际业务规则与期望改变之间的差距。把收费、例外和存量权益写成能核对的条件，协助验证并追踪收益。要求获得批准是他要促成的结果，批准仍要出自有权者。上线后若申诉减少，先查申诉入口是否仍然可用。

分析人员可用处在调价日前后的合同逐笔推算，把预期金额和适用条款一起交给开发与测试人员。遇到条款冲突，先请有权解释合同的一方明确适用规则。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

#### Sales & Marketing（销售与市场） {#role-sales-marketing}

辨别目标人群为何选择或放弃服务。把竞争和价格依据交给 Product Owner，将获准的供应范围转成可说明的定价、培训和上市信息。若试点只覆盖一地，宣传承诺全国可用会改变履约风险，应在公告前纠正。

对比公开报价和销售人员实际可选的方案，才能发现渠道差异。把地区限制和存量客户例外交给销售及支持人员，避免沿用旧话术作出新承诺。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)。协作　[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Iterate](../development/iterate.md#phase-iterate)。

### 设计决策与实现约束 {#role-group-ui-ux-designer}

#### UI/UX Designer（界面与体验设计师） {#role-ui-ux-designer}

研究人的实际操作和信息需要。把入口、选择、错误恢复和辅助技术的需要交给实现与验证人员。若视力正常的人能分辨价格变动，屏幕阅读器却没有读出更新，视觉一致的结论仍在，团队还须重新判断使用屏幕阅读器的人能否完成操作。

让用户在确认前指出本期和下期各付多少，能揭示页面上的信息是否足以作选择。把观察到的误解、修改后的交互及读屏要求交给开发与测试人员。

主责　[Discover](../development/discover.md#phase-discover)、[Design](../development/design.md#phase-design)、[Verify](../development/verify.md#phase-verify)。协作　[Iterate](../development/iterate.md#phase-iterate)。

#### Architect（架构师） {#role-architect}

说明方案的系统边界、依赖和质量代价，给计划提供技能与资源要求。若离线缓存无法及时执行价格撤销，先说明可保证的时限，再请产品一侧选择限制离线功能还是改变承诺。架构师不能自行延长价格有效期。

架构师可以沿报价、缓存和结算追踪同一个价格版本，把失效传播的最迟时间、降级办法与资源需求交给开发、运行和计划人员。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

#### Security & Compliance（安全与合规） {#role-security-compliance}

从处理目的、适用义务和风险提出控制要求，查设计与上线证据，运行后追踪控制是否仍然有效。例如为计费保留的联系方式能否再用于推广，须另查用途和依据。记录可读不等于获准再用。

沿数据从采集到再利用的路径分析风险，指出谁能访问合同、应保留哪些依据、何时停止使用。将必要的控制交给设计与运行人员，未决的适用性问题交有权机构解释。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

#### Developer（开发人员） {#role-developer}

把设计变成可组合的增量，交出可复查的构建、测试及迁移结果。重试可能造成二次扣款时，应说明如何辨认同一请求，把无法确定的交易留给对账与补救。仅重发一次成功，不能据此通知用户首笔已撤销。

开发人员需要能复现扣费请求已生效但回复丢失的情况。把请求标识、对应账目和重试行为交给质量与运行人员，使他们可以分别复查重复扣费风险和实际到账情况。

主责　[Define](../development/define.md#phase-define)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Iterate](../development/iterate.md#phase-iterate)。协作　[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Operate](../development/operate.md#phase-operate)。

### 交付条件与专业核验 {#role-group-project-manager}

#### Project Manager (Delivery)（项目经理） {#role-project-manager}

管理交付范围、进度、费用、风险和跨队依赖。把一项承诺落实到具体工作，明确由谁负责、可用哪些资源，汇集就绪状态，交付后跟踪遗留依赖。外方没有承诺提供核账接口时，排期不能使依赖成立，须调整交付范围或顺序。

能够区分“接口将在某日提供”和“对方已承诺提供哪一版接口”，才能发现安排中的空缺。把受影响的任务、最迟可等待时间和替代顺序交给 Chief 统筹。

主责　[Discover](../development/discover.md#phase-discover)、[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

#### QA / Tester（质量与测试） {#role-qa-tester}

按业务风险设计能揭露错误的验证。发现机会时虽无该角色主责的成果，团队仍可及早质疑成功指标是否排除了失败者。从定义阶段的要求覆盖，经过自动回归、用户验收，直到首批现场核实，始终要能说明预期从何而来。智能体能汇集用户验收意见，不因此取得签认权。

测试人员应能从合同独立推导边界金额，选出能暴露舍入错误的输入，向 Chief 和发布负责人说明哪些组合已核实、哪些用户仍有风险。

主责　[Define](../development/define.md#phase-define)、[Design](../development/design.md#phase-design)、[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Iterate](../development/iterate.md#phase-iterate)。

#### Release Manager（发布负责人） {#role-release-manager}

组织投放、验证环境、跨团队切换和回退。计划时明确暂停条件，验证时核预发布环境，开放时协调批次。能把程序退回旧版本，未必能撤销已记账的费用。影响用户的决定另查授权和补救条件。

发布负责人要能推演新旧计费程序并存时怎样暂停切换。把每批适用对象、停止信号和可恢复的状态交给值班人员，明确哪些异常需要业务人员另行补救。

主责　[Plan](../development/plan.md#phase-plan)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)。

### 实际服务与用户反馈 {#role-group-site-reliability-engineer}

#### Site Reliability Engineer（站点可靠性工程师） {#role-site-reliability-engineer}

把可靠性目标落实到容量、监测、值守和恢复。验证时模拟外部依赖中断，开放时确认采集的确是新流量，运行时查明哪些交易还在途中。错误率恢复正常，不能证明前一批交易已经结清。

值班人员需要能从原始请求追到未结账目，识别没有上报的失败。把影响范围和恢复时限交给处置人员，把尚未恢复的个案交给支持人员跟进。

主责　[Plan](../development/plan.md#phase-plan)、[Build](../development/build.md#phase-build)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)。协作　[Design](../development/design.md#phase-design)。

#### Technical Writer（技术写作者） {#role-technical-writer}

使实际使用者和支持人员能据当前规则行动。核对说明与用户实际使用的界面，发布时写明适用版本和例外，运行后用误解修订知识库。入口分批开放时，必须让仍留在旧版的用户找到相应说明。

使用实际账户完成续订流程，对照操作说明、页面和账单。向用户及支持人员提供适用于相关版本的操作说明，并向设计人员指出当前界面无法清楚表达的使用条件。

主责　[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)。

#### Customer Support / Success（客户支持与客户成功） {#role-customer-support}

安排启用、处理个案、跟踪持续使用和流失风险，再把可查的反馈送回产品选择。用户已收到退款但没有回复，实际到账和满意程度应分开记录。维护续约记录不授予重新议价或签约的权力。

从请求记录中区分看不懂账单、暂未到账和确实多扣，才能把个案交给适当的处理人。再把重复发生的条件和未覆盖的人群交给 Product Owner，供下一轮选择改进方向。

主责　[Define](../development/define.md#phase-define)、[Verify](../development/verify.md#phase-verify)、[Launch](../development/launch.md#phase-launch)、[Operate](../development/operate.md#phase-operate)、[Iterate](../development/iterate.md#phase-iterate)。

**把改价后的争议交还给团队。** 账单多收了一笔。若通用核对办法从来不记录合同适用期，维护者须改方法，再找受影响的采用方。若办法齐备，新成员却把合同签订日当成调价日，Chief 要查岗位所需的判断能力和谁可补位。若核对已正确识别错扣，退款却始终没人执行，则要追未完成的工作、执行权限和到账结果。三种缺口可以同时存在。改好方法不会自动退回这笔钱，退款成功也不能说明下次有人能识别错扣。

## 跨阶段的岗位职责与协作 {#professional-posts}

一家连锁店想让顾客到店就能取货。顾客出发前，需要知道货已经备好。门店要知道系统显示的库存里，哪些已经留给了别人。谁能说明顾客现在可以出发？从这个下游决定往回追，才能知道哪项责任要长期有人承担，哪些工作只在本轮需要。

**从业务规则到专业成果。** 业务分析人员要找到有权规定取货条件的人，分清账面有货、库存已锁定、店员已备好货和顾客已获通知。体验与架构人员据此设计提示、状态变更和例外处理。若一方在锁定库存时就提示出发，另一方却认为还须店员确认，团队就缺少一项决定。

**从能力到任职。** 假设一名成员已能查清两家门店间的库存错配，适合承担实现和部分调查。另一个岗位须在每轮开放前独立判断候选是否符合现行要求。这项责任需要从规则推出预期、辨认遗漏的输入、追查实际路由，并能把未证范围清楚交给放行人。会运行既有脚本不足以说明能作这种判断。即使同一成员确实具备两方面能力，现行规则若排除实现者担任独立核验人，Chief 仍须另行安排。

**从专业意见到决定。** 质量人员能认定跨店调拨还没测过，架构人员能指出断网时无法及时取得备货状态，运行人员能说明怎样暂停发出取货通知。能提出这三项意见，不等于能改写旧承诺、接受风险或执行切换。Chief 在授权内决定团队怎样补足专业工作，Delegate 带回影响产品价值和承诺的取舍。最终由有相应权力的人在实际职责范围内决定。权限不足的执行者可继续获准的调查，不得凭专业确信代行决定。

**从交付到下一轮。** 顾客到店却没取到货。支持人员需要知道当时哪家店确认过备货、通知是何时发出的、现在谁能安排补救。若交来的只是“验证通过”，就连应由谁继续处理也难判断。运行中找回的错配可能要求修订[共同方法](../development/engineering.md#transfer)，也可能只需纠正一处配置。沿下游工作实际使用的专业成果追查这些差异，区分问题源于规范缺失、能力不足、未履职，还是授权条件不成立。

**职业能力、岗位责任与自主分工。** 高水平的发布人员可能承担跨团队风险取舍，身边的 Agent 却只负责收集证据。反过来，一个范围极窄的回归活动可以在无人即时接手时受到可靠保护，团队却仍缺少能识别跨产品风险的人。前者要查岗位职责和承担者的经验，后者要查[具体活动中的工作分配](../evolution/autonomy.md#activity-scope)。二者都不能替组织授予风险豁免权。

## 从任职到可靠接续 {#handoff}

判断一个岗位能否交给新成员，先看他能否取得当前有效的规则和最后可信的成果，能否解释哪种差异会改变下游结论。查不到原件，优先修正接续条件。拿得到却无法辨认适用范围，需要补足能力或另行安排复核。已经能够正确判断，却还没取得必要权限，不能以培训代替授权。

**Handoff（责任交接）** 在责任实际转移时发生。交件方留下未完工作、适用依据、已知分歧和下一项处置责任。接手方应当能够沿同一原件说明当前状态，并作出符合现行要求的第一项判断。接收消息只证实通信。若成员继续承担原岗位，换一个会话仍可延续原任务，无须反复制造交接。若无人能在有效时限内接手，Chief 要明确临时替代者，或限制依赖该岗位的行动。

### 分派工作与转交结果 {#assignment}

**能看见工作窗口、能转交结果，都不等于有权分派专业工作。** 比如，门店已经备好货，顾客却没收到通知。Chief 决定分别查门店的备货记录和通知服务的发送记录。若 Chief 有权直接派工，也能联系两位 Worker，就可以分头安排，再对照同一笔订单的记录找出断点。

在另一种工作环境里，只有 Delegate 能向这两位成员发起任务。这个功能本身不授予派工权。若委托明确允许 Delegate 按 Chief 的分工发出任务，Delegate 才能在约定范围内分派。若只获准转交结果，就应由有权者安排工作。两位成员可以直接交件，也可以通过获准的渠道转交原件。无论走哪条路径，Worker 都要说明证据和限制，Chief 负责综合专业判断。若需要改变对顾客的承诺，Delegate 再把影响和选择带回 Product Owner 一侧。

### 前任暂时联系不上 {#interrupted-handoff}

前任刚提出扩大开放范围，随后失联。若只有他知道切换到哪一批，要求他先补一份交接说明，恰好把接续寄托在已经失去的条件上。平时作决定时就要能查到获准范围，执行系统要能指出哪一批已生效、哪一批还在排队。两种记录可以分别维护，只要能对应同一次变更。

Chief 先在权限内安排临时承担者，约定谁可以继续发出操作。接手人先确认自己的[工作环境与访问权限](../development/basis.md#basis-information)，再按[现行记录](../development/engineering.md#workspace)查到第二批已获准，但服务仍只对第一批开放。此时可以查第一批的服务质量。要启动第二批，还得排除切换正在途中、确认保护条件仍有效，并核对自己有执行权。查不清时暂停扩批，继续支持原用户。前任重新上线，双方先核实哪一步已由谁接过，避免各发一次指令。

这种接续会暴露不同的工程问题。系统根本不能分辨在途动作，需补[可观察性与恢复能力](../development/delivery.md#recovery-capacity)。能查而新成员不会判断，需补专业训练。若信息和能力都在，唯独没有获准接手的人，缺口在值守安排和授权。

## 换任后的职责与权限 {#succession}

交接要说明尚未完成的责任何时由谁接手、原承担者还要做什么，以及发生争议时由谁临时处置。对一项正在处理的异常，交接双方至少应对影响范围、已经采取的动作、最后干预时点和下一项责任有一致理解。其他参与者也须知道从何时起听取谁的处置意见。

同一次换任会留下不同的结果。原任在授权内作出的决定，未被撤销且仍适用时继续有效。职责随有效分工交给新任。原任个人取得的特许，则要查授权是否也覆盖新任。新任以往的专业成绩能支持相近条件下的能力判断，不能补上此刻缺失的许可。

若新任已明确接手，却只能看见告警、不能阻止动作，主责已经有人承担，处置能力仍有缺口。Chief 应及时落实有权且能行动的替代者，或收窄依赖这项保护的工作。新任可以正确判断并协调他人止损，不必亲自操作。查实际采取的第一项行动，可以检验接续是否奏效，不能仅凭这项行动反推何时正式任职。

[现场仍有未结事项](../evolution/service.md#outstanding)时，要指明谁继续处理。若多人都接手失败，先查是否共同缺少[必要的工程条件](../development/engineering.md#practice)，再判断是否要改变分工或补充训练。

接着读[跨阶段的职责与交接](./responsibility.md#responsibility)，从形成推荐追到换人以后谁能解除暂停。

**回到研发工作**　[Design　形成可实施的方案](../development/design.md#phase-design) · [Plan　落实执行与服务条件](../development/plan.md#phase-plan) · [Verify　核实开放条件](../development/verify.md#phase-verify) · [Operate　维持服务与价值](../development/operate.md#phase-operate)

<details>
<summary>随书宣讲 · 本章相关页</summary>

[宣讲 27 · 专业职责、岗位和任职分别说明什么](../talks/web.md#slide-12)

[宣讲 31 · 分派专业工作需要明确权限](../talks/web.md#slide-15)

[宣讲 90 · 从发布值守转入日常服务](../talks/web.md#slide-60)

[宣讲 80 · 用独立的业务记录确定预期结果](../talks/web.md#slide-48)

[宣讲 29 · 接替一项工作，其他职责仍然存在](../talks/web.md#slide-13)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[随书宣讲逐页讲稿](../talks/web.md#talk-web)
