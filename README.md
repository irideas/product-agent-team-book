# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

个人怎样借助 Personal Agent 判断一个软件产品是否值得投入？把哪些工作交给专业团队，如何决定交付范围，又怎样从用户实际得到的结果判断是否继续？本书以 Web 软件产品为例，研究通用工程体系、团队组织与能力，以及它们在具体产品开发中的采用。

**[阅读当前公开版](https://product-agent-team.irideas.pro/)**　·　[1.0 冻结读本](https://product-agent-team.irideas.pro/1.0/)　·　[2.0 变更说明](CHANGELOG.md)

## 阅读 2.0

从[一笔会议室申请](src/edition-2/index.md)进入，比较投入，组织两支团队，核实获准试用和开放的实际范围，最后回到一次会议的去向与仍欠用户的补救。可独立读[组织与任职](src/edition-2/teams.md)、[工程交付与恢复](src/edition-2/engineering.md)或按[术语](src/edition-2/terms.md)找正文。本次采用四项实践和相应成果。其他专业材料和配套技能仍按 1.0 查阅。

此处的 2.0 文件随分支演进。请看公开站实际显示的版本和页脚 Build。候选与正式读本在同一版内也可能不同。首次出版后，可在“演示文稿”中在线阅读宣讲，取得同版 PDF 及两份离线读本。下节保留旧版完整出处。

## 1.0 冻结版

- 从[引言](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/introduction.md)或[总纲与全书地图](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/read/index.md)开始，依次阅读[共同基础](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/basis.md)、[产品责任与专业组织](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/index.md)、[工程采用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/engineering.md)、[九阶段的专业应用](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/development/fields.md)和[持续履责](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/evolution/index.md)，最后读[结语](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/conclusion.md)。
- 从[四组专题](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/index.md)进入，按问题读[任职与授权](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/team.md)、[跨专业协作与交件](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/roles.md)、[研发信息治理](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/workspace.md)或[运行与持续服务](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/operations.md)。[角色与阶段依据](https://github.com/irideas/product-agent-team-book/tree/v1.0/src/book/topics/roles)保留实际采用的样例及出处。
- 查[两个 ChatGPT Dots 案例](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/resources/README.md)、[演示文稿与配套制品](https://github.com/irideas/product-agent-team-book/tree/v1.0/artifacts)、[变更说明](https://github.com/irideas/product-agent-team-book/blob/v1.0/CHANGELOG.md)或[整版源文件](https://github.com/irideas/product-agent-team-book/tree/v1.0)。这些链接指向当版原件。带交互的矩阵、检索和离线读本由该版源码生成。

## 参与 2.0 研发

从[工程文档及适用版本](docs/README.md#版本与适用范围)确认工作依据，在[工作项](https://github.com/irideas/product-agent-team-book/issues)查看当前问题与交付条件。以下源码与文档链接随开发分支变化。

- [书稿和原图](src/edition-2/)、[阅读顺序](src/edition-2/contents.json)、[站点](src/edition-2/.vitepress/)、[演示编辑源](src/edition-2/lecture.json)和[固定制品选择](artifacts/README.md)分别维护。方法原稿指向固定 AWS 成果，在线和离线读本提供本书相应解读及精确回链。工程文档与研究资料不作为书站正文。
- 使用 Node 24.24.0、npm 11.21.3 和 Python 3。完整克隆含冻结版固定交付对象，浅克隆先按出版操作取回。随后在仓库根依次运行 `npm ci --ignore-scripts`、`npm run build` 和 `npm run preview`。Windows 等价步骤及重制条件见[出版操作](docs/operations/publishing.md)。
- 网站位于 `build/review/site`。保留整个 `build/review` 目录，从 `book.html` 或 `chapters.html` 离线阅读并取得附件。本地结果只供预览。正式出版须选定主干提交的构建制品，并确认读者实际取得的版本。
