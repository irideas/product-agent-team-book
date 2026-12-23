# Launch　开放服务与初期稳定 {#phase-launch}

> **本章要点**　将受检产品按约定范围实际开放给使用者，落实生产环境、用户启用、支持与运行责任，在初期运行中控制风险，形成常态服务的工作条件。

Launch 是使产品进入真实使用并保障初期稳定的阶段。Build 交付可运行的增量。[Verify](./verify.md#release-boundary) 说明检验过哪些版本与配置、证据支持哪些人使用。发布团队据此落实生产配置、实际入口和用户支持，并安排运行观察和异常处置。

本章的开放许可（Release Authorization）针对目标用户和服务条件。一个版本已经可取，甚至已经部署到生产环境，仍可因尚未获准开放而只允许内部试用。内部试用也须有相应许可。

## 从工程交付到实际使用 {#launch-handoff}

一次发布中，几方说的“完成”可能各有所指。

- **交付与接受。** 实现方交出确切制品和适用条件，专业人员出具相应意见，接收者按权限接受规定的结果。这里先辨认哪些结果可以继续用。
- **发布与部署。** 发布人员指定可供分发的版本及其组成。运行人员将制品、配置和数据投入具体环境。可下载安装的软件即使已发布，某个用户也可能尚未取得安装和运行权限。
- **开放与使用。** 对 Web 服务，生产实例、流量分配、特性开关、订阅和资格共同影响用户能否从日常入口办成事。一次部署可以支撑多次分批开放；已安装的旧客户端也可能继续访问新服务。

[受控开放](./practices.md#practice-19)需要分清四件事。开放许可确定执行方有权在什么条件下向哪些用户开放服务。部署记录表明哪套制品和配置已经投入生产。用户能否实际访问，还取决于使用资格、访问入口和请求去向。最后，业务记录和用户实际取得的结果，才能说明承诺兑现到了哪一步。

![有效开放范围、实际部署、实际入口与用户结果分别成立；初期保障延续到常态运行。](../public/r5-launch-service.svg)

*图：开放许可与专业就绪是执行条件，生产部署、生效入口和真实用户结果各有实际依据。初期保障持续到常态运行接责。*

沿用 Build 和 Verify 的付款案例：如果新版改变了付款记录的写法，旧版却不能读出已付款状态，那么只给一组用户开放新版，也可能让继续使用旧版的客户被要求第二次付款。发布团队必须在投放前确定新旧版本的数据兼容关系、受影响范围和保护办法，再决定具体开放安排。

## 发布准备及跨专业协作

发布包含从实现到用户服务的各项准备。发布工程、生产运行、市场、客户支持和产品职责在这个阶段共同作用。AWS 样例明确区分如下专业工作；具体岗位配置取决于产品形态和组织责任。

| 专业活动 | 主要专业参与者 | 成果与下游用途 |
| --- | --- | --- |
| 明确开放对象、发布组合、就绪依据与风险处置 | 产品负责人、产品赞助人、发布经理、项目经理、架构师 | 开放决定及就绪材料、发布执行安排、回退安全意见；确定允许执行的操作、范围及后备措施 |
| 执行部署、生产现场观察和关键路径确认 | 发布经理、站点可靠性工程师、质量与测试专业、开发人员 | 实际部署的产品组合、有效配置及迁移记录、生产关键路径结果、发版说明、运行信号；用于初期保障和后续异常处理 |
| 建立可用观测与初始业务比较口径 | 业务分析师、站点可靠性工程师、架构师、开发人员、产品负责人 | 开放前指标基线、实际观测数据链、实时业务指标和架构健康信号；为运行和收益评价建立可比依据 |
| 准备用户、市场和组织支持 | 销售与市场专业、客户支持人员、技术写作者、项目经理、产品赞助人、安全与合规专业 | 定价与服务组合、公告与通知、帮助资料、销售与支持流程、内部工作变更及合规意见；使产品能够被真实用户正确采用 |
| 管理初期保障及接续 | 发布经理、站点可靠性工程师、项目经理，与其他有关专业协作 | 初期事件及处置记录、继续或回退判断、稳定运行和接手条件；交由常态运行职责继续承担 |

发布经理维护确切候选、构建来源及生产组合，区分部署和实际服务流量。Chief 组织专业人员在发布开始前研究新旧组合、迁移、安全风险、实际容量与恢复条件，明确谁在何种情况下可以采取哪些措施。Delegate 受任后，在授权范围内向团队说明已批准的开放范围、对旧用户的承诺及重大风险的处置决定，协调用户、供方和所需资源。遇到超出授权的取舍，由有权者决定。

## 放行决定的依据与权限

在 Amazon Web Services（AWS）的样例中，Project Manager (Delivery)（项目经理）汇集就绪依据、已知问题、风险和回退办法。样例把这份材料归为 Outcome（结果），另以[放行决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md)记录允许执行的范围。Product Owner（产品负责人）在这项决定中负主责，发布经理（Release Manager）和 Product Sponsor（产品赞助人）参与。

开放权限的含义取决于决定所指的人群、用途、环境与对象。假设同一候选的专业意见和现场条件完全一致，以下三种授权仍然产生不同的活动范围。

- 仅获准在隔离环境研究候选：团队可以交付专业结论，真实用户入口尚不能开放。
- 获准向指定小组试用：团队可以按该范围启用产品，承担试用过程中约定的保护与支持责任；新增人群另据实际授权安排。
- 已获准作为正式服务向约定人群开放：执行人员按条件完成启用，并承担正常使用及接续要求。此前试用结果只在其覆盖的对象、配置和条件仍适用时才能沿用。

三种权限均需要明确实际执行方及工作条件；产品已经可运行的事实不能扩大授权。

有权者可以同意开放、不同意开放或附条件同意。执行方要确认决定适用哪一批用户、先决条件是否满足、谁能发起切换或回退。到预定时点，可能实际执行，也可能延后或取消。要判断真实进展，应查执行记录和正式入口。

Product Owner 要把允许开放的人群、渠道和已有义务讲给负责执行的人。假设本轮只授权 [Delegate](../organization/team.md#posts)（Product Owner 一侧的代理人岗位）整理反馈和提出建议。即使发现另一批用户也需要这项服务，Delegate 仍须把扩围建议交给有权者决定。能否批准扩围取决于具体授权。

发布经理协调时序与部署，架构人员判断回退对数据和依赖是否安全，可靠性人员观察真实流量、容量与异常。Chief（团队负责人）综合实际风险，给出继续、收窄或退回的专业意见。若变更已产生外部后果，退回旧程序也不会自动撤销它们。

遇到局部未就绪时，[限制开放会影响谁](../organization/responsibility.md#release-responsibility)由 Product Owner 说明。发布人员据此明确本次切换所涉及的用户和渠道。

### 代办取消：受控接收与暂缓开放 {#booking-cancel-launch}

在[代办试点的教学例](./verify.md#booking-cancel-verify)中，C7 的缺陷报告获接收，C7 本身被拒收。修正后的 C8 获接收，范围仍限甲场地受控试点。**D7 仍有效时，发布人员也无权对甲场地的员工启用代办。** 场地方随后发来技术确认，Delegate 应查清答复能解决什么问题，交有权者决定。收到答复本身不改变 D7。

另作一个条件推演。若以后新决定只允许甲场地指定员工单次代办，发布人员应能对应到[受检制品及实际配置](../topics/work-environment/configuration.md#inspected)，证明资格限制对真实请求生效。受邀者能用，乙场地与长期授权仍被排除，旧预约及在途申请不被误改，遇到异常有相应支持，才能据此说明开放的实际边界。这个假设不改变七项决定的结局。

## 用户、市场与支持同时进入新安排

产品已经运行，用户还可能不知道怎么进入，销售人员可能仍按旧价格承诺，支持人员也可能只能查看过期规则。商业发布要让价格和服务组合、销售受理、用户通知、使用指南、演示、人员培训和支持方式与开放范围相符。对外声明还须满足相应的法律和合规条件。内部产品可以不做媒体活动，仍要让受影响者知道新旧渠道的关系，谁接手尚未办完的工作。

例如，客户按旧套餐订购后尚有未到期权益。新版购买页已经按新价格受理，续费、帮助文档和客服处理却可能各用一套规则。商业负责人要说明生效对象与时间，支持人员要能取到原承诺并办理例外。若内部产品停用旧入口，同样要明确已受理的事项从哪里接着办。

## 从开放范围到实际流量 {#basis-work-launch}

发布信息的维护应关联真实业务事实。GitHub Code 的[源码提交](../topics/work-environment/configuration.md#commit-content)、CI 的 Workflow Run、构建产物、发行说明及生产实际部署记录分别说明不同对象；需要对应同一发布组合，保留实际模块、镜像或制品摘要、配置、特性开关、数据迁移以及真实入口。部署结束后，应在允许的生产账号和数据用途内，对实际关键用户路径作必要的生产现场观察，核对依赖和业务事实。正常响应或健康检查只说明所检服务或路径的局部表现。

渐进开放可限制受影响范围，并获得与实际用户相关的结果。[Google SRE Workbook 讨论的 Canarying Releases](https://sre.google/workbook/canarying-releases/)（小范围渐进发布）以有限服务范围和时段进行投放，并与合适的对照范围比较表现。采用这种方法的前提，是流量、系统共用依赖、配置和指标能够识别，旧侧保护条件已设计，且异常出现时有可实施的限制或恢复办法。若新旧版本会同时写入相同数据，不能只靠前端入口分组推断影响已隔离。

分批开放时，执行方既要查首批用户能否进入新服务，也要查其余用户能否继续按原约定使用旧服务。若看板仍统计旧流量，指标再稳定也没有依据扩大开放。

开放前保留可比较的原有表现，开放后确认指标确实从正式入口产生，比较受益、失败与求助在不同人群中的分布。发现偏差时，先弄清待发布的版本本身是否有缺陷，实际开放的人群是否超出批准范围，或用户的设备和访问条件是否发生了变化。只看选中的新入口容易漏掉仍在支持期内的旧路径。见[小范围开放的比较条件](./fields.md#canary)。

架构人员能判断旧程序是否还读得懂新写入的数据。即使技术上能退，回退是否会中断已开始的用户工作，还要由有权者权衡。本次实际选择、所依据的信号、已通知的范围与待恢复事项，要随[日常服务责任](./operate.md#basis-work-operate)交给接手方。

### 首期查询：管理员能查到，组织者仍看不到 {#booking-launch}

**回到首期查询。**　假设团队已能核对设施方的同笔记录，受测版本通过了相应验证，有权者也同意先向一组会议组织者开放。设施方已经把 14:00 的 A 会议室重新分配给申请人。发布人员用管理账号能查到有效预约 R2。首批员工从日历点进去，却只能看到“申请已收到”。

先核对员工实际进入的地址、所用身份和查询的数据来源。若日历仍把员工带到只记录申请的旧页面，设施方的分配依然有效，但产品还没有把结果交到员工手里。发布人员应暂缓扩大范围，修正入口，并请首批用户从原来的日历链接重新进入。

按 13:30 的出发期限倒推处置时间。若来不及修复，支持人员应在授权内请设施方核实并及时告知组织者。若仍查不清，就直说结果待核实，让组织者来得及另作安排。把靠人工才取得的结果单独记下。一次支持电话可以让这位组织者按时出发，发布人员仍要查有多少旧邀请包含相同链接。只修正新建邀请的生成方式，会把已发出的邀请留在原处。

[上一例　Verify](./verify.md#booking-verify)　·　[下一例　Operate](./operate.md#booking-operate)

### 设计中的发布日期和真实开放事实 {#launch-history}

[GitLab 自定义状态的两份公开记录](../topics/prototype.md#status-sources)展示了不同资料的用途。设计文稿解释团队怎样设想首次推出，[用户文档](https://docs.gitlab.com/user/work_items/status/)记录 18.2 引入带开关的功能、18.4 通用可用。要答复某个客户，还须确认其订阅、版本及当时的配置。要判断这个客户是否已经用上，则要找实际使用的证据。

运行人员接续服务时，需要能从当次部署查到实际生效的配置、已迁移的数据范围和待处理事项。若恢复旧程序，新写入的数据仍可能超出旧程序能表达的范围。暂停写入、恢复读服务和纠正受影响记录要分别安排。

## 教学推演　试点范围与共用规则的影响 {#example-launch}

交通服务只准备让一条线路的乘客试用新票价。手机购票显示正确，换乘时闸机却对其他线路的乘客也用了新折扣。试点限定了界面上的入口，底层计费规则却由多条线路共用。

发布人员先暂停扩大试点，按授权恢复受影响的计费路径。若无法隔离其他线路，就要重议这次开放的边界。

**规则何时生效，闸机何时切换？** 假设试点线路按进站时间计价，新价九点生效，闸机九点十分才切换。八点五十分进站的乘客即使九点二十分才出站，仍适用旧价。九点零五分进站的乘客已经适用新价。发布人员沿[实际配置](./fields.md#review-build)查明各闸机的切换时间，计费人员再根据进站记录，逐笔核对应扣金额与实扣金额，把差额交给有权者处置。仅凭这十分钟的延迟，无法断定哪张票扣错了钱。

对同一次自动切换，专业建议可以由人形成，也可以由 Agent 形成。若切换前才发现目标配置已换，先暂停受影响动作。[原来的批准和现在的操作权限](../evolution/professional-autonomy.md#release-advice)都不能说明新配置符合原条件。

## 初期稳定和常态承接

发布后的集中保障（Hypercare）针对实际开放后可能出现的异常，强调更高响应能力、专业成员快速协作以及明确的影响限制和恢复办法。开始保障时应明确用户结果、正常运行范围、事件严重程度、可比较的指标和何时可以减少临时支持。小产品可以采用现有值守机制，较复杂的产品可能需要集中协调发布、运行、支持和关键依赖方。

回退和业务恢复有各自的目的。回退旧制品可能恢复部分软件能力；如果用户已经提交预约、收到消息或发生不可逆的业务变化，还需要区分已有真实影响、在途事项以及可用的补救方式。设计阶段应考虑迁移是否可逆，发布时明确具体受影响的状态和回退后仍由谁处理。

AWS 的[初期稳定示例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md)要求 Release Manager 核对开放期间的服务表现是否达到目标，逐项说明事件的严重程度和处置进展，确认转入日常值守的条件已经满足。

主要入口按约工作、关键异常受到控制后，团队还须确认撤走临时人员和权限后，[日常负责者能从自己的环境接手](./delivery.md#operational-transfer)。即使前后由同一支团队负责，接手人也要能查明实际版本和配置、现行产品约定、未结事项及依赖方，在权限内执行恢复方案。若值守人员能收工单却无权暂停错误操作，应先补齐[接手条件](../organization/team.md#handoff)，或让有权处置的人继续负责。

进入 [Operate](./operate.md#phase-operate) 时，尚需临时保障的用户仍应有明确的支持和补救安排。若产品负责人委任了 Delegate，代理人应掌握实际开放的范围、受影响者、后备措施和长期负责者。未结事项的[服务责任](../topics/operations.md#operations-takeover)须持续到有人切实接手。

### 让常态团队接续一次尚未结束的交易 {#launch-transfer}

以上述票价调整为例。交接时选一张乘客已经进站、尚未出站的车票。常态团队应能查明三组事实。

- **应当怎样办。** 从开放决定、适用线路和业务生效时点，确定这位乘客适用的票价。新销售公告本身没有改变既有约定的效力。
- **现场怎样办了。** 从闸机、配置、交易和入口记录查明实际经过。将首批服务水平与开放前表现相比较，辨认是单笔差异，还是共用规则影响了一组乘客。
- **余下工作谁能办。** 确定谁能核账、通知和退差额，何时须升级处置。若临时权限一收回，就无人查到进站记录，当前保障还不能解除。

差额尚未退到乘客手里，责任就要随这笔业务进入 [Operate](./operate.md#phase-operate)。同时保留首批用户实际启用条件，为日后比较采用率和收益提供起点。

## Launch 的来源与应用范围 {#basis-launch}

[按专业角色查阅 Launch 的成果与主责](../topics/roles/launch.md#roles-launch)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Launch 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/README.md) · [固定流程原表第 536–566 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536-L566) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（22 项工作产物，9 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 向投资相关方说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [董事会与投资人发布说明](../topics/roles/launch.md#aws-l536) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md) · [536](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536) |
| 向组织内部说明 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [内部通知](../topics/roles/launch.md#aws-l537) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md) · [537](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L537) |
| 与媒体及分析方沟通 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Sales & Marketing](../organization/team.md#role-sales-marketing) | [分析师意见与媒体报道](../topics/roles/launch.md#aws-l540) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md) · [540](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L540) |
| 监测架构信号 | [Architect](../organization/team.md#role-architect) | [架构信号](../topics/roles/launch.md#aws-l543) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md) · [543](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L543) |
| 协调发布现场 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [发布日安排](../topics/roles/launch.md#aws-l544) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md) · [544](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L544) |
| 执行发布沟通 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [发布沟通执行记录](../topics/roles/launch.md#aws-l545) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md) · [545](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L545) |
| 保存切换前对照 | [Business Analyst](../organization/team.md#role-business-analyst)、[Product Owner](../organization/team.md#role-product-owner) | [发布前指标基线](../topics/roles/launch.md#aws-l549) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md) · [549](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L549) |
| 编写版本说明 | [Release Manager](../organization/team.md#role-release-manager) | [版本说明](../topics/roles/launch.md#aws-l550) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md) · [550](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L550) |
| 部署到生产环境并签认 | [Release Manager](../organization/team.md#role-release-manager) | [生产部署记录](../topics/roles/launch.md#aws-l551) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md) · [551](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L551) |
| 核实生产关键行为 | [QA / Tester](../organization/team.md#role-qa-tester)、[Release Manager](../organization/team.md#role-release-manager) | [生产环境验证](../topics/roles/launch.md#aws-l552) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md) · [552](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L552) |
| 说明功能边界 | [Technical Writer](../organization/team.md#role-technical-writer) | [功能说明](../topics/roles/launch.md#aws-l554) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md) · [554](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L554) |
| 编写用户指南 | [Technical Writer](../organization/team.md#role-technical-writer) | [使用指南](../topics/roles/launch.md#aws-l555) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md) · [555](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L555) |
| 准备市场沟通材料 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [市场材料](../topics/roles/launch.md#aws-l556) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md) · [556](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L556) |
| 组织发布活动 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [发布公告](../topics/roles/launch.md#aws-l557) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md) · [557](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L557) |
| 确定定价与组合 | [Sales & Marketing](../organization/team.md#role-sales-marketing)、[Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [定价与套餐方案](../topics/roles/launch.md#aws-l558) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md) · [558](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L558) |
| 帮助内部人员掌握产品 | [Sales & Marketing](../organization/team.md#role-sales-marketing)、[Customer Support / Success](../organization/team.md#role-customer-support) | [销售及支持人员的培训结果](../topics/roles/launch.md#aws-l559) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md) · [559](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L559) |
| 通知客户 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [用户通知](../topics/roles/launch.md#aws-l560) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md) · [560](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L560) |
| 准备演示 | [Developer](../organization/team.md#role-developer) | [演示环境与样例](../topics/roles/launch.md#aws-l561) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md) · [561](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L561) |
| 接入实际事件 | [Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer)、[Developer](../organization/team.md#role-developer) | [已接通的关键指标数据管道](../topics/roles/launch.md#aws-l563) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md) · [563](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L563) |
| 切换业务做法 | [Business Analyst](../organization/team.md#role-business-analyst) | [工作方式切换](../topics/roles/launch.md#aws-l564) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md) · [564](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L564) |
| 切换支持流程 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持过程启用](../topics/roles/launch.md#aws-l565) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md) · [565](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L565) |
| 切换销售流程 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [销售过程启用](../topics/roles/launch.md#aws-l566) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md) · [566](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L566) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 观察发布实时指标 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [当天实际状态](../topics/roles/launch.md#aws-l538) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md) · [538](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L538) |
| 决定继续或回退 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Release Manager](../organization/team.md#role-release-manager) | [继续或回退](../topics/roles/launch.md#aws-l539) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md) · [539](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L539) |
| 确认团队贡献 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [团队贡献与已记录的有效做法](../topics/roles/launch.md#aws-l541) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md) · [541](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L541) |
| 判断回退是否安全 | [Architect](../organization/team.md#role-architect) | [回退安全认可](../topics/roles/launch.md#aws-l542) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md) · [542](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L542) |
| 组织放行评议 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [开放决策材料](../topics/roles/launch.md#aws-l546) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md) · [546](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L546) |
| 决定是否开放 | [Product Owner](../organization/team.md#role-product-owner)、[Release Manager](../organization/team.md#role-release-manager)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [是否开放的决定](../topics/roles/launch.md#aws-l547) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md) · [547](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L547) |
| 取得法律合规意见 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Product Owner](../organization/team.md#role-product-owner) | [法律许可](../topics/roles/launch.md#aws-l548) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md) · [548](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L548) |
| 集中处理初期问题 | [Release Manager](../organization/team.md#role-release-manager)、[Site Reliability Engineer](../organization/team.md#role-site-reliability-engineer) | [初期运行稳定](../topics/roles/launch.md#aws-l553) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md) · [553](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L553) |
| 建立指标看板 | [Business Analyst](../organization/team.md#role-business-analyst) | [实时指标看板](../topics/roles/launch.md#aws-l562) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md) · [562](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L562) |

</details>

前一阶段　[Verify　验证与确认](./verify.md#phase-verify)　·　接着读　[Operate　维持服务与价值](./operate.md#phase-operate)

[Presentation 96 · 首批使用者取得的结果决定下一步](../presentations/team-development/index.md#slide-59)

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
