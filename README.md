# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[公开阅读站](https://product-agent-team.irideas.pro/)与当前主干分开维护。仓库中的 2.0 原生阅读工程尚未发布。当前可从[首页](src/book/index.md)读到[个人智能体怎样协助](src/book/chapters/help.md)和[一项工作如何接续](src/book/chapters/work.md)。这组现有输入用于复验工程，正式开篇须用实际接收的稿图替换后再交验。

## 本地核对

使用共享 Node.js 24.22.1 和 npm 11.19.1。先核对 [工具和冻结输入](docs/operations/publishing.md)，再从仓库根逐步执行。

```sh
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm run check
npm run preview
```

打开 http://127.0.0.1:47117/ ，从书目或正文进入文章，定位一节并刷新，确认篇名、节位和返回路径。预览后按 Ctrl+C，确认端口释放。`npm run dev` 使用同一地址，须与预览分时运行。

## 维护入口

- [作者源](src/book/)与[阅读设计](docs/design/reading.md)说明选稿、原生页面与图片的关系。
- [工程文档](docs/README.md)说明资料出处、变更与验证。[协作入口](AGENTS.md)面向本仓受托人员。
- [1.0 原版](https://github.com/irideas/product-agent-team-book/tree/v1.0)与[固定分发](https://github.com/irideas/product-agent-team-book/tree/4aa21aa4f42780fff1c5b1c9256879fa6d32e909)独立保留。[变更记录](CHANGELOG.md)按实际版本追溯。
