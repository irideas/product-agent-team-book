# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

从[总纲与目录](docs/index.md)进入，或先读[Personal Agent 的协作设计](docs/organization/collaboration.md)、[专业团队](docs/organization/team.md)、[产品模型](docs/development/product.md)、[现场恢复](docs/evolution/service.md)。另有[术语](docs/lookup/terms.md)、[来源](docs/lookup/sources.md)与两篇宣讲选段。[主讲](docs/talks/web.md)及[预约案例](docs/talks/booking.md)均未包含完整逐页稿或 PDF。

阅读[从全书关系图进入工程判断](docs/index.md#routes)，可顺着一项改变追到放行，也可从服务恢复反查接续条件与方法修订。

各章 Markdown 是内容源，篇章顺序见 docs/.vitepress/chapters.json。VitePress 1.6.4 使用 Node 24.24.0 和 npm 11.21.3。执行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`，从输出的本地 HTTP 入口进入。

审阅制品的 site/ 是多页书站，从站点根目录提供 HTTP 服务。另附 chapters.html 供离线按目录分章阅读，book.html 用于全文检索和连续通读。两者随书站一起从相同 Markdown 构建。使用 `sha256sum -c SHA256SUMS` 核对清单。审阅分支不部署网站。
