# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

**[从引言开始阅读](https://product-agent-team.irideas.pro/introduction.html)**　·　[在线阅读：总纲与目录](https://product-agent-team.irideas.pro/read/)

个人怎样借助 Personal Agent 组织专业团队，把初步想法做成用户能持续使用的产品？本书以 Web 软件产品为例，讨论产品负责人怎样委托工作、团队怎样组织研发，以及使用结果怎样改变下一轮投入。

### 顺读与查阅

- **正文**　从[引言](docs/introduction.md)进入[总纲与全书地图](docs/read/index.md)，依次阅读[共同基础](docs/development/basis.md)、[产品责任与专业组织](docs/organization/index.md)、[工程采用](docs/development/engineering.md)、[九阶段的专业应用](docs/development/fields.md)和[持续履行与自主性](docs/evolution/index.md)，最后读[结语](docs/conclusion.md)。
- **专题集**　[四组专题](docs/topics/index.md)可以独立阅读。例如，查[任职和授权](docs/topics/team.md)、[专业角色与阶段成果](docs/topics/roles.md)、[研发信息治理](docs/topics/workspace.md)或[产品运行与服务接管](docs/topics/operations.md)。
- **[资料库](docs/lookup/index.md)**　[术语](docs/lookup/terms.md)解释概念与边界，[专业参照](docs/lookup/references.md)和[来源与取舍](docs/lookup/sources.md)说明原始材料的用途。[随书实践资料](docs/resources/index.md)包括技能、方法和工作页，原件在 [resources](resources/)。
- **随书宣讲**　[网页逐页讲稿](docs/talks/web.md)含图示说明和正文链接。[投影版 PDF](docs/public/team-development.pdf)含可检索文字和分节书签，另有[同版 PPTX](production/lecture.pptx)。

### 按专业问题选读

阅读[研发九阶段](https://product-agent-team.irideas.pro/read/#routes)，各章先讲通用工作和交付，再以局部应用说明边界。章末可展开查看固定样例中本阶段的工作产物与结果。横读[通用工程体系与项目采用](docs/development/engineering.md)，可接着读[需求与规格](docs/development/requirements.md)、[架构与设计](docs/development/architecture.md)及[交付与运行](docs/development/delivery.md)，从服务恢复反查接续条件与方法修订。

[自主范围与能力保持](docs/evolution/autonomy.md)把一项专业活动中的工作分配、监测、接管与权限区分开。对照[回归判断、发布建议与运行接管](docs/evolution/professional-autonomy.md)，可沿九阶段反查何时应交还工作。

各阶段的原件表按专业活动、原表列出的 Role、成果与原表行号查找。可从[四种成果关系](docs/development/lifecycle.md#result-relations)、[Web 使用条件](docs/development/fields.md#web-work)进入，再查[依据的类型与取舍](docs/lookup/sources.md#scope)。

## 仓库维护

[正式规格索引](specs/README.md)　·　[产品规格与项目范围](specs/product.md)　·　[章级设计与评审](specs/chapter-design.md)　·　[出版工程](specs/engineering.md)

各章 Markdown 是内容源，篇章顺序见 docs/.vitepress/chapters.json。VitePress 1.6.4 使用 Node 24.24.0 和 npm 11.21.3。执行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`，从输出的本地 HTTP 入口进入。

审阅制品的 site/ 是多页书站，从站点根目录提供 HTTP 服务。另附 chapters.html 供离线按目录分章阅读，book.html 用于全文检索和连续通读。两者随书站一起从相同 Markdown 构建。使用 `sha256sum -c SHA256SUMS` 核对清单。在 main 上手动指定提交构建，核对制品及清单后，另行手动部署同一制品。


### 宣讲源与阅读

正式站的[随书宣讲](https://product-agent-team.irideas.pro/talks/web.html)提供网页逐页讲稿和 PDF。离线阅读时将章节 HTML 与同一制品内的 `site/` 目录并放，或单独取阅 PDF。页面片段定位由阅读器支持，PDF 的分节书签也可以直接导航。

[宣讲文字源](production/talk.txt)与书中 SVG、十四种角色的[中文导读](docs/topics/roles/overview.md)共同生成[可编辑投影与备注](production/lecture.pptx)、网页逐页稿和带书签的 PDF。编修请回到文字源和相应图源。源稿按出场顺序排列，首列标识用于保留既有网页定位，与投影中的当前页码分开。调序时按主题同步调整正文中所引页码。

按[宣讲的编辑源与生成物](specs/engineering.md#lecture-source)判断改动影响。宣讲采用的文字、图、角色资料或章节引用发生变化时，在仓库根目录运行 `python scripts/talk.py`，再运行 `npm run build`。普通正文修订未影响这些输入时，直接构建书站。生成环境使用 Linux、Noto Sans CJK SC、librsvg 2、Cairo、Python 3、fontTools、python-pptx 1.0.2、PyMuPDF 1.26.6 和 Pillow。更新后检查字体换行、图文和链接。将生成的投影、`docs/talks/web.md`、`docs/public/lecture/NN.webp` 与 `docs/public/team-development.pdf` 随源稿一并提交。构建核对投影、讲稿、逐页图与 PDF 的对应关系。站点按需加载图片，离线版请保留同目录的 site 文件夹。
