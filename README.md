# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

**[在线阅读：总纲与目录](https://product-agent-team.irideas.pro/)**

在仓库中阅读 Markdown 源文件，可从[总纲与目录](docs/index.md)进入，先读[引言](docs/introduction.md)，再沿 [Discover](docs/development/discover.md) 至 [Iterate](docs/development/iterate.md) 九阶段顺读。读完四篇，可从[结语](docs/conclusion.md)回看协作中的具体困难。专业专题可查[Personal Agent 的协作设计](docs/organization/collaboration.md)、[专业团队](docs/organization/team.md)、[跨阶段的职责与交接](docs/organization/responsibility.md)、[产品模型](docs/development/product.md)、[现场恢复](docs/evolution/service.md)。另有[术语](docs/lookup/terms.md)、[来源](docs/lookup/sources.md)。[随书宣讲](docs/talks/web.md)沿九阶段串读全书。[完整宣讲 PDF](docs/public/team-development.pdf) 含可检索文字和分节书签。

阅读[研发九阶段](docs/index.md#routes)，各章先讲通用工作和交付，再以局部应用说明边界。章末可展开查看固定样例中本阶段的工作产物与结果。横读[通用工程体系与项目采用](docs/development/engineering.md)，可接着读[需求与规格](docs/development/requirements.md)、[架构与设计](docs/development/architecture.md)及[交付与运行](docs/development/delivery.md)，从服务恢复反查接续条件与方法修订。

[自主范围与能力保持](docs/evolution/autonomy.md)把一项专业活动中的工作分配、监测、接管与权限区分开。对照[回归判断、发布建议与运行接管](docs/evolution/professional-autonomy.md)，可沿九阶段反查何时应交还工作。

各阶段的原件表按专业活动、原表列出的 Role、成果与原表行号查找。可从[四种成果关系](docs/development/lifecycle.md#result-relations)、[Web 使用条件](docs/development/fields.md#web-work)进入，再查[依据的类型与取舍](docs/lookup/sources.md#scope)。

各章 Markdown 是内容源，篇章顺序见 docs/.vitepress/chapters.json。VitePress 1.6.4 使用 Node 24.24.0 和 npm 11.21.3。执行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`，从输出的本地 HTTP 入口进入。

审阅制品的 site/ 是多页书站，从站点根目录提供 HTTP 服务。另附 chapters.html 供离线按目录分章阅读，book.html 用于全文检索和连续通读。两者随书站一起从相同 Markdown 构建。使用 `sha256sum -c SHA256SUMS` 核对清单。在 main 上手动指定提交构建，核对制品及清单后，另行手动部署同一制品。


### 宣讲源与阅读

书站附录可直接打开 PDF，或从逐页 Markdown 进入章节。离线阅读时将章节 HTML 与同一制品内的 `site/` 目录并放，或单独取阅 PDF。页面片段定位由阅读器支持，PDF 的分节书签也可以直接导航。

改动 `docs/talks/web.md` 后，先从仓库根目录用 Python 3.12 和 reportlab 4.4.10、fonttools 4.60.1 运行 `python scripts/talk.py <NotoSansSC.ttf>`，再运行站点构建。使用 [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc) 2.004 可变字体（SIL OFL 1.1），只在 PDF 内嵌所用字形。脚本校验字体 SHA-256，按页面布局标注生成矢量图和文字。附录按节、页题、图示、结论、讲解和正文链接组织。讲解供讲者展开，投影保留图示与结论。构建会核对该讲稿摘要和 PDF 页码入口。
