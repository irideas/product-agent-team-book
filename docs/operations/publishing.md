# 本地验证与手动工程检查

## 取得输入

接续先按[执行入口](../../AGENTS.md)核工作项、项目状态、前件、当次责任和权限。从仓库根核对 `git status --short --branch`、`git worktree list`、`git remote -v` 和 `git rev-parse HEAD`。确认是约定工作位及提交，保留已有未交付的改动。主干使用共享环境的 Node.js 24.22.1 和 npm 11.19.1，先用 `node --version`、`npm --version` 确认命令实际来源和版本。CI 复现共享基准。若新增依赖要求更高版本，先报告原因并选择兼容方案，未经确认不得安装或升级工具。

[冻结检查](../../test/frozen.test.mjs)读取本地 Git 对象。原版 `v1.0` 剥离后为 `5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19`，分发 `distribution/1.0` 为 `4aa21aa4f42780fff1c5b1c9256879fa6d32e909`。缺失时先核准来源，再用 `git fetch --no-tags origin refs/tags/v1.0:refs/tags/v1.0 refs/heads/distribution/1.0:refs/remotes/origin/distribution/1.0` 取得。发现引用不符时先查明，不覆盖标签。

## 复验

1. 在独立工作位运行 `npm ci --engine-strict --ignore-scripts --no-fund --no-audit`。它会替换本工作位的依赖目录。锁发生意外变化或安装失败时停止相依步骤。
2. 本地与两条 CI 均运行 `npm run check`，依次执行以下三步。任一步失败，先修正该步，不能用旧输出续验。
   - `npm test` 串行执行 `test/admission.test.mjs`、`test/sources.test.mjs`、`test/frozen.test.mjs`，无需 `dist`。准入测试只用模拟数据。实际派工由维护者按[派工前核对](../standards/change.md#派工前核对)另行只读查询。`npm run check:frozen` 可单独校验冻结引用、清单与分发包。
   - `npm run build` 用 VitePress 从当次作者源生成 `src/book/.vitepress/dist/`。
   - `npm run test:site` 单独执行 `test/site.test.mjs`，核新生成的页面、节锚、链接和图。前后两层共用[独立预期](../../test/selection.mjs)，它不单独作为测试执行。
3. 先确认 `127.0.0.1:47117` 空闲。开发使用 `npm run dev`，读构建结果使用 `npm run preview`，两者只在该地址分时运行。端口冲突时查清归属，不换端口或停止他人服务。使用 Vite 的多页预览模式，让未知路径返回 404。
4. 在原可见浏览器从根进入每个选定地址，直接刷新，核标题、书目当前项、节链接及 Tab 续读，用上下篇和后退返回。从总纲及托付分别回到起读的 `#intro-next` 与 `#continuity`，核对三幅图。从组织和需求的三处引证查 L199，分别后退核焦点及可见位置。核前进、直达、刷新、新标签、相邻 L200 和具名用例。左底查阅打开 `/lookup/`，在 `/lookup/results.html` 仍能取全书目，查阅页不应出现虚假返回或正文翻页。从职责页业务分析师和质量与测试人员两处查 L175，从实践 P06、P18、P26、P29 各查 L199，后退核对原链接与焦点。核组织及代表、任职、自主三篇的顺读、图表、窄屏与长条目阅读，核体验篇实录。从工程篇进入规则、环境和工作，直接刷新 `/chapters/work.html`，核实录到下一节的边界。续读方法、行为和形式，核窄屏长图与模型、配置的对应。分别从产品负责人、实践 P09 与发现条目查 L124，核对两项共同承担与原引证返焦。从 P26 比较 L138、L139 与 L200 的决定范围。从角色、P02 和 P26 查 L245，逐次后退核焦点，分清变更请求和批准。直达 L245 后从 P09 查 L124 并后退，再点 P02 的 L245，后退一次应回 P02。另测同页直接换锚后再查同址。窄屏从形式篇 disclosure 节开长图，核键盘平移、缩放、适宽、Esc 和原图返焦。核产品、投入、需求、体验、方案的前后篇，在窄屏核投入篇现金流表与方案篇披露图。按角色、P28 和规划阶段查 L321 并各自返回，分辨 L345 与 L346。从方案经实现到交验，核两篇各自的 evidence 及实录范围。从开发人员、P14 和建设阶段核同一 L402。从 P23 查 L409，从 P30 查 L399。从项目经理与 P18 查 L398 后退复查焦点，区分 L405、L406、L410、L411 的证据。检查不存在的查阅路径（如 `/lookup/missing.html`）和退出书目的 `/chapters/help.html` 都返回 404。复核作者源与构建前一致。关闭自有标签，在启动终端按 Ctrl+C，确认本次进程及监听退出。交接时说明本地依赖、缓存和输出的去向，禁止提交生成文件或直接部署。
5. 独立审查后，已获准的主干提交可手动选择 `build.yml`，传入完整 `reviewed_sha`。它核对提交与共享版本、取得冻结输入并运行相同检查，仅具有读权限。结果不代表[正式发行](../design/publishing.md)。
