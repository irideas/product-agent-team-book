# Product Development Spec Toolkit

面向真实产品开发规范的客观机械诊断、工作关项准备性与作用协议。它不代替专业接受、有权决定或外部服务权限。实际使用哪项能力、何种版本及范围，从产品 Wiki 唯一正式采用关系取得。

## 使用

仓内 private Node.js ESM。兼容 Node.js 24 及以上。公开 package 导出仅 `.`（index.mjs）与 `./cli`（runLintCli）；关项和准备性用仓内 repo-relative 路径，不声称 npm 发布。

从根运行实际项目配置：
```sh
node scripts/product-development-lint.mjs --help
node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger ordinary-independent-research
```

对实际适用的正式交件/引用，使用该 CLI 的 `--stdin` 传入独立合法取得的严格 JSON `{expected,actual}`，或 `--expected <获权绝对路径> --actual <获权绝对路径>` 两份独立原件。0/2/3 分别表达机械匹配或不适用、已证差、未知，没有任何行动授权含义。[权威关系规格](specs/authority-reference.md) 给出完整输入。

正式引用交件为可信宿主中的仓内 ESM `createFormalReferenceHandoff`，固定项目接线 `createProjectFormalReferenceHandoff` 复用既有权威诊断的实际配置/同版 CLI；仅合成 Pages 作用与独立证的受控接口，不安装真实 Pages 写端口或宣称当前正式采用。详见 [正式引用交件规格](specs/formal-reference-handoff.md) 与 [组成根说明](docs/composition.md)。

关项与准备性为可信组成根中的实际 ESM API，见 [组成根说明](docs/composition.md) 和以下规格。从根执行实际已有的 `node scripts/product-development-close-work.mjs --help` 可取得只读入口；真实 metadata 只读命令需先有实际授权，不能作为关项或准备性证明。未建立真实可信来源/运输不默认获取 body，不伪造 READY。

声明式来源元信息观察在包内独立使用：repo-relative ESM `import {observeDeclaredSourceMetadata} from "./packages/product-development-spec-toolkit/source-metadata-observation.mjs"`（仓根调用者），传实际获权取得的固定 UTF-8 bytes、独立 expected 原件身份/版本/字节/SHA-256、明确格式及可选字面 targets。见[完整输入、示例、覆盖及错误契约](specs/source-metadata-observation.md)。接口不获取文件或 URL、不判断权限或当前效力、不调用旧检查器，无 CLI；使用者先核实际许可，部分/未知不得冒完整，是否实际需要此能力从正式权源另判。

高影响完成事实校验仅供已获权真实观察的 Work、Milestone 与确切 Work 登记集合。运行 `node scripts/product-development-completion-report.mjs --help` 或 `--stdin` 输入一份 [typed schema](specs/completion-report-fact-check.md) 的严格 JSON。实际严格匹配可生成封闭预览，退出0并不证明真实权限、归因或已发送；2明确事实或身份差，3未证。没有真实 gh 查询、发送、关项、全平台代理或权限适配器。

可信宿主可从仓根 repo-relative 引入 `prepareCompletionReport`、`renderCompletionReport`、`completionTargetDigest`、`assessCompletionDelivery` 和 `createCompletionReportHost`。纯数据输入不是授权；真实外层必须另行合法取得独立 expected/实际 observation 及明确作用、受众许可。纯页覆盖只验证实际页序、真实 ID 及相符的 typed 声明，不从 opaque ID 推标签名称或 Project 归属。多项目行时仅核所称 row 出现，可信宿主再核全实际映射；标签名称集合与原生标签 ID 分立。
- `createCompletionReportHost({resolveAuthorizedReport,readExpected,confirmSend,send,clock})` 是显式受信组成入口，调用只收 `{claimId,recipientId}`。实际 resolver 返回取值输入、明确 recipientId 与有权 authorityRef；另一个可信 `readExpected({claimId,scope,target,recipientId})` 真实从独立有权来源取当前预期，不能使用受检观察反造。真实预期与原声明不同或无法证明即拒绝，不静默替换源身份继续发送。若主张 Project/labels，则还须来自真实独立原生响应的 `nativeBindings:{projectItems:[{workId,queryRef,proofRef,rows:[{rowId,projectId,archived,optionId?,status?}]}],labels:[{workId,queryRef,proofRef,entries:[{id,name}]}]}`；逐实际 coverage ID、完整映射及唯一未归档目标行、实际名称同物。不知道映射即停止该完成发送。无相依映射则不传该字段。
- 强归因须另具从实际独立 operation/attempt/receipt/effect 记录取得的 `attributionBinding:{sourceRef,sourceVersion,scope,target,effectFacts,actionEvidence}`，与 claims 和实际 effect 证精确绑定；仅字面相同或声明的成功不是真授权/因果。缺证零发送，不自动转成现况报告。
- `confirmSend(binding,{authorityRef})` 在实际发送前由真实受权核返回同 binding 字段、真实 `authorityRef,confirmationRef,confirmedAt,validUntil`，须在当期有效。固定 `send(binding)` 仅可处理该精确 `recipientId,sendAttemptId,claimId,claimDigest,observationDigest,messageSha256,hostEvidenceDigest,actionDigest?,message,byteSize`；不能另追加正文或选择未授权目标。没有安装现实传输，仅合成验证。真实 send 后的返回 `{receipt?,visible?,userRead?}` 分别在 `assessCompletionDelivery(prepared,{recipientId,sendAttemptId},evidence)` 核，证均真绑定 recipientId、sendAttemptId、messageId、messageSha256、claimDigest、observationDigest；receipt 另有 receiptRef、sentAt、state；visible 有 observationRef、observedAt；userRead 有 readRef、readAt。如发送未知，只保同次实际证并核，不能重发。三个层次各自独立，用户已读无专门证 UNKNOWN。同进程重复和并发受控，不对外部 raw 发送、跨进程或系统权限作强制保证。

## 规格和验证

- [包及共同契约](specs/toolkit.md)
- [权威关系诊断](specs/authority-reference.md)
- [声明式来源元信息观察](specs/source-metadata-observation.md)（包内 repo-relative ESM 纯观察接口、真实固定字节及范围诊断；不作为必跑门）
- [工作关项及传播](specs/close-work.md)
- [工作关项准备性](specs/close-readiness.md)
- [正式引用交件](specs/formal-reference-handoff.md)
- [高影响完成报告事实校验](specs/completion-report-fact-check.md)
- [可信组成根](docs/composition.md)

在包目录 `npm test` 实际覆盖 `test/toolkit.test.mjs`、`test/close-work.test.mjs`、`test/close-work-readiness.test.mjs`、`test/formal-reference-handoff.test.mjs`、`test/source-metadata-observation.test.mjs`、`test/completion-report-fact-check.test.mjs` 六组，仅合成/决定性验证；不创建真实工作、写 GitHub 或启用产品。

从仓根进行完整 Toolkit 验证（包全部六组及五个根真实项目接线）：
```sh
npm run test:toolkit
```

该命令必须事先由当前合法工程工作位及受权运行入口准备真实、独立合成 fixture 并设置：
- `PDST_TEST_EXPECTED`：独立 expected JSON 普通绝对文件。
- `PDST_TEST_ACTUAL`：匹配实际 actual JSON 的另一普通绝对文件。
- `PDST_TEST_INVALID_PROFILE_ROOT`：本次获权运行的合成 profile 根，其中唯一 `profile.json` 故意含非法相对 include，用于拒错而非探读逃逸目标。

使用 [真实项目测试中的独立合成结构](../../test/product-development-lint.test.mjs) 准备输入（不从受检数据反造预期），按实际工作环境及 [运行资源入口/接续技能](../../.agents/skills/work-execution-and-handoff/SKILL.md) 确认授权、物理路径、独占具名运行目录及必要保全退出；不自动准备 OS TEMP 或接触未知资源。三变量缺失即非零未执行，不能静默跳过并声称完整通过。完整入口才是这里的包加接线验证，仍不代替独立业务、权限或真实产品验证。
