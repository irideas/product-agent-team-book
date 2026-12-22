# 工程采用与维护

## 工程体系的适用范围

本书采用静态出版方式，工程工作集中在维护正式源、生成同版制品、控制变更和持续提供阅读服务。通用方法按实际需要采用。

## 仓库 Code 信息组织

- `specs/` 保存产品与项目范围、内容设计和工程约定。[README](../README.md) 提供读者和维护者入口。
- `docs/` 保存公开书源、主题、站点配置和静态资源。
- `production/` 保存宣讲文字源和生成的可编辑投影。
- `scripts/` 实现目录、离线阅读、宣讲生成和发布校验。
- `package.json`、`package-lock.json` 和 `.github/workflows/` 固定构建依赖与交付方式。

VitePress 以 `docs/` 为发布源。根目录的规格不会随书站发布，但仓库本身公开。私人材料、未公开的研究和过程记录只在获准的资料空间维护。隐藏导航、禁止搜索引擎索引和 npm 的 private 标志都不能保护私人信息。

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

- `production/lecture.pptx` 是可编辑的投影副本。单独编辑不会回写源稿，下次生成还会覆盖这份文件。
- `docs/talks/web.md` 是逐页网页讲稿，逐页图在 `docs/public/lecture/`。
- `docs/public/team-development.pdf` 是唯一随书 PDF，供直接阅读和投影。

再运行站点构建。阅读脚本比较讲稿、页数、PPTX、逐页图与 PDF 内记录的摘要，核对站内链接。它不重新生成宣讲，也不能判断某项源稿更改是否已反映在成品中。需按实际改动核读投影、文字与图。

### 同一制品的构建与发布

在 `main` 指定完整提交号触发构建。工作流以 `review-dist/site/` 打包，核对制品内容和清单后，再向[部署工作流](../.github/workflows/pages.yml)提供同一提交号、构建运行号、制品 ID、归档及站点文件清单的 SHA-256。部署使用已核对的原制品。发布后从正式域名读取受影响的页面、资源或 PDF，核对实际版本。单独的工程规格修订无需部署书站。

一般错字、局部图文或链接修复可在既有范围内直接迭代；若变更书本主题、目标、结构、术语模型、正式需求或出版方式，按影响范围修订正确的正式规格和相应实现，不在内容提交中悄改产品决定。

## 长期维护

交接时指出适用的正式规格与源提交、已上线的制品、未完成的工作及其影响。接手者应能从仓库和原始发布记录还原对应关系。需要恢复服务时先辨明目标版本和适用条件，保留历史。

## 专业依据及适配

- [Pro Git 源仓库](https://github.com/progit/progit2)、[Rust Book 源仓库](https://github.com/rust-lang/book)：借鉴书源、工程配置及生成制品各自承担的实际角色，不复制其规模和工具。
- [GitHub Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)：本项目实际发布方式以仓库配置为准。保留此前确定的制品识别机制，不扩充其它服务。
