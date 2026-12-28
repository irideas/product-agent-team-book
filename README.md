# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[公开阅读站](https://product-agent-team.irideas.pro/)提供实际在服电子书。[冻结 1.0](https://product-agent-team.irideas.pro/1.0/)保持独立分发；当前主干、实际构建与真实在服版本分别确认，不以推送、构建或局部修改宣称产品已发布。

本仓保存电子书的实际作者源和工程可执行资产。当前重建基底没有已接收的新版书稿、图文及查阅数据；原第四次书稿、宣讲 Markdown/PDF、旧专业数据和该版内容/站点检验，仍可从[完整历史源码 17cd0556](https://github.com/irideas/product-agent-team-book/tree/17cd05561ff4e80e77831c04c6528d6e9a351d45)取得，现行正式站及冻结版不变。历史稿及旧验收预期不是新书底板。当前 [VitePress 工程入口](src/book/.vitepress/config.mts)保有可再采用的技术机制，实际新版专业范围与设计另由产品正式接收。根唯一 [CHANGELOG.md](CHANGELOG.md)保实际合入主干的历史变化记录，不等同发布时点。

## 本地工程入口

公开源码可以在自行拥有合法使用权限的本地 Git 工作区阅读和复现，无需取得本产品内部 Wiki。当前工程基准为 Node.js 24.22.1 和 npm 11.19.1；依赖版本由 [package.json](package.json) 与 [package-lock.json](package-lock.json)确定。当前工程基础核验需要公开冻结 tag `v1.0` 和远端跟踪引用 `origin/distribution/1.0`；本地缺少它们时，先确认 `origin` 是本公开仓库，再按需取得原引用：

```sh
git fetch --no-tags origin refs/tags/v1.0:refs/tags/v1.0 refs/heads/distribution/1.0:refs/remotes/origin/distribution/1.0
```

安装依赖及核验当前真实工程基础可以按实际需要分别执行：

```sh
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm test
```

`npm test` 目前只核真实工作项准入技术和冻结原件；合入工程基础的 PR 检查也仅具有这个范围，不是书稿、站点或产品接受。由于没有已接收的新书，`npm run dev`、`npm run build`、`npm run preview` 和 `npm run test:site` 当前明确拒绝执行，`npm run check` 仍是完整工程核验入口且不能通过。不能制造空稿、使用旧书或复用旧输出冒新制品。后续在正式书稿、真实独立预期和技术设计具备后，才恢复实际选稿、来源与站点检查及完整 PR 核验。合法的历史复现可另按原固定源码中的真实命令取得，不需内部授权。开发与预览恢复后分时使用 `127.0.0.1:47117`，结束时停止本次自有进程。受本产品委托的成员使用共享工作位、变更共享资源、推送或发布时，另按 [仓库执行入口](AGENTS.md)取得当次真实授权；这不是公众自有本地源码复现的前件。

## 维护入口

- [AGENTS.md](AGENTS.md)：本仓授权工作的技术入口与现行依据取得方式。
- [Issues](https://github.com/irideas/product-agent-team-book/issues)：真实工作项；项目成员从已获准的产品 Wiki 进入正式产品定义与设计、本产品开发规范与实践、工程文档及当期工作记录。
- [持续集成和交付机制](.github/workflows/)及 [工程脚本](scripts/)：已有实际实现；制造、运输和部署必须分别取得当期许可。普通推送不等于正式发布。
