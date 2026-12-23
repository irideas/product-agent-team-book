# 通用工程体系 {#topic-engineering}

本专题集研究如何建设一套能够由明确维护主体长期维护、向不同软件产品研发团队交付，并由采用者落实为实际研发能力的通用工程体系。这是本书三个独立研究方向之一，为团队建设、专业能力形成及具体产品的自主持续研发提供基础。

不同产品的需求澄清、架构选择、开发质量、配置管理和运行维护往往遇到相似问题。若每款产品都从头建立方法、规范和工作条件，既浪费已有专业经验，也会在换成员、换环境或工具升级后丢失重要判断。通用工程体系的价值，在于让具备相应专业能力的团队能够独立开展可靠的专业工作，并有依据地处理新的产品条件。

## 体系是什么，提供什么 {#engineering-fields}

**通用工程体系**是面向一定范围软件产品，由明确维护主体建设、组织和交付的一套可复用专业知识、工程要求、实践方法、工程资产及其采用、实施、治理和持续改进机制。它不限于代码开发规范，不等同技能目录、固定审批流程或某个协作平台。

- **工程知识**　解释专业问题、概念、原理、关系及条件。
- **工程规范**　说明哪些主体须遵守哪些要求，约束工程活动、操作、产物或其他工程对象。例如，限制生产配置的修改权限，规定兼容性报告必须注明的实际组合。规范在项目中的效力取决于其来源、采用依据与适用范围。
- **专业实践**　说明怎样开展反复出现的专业工作、作出判断并取得专业结果。
- **工程资产**　可以直接取得并使用的规则文稿、模型、技能包、模板、组件、程序、配置、设施定义、工作流或参考实现等。
- **实施机制**　使专业活动获得必要条件，并使适用工程要求在真实工作入口发挥作用。
- **治理与改进机制**　维护知识和资产的权威版本、适用关系及依赖，处理采用中出现的缺口和变化。

这六项说明一套工程体系由什么组成。判断一项具体能力是否可用，往往要同时考察其中几项。接口兼容的专业能力可能同时需要说明旧消费者的有效契约、判断真实调用及变化的专业方法、可用组件和测试资料，以及实际项目的采用与控制机制。只交一份规范或只交工具都可能缺少必要条件。

## 建设、项目采用与实际工作的关系 {#engineering-domains}

建设者提供并维护可复用的工程能力。采用者依据自身产品目标、现有承诺、技术条件、人员能力与风险选用、适配或扩展工程知识和资产，使之成为本项目有效的工程依据及实际运行机制；承担专业责任的成员在这些条件下开展研发活动，形成真实结果。实际工作中暴露的问题再反馈给本地采用者或共用方法的维护者。

例如，维护者可以提供旧客户端兼容分析方法、模拟工具和代表性样本。产品团队仍须明确应当支持哪些消费者、实际接口行为及支持期限，并将适用方法落实到真实开发和交付入口。这些关系使工程体系可被独立交付与采用，不替具体产品负责人决定用户承诺。

这项研究承接[《研发规范与实践》0.1](https://github.com/irideas/product-development-practices/tree/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0)。其中的过程要求、产物约束、执行、控制和改进说明[一项要求如何获得工程保障](./engineering/assets.md#engineering-assurance)。例如，要求保留兼容性依据，还要明确由谁取得样本、在什么入口识别错配、遗漏后如何纠正。五种作用可以共同保护一项要求，不限定五道工序。

面向 0.2 的缺口研究记录了 C1–C17。随后 12 月 11 日的项目复盘从另外四个角度查找实际采用中的困难。两次研究的来由和处理见[建设者如何处理采用中的差距](./engineering/assets.md#assets-feedback)。这些记录没有把候选办法变成已发布的 0.2 规范。

## 各类工程问题及方法 {#engineering-topics}

以下按读者要解决的问题提示入口。若旧客户端仍依赖一项行将取消的行为，维护者可先查共用方法怎样交付，设计者可直接比较兼容方案，接手发布的人则需要知道哪种配置得到过独立评价。三人可能使用同一份契约，各自的判断依据不同。

### 体系建设与采用

- [工程体系建设、交付与维护](./engineering/assets.md#eng-assets)：怎样独立组织和交付共用工程能力，怎样根据实际采用情况持续维护。
- [专业方法与技能工程](./engineering/methods.md#eng-methods)：怎样选择专业方法、组织技能和必要随件，认识分发内容、启用、实际使用与专业结果的区别。

### 技术专业能力

- [架构与系统行为设计](./engineering/design.md#eng-design)：依据业务责任确定结构、状态、交互、依赖和恢复机制，选择有专业意义的架构模型与图。
- [形式化建模与验证](./engineering/formal.md#eng-formal)：用精确的规格和模型研究重要性质及反例，并将结论落实到实际工程。
- [开发技术基线、实现与重构](./engineering/development.md#eng-development)：建立稳定技术起点，按真实变化组织实现、集成、缺陷修复及持续演进。
- [行为测试、故障诊断与性能](./engineering/testing.md#eng-testing)：独立确定行为预期，解释故障机制，以及在实际完成的工作上比较性能。

### 研发管理与工程保障

- [研发活动与工作管理](./engineering/work-management.md#eng-work-management)：工作项、依赖、实际执行、交接、监控和恢复的通用方法。
- [研发决策与决策知识管理](./decisions.md#topic-decisions)：有权决定的形成，长期工程选择及变化的维护，包含DSH Agent Notes的真实设计。
- [研发信息治理与工程文档](./workspace.md#topic-workspace)：工程信息的权威来源、适用版本、文档用途及写作维护。
- [工程配置、版本与制品交付](./work-environment/configuration.md#configuration-delivery)：配置对象、受控基线、版本变化、实际组合、构建和交付。
- [工作环境与工程设施](./work-environment.md#topic-work-environment)：专业工作需要的身份、工具、环境、资料、访问条件及环境接续。
- [工程约束、防复发与 Lint](./engineering/governance.md#eng-governance)：从反复发生的错误追查机制，建设合适的结构、类型和程序化工程控制。

### 综合案例 {#engineering-combined-case}

[库存导出中的增量组合与独立验证](./engineering/combination.md#eng-combination)把十二个专业题中的几个问题放回同一次交付。软件版号没变，入库和出库的列位置却对调了。可以从[集成候选](./engineering/combination.md#eng-combination-1)、[实际加载的配置](./engineering/combination.md#eng-combination-2)或[独立验证依据](./engineering/combination.md#eng-combination-4)进入，判断原报告还能支持哪一项结论。例中数据用于合成推演，未运行真实仓库系统。

### 与全书其他知识的关系

本专题集以可复用通用工程能力及其独立建设为主，不是一部涵盖软件工程全部知识的教科书。产品目标、业务需求与体验、Web 产品设计、具体服务运行等内容有各自的正文或产品实践专题。针对具体产品，团队要按现状、目标和风险选用工程能力。参见主线[通用工程体系与项目采用](../development/engineering.md#system)。[团队组织与任职](./team.md#topic-team)研究专业工作由谁承担以及相应能力、权责与委任；[产品定义、业务规则与版本演进](./prototype.md#topic-prototype)研究具体产品如何运用这些知识。建设者与采用者如何共同处理项目差异，见[工程资产的项目采用](./engineering/assets.md#assets-project)。

## 按采用条件查阅 {#engineering-adoption}

<a id="engineering-context" data-relocated></a><a id="shared-capability" data-relocated></a>
新产品与持续支持的适用条件：[体系建设与跨产品能力](./engineering/assets.md#shared-capability)。

<a id="method-package" data-relocated></a><a id="engineering-assurance" data-relocated></a>
从一项保护要求形成工程资产：[交付内容与工程保障](./engineering/assets.md#method-package)。

<a id="local-fit" data-relocated></a><a id="adoption-effect" data-relocated></a><a id="engineering-cycle" data-relocated></a>
采用决定、实际生效及实施：[体系采用与产品工程关系](./engineering/assets.md#local-fit)。

<a id="aws-host-example" data-relocated></a>
专业知识主本与工具宿主：[专业手册在执行工具中的用法](./engineering/methods.md#aws-host-example)。

<a id="asset-feedback" data-relocated></a>
实际故障与共用方法持续改进：[建设者如何处理差距](./engineering/assets.md#asset-feedback)。
