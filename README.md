# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[公开阅读站](https://product-agent-team.irideas.pro/)提供实际在服电子书。[冻结 1.0](https://product-agent-team.irideas.pro/1.0/)保持独立分发；当前主干、实际构建与真实在服版本分别确认，不以推送、构建或局部修改宣称产品已发布。

本仓保存电子书的作者源、图、引用数据、网站实现及工程可执行资产。[书稿源](src/book/)由 [VitePress 配置](src/book/.vitepress/config.mts)组织独立阅读页面，根 [CHANGELOG.md](CHANGELOG.md)记录实际版本变化。历史版本从其固定 Git 对象及原制品追查，不以历史稿或旧测试范围推定新产品规格。

## 本地工程入口

公开源码可以在自行拥有合法使用权限的本地 Git 工作区阅读和复现，无需取得本产品内部 Wiki。当前工程基准为 Node.js 24.22.1 和 npm 11.19.1；依赖版本由 [package.json](package.json) 与 [package-lock.json](package-lock.json)确定。完整工程核验需要公开冻结 tag `v1.0` 和远端跟踪引用 `origin/distribution/1.0`；本地缺少它们时，先确认 `origin` 是本公开仓库，再按需取得原引用：

```sh
git fetch --no-tags origin refs/tags/v1.0:refs/tags/v1.0 refs/heads/distribution/1.0:refs/remotes/origin/distribution/1.0
```

安装、核验和预览可以按实际需要分别执行：

```sh
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm run check
npm run preview
```

`npm run check` 依次执行 `npm test`、`npm run build` 和 `npm run test:site`；它们检查当前实际源码与生成输出的确定技术性质，不定义新书内容、产品价值或产品接受。开发与预览分时使用 `127.0.0.1:47117`，结束时停止本次自有进程。受本产品委托的成员使用共享工作位、变更共享资源、推送或发布时，另按 [仓库执行入口](AGENTS.md)取得当次真实授权；这不是公众自有本地源码复现的前件。

## 维护入口

- [AGENTS.md](AGENTS.md)：本仓授权工作的技术入口与现行依据取得方式。
- [Issues](https://github.com/irideas/product-agent-team-book/issues)：真实工作项；项目成员从已获准的产品 Wiki 进入正式产品定义与设计、本产品开发规范与实践、工程文档及当期工作记录。
- [持续集成和交付机制](.github/workflows/)及 [工程脚本](scripts/)：已有实际实现；制造、运输和部署必须分别取得当期许可。普通推送不等于正式发布。
