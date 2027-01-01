# 阅读软件：正式选稿与接入

目标是把“已经独立接收的同版完整书稿”和“实际交给 VitePress 的书稿、公开资源”绑定起来，不能把目录、单篇收稿、导航项或一次工具调用当作正式权威。开发初期默认配置仍拒绝启动。此规格不是接收决定、实际产品发布授权或完整站点验收。

## 入口与真实权源

受信项目宿主（尚未安装实际业务权源适配器）从有权来源分别获得以下记录，并拥有当前真实合法 A 运行、受控写入及资产用途权限后，调用 `createBookSourceSelector({ resolveAuthority, runContext })`。它返回独立的异步选择函数。调用方仅可提出 `{bookId,bookVersion,purpose:'prepare-accepted-book-source'}`。宿主必须实际求得同一固定版本、整体范围及当前有效时段的四份记录；任意调用者 JSON、布尔、角色、导航或路径声明均不构成授权。本函数只检查明确安装的受信 port 返回的记录，不具备自行验证现实业务许可、对任意 JavaScript 的安全隔离或正式采用的能力。

四个记录的共同字段均为 `bookId, bookVersion, scope:'whole-book', sourceRef, sourceVersion, decisionRef, validFrom, validUntil, state, items`；身份、有效 ISO UTC 时点，实际可核的决议引用分别独立。这些引用只由受权宿主消费，不输出到公开配置。状态和 item 的必要字段：

- `expected.state='COMPLETE_REQUIRED_SET'`，`items:{id,path,kind}[]`：独立固定的完整必要成果清单，不是通过当前目录猜出。
- `accepted.state='ACCEPTED_COMPLETE'`，`items:{id,path,kind,sourceVersion,bytes,sha256,acceptanceRef}[]`：同版已独立接收的逐源原字节身份。局部接收不能冒整页、整章或整体。
- `access.state='AUTHORIZED_EXACT_SOURCE_READ'`，`items:{id,path,kind,sourceVersion,sha256,permissionRef}[]`：当前具名主体实际合法读取当前具名运行内对应固定源的独立许可。未证、异人、异工作/运行/用途、错源或撤回，停止在 A 目录/文件访问前；不得因公开用途、同摘要或目录实际存在补授。
- `publication.state='AUTHORIZED_PUBLIC_SOURCE_USE'`，`items:{id,path,kind,sourceVersion,sha256,permissionRef}[]`：同一原字节具体公开使用许可，读取权不等展示/公开权。仅启动当前明确作用，不能作为实际发布许可。

路径是区分大小写的普通相对路径，小写字母数字连字符、目录斜杠、单个文件扩展名，不允许歧义、遍历、动态路由、隐藏目录。kind 为 home(index.md)、reading、lookup、changelog(changelog.md)、public-asset(public/ 下显式图片类型)，首页、更新页、阅读、查阅和 public/mark.svg 均必要。没有正式数量硬编码，真实独立清单决定具体篇目及其余资源。读取与公开用途记录另须精确绑定当前受信实际 `actor,workId,runId,purpose`（从实际运行上下文与本次请求得出），两种许可引用不能互代；四清单须精确一一匹配，重复或异物明确拒绝，完整/授权/时效未证 UNKNOWN。

## 物理投影与内建发现

真实宿主只可将该批已受权固定数据用实际 A 守卫建立在它自己当前具名 run 的单一 `source-projection` 子目录；本模块只验证，不复制真实源、不自动搜索、不给 A 或业务授权。精确树包含同清单全部且仅这些文件与必要父目录，含 public 静态资产；目录数量和叶字节受限（最多 512 个文件，每个 16 MiB，总计 128 MiB）。先核 A 真实当前绑定，逐父目录及叶实际 Windows 重解析标志、非零稳定物理身份、普通单链接文件、前后实际目录名；发现未知多余名称即拒，不打开或散列它。逐文件真实打开句柄、字节数、SHA/身份前后核；读取窗口实际时点到期前停止相依访问，独立真实权源再取得并核稳定。窗口内未被宿主发现的撤权、同权限外部并发与跨调用竞态不是本工具可独立防止的；发现失效保已发生事实。失效停止相依动作，不把曾真实发生的读取说成零。此为协作式受控入口前后查证，不保证同权限任意原生文件操作或跨调用原子性。

READY 仅生成本进程不可由 JSON 伪造的句柄，表示该次技术选择已观测；`authorizationVerifiedByTool:false` 永远明确。UNKNOWN/REJECTED 的 reason 为安全枚举，不含原文、私证或未知路径。完整技术选择也不等现实制造或发布；修改/失权须重新核，不可沿用过期句柄。

`configureBook(env, sidebar, lookup, selection)` 为异步项目组合入口，先重验真实句柄和同一物理源，阅读与查阅导航必须分别精确对应该清单；首页、更新页不因缺导航而遗失。实际锁定框架的 `resolvePages` 会扫描 srcDir 的 Markdown，动态 routes 文件可被加载；静态 publicDir 会递归复制。因此 srcDir 指定真实闭合投影，srcExclude 使用各级精确允许名单补集及明确排除 public、动态/额外配置等，关闭 additionalConfig 自动发现，publicDir 指定投影中精确合法 public；不能用“不索引/不导航”代排除。未来实际构建输出/cache 指定本次 A run 内，且必须另有真实制造许可。固定配置默认 export 仍抛错，未恢复开发服务、预览、构建或产品入口；当前候选仅定义 build 配置接线和构建前复核，不能将该候选用于真实站点。后续真实开发服务及浏览验证另按实际范围实现。

第一接入支持纯静态 Markdown，禁原文嵌入 Vue/HTML、任意 frontmatter、外部文件 include/snippet、任意代码 fence 指令和 attr 解释；文字、普通 Markdown、合法 fenced 示例及受控案例容器/既有图示仍可用，实际需要其他语法时独立定义与检验，不静默执行。渲染 token 中链接本地路径必须解析到实际同版允许页面或公开资源；禁止路径逃逸、模糊编码/外部图片；HTTPS 外部公开出处只作导航，不加载为图像。资产内容专业/安全与展示质量需另审。原生检索仍使用同一清单中阅读/查阅页。不是对任意恶意宿主、资产内容、动态原生 I/O 或 OS 的硬控制。

## 验证与限制

合法 A run 的独立虚构 fixture 通过 `BOOK_SOURCE_TEST_CONTEXT` 明确提供真实当前运行上下文，Node `--test test/book-source-selection.test.mjs` 才执行。此 fixture 非正式书稿、不提供真实 authority port、不构建或启动浏览站。缺前件直接非零不静默 skip。验证缺失完整权源时的默认拒绝、无/旧/局部/不同物/重复及未获展示决议、精确物理树/字节/范围、实际 native VitePress discovery 和实际 Markdown token、未许可公开资源和未知邻近文件、权源及后续物理漂移；真实输出 HTML、页面数据、实际产物资源、检索与直接访问仍须在完整被受理同版书稿及另有制造许可后由不同作者实际独立核，不以纯合成绿冒成品验收。
