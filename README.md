# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[阅读概念设计](docs/index.md) · [全书关系图](docs/public/system.svg) · [三种分工](docs/public/organization.svg) · [配置与质量](docs/public/crosswork.svg)

本层说明产品目标怎样形成、岗位为什么不等于人数，以及配置管理与测试怎样在各阶段相互检验。专业领域详设和宣讲附录尚未收入。后续研究发现反证时会修订相关关系。

使用 Node 24.24.0、npm 11.21.3 和锁文件中的 VitePress 1.6.4。执行 `npm ci --ignore-scripts` 和 `npm run build`，以 `npm run preview` 预览网站。构建制品中的 `book.html` 是可直接打开的独立阅读页，包含三幅图。网站文件位于 `site/`，从网站根目录提供 HTTP 服务。可在制品目录用 `sha256sum -c SHA256SUMS` 校验。

此分支只生成审阅制品，不部署网站。
