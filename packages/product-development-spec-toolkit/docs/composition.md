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

## Reproduce safe examples and tests

The runnable examples of a genuinely separate simulated authority/source/observer and the actual local effects are [test/toolkit.test.mjs](../test/toolkit.test.mjs), [test/close-work.test.mjs](../test/close-work.test.mjs) and [test/close-work-readiness.test.mjs](../test/close-work-readiness.test.mjs); all are included in the package's `npm test`. They exercise fake stable identities and actual non-sensitive data, not private or production objects. Project integration tests and their explicit fixture preparation are described in [README](../README.md). No hidden transport, system temporary file or new permission should be generated to get a green test.
