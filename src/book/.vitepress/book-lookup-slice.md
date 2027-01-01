# 知识查阅：23.1 开放准备和开放决定的局部接入

## 目的、实体和边界

让读者从发布准备这一实践或项目经理、发布阶段、协调开放评议活动，定位同一份已接收的正文解释。固定公开信源中两件不同 Outcome（实际结果）分别为：

- 来源族 `github:aws-samples/sample-claude-code-agents-for-product-teams`，`Outcome`，`phases/7-launch/outcomes/go-no-go-decision-package.md`：开放判断准备已充分，项目经理主责、发布阶段，协调开放评议并核准备情况，实践 P19。材料文件可以是相关 Artifact（工件），不是另一个同名 Outcome；省独立材料包须实际适用加速条件、职责相关的产品和技术负责人已直接商议是否开放、确切依据足以判断。
- 同来源族、`Outcome`，`phases/7-launch/outcomes/go-no-go-decision.md`：是否开放的决定，产品负责人主责、发布阶段，评议是否开放，实践 P19、P26、P29。准备充分不等于决定开放；决定暂缓、附条件或准许各有实际范围。

知识对象的稳定键是来源族、对象类型、来源规范路径（三者按固定分隔符构成），不是源行号、标题、当前源版、实践编号或正文地址。独立源版必须为确切所用公开修订 `55797ac5ec31797af12d50e199377c4d7e00d060`，与对象身份分离。两件可以都指向同一章同一节，但不能互相替代。本文件只定义受权已接受的第23章第1节两知识对象闭合切片；不定义全书知识清单、专业许可、实际发布、真实UI或检索索引。

## 受控输入与消费

`createBookLookupSlice({resolveAccess,readExpected,readObserved,clock})` 是显式可信项目宿主组成入口，未装真实上游或自动取源能力。它返回异步 `lookup(request)`。真实宿主独立取得当前合法权限与已受局部专业依据、明确固定局部版本、实际固定公开来源原件与已接收章节原字；声明结构、任意 JavaScript 函数、摘要或本工具结果均不创设业务或公开许可。调用者不能传访问许可、回调、任意文件/URL/query或源码给普通请求；工具不自动访问GitHub/Wiki/文件。如下接口中的源码读取仅由明确获权的宿主在具体目标上进行。

- `request={actorId,bookId,scopeVersion,scope:'CHAPTER_23_1_LAUNCH_DECISIONS',purpose:'read-accepted-knowledge-slice',sourceRevision,query}`，非空实际身份与固定局部版本。scopeVersion 是已接收局部稿版本，不能冒充整书版本/接受。query 为 `{kind:'object',objectKey}`（由公开稳定身份组成，直接取用无来路）；`{kind:'practice',practice,objectKey?}`（如 P19）；`{kind:'role-stage',role,stage,activity?,objectKey?}`（如 Project Manager、Launch、coordinate-launch-review）；`{kind:'term',name}`（精确术语，不能充当唯一权威身份）。仅显式一个 objectKey 可在多候选中选定。文本只是实际查询条件，不进行文件读取或模糊匹配。直接对象/词查询不虚构来路；实践/职业返回的是本次查询标签，不是已发生页面跳转、焦点或history事件。
- 三种带 objectKey 的查询必须在任何授权/预期/观察回调前统一检查准确三段 `family|type|canonicalPath`：family 是稳定标识符（ASCII 以字母开头，可含字母、数字、点、下划线、短划线，或这种命名空间加冒号和非空斜杠分段标识）；type 是以 ASCII 字母开头的类型标识符；canonicalPath 是不可推导或归一化的非空相对斜杠分段路径，每段不得为空、前后空白、点段或双点段，拒绝反斜杠、冒号、问号、井号、百分号。各段不是文件读取参数。无结构或不合法键（包括 `garbage`）为 UNKNOWN，零回调，不是 No-match；合法但不同类型或不在局部集合的键，仅在真完整观察后可能 NO_MATCH_IN_SCOPE，不以键类型或词法给权限。
- `resolveAccess({request,phase})` 由受信常规宿主在 BEFORE_EXPECTED / BEFORE_OBSERVED / AFTER_OBSERVED 实际复核。输出 `{actorId,bookId,scopeVersion,scope,purpose,sourceRevision,validFrom,validUntil,authority:{sourceRef,sourceVersion,permissionRef,state:'AUTHORIZED_EXACT_READ'},observation:{sourceRef,sourceVersion,permissionRef,state:'AUTHORIZED_EXACT_READ'}}`。两真实来源身份/独立授权不同、共同固定请求范围和合法时效必须成立。首次有一件权限未证，目标readExpected/readObserved均0；合法先取得独立预期后若观察许可漂移，停止未调用的观察，保已经合法取得事实。执行后变化不发布结果，不把已发生读取说成0。工具不能独立认证外部真实身份、权限或当前采用；这些端口必须实际有权、安全。访问许可不代表公开发布许可。
- `readExpected({request,sourceRef,sourceVersion})` 返回独立已受局部预期；`readObserved({request,sourceRef,sourceVersion})` 返回独立实际观察与确定读入原件。两者分别严格含 `{bookId,scopeVersion,scope,sourceRevision,sourceRef,sourceVersion,state,records,chapter}`；预期 state=`ACCEPTED_COMPLETE_SLICE`，观察 state=`COMPLETE_LOCAL_OBSERVATION`；每个 records 的对象严格为 `{key,family,type,canonicalPath,name,primaryRole,stage,activity,practices,byteSize,sha256}`，实际两件精确集合、不同稳定键、名称所指及范围，公开固定来源 byteSize/SHA-256 由真正独立来源预期和实际观察分别证（不得从待检观察重建预期）。来源 byteSize、SHA 单独绑定固定修订；两件同名、错规范路径/类型/版、重复、只取一件或虚造材料键均为 UNKNOWN，不输出局部负结论。
- expected.chapter=`{path,byteSize,sha256,title,headingId,firstLine,lastLine}`，必须是该局部范围独立已受章节原字及明确真实小节目标；观察 chapter=`{path,bytes}`，observed 额外 `sources:[{key,sourceRevision,bytes}]`，bytes 是确切已取 Uint8Array/Buffer 原字，不读取任意路径。实际计算公开原件与章节字节摘要并逐项同独立预期；只用锁定 VitePress 2.0.0-alpha.21 的真实 createMarkdownRenderer parse、禁 include/snippet/HTML/attrs、无缓存/制造/站点，证章节固定路径的单一 H2 “23.1 什么证据足以作决定”、实际标题 anchor、真实小节范围与全部生成标题ID唯一。其他同名标题、错锚/版本、内容缺/非法UTF8或截断均非完整；不把业务行号当地址，链接用实生成 anchor。
  标题唯一性在实际解析出的全部 H1–H6 标题间检查；同标题只出现一次且为 H2 才满足目标，不能只筛 H2 或依靠 renderer 对同名标题生成不同后缀 ID。不同层级同标题、仅有 H3 等均 UNKNOWN。

## 输出和必要反证

FOUND 明确 `scope,scopeVersion,object{key,family,type,canonicalPath,sourceRevision,name,primaryRole,stage,activity,practices},target{path,title,headingId,firstLine,lastLine,href},via`；via 为 null（无来路）或真实本次查询标签（practice/role-stage）。两个真实同节目标、分别对象和来路；P19 不选具体对象 -> AMBIGUOUS 两个候选，禁止默认覆盖一个。NO_MATCH_IN_SCOPE 仅上述完整且合法当前两对象切片实际验证成功、具体条件确实无匹配时成立；不是全书无匹配。缺任意前提/不完整/冲突、受权未证/失效、源版/书版/锚异物 -> UNKNOWN，输出安全原因不回显内部私证和原文，`authorizationVerifiedByTool:false`、`historyCreated:false`。实际入口无真实 UI/站点、未安装现实业务 provider；已固定的另一回程机制将来由真实用户点击和实际浏览器历史 occurrence 另验证，不从 query 倒推来路。真实 whole-book 导航与索引、完整查阅、真实读者操作及发布仍另须有权接受与真实验证。

`node --test test/book-lookup-slice.test.mjs`：合法合成固定原字、两个不同Outcome同目标、角色/P19选择、P19不选两候选、直接无来路、真实局部No-match、真实不完整非0、错canonical/name/type/revision/书版本/重复及错真实heading，以及独立access拒/过期/漂移的实际回调次数。另在合法当前具名运行中从正式独立来源取得本批真实固定局部输入，实际 locked parser 核真实章节锚和关系，原证分离，不把作者合成自验当完整正式产品验收。

锁版框架的 Markdown renderer 实际为进程 singleton。此入口仅在专用只读 Node 消费过程中，以实际初始化回调证明是本模块的新 renderer 且选项确切关闭危险解释；同进程已被其它作业初始化的 renderer 未证，不静默复用或销毁真实站点 renderer，返 UNKNOWN。局部负结论不透传任意未知查询的私域文字；标签仅公开已知路径标签。
