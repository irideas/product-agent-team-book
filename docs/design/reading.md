# 从原稿到独立页面

## 选稿与阅读

[站点配置](../../src/book/.vitepress/config.mts)是唯一编排处。`sidebar` 编排正文。根链接对应 `index.md`，分组中的每个 `text` 是短名，`link` 是省略扩展名的主稿路径。分组首篇供顶栏定位，书目按相同次序展开。配置排除未选 Markdown，保留作者原件。用相对的 `.md` 链接引用另一篇，节引用优先用源标题上稳定的 `{#id}`。

同一配置的 `lookup` 选择查阅入口和分稿。默认主题在左树末尾通过 `sidebar-nav-after` 放一个入口，查阅内部沿文章链接查找条目。目录地址 `/lookup/` 落在 `lookup/index.html`，职责页为 `/lookup/roles.html`，成果页为 `/lookup/results.html`。这些页面不加入频道或顺读，也关闭默认上下篇，避免框架在目录外误推首页。

VitePress 从每份原稿生成独立 HTML。例：`chapters/introduction.md` 在浏览器中对应 `/chapters/introduction.html`。默认 Layout 提供当前项、上下篇及二、三级本文目录。[主题](../../src/book/.vitepress/theme/)适配左底入口、阅读尺度、实录样式和焦点。直达或刷新有效节锚时，若读者未操作且焦点仍在文档或该标题，先核标题是否露出。若换屏后旧滚动值把标题留在视口外，按标题重新定位，再聚焦；已可见时保留位置。跨篇查节后直接后退时，框架恢复位置，主题仅在原篇、原节、目的和链接文字唯一相符且焦点未被接管时恢复到引证。刷新、另开页、来源失配时不推测来路。

## 开篇交验和后续换稿

1. 从交件逐篇核准正文、短名、次序、图、节锚及引用对象。本轮 `index.md` 为根页，`chapters/` 下 `introduction.md`、`foundations.md` 和 `delegation.md` 同级。原协助、接续保留为历史输入，退出选稿。后续换稿同步检查旧入口，未到的材料不以空页补位。
2. 从独立交件把预期的相对路径、真实一级标题、辨识句、关键节锚（`anchors`）、正文必需跳转（`references`，用生成的 HTML 路径和节锚）及配图文件名（`images`，按出现次序）写入[核对依据](../../test/selection.mjs)。它只供测试读取，不能从导航反向生成。核首页 overview、引言 intro-foundation、continuity 与 intro-next、总纲 studies、outcomes 与 map、托付 inquiry、arrangements、practice-26 与 return。由总纲回引言 intro-next，由托付回引言 continuity，检查刷新、返回和键盘续读。
3. 对首页、引言、总纲依次核对 core-1、core-2、core-4 的源图、实际引用、替代文字与图义。根页用 `./chapters/assets/`，章稿用 `./assets/`。重新启动开发服务并按[操作说明](../operations/publishing.md)做干净构建，确认真实文章、图像和本轮合编结果。题名或路径变更还须核所有引用者。

## 查阅与查证返回

“组织与任职”从组织主稿及图三进入，下接代表、任职、自主三篇。“工程体系”从工程主稿进入，依次下接规则、环境、工作、方法、行为、形式。工作篇的实录由 `book-handoff` 开始，在 `work-set` 前结束。“产品实践”以产品为主稿，需求和体验是子目。用需求的 `reservations`、`design-entry` 和组织的 `role-signoff` 三处同名引证，分别进入 `/lookup/results.html#aws-l199`。原稿用相对 Markdown 链接。按所在节逐个比对，不能只看整页有没有该地址。L199 的三个具名用例分别指向需求的 `reservations`、`design-entry` 和组织的 `role-signoff`，查阅首页仍指向需求的 `commitments` 和组织的 `responsibility`，这些固定链接与浏览器后退到本次原引证的作用不同。L200 是独立的出口决定，不能替代 L199。

职责页的主责、共同承担和成果页的实践引证共用发现、定义和设计阶段的 90 个 `aws-l` 标题。用阶段及固定流程表原行号核对 L119–139、L167–200、L242–276。阶段之间的汇总行不产生新卡。分别按原角色表和本书的实践关系核对。从产品发起人、两位共同承担者、P02 和 P26 查同一 L245。P08 在设计阶段只列 L260、L264、L272。按 P06、P18、P26 和 P29 进入同页 L199，后退应回本次原链接。框架恢复滚动时，若焦点还在目标标题，主题才将它移回对应引证。同址时，VitePress 只定位而不新增历史步。仅当读者在正文真实激活指向当前地址的引证，按原生路由的滚动位置格式保留这一处来源，并为此次定位补一条浏览器记录。直达、刷新、本文目录和标题自身的永久链接不补记录。首次返回后清除来源。再次前进再后退，若浏览器恢复了滚动位置而焦点仍留在屏外标题，就在视口中部的正文临时接续键盘焦点。Tab 应在当前段落附近继续，不应跳回远处的卡片。

独立图示用原图和原替代文字，在正文中可按键打开。放大后由原生对话框内的图面承接局部滚动，保留缩小、放大、适宽、关闭。按 Esc 或关闭按钮后，焦点回到原图，正文原位置可继续读。

## 维护专业材料

- `chapters/assets/` 按正文实际引用保存图。`sources/` 保存对应可编辑图源。核图意、分组与关系、替代文字和源摘要。普通建站直接使用已确认的图。
- [专业依据](../../src/references/)以原行号关联原始事实、共同承担、专业方法及中文卡片。`manuscripts.json` 保存来源修订的历史摘要，不能拿它证明当前文本已通过复核。材料保留不代表旧编排已采用。
- [形式篇](../../src/book/chapters/formal.md#sources)列出[阅读模型固定原件](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/README.md)的 16 份材料及使用条件。两套模型各有自己的配置，按路径核对，不重复打包或增设下载频道。
