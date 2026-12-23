# 出版工程设计

本设计落实[出版与持续交付](../specs/delivery.md)，以[迁移前的公开源 c4d2210](https://github.com/irideas/product-agent-team-book/tree/c4d22100110a6ca584d7d502a1dd720e6d2c0c53)说明输入。迁移对照中的旧路径只用于定位原件。实现和实际发行分别由对应源修订和发布事实证明。

## 1. 为什么重建工程结构

迁移前的工程把 VitePress 的旧根目录 docs/ 同时当作产品作者源、网站配置、正式制品的容器。又在独立 production/ 混放模型映射、Presentation 作者源和生成 PPTX。原随件源放于根 resources/，生成物却写回 docs/。这种布局使“作者维护什么、读者得到什么、哪个文件是权威”的关系不清楚，构建也会反向写入作者区。仅把旧目录改名不能解决这个设计问题。

固定 Git 树实际读取结果：docs/ 内有 362 个文件、约 36,485,266 字节。production/ 三个文件中 models.txt 与 talk.txt 是作者源，lecture.pptx 是生成物。docs/public/ 中有 105 份作者 SVG（445,548 字节）、144 页 WebP（12,992,544 字节）、PDF 9,180,109 字节、9 份 ZIP 145,213 字节、PPTX 11,123,731 字节。production/lecture.pptx 和 docs/public/downloads/lecture.pptx 指向同一个 Git blob f27d32ef38eb601e8b576d2ac412f1f018527ef9。虽然 Git 可以去重其字节，却出现两条不必要的维护路径。仓库本身没有 PNG。原脚本把 SVG 临时转换为 PNG 用于制作投影，所提交的逐页图片是 WebP。

工程文档、产品作者源、实际固定制品和临时构建输出分别是不同对象。它们的目录依据实际维护职责，而非出版框架的默认命名或者文件后缀。

## 2. 目录及职责

根目录采用以下结构。只建立实际使用的子目录，不预建空类型、未决定的产品或无使用者的模板。

```text
src/
  book/                    正文、专题、术语与模型、专业依据。作者图源
  resources/               配套成果实际作者文件、目录和详情内容
  presentations/           Presentation 编辑源集合
  site/                    站点界面、VitePress配置、主题、导航和组件
artifacts/
  resources/               选择固定发布的资源制品
  presentations/           选择固定发布的Presentation制品
docs/
  specs/                   正式产品规格（出版与交付见delivery.md）
  design/                  采用的工程与产品设计
  standards/               编写、专业依据、编校与变更规范
  operations/              出版维护和异常处置
scripts/                   生成、组装、发行程序
.github/                   现有CI和GitHub Pages工作流
build/                     临时工作区、缓存及构建输出，不入库
```

根 README 是工程、产品站和主要作者入口。AGENTS.md 说明实际工作入口。CHANGELOG.md 保存读者重要变化。工程发布证据留在对应的原生记录中。package.json、锁文件、Git 属性及忽略规则继续在根维护，原 Node/npm/VitePress 版本不变。docs/ 不进入站点构建的公开内容根。正式代码仓库本身公开，docs/ 不因不出现在网页而变私密。私人研究、历史会话和授权限制资料仍在获准的私有工作记录中。

### 2.1 具体旧路径与新维护原件

- 旧 docs/index.md、introduction.md、conclusion.md、read/、development/、organization/、evolution/ 等正文迁入 src/book/ 对应相对位置。专题及14角色资料保持 src/book/topics/ 的现有结构，不把角色卡编成另一个主线，不删 286 原成果语义及固定源数据。旧 topics/roles/data/primary-owners.json 是维护和核对原样例角色归属的实际输入，迁入 src/book/topics/roles/data/。
- 旧 docs/lookup/terms.md、references.md、sources.md、changes.md 及相应导览进入 src/book/lookup/。术语词条与对应章节专业模型均仍有自己的主本。旧 production/models.txt 迁入 src/book/lookup/models.txt，负责模型索引分类、约束和章节映射，不成为又一套正式模型。旧 models.md 的手写导言保留在此处。自动生成区在组装时生成。read/index、topics/index、lookup/index 中现有手写教育性说明同理，保留作者部分及必要生成边界。保持术语查阅、模型对象及专业来源各自完整读路。
- 现 docs/public/ 的105 份手写 SVG 是作者图源（没有另一独立渲染脚本时 SVG 本身即原件），迁入 src/book/public/，仅放作者静态图源及明确的站点静态原件。这样现有 Markdown 中 ../public/图名.svg 的书用路径在源与投影中均能读出，同时保证网站旧根级 SVG 路径不变。以后的生成图源若为模型/图语言，则按实际所属产品维护原件，生成输出不混入此目录。品牌标志等专供站点界面的资产可按真实用途迁入 src/site，但根级公开名称要保持。不能用文件扩展名判断全部 SVG 都是派生物。
- 原 resources/ 及 catalog.json 先逐件保全。在 src/resources/ 维护资源目录数据及已选的权威原件。一个资源入口可以关联多个技能。技能根按稳定名称，如 src/resources/skills/resolve-continuous-intent/SKILL.md，必要随件使用相对路径。工程规格等放在有独立用途的文档目录，入口为对应规格与采用说明。同一技能在多个场景被引用时只维护一份。目录数据只表达身份、入口、关联书章、发布选择及必要版本关系，真实规则和使用限制来自原件。仅有教学目的的版本化阅读保护原件归 src/book/ 对应专题的随件，通过明确映射阅读。原始辅助文件不直接成为站点页面。历史目录记录与冻结包保持可追踪，未采用的内容不进入当前资源列表。
- 旧 docs/resources/index.md 是脚本自动生成的目录页，并带有错误的查阅和 Presentation 混装。不原样搬为新作者源。保留其中经独立定义仍正确的资料名称、解释、限制和许可，资源的新目录与详情从 src/resources/ 作者资料及导航设计形成。旧资源入口不再是下载中心。已确认每份资源的详情须直接呈现真实内容，每份独立采用包在详情提供完整 ZIP。资源详情页应支持专业资料本身的理解和必要操作，不用组件名称作为专业分类。
- 旧 production/talk.txt 是实际的唯一 Presentation 编辑源，迁入 src/presentations/team-development/presentation.txt。team-development 为沿用现有成果的稳定标识建议。当前只有一份，不建立第二份源稿。Presentation 的专业标题、出场排序、稳定主题 ID、文字、所引用的书章和图源等保留。旧 docs/talks/web.md 是派生逐页讲稿，不再作为 src 中可独立编辑的作者主本。
- 旧 docs/.vitepress/ 全部 VitePress 1.6.4 配置、章节树 chapters.json、表格标签函数、BookChannels、BookLayout/theme、CSS及当前界面源迁至 src/site/.vitepress/，保持已采用主题与视觉基础。chapters.json 中现有正文和主题导航、章节标识、角色页关系保留，资源与更多入口依据本次产品定义修订，不继续将参考与资源视为同一产品栏目。Presentations 单项及集合身份分别采用 presentation、presentations。文件名、驱动参数、章节分类和内部约定使用统一正式术语，历史 talk/lecture 只保必要兼容映射。
- 旧根 specs/ 不机械迁移。产品和内容规格中正确的专业知识要求由新 docs/specs/ 对应职责承接。工程要求由出版规格承接，现有实际生成逻辑与采用方式移入 docs/design/，编辑规则归 docs/standards/，维护命令和运行注意事项归 docs/operations/。旧 specs/cases/ 中正确的工程反例用于说明规范或维护设计，不应作为独立冗余规定。错误的旧 docs/public/ 及 ZIP主导设计明确撤回。正式新工程文档在 docs/，不再发布为网页阅读产品。原根 production/、resources/、specs/ 迁入后不作为第二个权威目录保留。历史改造前路径仍能从固定旧 Git 提交查阅。

### 2.2 资源展示能力的迁入条件

从[资源的实际任务](resources.md)选择必要的文件浏览、模板与采用示范对照、局部填写能力。纯教学图与模型比较归专业专题。共用组件可以复用，组件不能决定产品类型。

文件交互由 src/site/.vitepress/theme/skill-files.js 增强。选择文件后从允许公开的同一版本原件生成阅读视图、源码视图和复制内容。按原编码保留字符和目录关系。外部样例、模型、脚本按数据展示，不把源中的任意 HTML 或组件当站点代码执行。切换上下文时按目标链接恢复选中项，离开前提示未保存的临时输入会丢失，未选择发布的路径无文件视图。图和代码不在线执行。多文件技能提供实际文件树。工程文档按条款、项目参数与示范区分。每个采用包的完整 ZIP 在对应详情提供。

选择制品时关联同版原件与版本。如果新稿已改变但旧包仍用于历史读者，当前视图与历史文件分明呈现，不能让读者下载一个与眼前内容不同的“当前版”。

## 3. 正式制品入库原则与现有成果

artifacts 是受版本维护、经实际选择保留的制品原件，不是所有编译物或 cache 的收纳目录，也不是资源内容的唯一读路。只保留确有长期独立取得或同源出版需要且具备相应权利的固定成果。

### Presentations

```text
artifacts/presentations/team-development/<版本>/
  presentation.pptx
  presentation.pdf
  slides/01.webp … N.webp
  web.md
  manifest.json
```

当前144页的既有实际 PDF/PPTX/WEBP/逐页讲稿是一个可识别的已公开制品组。在迁移第一次应原样保全其字节及真实发布关联，不因重命名、脚本路径变化或改URL就重新制作一个无法证明相同的 PDF。web.md 在此处是已生成且固定对应本组投影的网页讲稿成果，并非作者主本。正常网站从这个组派生网页视图。逐页讲稿需要 URL/路径兼容转换时，保留原件及其摘要，仅组装到 stage 的衍生页面，不让路径替换冒充原生成物。

现有 PDF metadata 中记录 source-<逐页讲稿摘要>-pages-<页数>、deck-<PPTX摘要>、assets-<按顺序连接WebP字节摘要>。迁移读回时应针对实际固定讲稿原件确认该关系，而不是针对已做路由替换的 stage Markdown 盲目校验。同一组的正式网页视图仅可对路由、锚点和适合新布局的呈现作可解释转换。如果专业用词、页序、图或说明实质改变，应按已采用作者源另行形成新组，而非改变旧原件。因为原 talk.py 会读取章名、图、角色资料、来源和自身脚本（包括字体子集处理），仅脚本文件更名也未必能再生相同字节，所以 首次切换须迁移已发布制品，避免重新生成。

所有正式组采用可识别版本。现有 Presentation 没有原独立发布版本号时，以其真实已公布的版本/发布事实或约定稳定标识登记，保留原固定提交及摘要，不能追造一个早已存在的语义版本。后续创建新正式制品时明确版本与变化。实际固定文件只有一条权威路径。网站兼容复制发生在构建流程，不形成另一份 Git 内长期可修改的 PPTX/PDF/WebP。

### 资源

```text
artifacts/resources/<实际独立成果-id>/<版本>/
  <实际采用的独立交付制品>（完整 ZIP）
  manifest.json      （可与同批发布清单共用，不要求每件一份）
```

已发布的9个 0.1 ZIP 按实际既有字节保全、记录源及公开身份。不能因为现在要提供详情页而使既有读者丢失下载物。原三技能内部的 draft/candidate 状态保留，不因归入制品目录而宣称成熟生产可用。若资源实质有改动或入口、权利、包成员变化使既有使用者的取得结果不同，形成实际对应的新版本，不覆盖固定旧版字节。每一项新采用包须有满足实际项目使用条件的原件及说明。仅为聚合的主题不再打一个大包。一份已批准采用的固定包不应被每次普通网站构建重制。如果确有必要构建新包，保持成员范围、内容编码、顺序及相关条件明确。原本已公布的包固定文件名/版本和实际成员是其历史事实。

### 身份及清单

正式入库成果须能从必要的 manifest 查明：成果身份与版本、适用目的、实际生成文件及内容摘要、对应作者源的确定身份/输入摘要、必要工具和环境、原发布记录或当前采用事实，以及随件许可及适用限制。对同一组内部文件可共用一个清单，不强制每个文件建立记录对象。当前版本目录没有意义上的“最新文件自动覆盖固定版本”规则，站点通过明确选择采用哪些组组装。

若作者源和成果同一次 Git 提交，不把包含自身字节的最终 commit SHA 预写入 manifest（循环依赖）。可用固定先前源提交或明确定义的作者源树摘要定位真正输入，随后由发布记录关联实际包含成果的提交/构建。迁移旧成果时保存原来实际的源提交及取件版本证据，不给未出现过的历史记录添加虚构的版本说明。完整整站/离线包通常在 build 中组装。只有确定需要固定发行或有长期分发承诺时才择取正式版本入库或沿既有已获准方式保存。

## 4. 组装工作空间与构建关系

普通构建按照产品源、生成逻辑、实际采用制品、站点和离线读本的关系组织。使用根 build/ 下的临时工作路径，建议按如下功能划分。没有实际需要的目录不创建：

```text
build/
  stage/             为一次网站构建生成的投影源，VitePress工作根
  review/site/       唯一站点输出，供预览和打包
  review/            与 site/ 相邻的离线入口、SHA256SUMS
  cache/             仅为可重建的前端缓存和临时渲染
```

一、准备确定源及制品。脚本读取明确的作者源路径、源版本与真实选择的正式制品清单。检查所选择的制品实际可取得，不在发现不存在时悄悄运行新制作替换。每次构建使用干净 stage/review，缓存可按适用输入复用也可删除，绝不将缓存视为公开资料。

二、组装投影源。将 src/book/ 作者页、src/site/.vitepress/ 及批准公开的图源映射到 stage 的对应相对路径。根据章节树与模型权威表生成目录及索引，标记 author shell 和生成区。资源从 src/resources/ 的实际采用范围及明确公开材料投影生成独立目录、资源详情及相应技能/模板资料视图，不能把所有源目录及未选择成员无条件复制至 public。呈现所需公开源码可以从同一真实文件产生网页视图，取件所需附件依据已定条件生成或复制。Presentations 从明确选择的组取得网页稿、PDF、PPTX、WebP等，依据正式路由进行 Markdown 和公开资产投影。现有已公开字节兼容路径从同一组映射出来。

三、构建与组装读本。保持 VitePress 1.6.4 和现有 theme，从 stage 执行 build，按单一输出路径取得网站 HTML/CSS/JS及静态资源。读本脚本在该输出基础上添加真实的构建信息，生成全文与按章离线入口，使用同一个投影源和资产。最终输出归一个 review 目录（内部 site 子目录、book.html、chapters.html、SHA256SUMS）。VitePress 的 outDir 指向 build/review/site。采用同一份输出打包及预览。预览使用同一已组装结果及HTTP入口，避免本地与发布工作流选择不同制品。

四、形成待发布实际对象。现有 build CI 根据固定提交构建并产生 review/site 的 tar 和其清单。保留现有只读构建权限和 Git 未被修改的边界。待出版制品通过既有 GitHub Actions artifact 方式与实际构建运行对应。部署工作流不重新构建，而读取已接受的原 tar、摘要及运行身份，部署到当前 GitHub Pages。临时 stage/build 以及 review 不提交 Git。如将最终正式制品择取入库，依据第3节记录其真实关系。

## 5. 组装脚本与 CI 的职责

scripts/assemble.py 以 src/book 与 src/site/.vitepress 为基础，调用 scripts/skills.py 读取 catalog.json 选择技能包及固定归档，调用同一组装逻辑生成 Presentations 和旧链接兼容页。普通构建从不扫描 docs 作为站点源。

所有脚本由明确的 repo root、author inputs、stage、artifact 与最终输出定位路径。可用一份轻量组装入口集中传递根路径，避免每个脚本重复硬编码相对层级。不必为此引入复杂构建系统。具体命令由对应提交的 package.json 指明，下述说明职责而非宣称已有API。

- scripts/contents.mjs 与 scripts/models.mjs：前者由 chapters.json 更新 read/index、topics/index、lookup/index 的目录区，后者从 terms、team、delivery、operations、requirements 正文有关表及 models.txt 产生 models 一览。改为先从 src 中读取权威表与映射、在 stage 内的作者 shell 生成完整输出。生成区不写回 src，并保全原词条、类型/行名/字段数量及唯一定位规则。现有contents模块导入models的同步关系保留或由统一组装程序明确顺序。缺少行或重复模型定义不能静默生成错误版本。导航树是产品数据，不是取代正文的权威模型。
- scripts/resources.py 正式迁为 scripts/skills.py（或明确体现资源的同一生成职责）：不再只生成下载清单，按独立资源对象及所公开成员生成目录、各详情真实内容及附件映射。现有 catalog.json 的版本、题旨、章节位置和限制可继承，经资源重定义后调整。ZIP 制作与正常站点视图生成分开，如果选择发布新的包才执行固定生成。避免对整个作者目录无条件递归公开。保留原来对符号链接、隐藏文件、实际允许内容类型等安全边界并按现实新增的资源类型合理调整。既有0.1 ZIP原样复制到兼容入口，勿重写。旧资料是否属于新定义的资源应另行判断，不能把兼容文件展示成已选的新资源。
- scripts/talk.py 正式迁为 scripts/presentation.py：这是制作一个 Presentation 组的生成逻辑，不是每次构建站点都必须执行的工作。旧程序读取 source talk.txt、被引用章题和锚、图源 SVG、特定章节的公开参考资料、十四角色overview的说明和分布，生成 PDF/PPTX/逐页 WebP/讲稿。包含临时 PNG 渲染及字体子集。该依赖链必须明确保持。更名后从 src/presentations 的确定作者源与书章/图源读取，输出到一次制作临时候选，将选定正式组登记于 artifacts/presentations。原脚本尾部遍历全部书稿Markdown改写 Presentation 页码，改为把实际页号表传入stage 的组装。原稿保稳定主题标识，显示页码根据正式组更新。禁止回写 src。正常站点构建只消费已采用组，若相关专业输入改变且需要新 Presentation 则明确另行制作、采用。旧脚本内容中实际使用的参考选择、角色附录及现有稳定编号不能因迁移删除。
- scripts/reader.mjs：检查角色原矩阵（286 项，233 Artifact、53 Outcome，14种专业角色及All roles记录）、模型索引、路径锚点、重复状态，迁移前读取 docs/.vitepress/dist、若干公开 SVG、下载列表、原PDF-PPTX-WebP对应摘要，生成书站版号和离线读本。保留已有专业数据和链接的质量保障。改以 stage、实际选择制品组及单一产出site位置为输入。区分顺读、专题、查阅页面、资源详情和 Presentations。资源详情及其公开附件是独立可查路由，不应插入主线。离线书可以提供独立的相应入口或清楚说明不可离线的依赖。新增路由/附件不只从章节树推断，使用稳定产品路由和公开素材映射以核对它们。不得为了让旧“全部页面都是章”的断言通过把所有资源伪装成章节。源图内嵌、WebP相邻文件、ZIP/PPTX/PDF实际取件等保持既有离线约定，兼容旧路由与新资源路径。原 Presentation 摘要关系改核对固定成果原件，网页路由投影不能破坏专业含义。正式组的真实页数依据其清单及稳定ID表，不能机械把当前144当永久上限。
- scripts/edition.mjs：保留当前北京时间Build显示、实际提交/构建运行身份及变更记录生成规则。应用站点共用入口时读取确定的作者版或stage投影，避免每次页面调用形成不同时间。源路径移动时修正配置的import。不要以站点部署时间替代实际构建记录。
- scripts/pages.py：保留由既有构建运行读取所接受 artifact 并检查 tar/排序后的manifest/目标commit的机制，调整实际产物路径即可。仍部署同一tar，不需要新服务、新权限或新发布链。

src/site/.vitepress/config.mts 旧有对 ../../scripts/edition.mjs、chapters.json、public SVG 的相对读法，以及 reader.mjs 的 theme/reading.css、table-labels.mjs 导入，在移动网站根后统一由实际根解析或在 stage 保持相对位置，不能沿用旧深度猜测。SVG宽高、图片来源重写、角色专题显示、书稿前后章关系和现有主题行为仍需保留。package.json scripts 调整为准备stage、必要生成、VitePress build、reader组装的顺序，preview 使用同一结果。.gitignore 去除旧docs内缓存/输出路径，覆盖build/和实际可生成临时项。CI 固定 Node 24.24.0、npm 11.21.3、VitePress 1.6.4 和锁依赖不变。build.yml 更新实际 SVG 位置、构建输出及哈希归档路径，保留固定 reviewed_sha、Git无作者源变更约束、清单和原tar对应。pages.yml 保留部署权限边界及对指定构建的选择。除非已明确选用其它运行工具，保留现有 Python3及Node生成链，不为此次目录迁移安装新框架。

## 6. URL、锚、源码与历史制品兼容

产品导航及物理目录不要求一对一映射。当前一次迁移的路径设计如下：

- 正文及专题：保持 /development/*.html、/organization/*.html、/evolution/*.html、/topics/*.html、/read/及原章锚。术语、模型、专业依据继续使用 /lookup/terms.html、/lookup/models.html、/lookup/references.html、/lookup/sources.html 以及各自既有稳定锚，/lookup/ 恢复为知识查阅导览，并移除错误的“资料库”主身份。变更记录 /lookup/changes.html 独立可查，更多仅为导航选择。
- 资源正式入口采用 /resources/，每项稳定路径如 /resources/resolve-continuous-intent/。旧 /resources/ 和原#kit-…入口在同一总览保留，指向 /resources/archive/ 对应原件，保持原定位对应新项目详情。若原锚带完整历史信息需要直接可取，可生成同源兼容视图，不手工维护第二套资源。旧 `/downloads/<id>-0.1.zip` 的实际字节或可取得的固定原件应保持。新的版本取件路径带真实版本，不将未来同名ZIP静默映射至新字节。
- Presentations 正式集合 /presentations/，采用 /presentations/team-development/ 作为单项根，正式 PDF、PPTX 和 slides 文件在其对应公开路径。现 /talks/web.html#slide-NN、旧 talk-*锚、/team-development.pdf#page=N、/downloads/lecture.pptx、/lecture/NN.webp 均有历史使用。对应网页可从同一组生成兼容页，保全部旧稳定片段并明示去向。不能假定 GitHub Pages 提供服务器级跳转，也不能使用丢失fragment的简单redirect。旧站点中这些路径此前多为当前Presentation制品的别名：在同一正式组迁移时原字节及页号必须保持。未来更新当前Presentation时，固定历史版本另有确切取件入口。对于明确指向历史页码的链接提供旧版或说明差异，不能将不同内容换成同页号冒称同一主题。根级浏览兼容制品从唯一artifact在stage复制，不形成另一份Git作者源。
- 内部章引用的旧docs/路径需要按新源调整，公开站内链接映射与书站实际URL区分。固定Git历史链接继续通过原commit有效。README、AGENTS、工程文档、源码引用中的活动主路径使用新目录。保留旧Git提交、现有发布记录及有真实取得责任的原件，不强制发布一个空的旧仓库路径，也不改写历史提交。当前公开工作树中的旧文件移置不等于删除历史知识。

路由兼容机制作为实际导航和清单的一部分，不由目录名自动决定。只有旧地址真正有消费方或既有公开承诺时才保相应兼容。不为所有内部路径生成无意义别名。

### 兼容页如何保留语义

- /resources/ 是资源总览，页尾兼顾历史取件与新位置指引，保持 #practice-resources、#skills、#engineering-tools、#worksheets、九个 #kit-〈原标识〉 及 #resource-slides。已采用者指向对应新详情，尚未采用者明确标为历史资料，教学模型转到形式化专题。最后一个锚仅转到 Presentations。保留原文件关联，禁止自动下载或统一送往首页。
- /lookup/ 仍作查阅导览。已有 #reading-aids、#references-guide、#resources-guide、#edition-history 分别承接术语与模型、专业依据、原有入口指引、变更记录。资源与 Presentation 只在历史定位处给去向，不在查阅栏目中重复收录。原首页、主线、专题和离线版既有定位均需从原映射接续。
- 独立资源采用 /resources/〈稳定标识〉/，入口可引用多个成果，成果不受所属主题重排影响。选择文件使用受控的相对路径清单，面包屑只显示实际可进入的上级。兼容页由同源数据生成，不重复收进搜索结果或正文顺读。

### 一次变更影响到哪里

换一个不供 Presentation 使用的章节措辞，只需更新书页与受影响的检索、离线结果。改共享图义或题名时，先确定引用页、页脚、参考表及角色附页是否受影响，再决定是否重制固定组。改技能内容时，依据原件及实际随件重新制作对应包，更新摘要和使用说明。不重制其他资源。菜单重排只改变导航、面包屑和兼容投影。无法指出受影响内容的纯路径变化不能作为全量重制理由。

## 当前 Presentation 的选择

`artifacts/presentations/team-development/current.json` 的 edition 指向一个固定目录。组装与阅读器共用这一选择。目录的 manifest.json 记录生成时的输入摘要及正式输出，输入中组装后的 Markdown 保留当时视图，不意味着每次普通正文修订都要重制。历史版保留其原始身份，网站仅投影所选组的讲稿、PDF、PPTX 和逐页图。
