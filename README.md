# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[公开阅读站](https://product-agent-team.irideas.pro/)与当前主干分开维护。仓库中的 2.0 原生阅读工程尚未发布。以下书目说明截至北京时间 2026 年 12 月 26 日 09:31:29 合入的 [de95995](https://github.com/irideas/product-agent-team-book/commit/de959959bd1a92152a7c612e4d071f7ddbe7ee41)。

开篇从[首页](src/book/index.md)进入“从个人托付出发”，按[起读](src/book/chapters/introduction.md)、[总纲](src/book/chapters/foundations.md)、[托付](src/book/chapters/delegation.md)顺读。继而从[组织](src/book/chapters/organization.md)读到[代表](src/book/chapters/representation.md)、[任职](src/book/chapters/appointments.md)与[自主](src/book/chapters/autonomy.md)。从[工程](src/book/chapters/engineering.md)进入[规则](src/book/chapters/rules.md)、[环境](src/book/chapters/environment.md)、[工作](src/book/chapters/work.md)、[方法](src/book/chapters/methods.md)、[行为](src/book/chapters/behavior.md)与[形式](src/book/chapters/formal.md)，再读[产品](src/book/chapters/product.md)、[投入](src/book/chapters/investment.md)、[需求](src/book/chapters/requirements.md)、[体验](src/book/chapters/experience.md)、[方案](src/book/chapters/solution.md)、[实现](src/book/chapters/implementation.md)和[交验](src/book/chapters/acceptance.md)。左底[查阅](src/book/lookup/index.md)可按[专业职责](src/book/lookup/roles.md)、实践和阶段查同一组 161 项[发现、定义、设计、规划与建设阶段成果](src/book/lookup/results.md)，其余稿件与专业材料留作后续核对。

## 本地核对

使用共享 Node.js 24.22.1 和 npm 11.19.1。先核对 [工具和冻结输入](docs/operations/publishing.md)，再从仓库根逐步执行。

```sh
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm run check
npm run preview
```

`npm run check` 先用 `npm test` 核对源文件、冻结输入与准入逻辑，再用 `npm run build` 生成站点，最后用 `npm run test:site` 检查本次输出。前测无需已有站点或项目看板权限。实际派工另按[维护者的只读检查](docs/standards/change.md#维护者的只读检查)办理。

打开 http://127.0.0.1:47117/ ，从书目或正文进入文章，定位一节并刷新，确认篇名、节位和返回路径。预览后按 Ctrl+C，确认端口释放。`npm run dev` 使用同一地址，须与预览分时运行。

## 维护入口

- [作者源](src/book/)与[阅读设计](docs/design/reading.md)说明选稿、原生页面与图片的关系。
- [工程文档](docs/README.md)说明资料出处、变更与验证。[协作入口](AGENTS.md)面向本仓受托人员。
- [1.0 原版](https://github.com/irideas/product-agent-team-book/tree/v1.0)与[固定分发](https://github.com/irideas/product-agent-team-book/tree/4aa21aa4f42780fff1c5b1c9256879fa6d32e909)独立保留。[2.0 变更记录](CHANGELOG.md)按合入时间和提交追溯当前阅读工程。
