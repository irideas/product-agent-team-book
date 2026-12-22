# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

**[在线阅读：总纲与目录](https://product-agent-team.irideas.pro/read/)**

在仓库中阅读 Markdown 源文件，可从[总纲与目录](docs/read/index.md)进入，先读[引言](docs/introduction.md)，再沿 [Discover](docs/development/discover.md) 至 [Iterate](docs/development/iterate.md) 九阶段顺读。读完四篇，可从[结语](docs/conclusion.md)回看协作中的具体困难。专业专题可查[Personal Agent 的协作设计](docs/organization/collaboration.md)、[专业团队](docs/organization/team.md)、[跨阶段的职责与交接](docs/organization/responsibility.md)、[产品模型](docs/development/product.md)、[现场恢复](docs/evolution/service.md)。另有[术语](docs/lookup/terms.md)、[来源](docs/lookup/sources.md)。[随书宣讲](docs/talks/web.md)沿九阶段串读全书。[完整宣讲 PDF](docs/public/team-development.pdf) 含可检索文字和分节书签。

阅读[研发九阶段](https://product-agent-team.irideas.pro/read/#routes)，各章先讲通用工作和交付，再以局部应用说明边界。章末可展开查看固定样例中本阶段的工作产物与结果。横读[通用工程体系与项目采用](docs/development/engineering.md)，可接着读[需求与规格](docs/development/requirements.md)、[架构与设计](docs/development/architecture.md)及[交付与运行](docs/development/delivery.md)，从服务恢复反查接续条件与方法修订。

[自主范围与能力保持](docs/evolution/autonomy.md)把一项专业活动中的工作分配、监测、接管与权限区分开。对照[回归判断、发布建议与运行接管](docs/evolution/professional-autonomy.md)，可沿九阶段反查何时应交还工作。

各阶段的原件表按专业活动、原表列出的 Role、成果与原表行号查找。可从[四种成果关系](docs/development/lifecycle.md#result-relations)、[Web 使用条件](docs/development/fields.md#web-work)进入，再查[依据的类型与取舍](docs/lookup/sources.md#scope)。

## 仓库维护

[产品规格与项目范围](specs/product.md)　·　[内容设计与写作出版规范](specs/content-design.md)　·　[工程采用与维护](specs/engineering.md)

各章 Markdown 是内容源，篇章顺序见 docs/.vitepress/chapters.json。VitePress 1.6.4 使用 Node 24.24.0 和 npm 11.21.3。执行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`，从输出的本地 HTTP 入口进入。

审阅制品的 site/ 是多页书站，从站点根目录提供 HTTP 服务。另附 chapters.html 供离线按目录分章阅读，book.html 用于全文检索和连续通读。两者随书站一起从相同 Markdown 构建。使用 `sha256sum -c SHA256SUMS` 核对清单。在 main 上手动指定提交构建，核对制品及清单后，另行手动部署同一制品。


### 宣讲源与阅读

书站附录可直接打开 PDF，或从逐页 Markdown 进入章节。离线阅读时将章节 HTML 与同一制品内的 `site/` 目录并放，或单独取阅 PDF。页面片段定位由阅读器支持，PDF 的分节书签也可以直接导航。

[宣讲文字源](production/talk.txt)与书中 SVG、十四种角色的[中文导读](docs/topics/roles/overview.md)共同生成[可编辑投影与备注](production/lecture.pptx)、网页逐页稿和带书签的 PDF。编修请回到文字源和相应图源。源稿按出场顺序排列，首列标识用于保留既有网页定位，与投影中的当前页码分开。调序时按主题同步调整正文中所引页码。

从仓库根目录运行 `python scripts/talk.py`，再运行 `npm run build`。生成环境使用 Linux、Noto Sans CJK SC、librsvg 2、Cairo、Python 3、fontTools、python-pptx 1.0.2、PyMuPDF 1.26.6 和 Pillow。更新后检查字体换行、图文和链接。将生成的投影、`docs/talks/web.md`、`docs/public/lecture/NN.webp` 与 `docs/public/team-development.pdf` 随源稿一并提交。构建核对投影、讲稿、逐页图与 PDF 的对应关系。站点按需加载图片，离线版请保留同目录的 site 文件夹。
