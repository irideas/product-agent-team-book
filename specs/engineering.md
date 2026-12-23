<a id="工程采用与维护"></a>

# 出版工程与维护

## 工程体系的适用范围

本书采用静态出版方式，工程工作集中在维护正式源、生成同版制品、控制变更和持续提供阅读服务。通用方法按实际需要采用。

## 仓库 Code 信息组织

- `specs/` 保存产品与项目范围、内容设计和工程约定。[README](../README.md) 提供读者和维护者入口。
- `docs/` 保存公开书源、主题、站点配置和静态资源。
- `production/` 保存模型查阅映射、宣讲文字源和生成的可编辑投影。
- `scripts/` 实现目录、离线阅读、宣讲生成和发布校验。
- `package.json`、`package-lock.json` 和 `.github/workflows/` 固定构建依赖与交付方式。

VitePress 以 `docs/` 为发布源。根目录的规格不会随书站发布，但仓库本身公开。私人材料、未公开的研究和过程记录只在获准的资料空间维护。隐藏导航、禁止搜索引擎索引和 npm 的 private 标志都不能保护私人信息。

<a id="model-source"></a>

### 模型对象的来源

[模型对象清单](../docs/lookup/models.md)对列入模型的词条沿用[术语表](../docs/lookup/terms.md)条目的中英文名称及首句。首句应能独立解释词义。分类、约束和正文落点在 [production/models.txt](../production/models.txt) 中维护。清单中的字段和记录范围直接取自[团队组织与任职](../docs/topics/team.md)、[需求与规格](../docs/development/requirements.md)、[交付](../docs/development/delivery.md)和[运行](../docs/topics/operations.md)的正文表格，由 [scripts/models.mjs](../scripts/models.mjs) 按行名引用。修改字段时先改原表，变更行名时同步更新映射。更新后运行 `node scripts/contents.mjs --write`，一并提交生成的清单和目录。稳定锚由英文名派生，更名须保留旧入口。

<a id="navigation-source"></a>

### 读序、导航与旧入口

主线与专题地图、各频道目录、面包屑和顺读关系共用 `docs/.vitepress/chapters.json`。章题用 `text`，选读链接可用 `label` 补充用途，侧栏短名在 `config.mts` 中维护。站点 `title` 保留正式书名，仅用 `themeConfig.siteTitle` 设置页眉短名。

目录配置派生侧栏、真实父页和顺读关系。主题组件 `BookLayout.vue` 和 `BookChannels.vue` 呈现导航。改变归属、章题或顺序时，同步处理相应 H1、短名、专题组锚点和语义链接，运行 `node scripts/contents.mjs --write` 并阅读生成区。保留旧 URL 与稳定锚点，迁移须使旧入口到达相同知识。检查站点和 `scripts/reader.mjs` 生成的离线读序，避免页尾误入其他频道。展示规则见[标题与导航](editorial.md#navigation)。

<a id="reader-resources"></a>

### 配套资料的源与读者入口

[独立资料的使用要求](resources.md)规定交付内容。新增、可独立采用且没有现成权威源的资料，按实际用途在根目录 `resources/` 维护。技能包与其必要随件一起取得，模板或示例保留能解释用法和限制的说明。已有规范、模型、图源或宣讲继续使用原有源和生成机制。只有形成相应交件才建立目录。

由 `docs/resources/` 说明用途、对应章节和取得路径，指向实际可用的固定版本。项目根目录不会自动进入书站。

`resources/catalog.json` 维护任务、版本、使用边界及章节定位。`npm run build` 先运行 `python3 scripts/resources.py`，从逐包审定的源目录生成 `docs/resources/index.md` 和 `docs/public/downloads/`，复制同源 PPTX。ZIP 文件按固定顺序和时间生成。改变资料内容时更新相应包的版本，逐项核对权利和公开边界，同步提交源与制品。公开下载不自动许可再分发。离线读本须连同 site 目录交付。离线入口依赖网络或外部工具时要让读者事先知道。

按承诺的使用方式从读者入口取得文件。检查对象是使用者能取得的那一版，包括相对引用、必要随件和运行条件。不能从作者本地目录齐全推断读者已能独立使用。

## 信息服务和工作环境

正式依据由仓库中的文件及其 Git 历史维护。已有 Actions 记录构建与部署。本项目沿用主干迭代，不另设 Wiki、强制 PR 或额外服务。开发环境需要具备当前任务所需的依赖、原件和访问条件。取得仓库写权限不会自动取得发布授权。

## 构建、交付与变更

[构建工作流](../.github/workflows/build.yml)固定 Node 24.24.0、npm 11.21.3，仓库固定 VitePress 1.6.4。运行 `npm ci --ignore-scripts` 安装锁定依赖，`npm run build` 构建站点并执行 `scripts/reader.mjs`，`npm run preview` 预览。构建后的 `review-dist/` 包含 `site/`、离线用的 `book.html` 和 `chapters.html` 以及 `SHA256SUMS`。离线阅读需保留同级的 `site/`。

<a id="lecture-source"></a>

### 宣讲的编辑源与生成物

编辑 [production/talk.txt](../production/talk.txt) 中的主题、顺序、稳定标识、投影文字和讲解。生成脚本还读取书中引用的 SVG、[十四角色导读](../docs/topics/roles/overview.md)中的角色说明和阶段分布，以及相关章题、锚点与来源链接。是否重新生成宣讲，取决于宣讲实际使用的内容。可按 [生成脚本](../scripts/talk.py) 追溯每一页的输入。

- 结语等章节的 SVG 若也用于投影，改动图形或图示说明时要同步生成。角色页引用导读中的角色名、首段说明和阶段分布。改动这些内容，或改动宣讲采用的章题、定位、出处及生成逻辑时，重新生成并核对受影响页面。
- 普通正文、未被宣讲引用的插图或专题正文有改动，且宣讲的表述、链接和生成输入仍然有效时，只需构建书站，沿用原有宣讲制品。同一文件中未被采用的段落改动也按此处理。

在具备 [README 所列依赖](../README.md)的环境，从仓库根目录运行 `python scripts/talk.py`。一次生成以下文件并一同提交。

- `production/lecture.pptx` 是可编辑的投影副本。投影的章节标签按实引来源标为主线、专题或资料库。调序后用稳定的 `slide-NN` 锚重算书内讲稿页码，保留原有直达链接。单独编辑不会回写源稿，下次生成还会覆盖这份文件。
- `docs/talks/web.md` 是逐页网页讲稿，逐页图在 `docs/public/lecture/`。
- `docs/public/team-development.pdf` 是唯一随书 PDF，供直接阅读和投影。

再运行站点构建。阅读脚本比较讲稿、页数、PPTX、逐页图与 PDF 内记录的摘要，核对站内链接。它不重新生成宣讲，也不能判断某项源稿更改是否已反映在成品中。需按实际改动核读投影、文字与图。

改变专业含义时，除直接读取的文件外，还须查投影及讲解是否使用原判断。改变页序要保留主题的稳定定位，更新正文和网页引用的实际页码。核对来源页的真实类别、标题和段落，保证页脚、网页参阅名和图例指向相同知识。若源脚本写错归属，修正应落在生成逻辑。参见[跨制品对照](cases/README.md#publication)。

### 实际阅读与出版校对

站点和离线阅读制品从同版书源生成。按变化选择读者入口，沿实际的顺读、专题下钻、查阅返回或演示文稿引用读到目标。涉及版式与交互时，用可取得的桌面和窄窗环境检查文字回流、键盘可达与焦点、图示放大、表格及定位后的标题可见性。记录实际端与未测范围，浏览器窄视口不能充当手机实机，自动检查不能证明真人读屏体验。正确的链接也可能指向错误的专业判断。

### 同一制品的构建与发布

在 `main` 指定完整提交号触发构建。工作流以 `review-dist/site/` 打包，核对制品内容和清单后，再向[部署工作流](../.github/workflows/pages.yml)提供同一提交号、构建运行号、制品 ID、归档及站点文件清单的 SHA-256。部署使用已核对的原制品。发布后从正式域名读取受影响的页面、资源或 PDF，核对实际版本。单独的工程规格修订无需部署书站。

一般错字、局部图文或链接修复可在既有范围内直接迭代；若变更书本主题、目标、结构、术语模型、正式需求或出版方式，按影响范围修订正确的正式规格和相应实现，不在内容提交中悄改产品决定。

### 站点构建标识

主线章节、专题集、资料库与演示文稿的公共页脚统一使用 `Build YYYY.MM.DD HH:mm`。本地构建显示“本地预览”。正式工作流在生成静态站时读取一次时间，按北京时间显示在全站公共页脚。页脚指向 `/lookup/changes.html`。该页从根目录 `CHANGELOG.md` 取得历史正文，页首只显示构建时间与链接到完整提交的短编号。页面保存 UTC 时刻及完整提交，构建摘要同时记录构建时间、提交和运行编号。制品上传完成后，工作流在摘要中记录真实制品 ID、归档摘要与文件清单摘要。由部署运行的输入可以追溯到同一制品。

重部署原制品保留其标识。仅修改规格或推送源文件不会改变已部署页面。站点构建标识独立于宣讲制品，不触发 PDF 或投影片重制。

每次发布准备时，从主干历史补齐上次归档以来已产生的提交，按北京时间倒序写明时间、完整提交链接及面向读者的变动。以 Git 的提交时间为准。构建、制品和部署明细由 GitHub Actions 保存。公开日志只列时间、短提交链接和修改摘要。当前提交由构建自动标识，下一批再补入历史，避免自指。变更记录不收录私有资料、内部讨论或凭据。

## 长期维护

交接时指出适用的正式规格与源提交、已上线的制品、未完成的工作及其影响。接手者应能从仓库和原始发布记录还原对应关系。需要恢复服务时先辨明目标版本和适用条件，保留历史。

## 专业依据及适配

- [Pro Git 源仓库](https://github.com/progit/progit2)、[Rust Book 源仓库](https://github.com/rust-lang/book)：借鉴书源、工程配置及生成制品各自承担的实际角色，不复制其规模和工具。
- [GitHub Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)：本项目实际发布方式以仓库配置为准。保留此前确定的制品识别机制，不扩充其它服务。
- [VitePress 1.6.4 Sidebar源文件](https://github.com/vuejs/vitepress/blob/v1.6.4/docs/en/reference/default-theme-sidebar.md)，具体工程实现遵从项目实际版本、已采用主题与生成配置。
