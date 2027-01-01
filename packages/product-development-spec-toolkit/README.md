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

## 规格和验证

- [包及共同契约](specs/toolkit.md)
- [权威关系诊断](specs/authority-reference.md)
- [声明式来源元信息观察](specs/source-metadata-observation.md)（包内 repo-relative ESM 纯观察接口、真实固定字节及范围诊断；不作为必跑门）
- [工作关项及传播](specs/close-work.md)
- [工作关项准备性](specs/close-readiness.md)
- [正式引用交件](specs/formal-reference-handoff.md)
- [可信组成根](docs/composition.md)

在包目录 `npm test` 实际覆盖 `test/toolkit.test.mjs`、`test/close-work.test.mjs`、`test/close-work-readiness.test.mjs`、`test/formal-reference-handoff.test.mjs`、`test/source-metadata-observation.test.mjs` 五组，仅合成/决定性验证；不创建真实工作、写 GitHub 或启用产品。

从仓根进行完整 Toolkit 验证（包全部五组及四个根真实项目接线）：
```sh
npm run test:toolkit
```

该命令必须事先由当前合法工程工作位及受权运行入口准备真实、独立合成 fixture 并设置：
- `PDST_TEST_EXPECTED`：独立 expected JSON 普通绝对文件。
- `PDST_TEST_ACTUAL`：匹配实际 actual JSON 的另一普通绝对文件。
- `PDST_TEST_INVALID_PROFILE_ROOT`：本次获权运行的合成 profile 根，其中唯一 `profile.json` 故意含非法相对 include，用于拒错而非探读逃逸目标。

使用 [真实项目测试中的独立合成结构](../../test/product-development-lint.test.mjs) 准备输入（不从受检数据反造预期），按实际工作环境及 [运行资源入口/接续技能](../../.agents/skills/work-execution-and-handoff/SKILL.md) 确认授权、物理路径、独占具名运行目录及必要保全退出；不自动准备 OS TEMP 或接触未知资源。三变量缺失即非零未执行，不能静默跳过并声称完整通过。完整入口才是这里的包加接线验证，仍不代替独立业务、权限或真实产品验证。
