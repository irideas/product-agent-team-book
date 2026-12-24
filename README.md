# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

> **2.0 研发分支**　当前可阅读的是 [1.0 正式版](https://product-agent-team.irideas.pro/)，[固定源](https://github.com/irideas/product-agent-team-book/tree/v1.0)保留该版交付时的内容。本分支用于研究软件产品研发中的工程方法、团队能力与实际产品结果。下方读路和[变更记录](CHANGELOG.md)仍对应 1.0，尚无 2.0 正式 Build。参与维护请先看[工程文档的适用范围](docs/README.md#版本与适用范围)。

**[从引言开始阅读](https://product-agent-team.irideas.pro/introduction.html)**　·　[在线阅读：总纲与目录](https://product-agent-team.irideas.pro/read/)

个人怎样借助 Personal Agent 组织专业团队，把初步想法做成用户能持续使用的产品？本书以 Web 软件产品为例，讨论产品负责人怎样委托工作、团队怎样组织研发，以及使用结果怎样改变下一轮投入。

### 顺读与查阅

- **主线**　从[引言](src/book/introduction.md)进入[总纲与全书地图](src/book/read/index.md)，依次阅读[共同基础](src/book/development/basis.md)、[产品责任与专业组织](src/book/organization/index.md)、[工程采用](src/book/development/engineering.md)、[九阶段的专业应用](src/book/development/fields.md)和[持续履行与自主性](src/book/evolution/index.md)，最后读[结语](src/book/conclusion.md)。
- **专题**　[四组专题](src/book/topics/index.md)可以独立阅读。例如，查[任职和授权](src/book/topics/team.md)、[专业分工与成果交付](src/book/topics/roles.md)、[研发信息治理](src/book/topics/workspace.md)或[产品运行与服务接管](src/book/topics/operations.md)。
- **[查阅](https://product-agent-team.irideas.pro/lookup/)**　核对术语与模型、查[专业角色与成果](https://product-agent-team.irideas.pro/lookup/roles.html)或[专业实践](https://product-agent-team.irideas.pro/lookup/practices.html)，从专业依据追溯原件和采用范围。
- **[资源](https://product-agent-team.irideas.pro/resources/)**　两个 ChatGPT Dots 案例分别用于日常协作和受任 Delegate 的产品工作。可阅读、复制原文和下载完整包。[原件与刊发依据](src/resources/README.md)

[阅读 Presentation](https://product-agent-team.irideas.pro/presentations/team-development/)，查看逐页内容和投影，取得同版 PDF、PPTX。

## 维护与出版

- [工程文档](docs/README.md)说明产品、设计、成文规范及维护方式。[变更记录](CHANGELOG.md)与站内记录同源。
- [书稿和原图](src/book/)、[界面与目录](src/site/.vitepress/)、[Presentation 编辑源](src/presentations/team-development/)、[固定制品](artifacts/README.md)分别维护。工程文档与研究材料不作为书站页面。
- 在仓库根使用 Node 24.24.0、npm 11.21.3 和 Python 3。执行 `npm ci --ignore-scripts`、`npm run build`、`npm run preview`。网站位于 `build/review/site`。保留整个 `build/review` 目录即可通过 book.html 或 chapters.html 离线阅读和取用附件。
- 正常构建只读取已选技能包及 Presentation，生成目录、同源查阅页与读本。更改制品输入时依[出版维护规范](docs/operations/publishing.md)更新相应固定制品。正式发布使用 main 上明确的提交与审核过的同一份 Pages 制品。
