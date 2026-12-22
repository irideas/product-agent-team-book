# 模型对象清单 {#models}

本书按**对象、关系、值和枚举**组织模型。读者可以先选类型，再查问题域。要辨别相邻概念及中英文用法，见[统一术语表](./terms.md#terms)。下列约束说明书中示例如何成立，实际产品还须确定自己的业务规则和权责。

以代理人岗位为例，负责人保留的[岗位](#model-post)可以换人。[岗位类别](#model-postcategory)说明归属和共同权责，[任职](#model-post-holding)说明谁在任，[授权](#model-authorization)说明谁可以决定哪件事。有人已代表负责人通知团队，还要查[当时的实际行为](#model-actedonbehalfof)。

- **对象**有自己的身份。若一项需求需要跨修订追踪，可给它稳定标识。只在一份规格里使用的条件，能定位到固定条款就够了。
- **关系**说明对象之间如何关联以及在什么条件下有效。同一份决定可以同时规定委任与授权，两者适用期限可能不同。
- **值**由具体内容或一组确定的组成部分辨认。例如，仓库、提交和路径共同定位一版文件。
- **枚举**限定某项属性在给定情境下可选的值。书中的岗位类别与自主等级各有自己的适用范围。

专业方法、能力、预期结果等概念只在需要独立维护时才赋予身份。查看[活动及成果](../development/basis.md#basis-outcomes)，可了解专业知识怎样用于具体工作。

<!-- models:start -->

- **[有独立身份的对象](#models-object)**　[产品与工作](#object-product) · [组织与授权](#object-organization) · [工程信息与环境](#object-engineering) · [交付、运行与自主](#object-service)
- **[关系与适用条件](#models-relation)**　[产品与工作](#relation-product) · [组织与授权](#relation-organization) · [工程信息与环境](#relation-engineering) · [交付、运行与自主](#relation-service)
- **[定位值与组合值](#models-value)**　[产品与工作](#value-product) · [组织与授权](#value-organization) · [工程信息与环境](#value-engineering) · [交付、运行与自主](#value-service)
- **[有明确适用范围的枚举](#models-enum)**　[组织与授权](#enum-organization) · [交付、运行与自主](#enum-service)

## 有独立身份的对象 {#models-object}

### 产品与工作 {#object-product}

#### 产品 · Product {#model-product}

产品为特定使用者持续提供满足需要的能力或服务。以持续的产品身份关联各期项目和实际使用结果。首期项目结束，产品仍可继续运营。　[产品详述](../development/product.md#initiation)

#### 项目 · Project {#model-project}

项目是为取得特定成果而组织的临时工作，有明确的结束条件。本例的研发项目归属一款产品。独立的前期调查不必先设项目。　[项目详述](../topics/team.md#team-scope)

#### 需求或要求 · Requirement {#model-requirement}

需求或要求说明业务、产品、系统或软件应满足的结果、行为、质量或限制。需要跨版本追踪时才设独立标识，归属一款产品。要求的内容和当前效力分别查规格与决定。　[需求或要求详述](../development/requirements.md#effective-expression)

#### 决定 · Decision {#model-decision}

决定是有权一方作出的选择。跨期引用时记录决定者、权源和作出时间。生效期间和适用范围要看具体决定条款。　[决定详述](../topics/prototype.md#requirement-supersession)

#### 工作项 · Work Issue {#model-work-issue}

工作项记录需要独立跟进、衔接或持续履责的工作，如调查问题、处理缺陷或落实变更。正式承接时，产品、项目或固定调查依据三选一，至少一项明确结果条件。主责方与实际执行者可以不同。　[工作项详述](../topics/team.md#team-activity)

#### 专业活动 · Activity {#model-activity}

专业活动指研究、设计、实现或评价等有明确专业目的的工作。这里追踪一次实际工作，已知时记录执行主体、时段、输入输出和环境。可关联零至多个工作项。　[专业活动详述](../topics/team.md#team-activity)

### 组织与授权 {#object-organization}

#### 个人 · Person {#model-person}

个人是实际参与工作或作出决定的自然人。用可辨认的本人身份。账号只是判断实际行动者的一项依据。　[个人详述](../topics/team.md#team-mandate)

#### 智能体 · Agent {#model-agent}

智能体能在给定范围内根据已有信息作出判断并采取行动。沿用实际智能体身份。一次工具运行结束，智能体在任的岗位仍可保留。　[智能体详述](../organization/team.md#posts)

#### 组织 · Organization {#model-organization}

组织由按共同规则协作、承担相应责任的成员构成。个人设置代理人岗位，无须另设机构。　[组织详述](../topics/team.md#team-posts)

#### 团队 · Team {#model-team}

团队是围绕共同成果持续协作的组织。本例的产品智能体团队（Product Agent Team）归属一款产品，持续承担的范围另据约定。　[团队详述](../topics/team.md#team-scope)

#### 角色 · Role {#model-role}

角色描述一类专业工作的职责、活动和预期成果。引用专业目录中的确定版本。架构师的同一项专业定义可供不同团队和岗位采用。　[角色详述](../topics/team.md#team-posts)

#### 岗位 · Post {#model-post}

岗位是负责人一侧或团队为持续承担职责设置的位置。一个岗位有一个类别和一个归属主体，可引用零至多个专业角色。更换任职者，岗位标识不变。　[岗位详述](../topics/team.md#team-posts)

### 工程信息与环境 {#object-engineering}

#### 工程体系 · Engineering System {#model-engineering-system}

工程体系规定专业活动采用的规则、方法和资产，以及维护这些依据的方式。以确定的组成与版本供产品选用。产品实际采用的子集、补充和例外单独说明。　[工程体系详述](../topics/engineering.md#local-fit)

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

构建制品是由指定输入生成的文件或文件集合。用来源系统及制品标识定位，关联具体构建、输入版本与参数。能追到记录，未必还能取到文件。　[构建制品详述](../topics/workspace.md#build-retention)

#### 发布 · Release {#model-release}

发布使确定的版本或制品可供获取。发布记录关联确定内容及可取得的资产。一次发布可以支持多次部署。　[发布详述](../development/delivery.md#deployment-evidence)

#### 部署 · Deployment {#model-deployment}

部署将制品和配置安装到指定环境。按一次部署记录追查环境、制品、配置及结果。具体实例读入的配置仍须观察。　[部署详述](../topics/workspace.md#governance-runtime)

#### 服务 · Service {#model-service}

服务按适用范围和条件持续为使用者提供约定的能力。指明所属产品、服务对象、入口、承诺和有效负责方。　[服务详述](../topics/operations.md#operations-scope)

#### 预约 · Reservation {#model-reservation}

预约在本书示例中指用户就特定时段申请使用一项资源的业务事项。原预约与新预约即使占用相同时段也有不同标识。其他业务用自己的事项类型。　[预约详述](../topics/operations.md#reservation-remedy)

#### 服务事件 · Incident {#model-incident}

服务事件指需要处置的服务中断或质量下降等异常情况。需要跟进时沿用事件标识，关联实际服务和受影响事项。服务恢复后，个别预约可能仍待补救。　[服务事件详述](../topics/operations.md#operations-recovery)

## 关系与适用条件 {#models-relation}

### 产品与工作 {#relation-product}

#### 需求表达 · Requirement Expression {#model-requirement-expression}

需求表达把一项可追踪的要求定位到特定规格修订中的条款。一项要求可以有多个表达。追到其中一条，仍须查明它对哪批用户有效。　[需求表达详述](../development/requirements.md#requirement-records-scope)

#### 采用 · Adoption {#model-adoption}

采用指有权方明确选定哪些内容在约定范围内适用。关联决定、选定条款、产品或项目、生效期间和适用条件。采用一个方案不使同一文件的备选方案生效。　[采用详述](../topics/prototype.md#design-use)

#### 替代 · Supersession {#model-supersession}

替代指新决定在指定范围内改变原有约定的效力。指明新旧决定各自的条款及变更范围。处置在途事项还要查原业务事件及时间。　[替代详述](../topics/prototype.md#requirement-supersession)

#### 工作主责 · Responsibility for Work {#model-responsibility-for-work}

工作主责标明谁对一项已承接工作及其结果负责。已承接范围内明确一个直接主责方。团队承担时可再指定本队的一个主责岗位。　[工作主责详述](../topics/team.md#team-activity)

### 组织与授权 {#relation-organization}

#### 产品负责人 · Product Owner {#model-product-owner}

产品负责人指持续判断产品价值、推动实现并对结果负责的职责，也指承担这些职责的个人或组织安排。实际负责人和产品之间的责任有期间和依据。负责人可以直接与团队协作。　[产品负责人详述](../topics/team.md#team-mandate)

#### 成员关系 · Membership {#model-membership}

成员关系说明成员以何种身份参与哪个组织。人或智能体参加实际组织时沿用原身份。Member（成员）描述该身份在组织中的地位。　[成员关系详述](../topics/team.md#team-posts)

#### 任职关系 · Post Holding {#model-post-holding}

任职关系说明具体的人或智能体在什么时期、依据什么安排担任哪个岗位。每次任职对应一个主体、一个岗位、有效期间和依据。同一岗位可先后换任或按规则共同任职。　[任职关系详述](../topics/team.md#team-posts)

#### 持续委任 · Mandate {#model-mandate}

持续委任规定代理人岗位为谁、就哪一产品承担哪些持续职责。每项委任有自己的期限与依据。同一岗位可分别接受多项委任。　[持续委任详述](../topics/team.md#team-mandate)

#### 授权 · Authorization {#model-authorization}

授权规定有权主体允许谁采取哪些行动或作出哪些有实际效力的决定。指明授权方、获授权的主体或岗位、允许的行为、适用范围、期间与依据。个人获授权不使同岗者自动获权。　[授权详述](../topics/team.md#team-mandate)

#### 代表行为 · actedOnBehalfOf {#model-actedonbehalfof}

代表行为在 W3C PROV-DM 中说明一个主体代表另一个主体开展了工作。从实际代理者指向被代表者，必要时限定到一次活动。行动的接收者与被代表者要分清。　[代表行为详述](../topics/team.md#team-mandate)

### 工程信息与环境 {#relation-engineering}

#### 取用 · Usage {#model-usage}

取用在这里指一次具体活动实际利用了某项输入。需解释偏差时，追到活动中实际取用的固定条款、具体用途及证据。获得文件不能证明采用了其中哪条规则。　[取用详述](../topics/workspace.md#governance-use)

### 交付、运行与自主 {#relation-service}

#### 接受 · Acceptance {#model-acceptance}

接受指有权方确认具体成果可用于约定目的。定位决定、工作项和受评组合，说明接受目的及限制。接收不合格报告与接受产品增量是两项判断。　[接受详述](../development/lifecycle.md#acceptance)

#### 开放许可 · Release Authorization {#model-release-authorization}

开放许可确定执行方有权在什么条件下向哪些用户开放服务。许可要落实到明确的候选组合和入口。用户实际能否访问还要看资格和运行条件。　[开放许可详述](../development/delivery.md#operational-transfer)

## 定位值与组合值 {#models-value}

### 产品与工作 {#value-product}

#### 执行记录 · Execution Record {#model-execution-record}

执行记录标明某项工具执行及其实际经过。例如一次 GitHub Actions 执行用仓库、运行编号和尝试编号定位。专业活动与工具执行可以多对多。　[执行记录详述](../topics/work-management.md#execution-and-work)

### 组织与授权 {#value-organization}

#### 行动主体 · Actor {#model-actor}

行动主体在本书的工作记录中指实际行事的人或智能体。沿用现有身份。机构名称不能代替实际行权者。　[行动主体详述](../topics/team.md#team-activity)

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
