# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

个人怎样借助 Personal Agent 判断一个软件产品是否值得投入？把哪些工作交给专业团队，如何决定交付范围，又怎样从用户实际得到的结果判断是否继续？本书以 Web 软件产品为例，研究通用工程体系、团队组织与能力，以及它们在具体产品开发中的采用。

**[阅读当前正式版](https://product-agent-team.irideas.pro/)**　·　[引言](https://product-agent-team.irideas.pro/introduction.html)　·　[站内目录](https://product-agent-team.irideas.pro/read/)　·　[角色与成果](https://product-agent-team.irideas.pro/lookup/roles.html)　·　[专业实践](https://product-agent-team.irideas.pro/lookup/practices.html)　·　[资源](https://product-agent-team.irideas.pro/resources/)　·　[演示与下载](https://product-agent-team.irideas.pro/presentations/team-development/)

这里是 **2.0 研发分支**。当前正式版为 1.0，尚无 2.0 正式 Build。以上链接随书站更新。页脚 Build 可查当前出版记录。要复查特定版本，请从下方固定源进入。

## 1.0 冻结版

- 从[引言](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/introduction.md)或[总纲与全书地图](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/read/index.md)开始，依次阅读[共同基础](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/basis.md)、[产品责任与专业组织](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/index.md)、[工程采用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/engineering.md)、[九阶段的专业应用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/fields.md)和[持续履责](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/evolution/index.md)，最后读[结语](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/conclusion.md)。
- 从[四组专题](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/index.md)进入，按问题读[任职与授权](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/team.md)、[跨专业协作与交件](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/roles.md)、[研发信息治理](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/workspace.md)或[运行与持续服务](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/operations.md)。[角色与阶段依据](https://github.com/irideas/product-agent-team-book/tree/v1.0/src/book/topics/roles)保留实际采用的样例及出处。
- 查[两个 ChatGPT Dots 案例](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/resources/README.md)、[演示文稿与配套制品](https://github.com/irideas/product-agent-team-book/tree/v1.0/artifacts)、[变更说明](https://github.com/irideas/product-agent-team-book/blob/v1.0/CHANGELOG.md)或[整版源文件](https://github.com/irideas/product-agent-team-book/tree/v1.0)。这些链接指向当版原件。带交互的矩阵、检索和离线读本由该版源码生成。

## 参与 2.0 研发

从[工程文档及适用版本](docs/README.md#版本与适用范围)确认工作依据，在[工作项](https://github.com/irideas/product-agent-team-book/issues)查看当前问题与交付条件。以下源码与文档链接随开发分支变化。

- [书稿和原图](src/book/)、[站点与目录](src/site/.vitepress/)、[演示编辑源](src/presentations/team-development/)和[固定制品选择](artifacts/README.md)分别维护。工程文档与研究资料不作为书站正文。
- 使用 Node 24.24.0、npm 11.21.3 和 Python 3。在仓库根依次运行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`。Windows 等价步骤及重制条件见[出版操作](docs/operations/publishing.md)。
- 网站位于 `build/review/site`。保留整个 `build/review` 目录，从 `book.html` 或 `chapters.html` 离线阅读并取得附件。本地结果只供预览。正式出版须选定主干提交的构建制品，并确认读者实际取得的版本。
