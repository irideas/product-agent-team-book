# 局部知识查阅阅读器

## 目的、对象及边界

让读者实际选择实践或职业阶段，查阅第23章第1节已经明确的两个不同成果（Outcome），并阅读其同一真实目标小节。复用 [局部知识查阅数据契约](../book-lookup-slice.md)，不建立整个知识索引，不改内容、关系、许可或导航目录。P19 未指定对象时必须提示两个候选；两个对象的来源稳定键不同，即使目标小节相同仍分别显示。直接查阅没有虚构来路。

## 使用与连接

- 浏览器仅引入同目录的 `BookLookupReader.mjs`（Vue 3.5.48 的真实 render 函数）、`book-lookup-reader-model.mjs` 及样式 `book-lookup-reader.css`。复用真实 theme 的配色、焦点样式和普通链接；容器 `vp-raw` 避免被现有正文 citation-history 适配器误识别为有受检正文来路的引用。仅普通目标链接，不制造专业回程、实际 history occurrence 或焦点恢复。
- 可信宿主先真实确定当前、合法而且可在本次受众呈现的局部版本；公开版本标识为 `chapter-23@<40位小写Git提交标识>`，是已接收的具体章版本而非全书版本。实际令牌或私域源身份不得作为公开版本。真实外层权限/当前效力仍须独立确定。必须先由可信 Node 宿主独立执行 `prepareDescriptor(scopeVersion)`：经 C01 完整固定独立预期、实际章节原字、真实 Markdown 解析及当前呈现许可验证，返回公开 `{scope,scopeVersion,target:{path,title,headingId,firstLine,lastLine,href}}`，未证则 null。该操作发生在安装组件和具体读者查询之前；不使用当前查询响应中的自洽锚作为独立依据。创建 `createLookupReaderModel({descriptor,lookup})`，lookup 是本次合法宿主明确安装的窄传输调用；传给 Vue `h(BookLookupReader,{model})`。切换实际局部版本须独立准备新 descriptor 并调用 `model.setDescriptor(newDescriptor)`；无可信当前描述则传 null，仅有版本字符串不能显示。浏览器不引入 Node 查阅模块。
- Node 合法宿主使用 `createLookupReaderData({resolveCurrentScope,resolveAccess,readExpected,readObserved,clock})`（上级目录），获得 `{prepareDescriptor,lookup}` 两个明确操作。其中后面三个端口及实际时钟沿用既有 C01；前者真实从可信宿主取 `{actorId,bookId,scopeVersion,scope,sourceRevision,presentation:{state:'AUTHORIZED_BOUNDED_READER_PROJECTION',permissionRef,validFrom,validUntil}}`。presentation 是独立当前具体受众呈现权的真实上游证，非仅源读取权或浏览器自填；从受权可信组成根获得。当前实现未安装真实持久权限/传输服务。每次准备及查询前后实际重取同有效上下文，不满足时不发结果；UTC 时间必须为真实合法日期和时间、含 Z 的秒或1–3位小数格式，不能用 Date.parse 归一化非法日期；许可半开 `[validFrom,validUntil)`，起点等于时钟可用，终点相等不可用，前置未证的 C01 访问/预期/观察调用为零。访问及实际固定源观察由原C01严判。本工具自身不授权限或主张公开发布。
- 浏览器与 Node 之间只传 `{requestId,scopeVersion,query}`（query 为原 C01 的显式种类/字段），不传任意路径、对象内容、授权、角色凭证或源引用。响应精确 `{requestId,scopeVersion,scope,status,items,via}`。items[]仅显式公开业务字段 `{objectKey,name,type,primaryRole,stage,activity,practices,sourceRevision,target:{path,title,headingId,firstLine,lastLine,href}}`，via 为 null 或 `{kind,label}`；不透传原书稿、公私证据、permissionRef、sourceRef、actorId、Node操作原因、哈希证件或原来的整对象。[唯一纯公共模型](../book-lookup-public.mjs) 从原C01唯一专业关系、稳定键语法、来源固定修订、选择条件、实际路径标签抽取，C01与浏览器共同使用，不复制另一套规则或手抄锚。目标链接仅在实际 C01 验证真实小节成功且与独立当前 descriptor 精确一致时产生；对当前 query 从该模型派生实际应有的对象、状态及标签，逐字段绑定响应和目标，错误角色/对象/修订/名字/标签或自洽假锚均 UNKNOWN。显示只用派生的公共模型及独立描述的值，不直接渲染响应中任意合法字符串。该对照是消费正确性，不是客户端授予权限或硬拦任意宿主泄露。
- 对于实际有效完整局部，FOUND 显示身份及真实目标；AMBIGUOUS 显示两个独立候选、只允许显式选择后实际新查阅；NO_MATCH_IN_SCOPE 显示已验证的两个对象中无匹配，并明确不是全书无结果；UNKNOWN 不显示候选链接或查阅路径，和“范围已证且无匹配”不同。等待及初始状态另有可理解提示。失效/越界/连接不明的响应丢弃，不输出真实私证。每次请求本地单调身份，响应必须绑定该次身份、当前独立描述及当前查询的正确公开专业答案；新的请求/版本变化立即清除旧数据，迟到成功也不能覆盖。真实可键盘使用的原生按钮、输入、目标链接和状态公告，不主动抢焦点；实际浏览器键盘/辅助技术、移动布局及焦点/回程仍需真实独立验证。
- 例（虚构版本，仅形状）：`{requestId:1,scopeVersion:'chapter-23@0123456789012345678901234567890123456789',query:{kind:'practice',practice:'P19'}}`。真实同一限定快照有两个对象，AMBIGUOUS；显式选择后以同一实践及实际返回 objectKey 重新请求，不将前次选项冒正式授权。不将版本词法格式或工具绿当真实当前资格。

## 验证及仅局部预览

`node --test test/book-lookup-reader.test.mjs` 使用实际锁定 Vue SSR 和现 C01 真实 Markdown 路径；验证四状态、双对象、真实结构绑定/零私证输出、状态竞态和同版本新请求、源不明的正常保守行为。另以实际获准的固定章节字节、独立固定公开来源及当次真实外层授权在 Node 内存进行局部 SSR；保真实执行及输出事实，不把 SSR 冒称浏览器验收。

现有真实主题 Layout 的查阅链接和整书选稿门保持，不启原 `dev/build/preview`；尚无实际已接收完整新书或正式查阅路由。未来另有明确许可时，可在唯一合法当期 A run 实际创建最薄预览入口，使用既有 Vite 8.4.6 单组件客户端 bundle（不调用 VitePress 或书站配置，`write:false`、`publicDir:false`、禁额外发现），只把本组件/model/style/Vue 及内存客户端入口交 bundler。宿主只在本机批准端口 47117 的 127.0.0.1 精确 HTTP 路由提供固定预览 HTML、已知公共静态资源及单一 JSON 查阅端口；不开放工作目录、任意文件、默认 Vite dev /@fs、私有证件或书稿原字。真实合法预览作用、当前投影、当前端口和资源进退另须授权及复核；目标真实书页未获完整制作资格时不伪造目标页，局部链接存在不等于真实阅读导航已验。另验真正浏览器操作后再记录可达效果；此规格本身不是实际预览或正式产品发布。
