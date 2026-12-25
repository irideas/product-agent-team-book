# 本地验证与手动工程检查

## 取得输入

从仓库根核对 `git status --short --branch`、`git worktree list`、`git remote -v` 和 `git rev-parse HEAD`。确认是约定工作位及提交，保留已有未交付的改动。主干使用共享环境的 Node.js 24.22.1 和 npm 11.19.1，先用 `node --version`、`npm --version` 确认命令实际来源和版本。CI 复现共享基准。若新增依赖要求更高版本，先报告原因并选择兼容方案，未经确认不得安装或升级工具。

[冻结检查](../../test/frozen.test.mjs)读取本地 Git 对象。原版 `v1.0` 剥离后为 `5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19`，分发 `distribution/1.0` 为 `4aa21aa4f42780fff1c5b1c9256879fa6d32e909`。缺失时先核准来源，再用 `git fetch --no-tags origin refs/tags/v1.0:refs/tags/v1.0 refs/heads/distribution/1.0:refs/remotes/origin/distribution/1.0` 取得。发现引用不符时先查明，不覆盖标签。

## 复验

1. 在独立工作位运行 `npm ci --engine-strict --ignore-scripts --no-fund --no-audit`。它会替换本工作位的依赖目录。锁发生意外变化或安装失败时停止相依步骤。
2. 运行 `npm run check`。先核原稿、专业关系、图源及冻结文件，再以原生 VitePress 构建，最后核实际输出路径、正文和链接。`npm run check:frozen` 可单独校验分发包和清单，不解压。
3. 仅在需要交互复验且端口可用时运行 `npm run preview`。确认只监听 `127.0.0.1:4173`。按[阅读设计](../design/reading.md)在既有可见浏览器核对路径，关闭本次标签页。预览终端按 `q` 和回车，确认进程和端口退出。交接时核对本次依赖、缓存和输出的去向，不把生成文件提交到仓库。
4. 独立审查后，已获准的主干提交可手动选择 `build.yml`，传入完整 `reviewed_sha`。它核对提交与共享版本、取得冻结输入并运行相同检查，仅具有读权限。结果不代表[正式发行](../design/publishing.md)。
