# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[阅读概念设计](docs/index.md) · [全书关系图](docs/public/system.svg) · [三种分工](docs/public/organization.svg) · [配置与质量](docs/public/crosswork.svg)

本层从使用者和受益人的区别，追到产品承诺、专业团队据以判断的条件、接收和运行证据。也可以从现场偏差倒查工程方法、团队胜任与实际履行各自的缺口。详细专业分支和宣讲附录继续深化。

使用 Node 24.24.0、npm 11.21.3 和锁文件中的 VitePress 1.6.4。执行 `npm ci --ignore-scripts` 和 `npm run build`，以 `npm run preview` 预览网站。构建制品中的 `book.html` 是可直接打开的独立阅读页，包含三幅图。网站文件位于 `site/`，从网站根目录提供 HTTP 服务。可在制品目录用 `sha256sum -c SHA256SUMS` 校验。

此分支只生成审阅制品，不部署网站。
