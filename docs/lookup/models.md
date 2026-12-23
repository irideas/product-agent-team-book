# 模型对象清单 {#models}

本书按**对象、关系、值和枚举**组织模型。读者可以先选类型，再查问题域。要辨别相邻概念及中英文用法，见[统一术语表](./terms.md#terms)。下列约束说明书中示例如何成立，实际产品还须确定自己的业务规则和权责。

以代理人岗位为例，负责人保留的[岗位](#model-post)可以换人。[岗位类别](#model-postcategory)说明归属和共同权责，[任职](#model-post-holding)说明谁在任，[授权](#model-authorization)说明谁可以决定哪件事。有人已代表负责人通知团队，还要查[当时的实际行为](#model-actedonbehalfof)。

- **对象**有自己的身份。若一项需求需要跨修订追踪，可给它稳定标识。只在一份规格里使用的条件，能定位到固定条款就够了。
- **关系**说明对象之间如何关联以及在什么条件下有效。同一份决定可以同时规定委任与授权，两者适用期限可能不同。
- **值**由具体内容或一组确定的组成部分辨认。例如，仓库、提交和路径共同定位一版文件。
- **枚举**限定某项属性在给定情境下可选的值。书中的岗位类别与自主等级各有自己的适用范围。

专业方法、能力、预期结果等概念只在需要独立维护时才赋予身份。查看[活动及成果](../development/basis.md#basis-outcomes)，可了解专业知识怎样用于具体工作。

**字段读法**　`Ref<T>` 指向一个已有的 T 类型对象。`ContentLocation` 指向固定内容及必要条款。`[1]` 表示恰好一个，`[0..1]` 表示可无或一个，`[0..*]` 表示数量不限，`[1..*]` 表示至少一个。字段沿用各章的示例范围。示例未限定数量时，按具体业务关系判断。

<!-- models:start -->

- **[有独立身份的对象](#models-object)**　[产品与工作](#object-product) · [组织与授权](#object-organization) · [工程信息与环境](#object-engineering) · [交付、运行与自主](#object-service)
- **[关系与适用条件](#models-relation)**　[产品与工作](#relation-product) · [组织与授权](#relation-organization) · [工程信息与环境](#relation-engineering) · [交付、运行与自主](#relation-service)
- **[定位值与组合值](#models-value)**　[产品与工作](#value-product) · [组织与授权](#value-organization) · [工程信息与环境](#value-engineering) · [交付、运行与自主](#value-service)
- **[有明确适用范围的枚举](#models-enum)**　[组织与授权](#enum-organization) · [交付、运行与自主](#enum-service)

## 有独立身份的对象 {#models-object}

### 产品与工作 {#object-product}

#### 产品 · Product {#model-product}

产品为特定使用者持续提供满足需要的能力或服务。以持续的产品身份关联各期项目和实际使用结果。首期项目结束，产品仍可继续运营。

**本例字段**　name: String [1]

[产品详述](../development/product.md#initiation)

#### 项目 · Project {#model-project}

项目是为取得特定成果而组织的临时工作，有明确的结束条件。本例的研发项目归属一款产品。独立的前期调查不必先设项目。

**本例字段**　name: String [1]；product: `Ref<Product>` [1]

[项目详述](../topics/team.md#team-scope)

#### 需求或要求 · Requirement {#model-requirement}

需求或要求说明业务、产品、系统或软件应满足的结果、行为、质量或限制。需要跨版本追踪时才设独立标识，归属一款产品。要求的内容和当前效力分别查规格与决定。

**约束对象**　至少一个受约束的业务、产品、系统或软件对象。可关联多个目标，也可直接源于合同。拟议阶段允许缺少正式表达，生效后至少能定位一处。　[需求或要求详述](../development/requirements.md#effective-expression)

#### 决定 · Decision {#model-decision}

决定是有权主体就明确事项作出的选择，效力取决于对象、范围与条件。跨期引用时用固定记录位置（ContentLocation）辨认事项与实际选择，落实决定者、权源条款、作出时间（DateTime）及适用条件。可有多处局部替代，各指回被改变的条款和范围。参见[要求的局部替代](../topics/prototype.md#requirement-supersession)。　[决定详述](../topics/decisions.md#decision-effect)

#### 工作项 · Work Issue {#model-work-issue}

工作项记录需要独立跟进、衔接或持续履责的工作，如调查问题、处理缺陷或落实变更。正式承接时，产品、项目或固定调查依据三选一，至少一项明确结果条件。主责方与实际执行者可以不同。

**本例字段**

- **名称**　name: String [1]
- **适用范围**　scope: `Ref<Product|Project>` 或固定调查依据 ContentLocation [0..1]，三者择一；正式承接后 scope [1]
- **适用条件**　conditions: ContentLocation [1..*]（需求表达、调查问题或处置条件）

[工作项详述](../topics/team.md#team-activity)

#### 专业活动 · Activity {#model-activity}

专业活动指研究、设计、实现或评价等有明确专业目的的工作。这里记录一次实际发生的活动。中断后接手者另行开展的活动可以继续关联原工作项。

**本例字段**

- **执行者**　performer: `Ref<Person|Agent>` [1..*]
- **专业依据**　definition: ContentLocation [0..1]
- **工作项**　work: `Ref<Work Issue>` [0..*]
- **开始时间**　started: DateTime [1]
- **结束时间**　ended: DateTime [0..1]
- **取用内容**　used: ContentLocation [0..*]
- **产出内容**　generated: ContentLocation [0..*]
- **工作环境**　environment: 实际环境标识或原生定位 [0..*]
- **执行记录**　executions: 原生执行记录定位 [0..*]

[专业活动详述](../topics/team.md#team-activity)

### 组织与授权 {#object-organization}

#### 个人 · Person {#model-person}

个人是实际参与工作或作出决定的自然人。沿用本人身份。一个人可以使用多个账号，仅凭账号不足以判定实际行动者。

**本例字段**　name: String [1]，沿用可辨认的个人身份

[个人详述](../topics/team.md#team-scope)

#### 智能体 · Agent {#model-agent}

智能体能在给定范围内根据已有信息作出判断并采取行动。沿用实际智能体身份。一次工具运行结束，智能体在任的岗位仍可保留。

**本例字段**　name: String [1]，沿用可持续辨认的智能体身份。模型名或会话标题不足以指认它

[智能体详述](../topics/team.md#team-scope)

#### 组织 · Organization {#model-organization}

组织由按共同规则协作、承担相应责任的成员构成。个人设置代理人岗位，无须另设机构。

**本例字段**　name: String [1]，指实际组织。团队在这里是一种组织

[组织详述](../topics/team.md#team-posts)

#### 团队 · Team {#model-team}

团队是围绕共同成果持续协作的组织。本例的产品智能体团队（Product Agent Team）归属一款产品，持续承担的范围另据约定。承接专业工作后设一个 Chief 岗位和至少一个 Worker 岗位，岗位数与任职人数分别计算。

**本例字段**　name: String [1]；product: `Ref<Product>` [1]

**团队承担的范围**

- **承担团队**　team: `Ref<Team>` [1]
- **适用范围**　scope: `Ref<Product|Project>` [1]
- **职责条款**　responsibility: ContentLocation [1]
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[团队详述](../topics/team.md#team-scope)

#### 角色 · Role {#model-role}

角色描述一类专业工作的职责、活动和预期成果。引用专业目录中的确定版本。架构师的同一项专业定义可供不同团队和岗位采用。

**本例字段**　name: String [1]、definition: ContentLocation [1]

[角色详述](../topics/team.md#team-posts)

#### 岗位 · Post {#model-post}

岗位是负责人一侧或团队为持续承担职责设置的位置。更换任职者，岗位标识不变。类别与[岗位归属](#model-postcategory)相互制约。

**本例字段**

- **名称**　name: String [1]
- **类别**　category: `Delegate | Chief | Worker` [1]
- **归属主体**　belongsTo: `Ref<Person|Organization>` [1]
- **专业角色**　role: `Ref<Role>` [0..*]

[岗位详述](../topics/team.md#team-posts)

### 工程信息与环境 {#object-engineering}

#### 工程体系 · Engineering System {#model-engineering-system}

工程体系规定专业活动采用的规则、方法和资产，以及维护这些依据的方式。产品选用确定的版本，分别记录所采用的组成、补充规则和例外。仅有通用版本号无法还原产品的实际选择。　[工程体系详述](../topics/engineering.md#local-fit)

#### 配置项 · Configuration Item {#model-configuration-item}

配置项是需要辨认和控制变化的对象。按受控对象的稳定标识维护，正式规格、源代码和运行配置可各自演进。　[配置项详述](../topics/workspace.md#governance-identity)

#### 修订 · Revision {#model-revision}

修订是一个配置项的一份确定版本。有合并历史时，可追到多个先前版本。一个提交可同时涉及多个配置项，必要时还须指定路径与条款。　[修订详述](../topics/workspace.md#governance-use)

#### 工作环境 · Work Environment {#model-work-environment}

工作环境是成员实际开展一项专业活动所需的身份、访问权、资料、工具、资源及依赖条件。实际环境沿用设备或服务的标识。追查一次活动，需查当时可用的条件。　[工作环境详述](../topics/work-environment.md#activity-environment)

#### 工作区 · Workspace {#model-workspace}

工作区指具体工具为一项工作提供的资料入口、协作区域或执行目录。按具体工具及工作区身份定位，记录所用环境。工作区恢复后仍需查明未保存的改动。　[工作区详述](../topics/work-environment.md#facilities-workspace)

### 交付、运行与自主 {#object-service}

#### 构建制品 · Build Artifact {#model-build-artifact}

构建制品是由指定输入生成的文件或文件集合。在来源系统中按制品标识定位。一次构建尝试可以生成多个制品，需分别核对所选制品及其来源、输入版本和参数。能追到记录，未必还能取到文件。　[构建制品详述](../topics/workspace.md#build-retention)

#### 发布 · Release {#model-release}

发布使确定的版本或制品可供获取。同一次发布可以支持多次部署。

**记录范围**　一次发布归属一个产品。若有独立的发行记录，从原件可定位至少一项固定内容及其发布范围与依据。连续部署的产品可沿用制品记录。　[发布详述](../development/delivery.md#deployment-evidence)

#### 部署 · Deployment {#model-deployment}

部署将制品和配置安装到指定环境。要知道具体实例实际读入了哪份配置，还要查[运行时的观察记录](../topics/workspace.md#governance-runtime)。

**记录范围**　每次执行保留一个活动标识，至少一份制品或固定配置、一个目标环境，以及实际时间和结果。相同制品可以多次部署。　[部署详述](../development/delivery.md#deployment-evidence)

#### 服务 · Service {#model-service}

服务按适用范围和条件持续为使用者提供约定的能力。指明所属产品、服务对象、入口、承诺和有效负责方。　[服务详述](../topics/operations.md#operations-scope)

#### 预约 · Reservation {#model-reservation}

预约在本书示例中指用户就特定时段申请使用一项资源的业务事项。原预约与新预约即使占用相同时段也有不同标识。其他业务用自己的事项类型。

**业务标识**　每笔有独立标识，关联一项请求、一个房间和一对起止时刻，开始早于结束。确认或取消以有权设施方的决定为准。　[预约详述](../topics/operations.md#reservation-remedy)

#### 服务事件 · Incident {#model-incident}

服务事件指需要处置的服务中断或质量下降等异常情况。需要跟进时沿用事件标识，关联实际服务和受影响事项。服务恢复后，个别预约可能仍待补救。　[服务事件详述](../topics/operations.md#operations-recovery)

## 关系与适用条件 {#models-relation}

### 产品与工作 {#relation-product}

#### 需求表达 · Requirement Expression {#model-requirement-expression}

需求表达把一项可追踪的要求定位到特定规格修订中的条款。同一要求可以有多处表达，生效范围可能不同。

**表达与效力**　一项要求 `Ref<Requirement>` [1]、一版规格 `Ref<Revision>` [1]、该版内的条款定位 ContentLocation [1]。只需在一份规格内指出条件时，可以直接引用条款。一项要求、一处表达、一份生效依据，适用于一个或多个对象、人群或场景。以时刻或明确事件标出生效点，终止点可暂缺。　[需求表达详述](../development/requirements.md#requirement-records-scope)

#### 采用 · Adoption {#model-adoption}

采用指有权方明确选定哪些内容在约定范围内适用。关联决定、选定条款、产品或项目、生效期间和适用条件。采用一个方案不使同一文件的备选方案生效。

**用于实施时**　指明具体设计、采用依据及作用范围。用于实现时，至少关联一项生效的需求表达或一条能固定定位的适用要求。可陆续关联多个候选和多次评价。探索方案可以先围绕待查明的需要开展，选中研究方案不使其成为实施依据。　[采用详述](../topics/prototype.md#design-use)

#### 替代 · Supersession {#model-supersession}

替代指新决定在指定范围内改变原有约定的效力。逐条追溯时，分别定位新旧决定各一条适用规定（ContentLocation），给出两者重合的范围与生效条件。范围以外的旧约定继续有效。处置在途事项还要查原业务事件及时间。　[替代详述](../topics/prototype.md#requirement-supersession)

#### 工作主责 · Responsibility for Work {#model-responsibility-for-work}

工作主责标明谁对一项已承接工作及其结果负责。已承接范围内明确一个直接主责方。团队承担时可再指定本队的一个主责岗位。工作项的主责不代替[团队对产品或项目的持续责任](#model-team)。

**本例字段**

- **工作项**　work: `Ref<Work Issue>` [1]（内嵌时由所在工作项确定）
- **直接主责方**　responsible: `Ref<Team|Person|Agent>` [0..1]；正式承接后相对于有效范围 [1]
- **主责岗位**　mainPost: `Ref<Post>` [0..1]，仅在团队承担时使用，须为该团队的 Chief 或 Worker 岗位
- **支持团队**　supportedBy: `Ref<Team>` [0..*]
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[工作主责详述](../topics/team.md#team-activity)

### 组织与授权 {#relation-organization}

#### 产品负责人 · Product Owner {#model-product-owner}

产品负责人指持续判断产品价值、推动实现并对结果负责的职责，也指承担这些职责的个人或组织安排。实际负责人和产品之间的责任有期间和依据。负责人可以直接与团队协作。

**本例的个人负责关系**

- **负责人**　principal: `Ref<Person>` [1]
- **产品**　product: `Ref<Product>` [1]
- **职责条款**　responsibility: ContentLocation [1]
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[产品负责人详述](../topics/team.md#team-mandate)

#### 组织归属 · memberOf {#model-memberof}

组织归属说明人或智能体是哪个组织的成员，无须由此指明专业角色。单有成员身份不说明实际任职。

**本例字段**　member: `Ref<Person|Agent>` [1]、organization: `Ref<Organization>` [1]

[组织归属详述](../topics/team.md#team-posts)

#### 成员关系 · Membership {#model-membership}

成员关系在组织本体的语境中关联实际主体、组织和所承担的角色。Member（成员）沿用该主体原有身份。一个人兼任同一角色的两个岗位时，仍须分别记录任职。

**本例字段**

- **成员**　member: `Ref<Person|Agent>` [1]
- **组织**　organization: `Ref<Organization>` [1]
- **专业角色**　role: `Ref<Role>` [1]
- **成员关系期间**　memberDuring: Interval [0..1]

[成员关系详述](../topics/team.md#team-posts)

#### 任职关系 · holds / heldBy {#model-post-holding}

任职关系把具体任职者与所担任的岗位关联起来。每次任职对应一个主体、一个岗位、有效期间和依据。同一岗位可[先后换任或按规则共同任职](../topics/team.md#team-succession)。

**本例字段**

- **任职者**　holder: `Ref<Person|Agent>` [1]
- **岗位**　post: `Ref<Post>` [1]
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[任职关系详述](../topics/team.md#team-posts)

#### 持续委任 · Mandate {#model-mandate}

持续委任规定代理人岗位为谁、就哪一产品承担哪些持续职责。每项委任有自己的期限与依据。同一岗位可分别接受多项委任。下列委任人沿用本例的个人身份。

**本例字段**

- **负责人**　principal: `Ref<Person>` [1]
- **代理人岗位**　delegatePost: `Ref<Post>` [1]，类别限 Delegate
- **产品**　product: `Ref<Product>` [1]
- **职责条款**　responsibility: ContentLocation [1]
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[持续委任详述](../topics/team.md#team-mandate)

#### 授权 · Authorization {#model-authorization}

授权规定有权主体允许谁采取哪些行动或作出哪些有实际效力的决定。[个人授权](../topics/team.md#team-succession)只适用于获授权者。三类岗位都可按有效依据获得业务授权，任职者须符合分工和其他行权条件。

**本例字段**

- **授权方**　grantor: `Ref<Person|Agent>` [1]
- **获授权者**　grantee: `Ref<Person|Agent|Post>` [1]
- **适用范围**　scope: `Ref<Product|Project|Work Issue>` [1]
- **适用条件**　conditions: ContentLocation [1]（允许的行为及适用约束）
- **生效时间**　effectiveFrom: DateTime [1]
- **终止时间**　effectiveUntil: DateTime [0..1]
- **依据**　basis: ContentLocation [1]

[授权详述](../topics/team.md#team-mandate)

#### 代表行为 · actedOnBehalfOf {#model-actedonbehalfof}

代表行为在 W3C PROV-DM 中说明一个主体代表另一个主体开展了工作。从实际代理者指向被代表者，必要时限定到一次活动。行动的接收者与被代表者要分清。　[代表行为详述](../topics/team.md#team-mandate)

### 工程信息与环境 {#relation-engineering}

#### 取用 · Usage {#model-usage}

取用在这里指一次具体活动实际利用了某项输入。逐条追溯时，把一次实际活动与一处固定条款（ContentLocation）关联，指出用途和证据。实现与独立检验可以分别用到同一条款。　[取用详述](../topics/workspace.md#governance-use)

### 交付、运行与自主 {#relation-service}

#### 接受 · Acceptance {#model-acceptance}

接受指有权方确认具体成果可用于约定目的。定位决定、工作项和受评组合，说明接受目的及限制。接收不合格报告与接受产品增量是两项判断。　[接受详述](../development/lifecycle.md#acceptance)

#### 开放许可 · Release Authorization {#model-release-authorization}

开放许可确定执行方有权在什么条件下向哪些用户开放服务。许可要落实到明确的候选组合和入口。用户实际能否访问还要看资格和运行条件。

**记录范围**　按具体服务确定入口、人群、条件和生效时点。获准的范围至少有一项授权依据，实际可访问范围要另查。已有部署可只改开关；同一入口也可能关联多次部署。　[开放许可详述](../development/delivery.md#operational-transfer)

## 定位值与组合值 {#models-value}

### 产品与工作 {#value-product}

#### 执行记录 · Execution Record {#model-execution-record}

执行记录标明某项工具执行及其实际经过。例如一次 GitHub Actions 执行用仓库、运行编号和尝试编号定位。专业活动与工具执行可以多对多。　[执行记录详述](../topics/work-management.md#execution-and-work)

### 组织与授权 {#value-organization}

#### 业务动作 · Action {#model-action}

业务动作说明可以对什么对象或关系采取哪一类行动，以及成立时会产生什么业务效果。这里用组合值描述动作的定义。实际行动及其效果从相应的业务记录和专业活动查明。

**本例字段**

- **动作名称**　actionName: String [1]
- **作用对象类型**　objectType: String [1]
- **业务效果**　effect: String [1]
- **适用条件**　conditions: ContentLocation [1]

[业务动作详述](../topics/team.md#team-actions)

#### 行动主体 · Actor {#model-actor}

行动主体指实际行事的人或智能体，记录时引用 Person 或 Agent 原有的身份。每次指认取 `Ref<Person>` 或 `Ref<Agent>`。机构名称不能代替实际行权者。　[行动主体详述](../topics/team.md#team-activity)

### 工程信息与环境 {#value-engineering}

#### 内容定位 · Content Location {#model-content-location}

内容定位指明一份确定内容在来源中的位置。例如仓库、完整提交、路径和必要片段，或文档标识与固定版本。主分支名会随修改而变化。　[内容定位详述](../topics/workspace.md#governance-use)

### 交付、运行与自主 {#value-service}

#### 运行配置 · Runtime Configuration {#model-runtime-configuration}

运行配置说明实际处理请求的实例加载了哪些设置。只记录与判断有关的制品、配置、环境、依赖和观察时点。对没有查明的组成保留未知。　[运行配置详述](../topics/workspace.md#governance-runtime)

#### 服务水平指标，SLI · Service Level Indicator {#model-service-level-indicator}

服务水平指标定义要量化的服务表现。先说明纳入哪些事项、分母、观察窗口和数据取得方式，再读实测值。　[服务水平指标详述](../topics/operations.md#service-goal-evidence)

#### 服务水平目标，SLO · Service Level Objective {#model-service-level-objective}

服务水平目标规定指标在指定范围及期间内要达到的水平。例如目标为 99.9%，相同分母下允许的不合格比例为 0.1%。接管时限须另行约定。　[服务水平目标详述](../topics/operations.md#service-goal-evidence)

## 有明确适用范围的枚举 {#models-enum}

### 组织与授权 {#enum-organization}

#### 岗位类别 · PostCategory {#model-postcategory}

岗位类别区分岗位归属及共同职责和职权。本书选取 Delegate（归属负责人侧个人或机构）、Chief 和 Worker（归属实际团队）。具体业务许可另据授权确定。　[岗位类别详述](../topics/team.md#team-posts)

### 交付、运行与自主 {#enum-service}

#### 自主等级 · Autonomy Level {#model-autonomy-level}

自主等级描述具体活动在明确起点、终点和适用条件下的分工。本书用 L0 至 L4 比较从人亲自办理到智能体在约定范围内自主处理的不同安排。同一成员在不同工作上可适用不同等级。　[自主等级详述](../evolution/autonomy.md#activity-levels)
