# Define　明确产品承诺 {#phase-define}

> **本章要点**　把已研究的产品机会转化为明确的产品目标、范围、有效需求和投入责任。团队取得可开展后续设计和计划的共同专业依据；Product Owner 与有权方分别确定产品承诺和实际授权。

Define 是产品定义阶段。它以上一阶段取得的机会研究、目标人群、结果假设与当前投资决定为基础，明确产品目标、服务边界、首期范围、专业需求和开展工作所需的条件。商业安排、质量要求、外部规则和专业可行性共同约束产品选择。

在会议室预订例子中，Discover 可以确认组织者在出发前难以获得可靠的场地结果，Define 要进一步决定产品承担哪一类责任：让组织者查到当前申请与有效分配结果，保证设施方在特定时间内给出答复，还是保证一定能安排到场地。这些承诺影响的依赖、代价、用户接受条件和产品范围各不相同。

![产品机会、产品定义与各类专业依据共同形成后续设计范围；产品责任和投入由有权主体分别确定。](../public/r4-define-commitment.svg)

*图：将产品机会落实为产品承诺和专业要求，并把正式投入、专业可行性与实际工作条件关联起来。*

## 从业务变化到产品范围

首先明确产品目标及其与业务目标的关系（参见[产品模型与有效约定](./product.md#product)）。业务领域模型表达预约、场地分配、变更及取消的含义、规则与责任主体；产品模型表达查询、申请和接收有效结果等产品能力；需求模型将产品承诺落实为可辨认的行为、质量和约束。Design 进一步选择适合的交互、接口、架构和数据表达；Define 时发现的可行性缺口仍会帮助产品选择范围。

[IIBA 的需求分类](https://www.iiba.org/knowledgehub/the-business-analysis-standard/4-implementing-business-analysis/4-4-understanding-requirements-and-designs/)从业务、利益相关方、解决方案和过渡四个方面组织要求。解决方案需求可区分功能与非功能要求；过渡需求表达从现有办法转到新办法所必需的条件，在改变完成后未必需要继续存在。IREB 同样区分功能要求、质量要求和约束。这些分类视角用于完整表达本产品的需要，而不要求逐类建固定文档。对会议室预订而言，实际预约结果必须正确、权限适用、可靠状态能在约定时间取得，都属于对产品的实质要求；原有渠道的在途预约及切换责任是过渡阶段需要考虑的条件。

业务分析人员把当前工作、期望变化、受影响的人、已有系统和能力缺口放在一起。先分辨哪些规则来自外部，哪些做法只是沿袭旧工具，再提出改进建议。产品负责人（Product Owner）据此确定首个可用范围、暂缓项与后续路线。把暂缓项删去后，首批用户仍要能得到有意义的完整结果。若还得由其他人补完关键步骤，谁承担、如何接续也属于范围。

架构人员核对系统边界、依赖和可行性，开发人员估计工作量，质量人员把要求对应到可以区分成败的观察。性能、可靠性、可访问性和可维护性要说明在什么使用条件下应达到什么水平。业务规则、产品要求、接受条件和测试依据应能互相追查。这样，当一种外部条件改变，团队才知道哪些结论需要重议。参见[要求与产品质量的不同依据](../lookup/sources.md#sources-review)。

### 申请、分配与产品所知的事实 {#define-business}

沿用[出发前的电话](./discover.md#booking-discover)这一教学情境。业务分析师与设施方、产品负责人先对照一笔实际办理过程，明确谁有权改变什么、何时生效，以及产品能据此向用户作何说明。

- **申请与登记**　组织者提出请求，受理系统确认收到。登记没有赋予场地使用权。
- **分配与撤销**　假设以设施方权威记录形成时为生效时点，同一房间的重叠时段至多有一笔有效分配。实际制度若另有规定，应据此重建判断。
- **转达与核实**　首期产品代交申请、查询和转达结果。通知可能迟到。产品须分清上次核实所得与当下能够确认的状态。转达查询结果并不赋予产品签发正式凭据的权力。
- **例外与接续**　查不到记录、来源失联、相似申请、授权变化或旧渠道尚有在途事项时，要确定产品可以处理什么、何时转由设施方处理，用户怎样继续。

这些业务关系决定下一步采用什么要求。[IIBA 关于需求与设计的区别](https://www.iiba.org/knowledgehub/the-business-analysis-standard/4-implementing-business-analysis/4-4-understanding-requirements-and-designs/)有助于把需要满足的结果和实现方案分开。参见[需求用途和规格对象](./requirements.md#specification-views)。

### 专业分析怎样形成产品定义

| 专业活动及要解决的问题 | 负责或参与的专业 Role | 关键产物及其后续用途 |
| --- | --- | --- |
| 明确目标、路线、首期范围和衡量方式 | 产品负责人、产品赞助人 | 产品路线、指标定义、最小可行产品范围；用于选择实现方向、资源与后续效果判断 |
| 建立业务过程、要求、影响与能力缺口 | 业务分析师，与架构师、相关业务方合作 | 业务过程模型、能力缺口、变更影响、需求规格、方案建议和追溯关系；为 Design、估算及测试明确所需行为和条件 |
| 明确可行性、系统边界、质量与关键依赖 | 架构师、业务分析师、开发人员、项目经理 | 系统和过程关系、可行性结论、质量要求、依赖、工作量估计与初步日程；用于方案选择和实际计划 |
| 界定安全、数据、隐私与适用义务 | 安全与合规专业、业务分析师、架构师、质量与测试专业 | 适用要求、数据清单和分类、防护要求及风险评估、控制与测试对应；为设计、建设、开放和运行提供限制 |
| 建立产品接受依据并识别未覆盖范围 | 业务分析师、质量与测试专业、相关专业承担者 | 可观察的接受条件、要求与测试的对应、跨专业意见；明确后续要保护什么，哪些需要风险处理 |
| 考虑进入市场、支持和资源 | 销售与市场专业、客户支持人员、项目经理、产品负责人、产品赞助人 | 初步市场进入方案、支持过程、受影响群体和资源安排、正式投入及商业方式决定；为后段安排实际使用、开放和支持责任 |

例如，若机会在于让组织者来得及调整安排，首期选择代交申请和查询分配，便要分别观察申请是否送达、组织者能否及时查到可信的结果。未来若设施方同意明确答复期限，Product Owner 可以另行扩展产品目标及范围，并同步调整接受条件。保留已选范围和未决方向的区别，能够支持产品逐步演进而不损害当前承诺。

团队可以把相互关联的内容合并在可维护的产品信息中，也可由不同专业分别维护权威原件。专业角色所提供的结论和有权者作出的产品决定需要清楚区分。

**MVP Scope（最小可行产品范围）** 说明本次为解决选定用户的问题必须形成的能力、必要质量和排除范围。对会议室预订，首期只覆盖一类用户和一个真正可完成的业务过程，可以合理推迟自动分配、多个楼宇和复杂审批；仍应明确结果准确、权限、基本可用性以及例外处理的要求。界面演示可用于探索交互，但不能用来证明真正的场地分配已经完成。首期被接受的范围、明确不做的内容、成功条件及决定是否继续投入的依据应该互相对应。

在 AWS 样例中，[MVP Scope Statement](../topics/roles/define.md#aws-l172) 是供设计与投入判断的范围说明。[MVP](../topics/roles/build.md#aws-l402) 则要形成最小而连贯的可用产品，能解决真实问题、获得有意义的反馈或价值。范围得到批准，产品仍可能尚未形成。一次日常修复或一个增量也未必单独构成 MVP。

## 商业选择、监管与支持共同限制范围

商业产品要明确谁付费、按什么计价、各档服务包括哪些责任，评估预计采用量、收益与交付成本是否仍支持原投入理由。销售与市场人员提出进入市场的办法，支持人员说明用户启用、咨询和例外怎样办理。若许诺跨时区即时支持，实际成本和覆盖能力可能改变所售方案。内部服务可改问谁负担长期资源、哪些人能获得服务、用什么结果证明投入值得。

安全与合规人员依处理活动、地区和对象厘清适用义务，辨明资料类别、用途、可访问主体和保留条件，把控制要求对应到设计与验证依据。资料清点只能说明持有什么。是否需要影响评估，还要看具体制度和风险。例如，[法国国家信息与自由委员会（CNIL）讨论的高风险处理](../lookup/sources.md#discipline-sources)涉及自然人的权利与自由，单凭“资料已分类”不能宣称影响评估已经完成。

### 处理目的改变时，谁要重看影响 {#privacy-scope}

维修服务原来通过电子邮件分派工单。后来有人提出，按邮箱把每个人的维修记录、返修次数和处理时间合起来，给维修人员作绩效评分。没有多收一个字段，却出现了新的使用目的、新的结果使用者和对个人不利的可能。维修耗时长也许是因为备件迟迟没到。一旦把等待时间当成个人表现，原来准确的记录就可能支持错误的决定。

先说明这项处理要达到什么目的、由谁决定目的和处理方式、谁依指示处理、涉及哪些人，以及资料流向、保存条件和个人能否纠正。若只想找出流程堵点，可以先比较按环节汇总和逐人评分。前者能解决同一问题时，后者为何必要就需要特别解释。若拟议用途尚无足够依据，先不开展这项新处理。原有通知可否继续，按原条件另判。

**工程要求和法定义务各有适用范围。** Amazon Web Services（AWS）样例要求处理个人数据的精简产品也做隐私影响评估。那是样例的工程要求。以欧盟通用数据保护条例适用的情形为例，处理很可能给自然人的权利与自由带来高风险时，数据控制者须确保在处理前完成 Data Protection Impact Assessment（数据保护影响评估，DPIA）。可以委托专业人员开展，控制者仍须负责。评估要说明处理、必要性与相称性、个人面临的风险和缓解措施。若采取措施后仍有无法缓解的高风险，继续前须咨询主管监管机构。未触发这项评估也不免除其他适用义务。[原卡与监管指引](../lookup/sources.md#privacy-basis)各有范围，不能从有无一份同名表格判定合法性。

交给设计人员的应是明确的限制。例如只交付按环节汇总的结果，须考虑小样本会不会暴露个人。验证时检查报表、导出和下游接收方，而不只检查页面。运行后若新增关联数据使个人重新可辨，或新增接收者改变了风险，就重开相关判断。

## 要求、风险控制与接受条件 {#basis-work-define}

差异规格写清相对旧基线改变的条款，变更提案解释为何改变。候选需求配置即使能完整复原，也要查明采用决定、例外和生效时间，才能判断哪组要求构成当前事项的现行规格。

[需求基线](./practices.md#practice-06)记录获准采用的要求及适用版本。一项有效需求应清楚说明服务对象、相关业务条件和需要实现的结果，能够定位其来源、适用范围、依赖与限制，并让下游人员明确如何判断是否满足。需求规格还需能追查与产品目标、业务规则、设计选择和接受依据的关系。多个需求之间应当一致；存在冲突时，应由掌握相应决定权的主体明确选择。重要约定的变化需要保留其原有适用对象、理由和有效时间。

### 首期查询的四项要求与接受依据 {#query-requirements}

设甲场地提供多间会议室，其中一间是 A 会议室。首期由产品为符合条件的组织者代交申请，并提供查询。以下编号只用于本例。前三项约束业务行为，第四项给出访问原则并保留需要具体化的部分。

- **RQ-1**　对于有权查看的指定申请，如果已从权威来源核实一笔对应且仍有效的分配，产品应提供该分配的房间、时段、确认状态及核实时间。不得把申请登记或房间占用本身表示为对该组织者的分配。
- **RQ-2**　当有权来源明确告知申请已收到但未形成分配时，产品应显示申请已收到、尚未分配；若无法核实当前效力，应说明状态未明并提供可行的查证途径。来源失联不能说明设施方仍在办理。
- **RQ-3**　一笔旧分配的撤销或变更通知不得改变另一笔不同业务身份的有效分配；不能辨认作用对象时，不得据此宣称另一笔已撤销。必要的核实、风险限制和业务处理依实际约定执行。
- **RQ-4**　只有对指定申请具备相应访问资格的主体，才可查询该申请及有权获知的分配情况。受理后尚未形成预约，申请本身仍需保护。显示结果和记录保留等须满足具体的数据用途与保护要求。当前资格如何判断、已经取得资料能否撤回、断网及资格变化的实际条件须结合业务与安全要求进一步形成规格。尚未明确之处不能直接当作已批准条款。

把同一笔尚未分配的申请交给两个人查询。组织者可能有权知道它仍待分配，另一位能查看房间空闲时段的员工却未必有权知道谁提交了申请。若只拿一笔已确认的预约做试验，就会漏掉前一种业务状态。后续[判断能否据此出发](./verify.md#booking-verify)时，要先确认当前查询者有权获知什么。
- **范围外**　保证有房、保证设施方特定时间答复、未经决定的代为取消、向其他场地开放、自动改订、提供被其他机构认可的正式凭据。若涉及现有产品的持续义务，不能仅凭本期不实施将其撤销。

四项要求聚焦首期代交申请与查询的业务行为。[《需求与规格》的查询规格节选](./requirements.md#reservation-specimen)研究相同业务背景下更完整的一组查询条件，其中还包括项目明确承担有效凭据提供时应维护的要求。两个教学情境的产品范围并不完全相同。

以 RQ-3 为例，[对象对应](./requirements.md#reservation-clause-1)说明怎样辨认申请及相关分配事实，[状态与结果](./requirements.md#reservation-clause-3)说明应向用户报告什么。若本次产品另外承担凭据提供责任，还需要依据[有效凭据](./requirements.md#reservation-clause-5)，处理其提供范围、当前效力和撤销条件。

设施管理方确认某笔申请已经获得有效分配，与产品有权签发或提供可供其他办理机构使用的正式凭据，是不同责任。首期查询不因引用较完整的规格例子而增加原来未获采用的产品承诺。

下表用几种容易混淆的事实，说明怎样判断各项要求是否得到满足。

| 专业人员怎样区分结果 | 可以接受的行为 | 还需落实的条件 |
| --- | --- | --- |
| RQ-1　同房同时段的一笔登记和另一笔有效分配 | 只有与申请对应且仍有效的分配显示已订妥 | 用什么身份定位分配，哪些事实由设施方确认 |
| RQ-2　业务尚未决定与查询失联 | 区分等待办理和无法核实，后者有可用的查证途径 | 核实时间、信息允许的时效与支持责任 |
| RQ-3　旧分配 R1 撤销，新分配 R2 生效后收到旧消息 | R2 保持有效，无法定位的通知不覆盖当前分配 | 迟到事件、冲突、存量和新旧入口如何共存 |
| RQ-4　同一人查询前后资格变化 | 新查询按适用访问规则处理 | 资格来源、失效时点及已取得副本的处置需明确 |

页面两秒内返回，仍可能显示昨天的分配。应根据组织者需要作决定的时点确定信息新鲜度、不可核实的处理和允许的服务延迟。业务人员说明后果，架构、质量、安全和运行人员共同研究负载、保护与可行条件，避免在没有依据时承诺精确时限。

设计、开发、质量和支持人员都会用到这项约定。团队应能查到[原始决定和生效范围](../topics/workspace.md#governance-authority)，知道哪些用户适用、谁有权修改。涉及旧数据、访问范围和统计口径时，可对照[产品定义与业务语义演进的推演](../topics/prototype.md#status-intent)。

接受条件进一步明确可观察现象。例如，当同一会议室在重叠时段已有有效分配时，系统不得在没有有效变更或合法覆盖决定的情况下向第二名申请人确认同一房间；若权威接口不可用，不得依据缓存中的未知状态宣布确认成功。测试人员据此选择场景和观察对象，Architect 分析实现和接口要满足哪些条件。是否采用数据库锁、集中分配服务或其他技术，是 Design 的专业选择。

履行产品承诺可能涉及多个不同的结果。[系统发出通知、使用者拿到结果、外部办理机构承认结果有效](../organization/responsibility.md#define-responsibility)，对用户的意义各不相同。Product Owner 应明确答应把事情办到哪一步。若已委任 [Delegate](../organization/team.md#posts)（Product Owner 一侧的代理人岗位），由它把不同选择的影响带回讨论。即使系统只能查到通知已发出，也不能据此把承诺缩减到这一步。

若同一个人提交了两笔内容相同的请求，怎样确认交给他的结果对应哪一笔？沿[业务规则到设计和验收的交接](./requirements.md#requirements-handoff)追查要求里遗漏的条件。

业务分析师把承诺拆成可以观察的差异。质量人员从要求和接受条件出发，说明哪些用例能区分履约与违约。安全与合规人员还要从每一项适用的控制要求反查测试。两套对应有重叠，查漏时却从不同地方起步。

例如，一位仍在职的员工能查到自己有权使用的资料，说明这次访问成功。若还要求失去资格后不得再次取用，前一项成功就没有回答权限变化。把控制条件交给[设计人员](./design.md#basis-work-design)，他们才知道要在哪个时点重新判断。

### 需求批准与跨专业确认 {#requirements-signoff}

要求获准后，负责权限控制的团队可能仍有异议。假如系统每天只同步一次资格变更，团队就无法保证在资格撤销时立即阻止再次访问。团队要说明需要怎样的更新机制，业务方才知道该解决同步延迟，还是提请有权者重议承诺。

AWS 样例把这两项决定分别记录在两张成果卡中。

- **[需求批准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md)**。有权者批准特定版本的需求，作为设计、测试和验收的共同依据，连同接受条件、非功能要求、范围外事项和变更办法一并明确。业务分析师（BA）主责整理和修订需求，批准权另由实际授权确定。
- **[跨专业确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)**。各执行方根据获准的需求、外部依赖和估算，确认各自能承担的部分。记录具体承担者、日期、承接条件、例外、异议及处理结果。执行方的确认不能代替产品方批准需求。

原卡的 All roles 指实际承担工作的各方，无须[十四种角色](../organization/team.md#aws-roles)一律签字。快速开发最小可行产品时，样例允许由产品负责人接受待办清单，再由产品负责人和技术负责人共同确认承接条件。项目仍须明确谁有权接受剩余风险。团队要用实际结果说明要求已经实现，开放服务另需相应许可。

![有权者批准特定版本后，各执行专业确认自己的承接条件。设施方暂时不能按原申请查询权威结果时，独立的页面和测试设计仍可继续。](../public/define-acceptance.svg)

*图　需求批准与专业承接。预约查询依赖外部接口，独立设计工作与受阻的承诺可以分别处理。*

### 批准范围与实际承接的差异 {#booking-define}

**教学推演**　组织者申请今天 14:00 至 15:00 的 A 会议室，参会人要在 13:30 出发。组织者说“出发前得有个准信”。他需要随时查到申请进展，还是需要设施方保证有房？

**首期承诺让组织者查清房间是否已经订妥。** 产品代交申请，让组织者从日历查到设施方对这笔申请的答复和核实时间。只有核实设施方对这笔申请的分配当前有效，才能显示“已订妥”。设施方若只确认收件，就显示“申请已收到”。若无法核实当前状态，页面应说明怎样联系设施方，并提醒组织者别据此通知大家出发。

假设质量人员（QA）已经能独立判定“已订妥”的条件，设施方的接口却暂时不能按原申请标识查询处理结果，也缺少能够认回相应分配的可靠关联。团队可以先设计不依赖该接口的页面和测试用例，仍无法核实该笔申请是否形成有效预约。对受影响的承诺，由有权的产品负责人决定等待接口就绪，还是调整首期范围。

**首期暂不保证有房，也不自动改订其他场地。** 13:30 是参会人的出发时间。若组织者需要在此之前拿到确定的场地，Product Owner 还得与设施方谈妥答复期限和无房时的安排。只给页面加上倒计时，兑现不了这项承诺。

[上一例　Discover](./discover.md#booking-discover)　·　[下一例　Design](./design.md#booking-design)

如果接口只有房间和时段，就缺少确认预约身份的依据。模拟输入可支持交互探索和用例设计。只有取得可靠的关联途径，或由业务方承接查证责任，才能确定真实查询方案。若要调整产品对外承诺，还须更新有权采用的范围、有效规格及相应设计。

## 产品责任、章程与正式投入

Human Owner 与受任的 Personal Agent 可以共同履行 Product Owner 的职责。Delegate 要将 Discover 获得的真实认识、产品目标、取舍和现行授权纳入统一的产品定义，主动厘清价值冲突和关键不确定性，并根据专业意见组织形成可以接受的范围与效果判断。Chief 组织专业人员研究可行性、解释方案和实际依赖，必要时要求产品一侧重议不可兑现的承诺。

例如，设施方只能承诺在开会前两小时内处理申请，但参与者需要提前半天安排出行。如果这一差异影响产品目标，Delegate 应把冲突、当前依据、可选安排和实际代价交由有权者决定。Chief 应明确哪些方案能够改善状态可知性，哪些依赖尚未获得的业务保障。两者共同作用，使设计团队获得清楚且能够使用的产品约定。

### 产品、产品团队与项目分别何时成立

产品、长期产品团队和临时研发项目分别对应不同责任。正式投入之前，可以先有一个有研究目标、投入上限和接收条件的探索项目；产品方向仍可保持未决。确定产品目标及服务对象之后，可以由现有团队持续开发，也可以批准一个交付首版的项目。若独立项目需要新的资源和责任安排，应由有权主体确定其投入、接收对象与结束条件。即使首版项目已获准承担，也可能仅授权当前研究与设计；具体建设须具备所需工作条件和有效许可。

已有产品的例行改进若仍处于长期责任与资源范围内，可以直接由既有团队开展，不必另立项目。产品新增重要能力不自动形成新产品；变更访问权限也不自动形成项目。项目结束时，仍需要履行的范围、在途用户事项和长期运行义务由明确承担者继续负责。

Product Owner 提出成功指标、基线、目标人群和观察期间，说明方案若偏离预期会如何处理。Delegate 可带回不同群体之间的利益冲突。Chief（团队负责人）应说明跨专业意见在哪些前提下成立。项目负责人协调涉及各方、初步日程与章程，但拟稿人不因此取得批准权。

### 没有历史记录时怎样设定目标 {#first-target}

新产品可能还没有自己的使用记录。若目标是“比原来少用人工”，先查原有渠道中同类事项需要多少帮助，把从未进入网页就转向人工的事项也算在内。旧记录无法还原时，仍可事先约定一个绝对目标，例如首月符合条件的事项中，至少八成能由本人独立办完。达到这一目标可以说明本期表现，却不能说明节省了多少工时。

把[投入时的假设](./discover.md#investment-choice)和本期目标并列，能发现两者之间还缺什么。原先就能独立办理的人改用新网页，会提高新渠道的自助量，却没有减少代办。要判断节省是否发生，团队还要知道哪些工作原本由别人承担、哪些支持成本随之增加。在 [Plan](./plan.md#basis-work-plan) 就要安排取得这些事实的办法。

对首期查询，可把符合范围、确需核实且在出发前已有正式答复的申请作为一个观察群体，区分及时自行取得、人工协助、误判和结果未知。另列没有及时答复的申请，评估首期方案遗漏了多少困难。两组都保留未登录者。没有历史基线时，可以说明本期达标程度，不据此声称节约了多少工时。

### 从投入建议到有效授权

在 AWS 样例里，Discover 已经安排初始预算和继续投入的决定；Define 进一步批准 Business Case（投入理由）、Product Charter（产品章程）及商业与交付安排。Product Charter 通常是最接近正式授权某项产品举措的文件：载明产品目标、投入边界、范围与非目标、产品和团队责任、预算及计划范围、谁可以改变范围、预算及其他关键取舍。AWS 原卡允许单团队且无跨组织承诺的加速路径不单独建立这一文档，但必要的方向、责任和授权仍须清楚。

Project Charter（项目章程）在项目管理中侧重正式授权临时项目及相应资源与责任。两种章程可以共同表达一项产品研发的授权，也可能各自存在。这里的“立项”是治理决定及其对应的业务安排，不是 PDLC 的第十阶段；它也不必发生在所有产品的同一个时点。详见[资金承诺与实际开工](./lifecycle.md#commitments)。

决定生效后，承担工作的人还要取得所需原件，并能在[实际工作环境](./basis.md#basis-information)中按授权使用这些资料。如果目前仅批准设计，团队可按现行范围开展设计及相关研究；未获准的商业承诺、建设或生产操作不能由成员自行扩大。

## 教学推演　访问授权的业务对象与范围 {#example-define}

一位求职者用同一份履历申请两个职位。第一项申请已撤回，第二项仍有效。假设约定是撤回后该职位的招聘人员不得再从系统调阅履历。只按“人和文件”判断访问权限，可能让第一组人借第二项申请继续查阅，也可能把第二组人一并挡住。

要求里要说清谁能为了哪一次申请做什么，何时失去这项资格，已取走的副本还受什么限制。若一条适用规则只准保留申请编号，另一条要求日后重现全文，团队就要先查清各自的[生效范围](./product.md#agreement)。确实冲突时，交给有权者调整保管安排或重议承诺。

谁能选择核查手段，谁能改变受保护的人群，须在界定结果时就分清。Product Owner 若只委托核对旧约定，发现两份约定冲突时，Agent 应交还冲突及各自影响。[核对的终点](../evolution/autonomy.md#activity-scope)不包括代替有权者选择适用规则。

这项约定已经足以淘汰一种设计。系统若只记“谁能看哪份文件”，就无法让同一份履历对一组人可见、对另一组人不可见。进入 [Design](./design.md#phase-design)，设计人员要找出哪些信息和行为必须保留，才能在条件变化时仍兑现承诺。

## 进入 Design 与 Plan 的专业条件

Define 的主要结果是已形成的产品承诺及其适用依据，而不是若干相同状态的文档。设计人员要取得当前有效需求、业务模型、范围、质量约束、关键外部依赖、数据和安全要求以及正式选择的边界；计划人员需要了解工作规模、初步资源、风险及已批准范围，后续再随方案逐步落实安排。负责测试和运行的专业人员需要知道接受条件与仍未解决的判断，及哪些义务在产品开放后继续存在。

产品负责一侧维护已经决定的目标、范围与授权；团队负责专业依据的原件、适用版本、未解决依赖及专业工作条件。持有已有专业规格不代表全部工作都获准，实际获得授权也不代表所有工作条件已经具备。后续发现接口、资源、用户事实或者规则改变时，先判断影响哪些已经成立的要求，再在相应责任范围内回到 Define 或 Discover；已经有可靠依据且不受变化影响的工作可以继续。

专业人员可以并行探索界面、研究接口和预约环境。用待定条款比较方案时，标明假设和影响范围。决定用于实现时，指明[有权采用的条款](../topics/decisions.md#decision-effect)，交给设计人员把[四项要求](#query-requirements)落实到[同一行为](./design.md#design-model-coordination)。

## Define 的来源与应用范围 {#basis-define}

[按专业角色查阅 Define 的成果与主责](../topics/roles/define.md#roles-define)。查阅页按成果卡的主责归类，下方索引保留流程原表为每项活动列出的参与角色。

[Define 阶段说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/README.md) · [固定流程原表第 167–200 行](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167-L200) · [全书对照与取舍](../lookup/sources.md#sources-phases)

<details>
<summary>展开 AWS 样例的活动与成果索引（28 项工作产物，6 项结果）</summary>

选择成果名可读中文详情，包括工作依据、完成条件、交接和裁剪范围。角色名链接到专业职责。原表列出参与角色，排列顺序不表示主责或批准权。末列可核对 AWS 英文原卡和流程表。[本书怎样使用这套样例](../lookup/sources.md#discipline-sources)

**Artifact · 可查的工作产物**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 确认并签署产品章程 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner) | [签署生效的产品章程](../topics/roles/define.md#aws-l168) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md) · [168](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L168) |
| 规划产品路线 | [Product Owner](../organization/team.md#role-product-owner) | [产品路线图](../topics/roles/define.md#aws-l170) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md) · [170](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L170) |
| 定义成功指标 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [指标口径](../topics/roles/define.md#aws-l171) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md) · [171](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L171) |
| 确定最小范围 | [Product Owner](../organization/team.md#role-product-owner)、[Product Sponsor](../organization/team.md#role-product-sponsor) | [最小可行产品范围](../topics/roles/define.md#aws-l172) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md) · [172](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L172) |
| 编写要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [需求文档](../topics/roles/define.md#aws-l173) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md) · [173](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L173) |
| 写明接受判据 | [Business Analyst](../organization/team.md#role-business-analyst)、[QA / Tester](../organization/team.md#role-qa-tester) | [可测试的接受条件](../topics/roles/define.md#aws-l175) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md) · [175](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L175) |
| 清点与区分数据 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [数据清单与分级](../topics/roles/define.md#aws-l176) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md) · [176](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L176) |
| 建立要求之间的追溯关系 | [Business Analyst](../organization/team.md#role-business-analyst) | [需求追溯矩阵](../topics/roles/define.md#aws-l177) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md) · [177](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L177) |
| 比较解决方案 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [解决方案建议](../topics/roles/define.md#aws-l178) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md) · [178](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L178) |
| 对照现有与未来流程 | [Business Analyst](../organization/team.md#role-business-analyst) | [业务流程模型](../topics/roles/define.md#aws-l179) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md) · [179](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L179) |
| 标出流程所用系统 | [Architect](../organization/team.md#role-architect) | [过程与系统的对应](../topics/roles/define.md#aws-l180) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md) · [180](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L180) |
| 分析改变会影响谁 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [变更影响评估](../topics/roles/define.md#aws-l181) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md) · [181](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L181) |
| 查明现有能力差距 | [Business Analyst](../organization/team.md#role-business-analyst)、[Architect](../organization/team.md#role-architect) | [能力差距分析](../topics/roles/define.md#aws-l182) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md) · [182](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L182) |
| 判断技术可实现性 | [Architect](../organization/team.md#role-architect) | [技术可行性结论](../topics/roles/define.md#aws-l183) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md) · [183](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L183) |
| 定义质量与约束 | [Architect](../organization/team.md#role-architect)、[Business Analyst](../organization/team.md#role-business-analyst) | [非功能需求文档](../topics/roles/define.md#aws-l184) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md) · [184](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L184) |
| 识别依赖 | [Architect](../organization/team.md#role-architect)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [依赖清单](../topics/roles/define.md#aws-l185) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md) · [185](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L185) |
| 界定适用监管范围 | [Security & Compliance](../organization/team.md#role-security-compliance)、[Business Analyst](../organization/team.md#role-business-analyst) | [适用法规清单](../topics/roles/define.md#aws-l186) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md) · [186](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L186) |
| 从风险推导防护要求 | [Security & Compliance](../organization/team.md#role-security-compliance) | [安全控制要求](../topics/roles/define.md#aws-l187) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md) · [187](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L187) |
| 为控制措施匹配用例 | [Security & Compliance](../organization/team.md#role-security-compliance)、[QA / Tester](../organization/team.md#role-qa-tester) | [控制与测试覆盖关系](../topics/roles/define.md#aws-l188) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md) · [188](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L188) |
| 评估个人信息影响 | [Security & Compliance](../organization/team.md#role-security-compliance) | [隐私影响评估](../topics/roles/define.md#aws-l189) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md) · [189](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L189) |
| 估算工作规模 | [Developer](../organization/team.md#role-developer)、[Project Manager (Delivery)](../organization/team.md#role-project-manager) | [工作量估计](../topics/roles/define.md#aws-l191) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md) · [191](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L191) |
| 核对测试覆盖 | [QA / Tester](../organization/team.md#role-qa-tester) | [测试与需求覆盖关系](../topics/roles/define.md#aws-l192) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md) · [192](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L192) |
| 设计支持流程 | [Customer Support / Success](../organization/team.md#role-customer-support) | [支持流程模型](../topics/roles/define.md#aws-l193) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md) · [193](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L193) |
| 辨认内部受影响者 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [受影响群体清单](../topics/roles/define.md#aws-l194) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md) · [194](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L194) |
| 协助拟定章程 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [章程草案](../topics/roles/define.md#aws-l195) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md) · [195](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L195) |
| 汇集相关方意见 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [相关方研讨结果](../topics/roles/define.md#aws-l196) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md) · [196](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L196) |
| 草拟日程 | [Project Manager (Delivery)](../organization/team.md#role-project-manager) | [初步日程](../topics/roles/define.md#aws-l197) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md) · [197](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L197) |
| 初拟市场进入方式 | [Sales & Marketing](../organization/team.md#role-sales-marketing) | [市场进入计划草案](../topics/roles/define.md#aws-l198) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md) · [198](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L198) |

**Outcome · 决定与状态等结果**

| 专业活动 | 原表所列 Role | 成果详情 | 原卡与行号 |
|---|---|---|---|
| 核定投入依据 | [Product Sponsor](../organization/team.md#role-product-sponsor) | [投入理由获批](../topics/roles/define.md#aws-l167) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md) · [167](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167) |
| 选择商业与交付方式 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Product Owner](../organization/team.md#role-product-owner)、[Architect](../organization/team.md#role-architect) | [商业模式决定](../topics/roles/define.md#aws-l169) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md) · [169](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L169) |
| 审议并修订要求 | [Business Analyst](../organization/team.md#role-business-analyst) | [获准的要求](../topics/roles/define.md#aws-l174) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md) · [174](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L174) |
| 确认数据分类 | [Security & Compliance](../organization/team.md#role-security-compliance) | [数据分类确认](../topics/roles/define.md#aws-l190) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md) · [190](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L190) |
| 跨专业核对要求 | [各专业角色](../organization/team.md#aws-roles) | [跨专业需求确认](../topics/roles/define.md#aws-l199) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md) · [199](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L199) |
| 决定 Define 后如何推进 | [Product Sponsor](../organization/team.md#role-product-sponsor)、[Architect](../organization/team.md#role-architect) | [阶段决定](../topics/roles/define.md#aws-l200) | [原卡](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md) · [200](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L200) |

</details>

前一阶段　[Discover　判断机会价值](./discover.md#phase-discover)　·　接着读　[Design　形成可实施的方案](./design.md#phase-design)

<details>
<summary>Presentation · 本章相关页</summary>

[Presentation 58 · 能看到预约，不代表能看到所有资料](../presentations/team-development/index.md#slide-23)

[Presentation 93 · 追查一次失败，不必公开全部内容](../presentations/team-development/index.md#slide-56)

</details>

[返回全书目录](../index.md#contents)　·　[查阅领域术语](../lookup/terms.md#terms)　·　[Presentation逐页讲稿](../presentations/team-development/index.md#talk-web)
