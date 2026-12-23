# Plan　落实执行与服务条件 {#phase-plan}

> **本章要点**　Plan 把可实施的方案转成团队能着手、能交接、能据实调整的工作安排。

Plan 的成果包括明确先后与完成条件的工作项、落实到人员与时段的资源承诺、实际可用的环境和资料，以及测试与服务准备。团队据此区分可立即开始的工作、可以并行的工作和仍须等待前置条件的工作。安排还要给出由谁排除障碍、哪些变化需要调整方案或重新确认产品承诺。

例如，招聘资料查阅功能的设计已经确定，资料提供方也承诺了接入数据，但开发人员仍拿不到任何经授权的真实记录。若当前任务只是设计界面对异常的处理，可以先用明确标注的模拟数据推进；若任务是检验权限规则与真实数据的处理结果，就必须等指定资料和使用条件实际就绪。资源承诺不等于可开工的工作条件。

## 将已经形成的产品约定变成实际工程工作 {#plan-from-product-to-work}

计划从一批可交付的结果推导工作。设计已有依据的部分可以进入实现，未知的接口能力可以先安排调查。团队要说明调查结果将改变哪项设计、谁能决定采用它。把“对接设施方”填进进度表，并没有解决接口能否保护用户权益的问题。

沿用[会议室案例](./design.md#booking-design)。首期代交与查询要保证旧预约 R1 的迟到通知不影响新预约 R2。后来提出的代办取消涉及实际改变预约。两项工作可能使用同一套设施方接口，所需的权限、保护措施和测试条件却不同。

在这个例子中，产品负责人按产品承诺和获准的投入选择本批结果，担任 Chief 的成员组织专业工作，项目经理协调时间、资源和依赖。各专业人员提出必要条件，说明能交付什么。受任的 Delegate 可以查清资源缺口、准备取舍意见；替设施方承诺分配房间超出了这项委任。

**以能共同实现的结果划分工作。** 一次代办涉及用户确认、身份、授权、接口、取消动作、结果回传和异常接手。若交出按钮时服务方还无法辨认被确认的预约，按钮可以供体验研究，却不能交作代办服务。按职责和依赖选择可独立交接的成果，不要求每个岗位各领一张工单。

### 计划、权限与实际状态

进度安排记录何者需要何种资源、预期在哪个时段推进或形成结果；实际已开始、等待、受阻、已提交、专业接收则是由真实活动形成的事实，不能从计划日期自动推出。负责人应说明重要时点的依据，来自资源实际可用时间、业务期限、相互依赖、风险和估算，而不是填一个固定钟点等着再查看。

[工作项](../topics/engineering/work-management.md#work-definition)让承担者能持续追踪结果。专业活动产生具体设计、实现或意见，工具的一次运行只记录其中一次执行。成员应能沿原工作项取得适用设计、配置与依据，查明[实际进展](../topics/engineering/work-management.md#work-status)，无须反复抄录。需要独立判断时，计划中就得落实适格人员和独立取件条件。

简单改变可沿用仍然适用的方法、授权和环境。当改变涉及存量、外部动作、多个应用或重大运行后果时，应单独说明关键依赖和不能越过的边界。

## 最小可交付范围与资源承诺

Product Owner（产品负责人）根据预期价值和工作依赖确定优先级。Chief 组织团队安排实施；承担项目经理（Project Manager）专业职责的成员落实人员、里程碑、经费、外部日程与沟通安排。架构人员辨认须先完成的技术准备，说明需要哪些专业能力。

先选一项可以独立使用的改变，沿使用路径分解到实现、验证、投放和支持。若某项工作依赖未到的材料，要知道它能否先在隔离条件下推进，哪些判断必须等原件。在 Amazon Web Services（AWS）的样例中，Product Sponsor（产品赞助人）确认资源安排、优先级、工期与投入基线。经费获准后，仍要查清各项资源何时可用。实际组织也可在持续授权内安排一项改变。工作依赖改变时，要看它影响本次任务还是整个履约日期。

**能否按期交付，取决于哪些工作真的能同时做。** 假设准备候选版本要四小时，准备独立核验所需的数据要三小时。两项完成后，联合核验还要两小时。若两组人能用各自的环境同时准备，且交接不耗时，最早六小时可以交件。若两项准备必须全程独占同一套环境，最早就要九小时。如果约定七小时后交件，团队在开工前就能算出，照现有安排会晚两小时。

项目负责人应先查能否调入另一套符合要求的环境。若做不到，就要把新的交付预期和影响带给有权调整日期或范围的人。排期紧张不能成为团队自行取消独立核验的理由。

### 专业能力须在相关工作开始前到位 {#plan-skills}

AWS 原表把两项容易混淆的工作分开。Architect（架构师）识别所需技能，Project Manager (Delivery)（项目经理）帮助成员开始工作。章末对照表中的第 319、333 行指 AWS 固定版原流程表的行号。前者要说清需要多深的经验、在哪项工作开始前需要。后者可以用环境已通、第一次提交已通过自动检查来判断能否着手工作。

假如团队要迁移旧数据，第一份提交成功，仍不能说明成员会认出“格式转对了，原有权益却变了”。安排任务时应让具备业务和数据经验的人在设计转换规则时就参与，留下能暴露这类错配的旧记录与预期结果。只有到上线前才找他们，可能连对照所需的旧事实都已丢失。关于如何认定这种[专业胜任](../organization/team.md#performance)，要看实际判断及其后果。

## 在安排工作前，落实项目采用的办法 {#plan-adoption-conditions}

团队采用已有工程规范时，先对照它成立的条件：本次工作面对哪些资料与风险，用哪套环境和工具，交件由谁取得，该专业是否能以任职身份处理实际对象。已有团队可以沿用在当前范围仍有效的规范、环境和交接记录。第一次使用新服务，或者运行环境、数据边界、人员权限已改变，则针对受影响范围补足前提。一个培训签到或管理员演示，只能说明人员参加过或环境存在；安排实际工作须能说明承担者可以在允许的入口处理哪一类对象，并交回什么结果。

计划人员需要区分三种工作前提。

- **资源承诺** 明确获准安排的资金额度和人员时段。
- **环境、接口和资料** 要能满足本次工作的实际用途。
- **承担工作的成员** 需要[具备相应能力并获准履职](./practices.md#practice-27)，才能接下工作并对结果负责。

如果只能使用合成资料，可作界面联调并观察交互；真实接口、权限和故障恢复要另用相应条件取得证据。例如，培训记录可以说明成员学过某项方法。能否接手，还要看他能否在[本次工作环境](./basis.md#basis-information)中取得所需资料、识别异常并采取获准的措施。

[采用共用工程方法](../topics/engineering/assets.md#local-fit)时，计划人员要把方法要求落实到[本次工作的环境](../topics/work-environment.md#facilities-conditions)。例如，需要测试旧客户端与新服务的兼容性，就要提前取得相应版本、测试身份、数据权限和可访问的服务入口。任何一项缺失都可能推迟联调。交接时由实际使用人试取指定版本、复现一次受限操作，说明[工作条件](../topics/work-environment.md#environment-contract)能支持哪项专业结论。

## 实施条件与发现失败的能力

可靠性工程人员准备运行环境，打通持续集成与交付流程。架构人员设计观测与功能开关，质量人员安排测试数据、预期依据、独立性和代表性环境，发布人员准备分批开放与回退。安全与合规工作要说明交付通路怎样受保护，必要的证据由谁形成，发生异常时谁能及时接手。它们彼此制约。能关闭新入口，却无法限制已在途的动作，就不能把这个开关当成完整的保护。

制定服务目标要先明确测量方法。

- **Service Level Indicator（服务水平指标，SLI）** 定义要量化的服务表现和测量方法。团队按这套方法观察实际运行，才得到相应时段的实测值。
- **Service Level Objective（服务水平目标，SLO）** 规定该指标在指定范围和期间内的目标。

在 Plan 就应说清分母、时间窗和失败口径。例如，授权请求成功率要看有效请求实际办成了多少，不能把正确拒绝无权请求视为必须消除的失败。即使成功率很高，把资料交给无权取得的人仍是一次越权披露。业务分析人员另要说明何时、怎样观察预期收益，参见[服务目标与发布条件](../lookup/sources.md#discipline-sources)。

## 及早安排能改变决定的观察 {#basis-work-plan}

架构人员设计怎样记录行为，先问下一位使用证据的人要作什么判断。若 Product Owner 关心目标人群能否取得正确内容，计数“点击查看”只说明有人发起尝试。质量人员需要辨认本次实际响应，运行人员还要知道迟到和重试怎样影响计数。约定事件含义、必要字段、接收方和允许的保留范围，才能交给开发人员实现。

AWS 样例另列合规证据计划，按控制项目说明来源、产生者和频率。若业务统计用匿名汇总就足够，不能借未来可能有争议之名保存全部正文。反过来，只有总数也无法证明一笔争议操作。[Build](./build.md#basis-work-build) 要能说明两种用途各自实现到了哪里。

### 设计依据怎样交给实施人员 {#adoption-for-work}

以[旧工作项的关闭原因](../topics/prototype.md#status-delivery)为教学例。如果产品要求保留原因未知的记录，数据迁移人员需要取得旧版样本及映射规则，开发人员需要明确旧客户端更新别的字段时应保留什么，质量人员还须能从迁移前的记录独立辨认原义。三方可以共用规则，却各有不同的工作条件。

若只有设计者的临时环境能读取旧记录，交换文档也无法开始迁移演练。可先在允许的范围内准备脱敏样本，保留原因缺失、相互矛盾等能区分不同处理办法的情形。若样本只代表一种旧版本，就应把其他版本的迁移安排留待相应依据齐备后再定。

以部署为例。计划阶段可以交出写明先后顺序、停止条件和回退办法的操作手册。若手册要求切回旧配置，接手者却取不到那个修订，计划就仍有缺口。能取得旧配置以后，还要在适用组合上演练。手册、演练结果与生产部署记录分别回答准备怎样做、在何种条件下试过、现场实际做了什么。

## 从计划到可开始的工作 {#ready-work}

在 AWS 的[工作拆分示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md)中，Product Owner 安排先后次序，Business Analyst（业务分析师）帮助明确每项工作的用途、依赖和可检验的接受条件。工程人员据此估算工作量。**一件事值得优先做，仍可能缺少开工条件。**

Chief（团队负责人）安排[胜任且能履职的人](../organization/team.md#performance)，查明本轮能完成哪一部分。若已委任 [Delegate](../organization/team.md#posts)（代理人岗位），它可以核对承诺与可用资源之间的差额，把需要追加的投入和可选方案带给有决定权的人。工程条件是否具备，仍由承担实际工作的专业人员判断。

安排工作前要分开[临时活动和持续岗位](../organization/responsibility.md#post-work)。若本轮要求独立意见，负责人还要查明谁参与过实现，不能凭另一个岗位名称认定独立。

采用现成办法时，从[项目的风险与裁剪依据](./engineering.md#tailoring)判断哪些保护要保留。若是第一次建设这款产品，先把[一项用户承诺](./engineering.md#first-adoption)落实到工作依据和使用环境，再看 [Chief 如何安排专业分工](../organization/team.md#staffing)。由管理员演示过一次的操作，换成负责值守的成员，可能连所需记录都读不到。

交给 [Build](./build.md#phase-build) 的工作，要有明确的优先次序和完成条件，承担者也要拿得到资料、用得上环境、能把结果交给下游。若关键假设尚未证实、依赖迟到或风险扩大，团队须区分哪些工作可继续，哪些应暂缓，谁有权改变原定范围。可按[通用实践](./engineering.md#practice)辨明哪些证据能替换，哪些依赖不能绕过。

开工后，原来的条件也会改变。负责联调的成员发现自己无权访问测试环境时，先说明哪项工作受阻。Chief 要查限制针对个人、环境还是整项业务。若另一位成员已经获准、也具备相应能力，就把尚未完成的操作和当前状态交给他，确认他能从正确的位置继续。这里换的是承担联调工作的成员，岗位仍然保留。即使接任者已经到位，也要确认他本人能使用本轮环境，不能沿用前任的个人特许。若整个环境都不允许处理这类资料，换人也无济于事。团队应调整顺序，由有权者决定是否改变使用条件。要判断工作有没有恢复，得看原来受阻的那一步现在能否实际推进。

### 首期联调需要直接辨认 R1 和 R2 {#booking-plan}

**教学推演**　设施方同意和团队一起测试 A 会议室 14:00 至 15:00 的预订。双方要查清，旧预约 R1 的取消通知迟到时，组织者还能否看到有效的新预约 R2。管理员能调出两笔记录，下一班接手联调的成员却只能看到房间在这个时段已被占用。

**能查到占用，仍分不清是哪笔预约。** Chief 可以先安排开发人员用模拟通知调试界面。要和设施方一起核对处理结果，得让接手人能在获准的测试环境中按编号查到两笔记录，或由有权的设施方人员配合核对。

假设上一班的同事已经安排了那条延迟发送的通知。接手人能找到同一次测试，确认 R1 已撤销、R2 已生效，还能接着观察通知到达后的变化，这项联调才能继续。若只能重新演示一次普通预订，原来的问题仍查不下去。

[上一例　Design](./design.md#booking-design)　·　[下一例　Build](./build.md#booking-build)

### 后续代办试点的专业分工 {#booking-cancel-plan}

[D1 只允许研究，D2 确定试点边界，D3 确定技术保护](./design.md#design-delegated-change)。以下教学安排只适用于甲场地的受控开发和交付。既有基线 BL2 继续保护原预约，乙场地、长期授权与真实开放均在范围外。

- **业务分析师与体验设计师**把“确认的是哪笔有效预约、允许取消的身份与范围、确认后预约改变怎样处理、结果未知时给用户何种说明”落实到同一份有效规格和体验设计。界面不只是按钮，还要让使用者理解实际后果。若已存在这些约定且仍适用，无须重写。产出供开发和质量人员形成一致预期。
- **架构与接口设计**明确助理、产品服务、设施方的职责边界，核对资格及确认对象的权威位置，处理重复请求、改期、失去响应和明确拒绝。产品团队不得承诺外部设施方尚未接受的保证。对于尚未知的接口能力，可安排小范围研究，而非将其当既定条件。
- **开发与配置管理人员**取得固定设计与依赖，安排受控工作树、真实源码调试、依赖与构建方式、候选和版本身份、编译/生成说明及交给质量人员的入口。前端交互与本地接口适配在既有契约明确时可用合成对象并行开始；如果双方需要修改同一共享记录、配置或工作树，必须给实际隔离或明确协调方式。
- **质量人员**从 BL2、已批准的变化及设施方允许提供的业务原记录独立形成预期，先设计能暴露“旧确认错误取消新预约”的条件。可与实现并行准备隔离数据、正常取消、重复重试、变更后过期确认、授权不足、真正结果未知等场景；实际专业结论必须等与候选相应的真实条件和对象到位。不能把程序这次算出的字段当作唯一预期。
- **可靠性、安全/合规、客户支持和交付人员**提前说明何种日志或业务原据需要保留、什么身份可取得、未知结果怎样处理、怎样识别服务受阻、哪些事故必须及时交有权者；受控试点才有的保护措施不能未经设计直接移入正式生产。质量意见、接收代表的判断和产品负责人开放权限保持区别。

假设甲场地暂时只提供合成数据。开发人员可以调试本地交互，质量人员可以从有效规则推导预期。若设施方已承诺提供测试身份，项目经理应明确谁跟进、何时可取得、恢复后从哪一步接续。若设施方明确无法在办理时核对确认对象，继续等账号解决不了问题，应回到设计；没有可行方案才重议产品承诺。

把以上分工写入实际安排时，注明每项成果由谁取得、哪些前提仍有效、退回后谁继续处理以及时间估计如何改变。接下来由[开发人员形成候选](./build.md#booking-cancel-build)。计划中列明了试点接收者，只能说明将由谁判断。

## 依赖变化后的计划调整 {#plan-changing-dependencies}

同一个测试活动往往包含几项开始条件不同的工作。状态规则确定后，测试人员可以设计竞争预约的场景。等候选版本、配置和实际记录都能取得，才可以报告它在这次竞争中的表现。详见[预约工作如何安排并行与等待](../topics/work-management.md#work-dependencies)。

设计与测试可以先用模拟接口，前提是双方已约定怎样识别预约、怎样表示撤销。即使设施方还没提供测试账号，开发人员也能据此实现预订界面。质量人员可以同时用独立的测试数据模拟迟到的通知。若两组人必须修改同一份数据，就要先划定各自的写入范围。无法隔离时，两项工作须依次进行。

要与设施方核对实际结果，负责联调的成员还得获准查询原预约 R1 和新预约 R2 的记录。等待这项权限期间，开发界面和独立设计测试仍可继续。若测试数据在当天清除，次日才开通只读权限，两项条件分别落实却没有重合的观察时段。负责人应在数据清除前争取获准的保留方式，或重新安排一组能完整观察的试验。

![界面实现与测试准备可用互不干扰的模拟数据并行开展。真实联调需要查询权限。接口无法区分预约时，调整方案回到 Design，改变承诺回到 Define。](../public/plan-work-dependencies.svg)

*图　模拟条件支持并行准备，正式联调还需要共同可用的真实条件。*

**[依赖条件改变](./practices.md#practice-28)时，团队先判断原方案还能否实现。** 如果只是账号晚到，处理的是资源和排期，项目经理可以在已获准范围内调序；如果接口根本无法按预约编号区分结果，Architect 和业务分析师要回到 Design 比较其他接口和限制；若所有方案都无法兑现原来的产品承诺，就由 Product Owner 带回 Define 重议。团队在工作项中写清暂缓范围和恢复条件。本例暂停的是正式核对。模拟联调的结果仍然有效，但只能说明界面在模拟条件下的表现。在 Plan 明确这些条件，测试和发布人员就能在 Build 区分哪些结果可以比较，哪些还需要补测。

## 专业案例　资源承诺与实际工作条件 {#example-plan}

网店已经获得建设自提服务的预算，仓库下月才能提供联调环境。团队可以先用模拟库存做好地点选择和缺货提示。要证明两个人同时下单不会取走最后一件货，仍需知道仓库怎样锁定库存、何时释放，并在相应条件下观察并发请求的结果。

若只是环境晚到，调整顺序即可。若仓库只能报告库存，根本不能锁定，就该回到 Design。若因此只能承诺到店再确认有无现货，产品承诺也要带回 Define。经费已承诺、[团队已受托](../organization/team.md#accepting-work)、某项工作今天能开始，各有自己的依据。

当顾客只剩几分钟可以付款，值班人员还来得及处理库存冲突吗？从库存锁定到付款期限之间，要扣除发现问题、传递消息和指令真正生效的时间。若替补即刻到岗也赶不上，就得按[可干预时间](../evolution/professional-autonomy.md#takeover-window)调整分工、限制开放范围或重做保护。

回到最初的排期。第一批工作可以先把顾客选店、下单和收到库存答复这几步接起来。模拟仓库能让团队及早看出缺货提示是否误导顾客。等到真实接口可用，[Build](./build.md#phase-build) 还要回答另一个问题。几个部件共同运行时，系统真的能为顾客保住那件货吗？

## Plan 的来源与应用范围 {#basis-plan}

[按专业角色查阅 Plan 的成果与主责](../topics/roles/plan.md#roles-plan)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Plan 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/README.md) · [固定流程原表第 318–351 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L318-L351) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（28 项工作产物，6 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 识别缺少的技能 | [Architect](../organization/team.md#role-architect) | [技术技能需求](../topics/roles/plan.md#aws-l319) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md) · [319](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L319) |
| 排列技术里程碑 | [Architect](../organization/team.md#role-architect) | [技术里程碑计划](../topics/roles/plan.md#aws-l322) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/technical-milestone-plan.md) · [322](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L322) |
| 维护候选工作顺序 | [Product Owner](../organization/team.md#role-product-owner) | [已排序的待办事项](../topics/roles/plan.md#aws-l325) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/prioritized-backlog.md) · [325](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L325) |
| 拆分可实施事项 | [Product Owner](../organization/team.md#role-product-owner)、[Business Analyst](../organization/team.md#role-business-analyst) | [可承接的交付工作项](../topics/roles/plan.md#aws-l326) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md) · [326](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L326) |
| 安排技术前提 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [技术支撑待办事项](../topics/roles/plan.md#aws-l327) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/enabler-backlog.md) · [327](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L327) |
| 设计观测信号 | [Architect](../organization/team.md#role-architect) | [遥测计划](../topics/roles/plan.md#aws-l328) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/telemetry-plan.md) · [328](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L328) |
| 规划开关用途 | [Architect](../organization/team.md#role-architect)、[Developer](../organization/team.md#role-developer) | [功能开关计划](../topics/roles/plan.md#aws-l329) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md) · [329](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L329) |
| 准备运行环境 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [已配置可用的环境](../topics/roles/plan.md#aws-l330) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md) · [330](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L330) |
| 建立持续集成与交付通路 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer) | [可运行的持续集成与交付流水线](../topics/roles/plan.md#aws-l331) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/working-ci-cd-pipeline.md) · [331](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L331) |
| 约定服务水平 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Product Owner](../organization/team.md#role-product-owner) | [服务目标](../topics/roles/plan.md#aws-l332) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/service-level-objectives.md) · [332](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L332) |
| 帮助成员接手 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [成员完成入组准备](../topics/roles/plan.md#aws-l333) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md) · [333](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L333) |
| 安排迭代里程碑 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [迭代安排](../topics/roles/plan.md#aws-l334) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/iteration-plan.md) · [334](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L334) |
| 分配具体工作 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [工作项分派与每日状态](../topics/roles/plan.md#aws-l335) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/assigned-workitems-daily-status.md) · [335](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L335) |
| 追踪功能组合 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [功能与大型需求进度报告](../topics/roles/plan.md#aws-l336) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-epic-status-report.md) · [336](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L336) |
| 协调资源日程 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [资源投入时间表](../topics/roles/plan.md#aws-l337) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/resource-schedule.md) · [337](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L337) |
| 识别风险并按需上报 | [Project Manager (Delivery)](../organization/team.md#role-project-manager)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [风险登记册](../topics/roles/plan.md#aws-l338) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/risk-register.md) · [338](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L338) |
| 选择测试策略 | [QA / Tester](../organization/team.md#role-qa-tester) | [测试计划](../topics/roles/plan.md#aws-l339) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md) · [339](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L339) |
| 补足防护核验 | [Security & Compliance](../organization/team.md#role-security-compliance)、[QA / Tester](../organization/team.md#role-qa-tester) | [安全测试计划](../topics/roles/plan.md#aws-l340) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/security-test-plan.md) · [340](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L340) |
| 将控制纳入交付流程 | [Security & Compliance](../organization/team.md#role-security-compliance) | [流水线安全控制](../topics/roles/plan.md#aws-l341) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/pipeline-security-controls.md) · [341](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L341) |
| 策划合规证据 | [Security & Compliance](../organization/team.md#role-security-compliance) | [证据取得计划](../topics/roles/plan.md#aws-l342) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/evidence-collection-plan.md) · [342](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L342) |
| 安排事件响应 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全事件响应计划与手册](../topics/roles/plan.md#aws-l343) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/ir-plan-runbook.md) · [343](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L343) |
| 编排部署、核查与回退步骤 | [Release Manager](../organization/team.md#role-release-manager)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [部署操作手册](../topics/roles/plan.md#aws-l344) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md) · [344](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L344) |
| 安排收益跟踪 | [Business Analyst](../organization/team.md#role-business-analyst) | [收益实现计划](../topics/roles/plan.md#aws-l345) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/benefits-plan.md) · [345](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L345) |
| 规划信息传达 | [Business Analyst](../organization/team.md#role-business-analyst) | [相关方沟通计划](../topics/roles/plan.md#aws-l347) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/stakeholder-comms-plan.md) · [347](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L347) |
| 落实约定沟通 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [按计划开展的沟通记录](../topics/roles/plan.md#aws-l348) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/executed-comms-per-cadence.md) · [348](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L348) |
| 管理依赖与未决项 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [风险、假设、问题与依赖日志](../topics/roles/plan.md#aws-l349) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/raid-log.md) · [349](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L349) |
| 明确治理节奏 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [治理日程](../topics/roles/plan.md#aws-l350) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/governance-calendar.md) · [350](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L350) |
| 约定如何评议改动 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [变更记录评议办法](../topics/roles/plan.md#aws-l351) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/changelog-review-process.md) · [351](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L351) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 批准人员与资源安排 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [资源投入承诺获批](../topics/roles/plan.md#aws-l318) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md) · [318](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L318) |
| 解决组合优先级冲突 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [项目组合优先次序决定](../topics/roles/plan.md#aws-l320) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/portfolio-priority-decision.md) · [320](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L320) |
| 确定交付基线 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [进度与预算基线承诺](../topics/roles/plan.md#aws-l321) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/baselined-schedule-budget-commitment.md) · [321](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L321) |
| 约定风险升级条件 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [升级处理约定](../topics/roles/plan.md#aws-l323) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/escalation-policy.md) · [323](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L323) |
| 组织启动沟通 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [启动通知](../topics/roles/plan.md#aws-l324) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/internal-kickoff-announcement.md) · [324](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L324) |
| 确认收益计划 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [收益计划获准](../topics/roles/plan.md#aws-l346) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-benefits-plan.md) · [346](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L346) |

</details>

前一阶段　[Design　形成可实施的方案](./design.md#phase-design)　·　接着读　[Build　交付可用增量](./build.md#phase-build)

[Presentation 63 · Plan　联调取决于接手人能做什么](../presentations/team-development/index.md#slide-26)

[返回全书目录](../read/index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
