# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

个人怎样借助 Personal Agent 判断一个软件产品是否值得投入？把哪些工作交给专业团队，如何决定交付范围，又怎样从用户实际得到的结果判断是否继续？本书以电子书自身的开发经历为主要实例，研究通用工程体系、团队组织与能力，以及它们在具体产品开发中的采用。

**[阅读当前公开版](https://product-agent-team.irideas.pro/)**　·　[1.0 冻结读本](https://product-agent-team.irideas.pro/1.0/)　·　[2.0 变更说明](CHANGELOG.md)

## 阅读 2.0

可从[正式站](https://product-agent-team.irideas.pro/)和页脚 Build 核对已发行内容，按使用需要选择同版页面或离线读本。工程维护者见[产品定义摘录](docs/specs/product.md)及[阅读设计](docs/design/reading.md)。本项目的 GitHub Issues 和看板已退役，仅保留历史。

重做后的 2.0 以软件产品的实际需要为起点，解释可靠委托、专业团队建设、通用工程方法和持续经营。真实案例独立呈现。最终正文稳定后从站内提供一份同版宣讲 PDF，保留 GitHub 入口。

## 1.0 冻结版

- 从[引言](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/introduction.md)或[总纲与全书地图](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/read/index.md)开始，依次阅读[共同基础](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/basis.md)、[产品责任与专业组织](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/index.md)、[工程采用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/engineering.md)、[九阶段的专业应用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/fields.md)和[持续履责](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/evolution/index.md)，最后读[结语](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/conclusion.md)。
- 从[四组专题](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/index.md)进入，按问题读[任职与授权](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/team.md)、[跨专业协作与交件](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/roles.md)、[研发信息治理](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/workspace.md)或[运行与持续服务](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/operations.md)。[角色与阶段依据](https://github.com/irideas/product-agent-team-book/tree/v1.0/src/book/topics/roles)保留实际采用的样例及出处。
- 查[两个 ChatGPT Dots 案例](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/resources/README.md)、[演示文稿与配套制品](https://github.com/irideas/product-agent-team-book/tree/v1.0/artifacts)、[变更说明](https://github.com/irideas/product-agent-team-book/blob/v1.0/CHANGELOG.md)或[整版源文件](https://github.com/irideas/product-agent-team-book/tree/v1.0)。这些链接指向当版原件。带交互的矩阵、检索和离线读本由该版源码生成。

## 参与 2.0 研发

从[工程文档及适用版本](docs/README.md#版本与适用范围)确认工作依据，获准协作的成员从产品 Wiki 的版本计划与工作项查实际责任和接收条件。以下源码与文档链接随开发分支变化。

- [书稿](src/edition-2/chapters/)、[原图与图义](src/edition-2/figures/)、[阅读顺序](src/edition-2/contents.json)、[站点](src/edition-2/.vitepress/)、[本次宣讲选择](src/edition-2/publication.json)和[固定制品选择](artifacts/README.md)分别维护。方法原稿指向固定 AWS 成果，在线和离线读本提供本书相应解读及精确回链。工程文档与研究资料不作为书站正文。
- 使用开发主机的共享工具（当前为 Node 24.22.1、npm 11.19.1）和 Python 3.10 以上版本。完整克隆含冻结版固定交付对象，浅克隆先按出版操作取回。随后在仓库根依次运行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`。Windows 等价步骤及重制条件见[出版操作](docs/operations/publishing.md)。
- 网站位于 `build/review/site`。保留整个 `build/review` 目录，从 `book.html` 或 `chapters.html` 离线阅读并取得附件。本地结果只供预览。正式出版须选定主干提交的构建制品，并确认读者实际取得的版本。
