# 可信组成根：配置、调用和效果边界

组成根是实际项目中由有权责任者确定的规则、实际受权输入、静态 checker 或真实服务读取/观察接口的组合位置。它不是普通用户输入，不能凭函数参数、布尔值、角色名称自授权限；实际服务身份、访问/行动许可和真实资源前件由可信环境取得并验证。包不安装任意平台权限，也不是针对同权限任意 JS 的沙箱。

## 权威关系

真实项目入口在仓根 [scripts/product-development-lint.mjs](../../../scripts/product-development-lint.mjs)，由它静态注册已存在的比较器及配置根并调用包 `runLintCli`。不直接运行 package 的 `cli.mjs`。

```sh
node scripts/product-development-lint.mjs --help
node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger ordinary-independent-research
```

对于适用的正式使用，明确合法取得独立两份输入；stdin 为严格 `{expected,actual}`。已授权的本地输入须分别是实际运行区域内两个普通绝对文件。实际配置、来源及信任关系仍各自受权。

## 关项与准备性

仓内调用使用 repo-relative ESM（不新增 package export）。下列是可信宿主连接代码形状；端口和 resolver 是实际宿主独立提供的已授权绑定，不是复制虚构 ALLOW 可运行真实业务的例子。

```js
// From the repository root's authorized module.
import { createCloseReadiness } from './packages/product-development-spec-toolkit/close-work-readiness.mjs'
// trustedResolver and independentPorts must already exist in the trusted host.
const readiness = createCloseReadiness({
  resolveAccess: trustedResolver,
  ports: independentPorts
})
const observation = await readiness.inspect(boundRequest)
```

`ports` 逐 native/C/D/F 使用实际 `provider,sourceIdentity,sourceVersion,read`。resolver 从实际权源独立取得本次来源、行为、Scope、权限、回执和有效期；工具在每次读取前后核真实绑定及返回观测。`boundRequest` 可没有已知合同版，不自填 Outcome、评价、决定或权限。C 实际独立取得的合同版证据与调用方要求的版本分立。专业来源 SafeRef、适用/采用期间、取得证和覆盖明确；部分合法来源可独立观察，不代完整当前结果。

[project native composition](../../../scripts/product-development-close-work.mjs) exposes `createProjectReadiness({resolveAccess,ports,read})` and the fixed read-only `observeNativeReadiness(target,{read,access,resolveAccess})`. The read transport and exact bound access receipt must come from the host's actual trusted composition; there is no default live body transport. Each actual native operation re-resolves access. The existing `--read-only --issue NUMBER` metadata-only command is distinct, requires actual external access authority, and does not claim readiness. `--readiness` alone cannot install source/transport authority. Do not probe unknown target identities or dereference unrelated relationships to complete a result.

The separate `assessClose` and `createCloseWorkControl` interface in [close-work.mjs](../close-work.mjs) consumes actual task conditions and the trusted structured protocol's authority/native/observer ports. It is used in the package's synthetic effect tests. Do not load it as a real write path from the read-only project composition. A real effect needs separately installed and actually approved native transport, independent actual receipt/readback, and the current actual authority; no such real write transport is supplied by this package.

## 逐义务诊断的可信接入（0.2.0 目标契约）

[准备性规格](../specs/close-readiness.md) 定义带 diagnosticSchemaVersion:2 与 coverage 的目标只读输出。原无版本输出、native-readiness-v1、真实受权 transport 和已有完整 D/F 事实契约需保持可区分；在实现可验证前不要当作现成能力。可信组成根的工作是独立取得/绑定真实合同完整义务清单、专业实际观察、评价权与合法证、相依条件，以及前后实际适用与访问事实，不是通过 caller 组装“通过”结果或拿任务 status 代合同。

若 C 只缺实际结果而已真持有整份固定合同，独立真实合同清单覆盖与 C 整体 complete 分立；只知版本而未证清单时明确未知。真实完整的诊断库存允许 CONDITIONAL 明确 `applies:null,applicabilityEvidence:null` 表示适用未证，保持清单可知、输出 required:null/applicable:UNKNOWN，不以 null 通过原完整 assessClose；真实适用证定位只经可信 C envelope 可选 `applicabilityPresentations` 逐记录（具体类型见[准备性规格](../specs/close-readiness.md)）和当前实际受众绑定的独立展示许可，核同工作/合同/义务/源版/真实表示关系、显示时效后以 `applicabilityEvidenceLocator: SafeAtom|null` 输出。非 caller 传受众或 ALLOW，也非原内容读权或原私证；错、缺、拒及展示漂移均 null，原私证的真实适用判断保持，词法安全不授许可。D 的 optional partialObservations 从真实 D 专业观察分别提供具体受检对象、实检作用范围和安全证定位、实际局部判词及其权/证关系，不混入完整 Eval，也不将多个局部范围自动并集成为完整结果。同一合法来源/b/必要稳定键匹配时 bindingStatus=MATCHED，actualScope.id=null 或 scopeRelation=UNKNOWN 仍合法关联局部，非作用包含/评价权/whole 满足；错身份、权未证或来源漂移不得假关联。F 按真实 C 条件对应实际报告；只有一项证时其余逐项缺证，不以 conditions 非空冒覆盖。各源不完整仍可在自身有权作用内真实观察，别为补齐去碰未获权对象。输出消费方按 coverage 的实际已知/局部/缺/冲突读取；只给真实授权的安全诊断，sourceRef 统一在 sources，原始正文/额外自由文本不能透传。由权限许可的读、具体专业评价的权与实际证、机械投影、最终行为授权分别成立；诊断不会授权关闭。

## 正式引用交件（仓内可信接线）

[正式引用交件规格](../specs/formal-reference-handoff.md) 的通用核 `createFormalReferenceHandoff({routes,resolveAccess,ports,ledger,clock})` 不安装原生服务；实际可信项目组成可用 `createProjectFormalReferenceHandoff`（[项目接线](../../../scripts/product-development-formal-handoff.mjs)）。其独立权源/许可、真实 source/target、独立 window/effect 观察、结果预分配/保存/读回端口以及进程内 ledger 须由获权宿主独立提供；真实 Pages 写运输不在此包，不可从请求、CLI 绿或回填 ALLOW 得到行动权。当前已受适用范围与现实采用仍分别取正规权源。

项目接线要求可信宿主独立固定 `authorizedIdentity={head,files:[{relative,sha256}],adoptionEvidence}`，files 是配置 profile、规则域、入口、比较器与包既有 index/cli 的有序实际原件；实际工具取同工程/配置原字，前后核同才由 `runLint` 供应静态 `lintIdentity` 和实际进程回执。不把工具自身 stdout 当配置采用证。只经固定 current trigger 的 stdin 入口；真实项目不提供任意 argv/path/URL、动态代码或真实写 handler。无已证宿主前件不得执行相依动作。合成例见对应 [包测试](../test/formal-reference-handoff.test.mjs) 与 [项目接线测试](../../../test/product-development-formal-handoff.test.mjs)，其虚构授权绝非现实许可。

## Reproduce safe examples and tests

The runnable examples of a genuinely separate simulated authority/source/observer and the actual local effects are [test/toolkit.test.mjs](../test/toolkit.test.mjs), [test/close-work.test.mjs](../test/close-work.test.mjs) [test/close-work-readiness.test.mjs](../test/close-work-readiness.test.mjs) and [test/formal-reference-handoff.test.mjs](../test/formal-reference-handoff.test.mjs); all are included in the package's `npm test`. They exercise fake stable identities and actual non-sensitive data, not private or production objects. Project integration tests and their explicit fixture preparation are described in [README](../README.md). No hidden transport, system temporary file or new permission should be generated to get a green test.
