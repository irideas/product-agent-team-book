# 规则语义与接入的使用参考

本参考用于配合设计并采用一项工程 Lint 规则的实际专业工作。入口见 [SKILL.md](../SKILL.md)，最终设计可用 [记录](../assets/rule-adoption-record.md)。不是另一项技能，不依赖本文所引用的外部源码才能使用本包。以下 TypeScript 情境是可替换的合成使用示范，不是某个项目已经运行的结果；DSH 部分另明确为固定真实源码阅读。

## 一、TypeScript 使用示范

假设团队维护会议预约产品，已经决定领域模型不依赖具体数据库、水平方向允许经过不暴露存储实现的端口。当前代码还在同一个 TypeScript 工程内；不能通过独立软件包的实际依赖和导出边界排除跨层引用。某个架构成员受托设计相应静态限制，可以先完成以下规格，再由适格实现者按实际工具采用。替换为你项目的有效规则、路径和解析条件；不要照搬这些示例目录。

### 1. 实际规则（可适配填写示范）

- 标识：architecture/no-infrastructure-import-in-domain，规则版本1.0.0（本示范值，不是本技能版本）。状态：拟议。
- 所保护的性质：领域模型及业务规则不直接依赖具体的数据访问实现，存储机制的改变不迫使领域逻辑改变。项目若需要更强的传递依赖保护，另有适用设计，不能认为本规则覆盖了它。
- 示例模块责任：src/domain/ 为领域模型与规则，src/ports/ 为抽象端口，src/application/ 组织业务操作，src/infrastructure/ 实现数据访问。以下示例的端口不暴露具体基础设施类型。项目已有独立包且能封装入口时优先利用结构限制，若实际类型允许表达非法状态也需相称类型设计。
- 检查对象：从 src/domain/ 归属的源文件发出的静态导入和直接重新导出声明，目标由项目采用的模块解析确定。若直接目标所属边界为 src/infrastructure/，诊断违反。（类型导入若同样依赖基础设施声明，也违反此示例规则，不把 type 语法自动当作例外。）
- 未解析模块、缺少配置、工程图未取得：不作合规结论，报告具体分析缺项。动态加载、间接 barrel 传递依赖、运行时装配、直接导入外部具体数据库驱动等不是本款“直接目标属于该目录”谓词完整保障的范围。项目整体性质仍需相应结构约束或额外规则，不得把这些缺口认定为正常允许。
- 诊断：报告规则标识、源文件/节点、可定位的实际目标模块，解释领域规则不应依赖具体存储实现，并提示依赖 src/ports/ 的抽象端口、由实际应用装配提供实现。如果端口尚不存在或它已暴露具体实现类型，交由设计人员处理，不能自动改写为不存在的抽象。
- 专业维护责任：实际负责领域边界和架构的主体；技术实现和工程入口维护分别根据项目实际岗位、胜任及授权确定。此示范没有发生正式批准。

### 2. 如何选技术

例如已有 ESLint 和 TypeScript 工程。先读准目标工程的 package.json 及锁、实际配置、受检文件匹配、ignore、parser及其适用 TS project、模块解析条件等。注意 TypeScript paths 等编译解析配置并不自动使JavaScript发出的引用或 bundler 解析具有相同结果；项目不同环境的实际处理必须对齐。

如果有效规则只需禁止一组确定的路径写法，可以考虑项目实际采用版本的 no-restricted-imports 及针对领域文件的匹配。它针对静态导入，可以按路径模式和导入情况配置；不能未经确认就宣称它具备项目全套实际模块身份解析能力。若需要按实际解决后的模块归属判定，研究项目是否已有相应的依赖图机制、可用解析器或自定义 Lint 扩展；若确需自定义，由具实际技术条件的开发者按项目版本实施。不要在未知工具版本/模块系统/构建配置时直接安装最新插件。

例如 `@/storage` 与 `../infrastructure/storage` 可能在项目中解析到相同文件，也可能不相同。名字类似不是规则所判的关系。通过 barrel 导出隐藏实现时，直接导入目标是 barrel 而不一定是最终实现；若真正保护的是传递依赖则要设计跨模块分析或调整模块出口，不靠向禁用字符串列表中临时填入更多拼写。对于运行时依赖或真正的权限和业务状态，补足相应结构和运行条件，不用静态路径检查保证整个系统。

### 3. 最小可供实现和接入的对照输入

以下文件名及语句是使用本方法时的示范判据（假设模块确实存在且项目采用所述解析规则），不是已运行测试或供生产直接执行的脚本。

- src/domain/booking.ts 中 `import { SqlBookingRepository } from "../infrastructure/SqlBookingRepository"`：直接目标为具体存储实现，应诊断违规。
- 同一源文件中 `import { SqlBookingRepository } from "@/infrastructure/SqlBookingRepository"`：若实际解析为相同基础设施模块，同样违规；规则若只能匹配第一种拼写，不足以实施按模块归属定义的谓词。
- 同一源文件中 `export { SqlBookingRepository } from "../infrastructure/SqlBookingRepository"`：直接重新导出同样耦合，应诊断违规。
- 同一源文件中 `import type { SqlBookingRepository } from "../infrastructure/SqlBookingRepository"`：具体实现类型仍引入源码依赖，按本条有效架构假设违规。
- src/domain/booking.ts 中 `import type { BookingRepository } from "../ports/BookingRepository"`：假定这一端口定义不暴露基础设施，合法近邻。避免误将任何含Repository的名称当违规。
- src/infrastructure/SqlBookingRepository.ts 引用相同端口，或导入示意数据库驱动 `example-sql-driver`：本规则不禁止基础设施实现使用其合法依赖，后者是并未实际安装的占位名称。
- 目标无法解析：无法判定受保护的实际对象关系，不声称合规；应报告不可分析情形。
- src/domain/booking.ts 从 src/ports/index.ts 引用其间接重新导出的基础设施对象：直接目标规则本身只能得到端口文件，不能宣布整条传递关系合法。若项目承诺包括传递依赖，必须另外落实和取得覆盖证据。
- 使用动态 import、运行时注入或直接操作权限：按已确定的检查机制另判。现规则没有完整保障这些行为，不把未命中当作业务允许或实际安全。

实现人员可以将这些预期映射为项目已有规则测试的最小输入。预期来自已经确定的架构边界，而不是复制被检查实现的逻辑。不使用这些示范冒充真实项目已经执行过的坏例或合法例。

### 4. 存量与新违规的真实比较

假设基线存在两个违规关系：
A：domain/legacy-booking.ts → SqlBookingRepository；
B：domain/legacy-payment.ts → DbConnection。

候选清除了 A，同时保留 B 并新增 C：domain/calendar.ts → DbConnection。虽然计数仍是2，C 是一个新违规关系。

若审查者仅收到报表说“旧2条，新2条”，必须找候选和基线的实际结果及对象关系，不能以数量相等接受。每项判断至少记录规则标识及版本、来源/目标实际身份、关系类别、稳定的语法节点/符号定位（需要时包含可辅助识别重命名的原差异）、有效配置和选中范围。现有例外和匹配不应仅以行号、文件名或总数为依据。

同一语句前增了5行注释时，不应重复认作新违规；迁移文件时先确认对象及行为真的保留，若移到另一个应用或作用范围扩大，旧豁免不能自动沿用。同一文件中新增第二个实际违规声明也不能因文件已经有历史报错而忽略。设计能够区分必要事件身份的基线，不强行使用某一种哈希、路径或节点序号；当身份无法可靠对应时保留未知及原证，交有权者处理策略。

例如 A 尚无法立刻修复，可由该项目有相应权力者决定仅保留 A 指定的旧关系，记录其理由、风险、补偿、有效期或完成端口适配的退出条件；这不是允许整个 domain/ 或所有 SqlBookingRepository 引用。有真实决策之前，它仍是拟议例外。B 若没有合法处理依据也不能因存在于基线自动视为已获豁免。单独明确组织选择“只阻新项、存量按计划修复”的有效规则及实际约束范围。

若工具升级后新增了对别名的解析能力，旧版结果不再与新版充分相称。可以在固定旧源和变更后源上用获准的同一新规则/配置比较真实关系，明确新增工作覆盖和确有新增代码的问题；不能把刚发现的全部既有错误都视为本次新增，也不能用覆盖扩大作为忽略全部问题的理由。若规则本质改变，维护新的规则版本及原例外是否仍成立的判断。

### 5. 从规则候选到可真正采用

这份设计能交给项目架构、静态规则实现和集成维护人员。请把项目实际的权源、解析配置、受检对象、诊断形式、规则版本及必要处理策略写回自己的权威原件。需要落实的工程节点：

- 项目实际规则、工具版本与配置（是否激活该规则、哪些文件适用、是否使用真实解析条件）。
- 本地开发的调用入口以及具体选中的对象。
- CI实际事件/工作目录/工作树或候选/合并组合、任务及规则步骤、使用版本、阻断或告警和故障处理。
- 采用实际基线及有效例外，保持判断机制相称。
- 交付真实可辨认的诊断和必要的合法近邻观察；如果只有纸面设计，就交适用条件、待实施者及限制。
- 维护机制负责人，实际规则、启用位置及作用对象的关联；当规则不再必要，说明什么设计变化使原违规路径已经被排除。

举例：项目成员在自己的终端运行规则，见到相对路径违规报错，但 CI 配置没有选择 domain/ 这部分文件。结论是该本地方式在所用输入下能报告违规，而CI中这项保护未检。若只知道CI整体通过，无法取得任务是否选了对象和结果，就说未证。需要实际确认CI的约束时应从目标候选所用的真实入口获得相应结果；不是为了多一次“通过”而任意重跑。若项目尚无合适解析器或未授权改动CI，提交需要补足的真实技术条件及已完成的规则设计，可独立继续的工作不要受无关依赖阻断。

## 二、真实工程原件：DSH 如何把包角色规则与落地机制关联

以下是 DeepSeek Harness 的固定提交 39163dd30f703a79079e2d2446545cff3c453738 的源码事实，说明如何阅读真实工程例子，而不是要求你的项目采用相同分类：

- [packages/README.md 第90行](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/README.md#L90) 说明非实验软件包应有实际产品用途或者明确的专业用途分类，SDK、生成、测试和声明等不同专业用途不是一律默认为运行期装载。
- [scripts/product-package-policy.ts](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/scripts/product-package-policy.ts) 按确切包目录维护有说明的非默认用途，包括optional、sdk、build、test、web-distribution及declarations。它是具体工程角色规则的结构化表达，不是简单文件忽略列表。
- [scripts/verify-product-use.ts 231–250行](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/scripts/verify-product-use.ts#L231-L250) 将实际包对象、默认/可选产品源引用和明确角色结合。对不存在或不适用的政策条目、无理由的条目、无效分类以及失效的默认使用关系进行诊断，也检查没有相应产品用途和明确角色的非实验包。维护者据此可定位具体对象以及怎样处理，而非看到一个笼统的“包不合格”。
- [scripts/run-gates.ts](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/scripts/run-gates.ts) 中静态门及 hygiene 调度选择 product-use 叶检查；[CI 静态作业](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.github/workflows/ci.yml#L136-L142) 配置运行相应静态入口。

这组可定位源分别说明规则、真实对象、机制和声明接入布局。它不证明某次真实 PR 的检出、实际执行或合规结果，也不证明每个包均已部署或用户已使用。应用到自己项目时，先明确真实专业用途及对象，再决定对应的合法近邻和待保护入口。不能直接复制 DSH 的特定包分类或第三方脚本。本包不包含任何 DSH 源代码。

## 三、维护与扩展的边界

如果再发现错误，先明确它是规则遗漏、静态谓词不准确、信源/解析不完整、入口没有选取、例外扩张、结构未排除还是运行时行为不同。不同原因需要不同处置。避免发现一个违规就加一条通用忽略或校验。如果项目已经采用了一个足够的结构性边界，能证明原规则所有作用对象都被结构保护，才考虑退出相应冗余检查。维护者保留需要继续生效的例外、原本不会受影响的合法行为、已接入入口及变化理由。

## 四、专业出处

这些出处供研究所采用的方法，不是本技能运行所必需的附属程序。技能及示例是本书针对特定独立工作目的的原创整理，没有分发第三方代码或技能文本。

- [PSTACK Correct固定版](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/correct/SKILL.md)：重复错误、有效的约束层选择、真实接入及维护思想；原法涉及自身的组织与实现条件，本技能不把它们全部作为通用要求。
- [研发规范与实践0.1：仓库](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/08-repository.md)、[防复发技能](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/prevent-recurring-repository-errors/SKILL.md)：实际选取入口、存量差分、合法近邻与按对象采取结论。
- 本书 [既有Lint设计指南](https://github.com/irideas/product-agent-team-book/blob/c4d22100110a6ca584d7d502a1dd720e6d2c0c53/resources/lint-adoption/guide.md) 与 [工程基线与防复发机制](https://product-agent-team.irideas.pro/topics/engineering/governance.html#governance-lint) 为本技能原有专业知识的权威来源；当前仍沿用其理论，再将实际可采用方法聚合成独立能力。
- [ESLint no-restricted-imports](https://eslint.org/docs/latest/rules/no-restricted-imports)、[自定义规则](https://eslint.org/docs/latest/extend/custom-rules)、[TypeScript paths](https://www.typescriptlang.org/tsconfig/paths.html)：官方说明可用于比较机制；采用时查目标项目实际工具版本，本文未固定或安装一个工具组合。
