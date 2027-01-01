# 正式引用交件与受理：单块受控技术规格

## 1. 目的、对象、边界

有权取用的现行权威、已经固定的候选原件、已声明的必要引用关系、该候选的独立评价和有权接收决定，以及真实发生的 Wiki 写入，是不同对象和事实。本能力只连接其中一个明确行为：在既有受权 Pages 正式入口，将一个实际独立的普通 Markdown 引用块换成与同一固定候选及当期作用严格绑定的引用表示；在写前使用现有[权威关系诊断](authority-reference.md)，写后取得同一真实对象及独立作用证。解决“检查 A 却写 B”“过往受检版本冒当前”“只凭成功回执宣布受理”“不明效果后重放”等错误。

这里的“受理”是该明确引用块的技术交件作用，不是对专业成果的评价、权威采用决定、工作整体接受、关项或后继放行。候选文档的 schema_version=2.0、status=draft/stable、摘要、同文字、机械诊断 0、页面编辑能力均不产生这些权能。独立适任专业评价和有权具体决定由真实外部权威提供。只使用已经生效的当前权威，不创建或改写权威决定。真实适用和授权由产品现行规范的正式唯一入口及具体决定提供，非本文件授权。

范围是一个已知普通 Markdown 块、主文档 content stream、一个确定性非空单段引用表示。真实作用必须独立于其他块、页面位置、整页或跨块唯一性；若仍需其他块的状态、实际插入位置、顺序、跨块关系完整性或整页唯一性，不能把单块哈希或页序列冒充分守卫。首切不支持这种受影响操作；UNKNOWN，不写。

不新建页、插入/追加块、拆并块、删除块、移动块、发评论、改标题或元数据、不读写 scratch、不上传/删除附件、不修改共享权限，不操作其他文种、任意 Wiki、实际工作项或 GitHub。普通草拟、合法历史查阅或其他独立行为不经本能力；合法历史可按既有独立诊断处理，但不使用此现行受理入口。无当前真实目标与许可，不探查可能对象、访问未知引用内容或其元信息。

本规格定义拟由可信宿主组合的可执行接口；它不声称已有本能力的实现、原生 Pages 写端口、平台全域强制或真实业务采用。已有通用包及[配置/诊断](toolkit.md)接口不变。

## 2. 数据契约

以下为 JSON 可严格构造的领域对象。记录列明的键必须全部出现（明确可省的键例外），不能追加任意属性、可执行函数、表达式、query、path 或通用 URL 取用能力。空/未证使用下述明确 null/UNKNOWN，不猜默认。受权宿主的函数只能从静态 composition root 安装，不由调用请求注入。

术语：

- Token：非空稳定身份字符串，ASCII 字母数字起始，后续可含 ASCII 字母数字和 `_.:@/-`，最多 256 字符。它是身份不是许可。Hash：小写十六进制 64 位 SHA-256（仅当字段明确说 SHA-256）；Bytes：非负安全整数实际 UTF-8 原始字节数。Seq：非负安全整数。Instant：真实 UTC ISO 毫秒时间。
- PageId、BlockId、NativeHash、Reference：平台已实际返回的原值（非空有界字符串，无控制字符）。PageId 与 BlockId 为 opaque 身份，NativeHash 是平台编辑守卫，不假定为本地内容 SHA；Reference 为真实原件已授权的原生引用字符串。不得 trim、规范化、按手写 ID/URL 重组、自动解引用或借 parent ID 当目标。EvidenceRef 是同类已真实取得并合法保留的独立事实/证据定位，允许有真实锚（如 #），不是公开显示许可；普通 Token 与证定位类型分立。原件实际取回输入只允许宿主确证的原生引用载体；此次不允许外部网络/任意本地路径。
- B 是精确完整 Request 的按值绑定（结构化规范等值，不更换身份、值或原始候选字节）。R={work,contract,scope,purpose} 是该实际行为的作用域；不得从 C/D/F 等其他工具的状态推导。业务 scope 并不是配置中的 scopeId。

### 2.1 请求和固定身份

```ts
type CurrentPurpose = 'before-formal-handoff' | 'before-formal-authority-use'
type SourceRef = {pageId: PageId, reference: Reference}
type FixedCandidate = {sourceRef: SourceRef, version: Token, bytes: Bytes, sha256: Hash}
type Target = {pageId: PageId, streamKind: 'content', blockId: BlockId,
               expectedHash: NativeHash, throughSequence: Seq | null}
type Request = {requestId: Token, actor: Token, work: Token, contract: Token,
                scope: Token, purpose: CurrentPurpose,
                candidate: FixedCandidate, target: Target}
```

candidate.version 是实际独立确认的固定候选版本身份，非文件名、更新时间、摘要的自动替代。候选 bytes/sha256 为完整原字节，不能把文本提取、预览、重排 JSON 字符串、压缩或 Base64 表示当原件。target.expectedHash、throughSequence 来自同一实际被授权目标 read；null 只表示该次真实响应不返回通过序列，不得填 metadata.current_sequence 或猜测。调用者携带的 B 仅请求绑定，可信宿主必须真实核其 actor、Work、合同版、作用、此固定候选及对应单块真实职责和行动授权。

独立宿主在受检入口安装本次静态已获权的 source routes：
`{work,contract,scope,expectedSource:SourceRef,authoritySource:SourceRef,decisionSource:SourceRef,displaySource:SourceRef,observerRoute:Token,resultStoreRoute:Token}`。
这不是请求的字段。各独立 source/ref 必须真实已知；expected 的来源、形成依据及真实独立专业责任不得来自受检 candidate 自身（不同文件名而同一物或由候选反填也不独立）。路由仅在实际允许的 B 范围存在、失效/变更须重取。没有独立性或真实现权就保护当前受影响的正式行为。

### 2.2 访问、作用与许可分立

```ts
type AccessResource =
  | {kind: 'expected'|'authority'|'decision'|'display-source'|'candidate', sourceRef: SourceRef}
  | {kind: 'target', pageId:PageId, streamKind:'content', blockId:BlockId}
  | {kind: 'display'|'write', pageId:PageId, streamKind:'content', blockId:BlockId,
     candidate:FixedCandidate, markdownSha256:Hash, audience:Token}
  | {kind:'observer', pageId:PageId, streamKind:'content', blockId:BlockId, route:Token}
  | {kind:'control-evidence', route:Token, requestDigest:Hash, recordId:Token|null}
type AccessAction = 'read-bound-source'|'read-bound-block'|
                    'present-fixed-reference'|'replace-bound-reference-block'|'observe-bound-effect'|
                    'record-control-result'|'read-control-result'
type AccessQuery = {binding:Request, resource:AccessResource, action:AccessAction}
type AccessReceipt = {binding:Request, resource:AccessResource, action:AccessAction,
  verdict:'ALLOW'|'DENY'|'UNKNOWN', permissionSource:EvidenceRef|null,
  permission:Token|null, revision:Token|null, receipt:EvidenceRef|null,
  validFrom:Instant|null, validUntil:Instant|null,
  capability:'exact-source'|'exact-block-with-authorized-envelope'|
             'display-only'|'single-guarded-block-replacement'|'authorized-effect-observation'|
             'authorized-control-evidence'|null}
```

resolveAccess(AccessQuery) 由可信组成调用实际独立权源，读/局部展示/写/观察各自判许可。kind/action/capability 必须按上述对应实际能力，不能以任意一个 ALLOW、技术权限、账号、岗位或 CLI 结果代替另一作用。ALLOW 需要全部真实许可身份、版本、收据及有效闭开时间区间，实际 B、resource、action 和真实主体精确一致。实际权源和访问方式的有效证由宿主承担，程序仅作绑定及一致性核验；未知、冲突、缺失、不适用、过期、内容能力未经证明停止相依调用。DENY 是已明确的拒绝，UNKNOWN 是未证，并非反推对象不存在或不合格。

读每个 source/target/observer **之前及之后** 分别真实解析具体资源读权（同实际许可版本/有效期）；前件不成立则该目标 adapter 调用数为 0。后验权源变化保护已发生的访问事实、不给内容结果或后继授权。原件服务在读取前还须独立确认响应实际覆盖获权范围：Pages 的块选择可能同时返回指导/指令块，read_page_changes 可能有跨目标 markdown_diff。未知这些附带内容能否合法读时，不调用相应目标通道，不事后过滤假称首次合法。正常可独立受权的安全元查询与受限内容取用分开。

展示许可绑定由已证明的确定性 Markdown 摘要及实际目的 Page/stream/block、候选固定身份形成；此项不是读取候选/目标或专业评价许可。目标写许可精确绑定最终同一内容摘要及原守卫 B，写入前重核，写后再次核；即使之后撤权，也保真实可能已发生的效果而不重放。在实际合法执行窗口中，独立当前权威、对应决定/资格、实际 Expected 的 scope/完整适用、Display 来源及合法投影、候选固定身份与每项相应许可均须有真实稳定证；目标原 hash/序列按实际写守卫确认，不能把有意替换后的 hash 当权源漂移。不得只从前后恰同的快照反推中间没有撤权/换版。执行窗口契约见 3.1；这一组事实与独立实际作用及是否许可结果展示分立。

### 2.3 合法来源和专业决定

readExpected/readCandidate 的可信宿主响应采用统一原件表示：
```ts
type SourceBytes = {binding:Request, sourceRef:SourceRef, version:Token,
  byteSize:Bytes, sha256:Hash, contentBase64:string,
  representation:'source', complete:true, observedAt:Instant,
  acquisitionReceipt:EvidenceRef, sourceProof:EvidenceRef}
type ExpectedSource = SourceBytes & {basis:EvidenceRef, formedBy:Token, independentEvidence:EvidenceRef,
  coverageEvidence:EvidenceRef, authorityKey:Token, scope:Token, purpose:CurrentPurpose,
  effectiveFrom:Instant, effectiveUntil:Instant|null}
type CandidateSource = SourceBytes & {producer:Token, fixedIdentityEvidence:EvidenceRef, coverageEvidence:EvidenceRef}
type AuthorityObservation = {binding:Request, sourceRef:SourceRef, version:Token,
  authorityKey:Token, authorityUse:'current', scope:Token, effectiveFrom:Instant,
  effectiveUntil:Instant|null, decisionRef:EvidenceRef, authorityEvidence:EvidenceRef,
  complete:true, observedAt:Instant}
type DecisionObservation = {binding:Request, sourceRef:SourceRef, version:Token,
  decisionId:Token, decider:Token, evaluator:Token,
  evaluationRef:EvidenceRef, evaluationAuthorityEvidence:EvidenceRef, evidenceAccessProof:EvidenceRef,
  decisionAuthorityEvidence:EvidenceRef, decision:'ACCEPT_REFERENCE_HANDOFF'|'REFUSE'|'UNKNOWN',
  evaluatedCandidate:FixedCandidate, acceptedTarget:Target, authorityKey:Token,
  scope:Token, purpose:CurrentPurpose, actualIndependentEvaluationEvidence:EvidenceRef,
  independentBlockScopeEvidence:EvidenceRef, dependency:'independent-reference-block'|'cross-block-or-unknown',
  effectiveFrom:Instant, effectiveUntil:Instant|null, observedAt:Instant}
```

这些是本能力的归一化可信记录，不把字段自身当真实关系证。sourceRef 必须从同一有效原生入口独立取得。readExpected 的 sourceRef 固定取自实际 expected route，与 candidate source 及其实际固定对象独立；expectation 的 basis、coverage、实际独立证归真实专业形成者；formedBy 与实际 candidate.producer 的真实身份独立且不相同，事实无法支持时不消费为独立预期。同一身份不同别名仍不独立。候选原件可由可信宿主按实际合法 `read_page_reference({page_id,reference})` 读；仅原件 text_representation=source、byte_size 与 sha256 可实逆为全部 UTF-8 原字（逐实际合法连续游标到 null），不把 extracted、截断、元数据或引用描述冒原件。宿主返回 canonical Base64 字符串，严格逆字节验证：Base64 解码再编码同字串、byteSize 和 SHA 全同，UTF-8 无 BOM，严格 JSON 重复解码键/不安全结构及大小界限按既有[严格解析](toolkit.md)（16 MiB 输入上限，合成信封也同该上限；宿主/平台更低限从低）。候选返回的 version/sourceRef/byteSize/sha256 要同 Request 固定身份、独立证相一致；不允许把另外一个同字/同 SHA 对象冒作同物。

currentAuthority 先后取得真正独立现权，authorityKey 和真实源/版/适用作用/有效时点/决定证据必须稳定、当前、同 B。独立 expected 的 authorityKey/scope/purpose、有效时段及真实完整适用证来自该独立源，已真实绑定同候选固定 identity 和声明完整范围；不能把 currentAuthority 的值倒填 expected 来美化差异。Display 的独立来源/固定版本/实际现权及展示作用有效时段也按其真实原证确定。readDecision 的真实具体结果、独立专业评价权、实际合法证取得和充分性、评价者身份与实际独立性（evaluator 与真实 candidate.producer 不同，不能仅靠字符串证明）、有权对应接收决定、结果/ContractVersion/实际作用与目标块都必须真正成立。已知拒绝（或起始不适用）不写；未能独立证明 acceptance/实际权限/依赖为 UNKNOWN；不以 evaluator 字段、approved 字样或 decider 自填替代。决定的时间/作用须覆盖真实本次写入，前后独立权源未变。实际只对单块独立引用受理；dependency=cross-block-or-unknown、证据缺失或依赖其他对象的适用前提不全，不写，即使原生有序列。这不等产品/Work 整体 acceptance。

### 2.4 真实目标块和同一写表示

可信 readTarget(B,受权读记录) 仅通过实际获权固定目标 Page/stream/block 的 editing read 投影：
```ts
type TargetObservation = {binding:Request, pageId:PageId, streamKind:'content',
  blockId:BlockId, kind:'markdown', hash:NativeHash, markdown:string,
  throughSequence:Seq|null, selectionComplete:true, completeBlock:true,
  blockIndex:Seq|null, pageBlockCount:Seq|null,
  previousBlockId:BlockId|null, nextBlockId:BlockId|null,
  neighborCoverage:'authorized-observed'|'not-required',
  metadataProof:EvidenceRef|null, observedAt:Instant}
type DisplayObservation = {binding:Request, sourceRef:SourceRef, sourceVersion:Token, authorityKey:Token,
  candidate:FixedCandidate, targetPageId:PageId, streamKind:'content', blockId:BlockId, audience:Token,
  permissionAudience:Token, purpose:'present-fixed-reference',
  routeKind:'confirmed-existing-attachment'|'confirmed-fixed-page-anchor',
  reference:Reference, version:Token, sha256:Hash, scope:Token,
  trigger:CurrentPurpose, fixedRepresentationEvidence:EvidenceRef,
  displayEvidence:EvidenceRef, effectiveFrom:Instant, effectiveUntil:Instant|null, observedAt:Instant}
```

TargetObservation 的 pageId、streamKind、blockId、kind、hash、完整 markdown 必须来自同一实际原生 `read_page({page_id:p...,stream_kind:'content',block_ids:[已知块ID]})` 的成功 editing selection，使用真实 p.content.page_id、p.metadata.stream_kind（平台省字段时只能采用已证实际 content 语义）、content.blocks 中完整一个 b.id/b.kind/b.hash/b.markdown，selectionComplete 对该目标确证。不得使用 excerpts 的未完整窗口或搜索命中代目标身份，不因页面的 metadata.parent.page_id 另写父。throughSequence 只来自同次 content.through_sequence（若真实返回必须合法；没有则 null，0 为真实可用），不能使用 metadata.current_sequence、checkpoint_id、邻接位置或时间戳冒充。块的实际 blockIndex/pageBlockCount 来自合法 selection 可见的当前真实位置；在 neighborCoverage 未授权/不需要时这些及邻接保持 null 或实际已合法获权位置，不探读旁块。metadataProof 如实际合法已确认同一可比元数据则可用于后验保全；不作为自造原生 guard。

必须是已知合理原有引用段的完整普通 Markdown 块，经可信独立作用确认可作为同一字段替换（不得拿标题、规范正文、Agent Instructions、表、列表、空白或任意解释文字冒该独立块）。有真实独立独占/无跨块依赖证，不需为了证明“全页其他内容”去读未知块。原 hash/markdown/同源身份须从后一次合法复读确认未变；请求若给定 throughSequence 与实际第一次同源读取不符，明确冲突，停相依写。实际同一明确块独立作用，原生未返真实序列时只使用原 expected_hash 单块守卫，**不是**缺序列一律拒。若调用末次实际 read 合法返回 through_sequence，则把该真实值带给 edit_page；首次未返、末次真实返值且同一独立块身份/hash/原表示均稳定，是正常可写近邻，只采用末次该实际值。两次真实未返时省 base_sequence。不得填元数据序列、猜数或改请求冒同一次守卫；首次已证实际序列随后丢失或发生不明变化时保护，不把降级当正常。真实依赖其它块/位置/整页唯一性却缺相应原生保证，不写，即使有页序列。

同一个固定候选的写表示不能由调用者自由填写 Markdown。可信 display 来源必须实际证明：同一 B/candidate（实际由 routes.displaySource 取得且 sourceRef/实际固定 sourceVersion/当前 authorityKey 同一）、真实目的块与其全部当前受众的授权可见范围（不仅当前 actor 可读）、版本/摘要/作用、实际 reference 与固定原件同一表示的关系、用途和权限、有效性。不得把私证、许可收据、日志、未知字段或实际源内容直接回显。这里 audience/permissionAudience 是真实具名申请代表和真实目的读者范围身份，不从 caller 自填或可查询列表自动赋权。实际合法 display reference 只接受下列已经真实获权并核同一固定原件的表示：

- confirmed-existing-attachment：当前目标 Page 已确认可复用的实际 native `library-file:` 引用字面值，不新增、转移或上传任何未确认附件。可复用及受众访问必须有独立实际证，不依赖另一块继续存在；若必须依赖另一个实际块的持续附件关系，则超本独立单块范围，不写。按平台真实 reference 查证和已有的正确 Markdown 表示，不从 chat-only libfile ID 或另一页附件推导许可。
- confirmed-fixed-page-anchor：已由独立可信来源实际获得并授权展示的精确 `https://chatgpt.com/space/…` Page/固定对象定位，不从任意 caller URL 构造、请求或追踪。只允许协议中已证明同一固定原件和合法目标受众的 route；可变 Page URL 本身不能证明固定版。显示对象不是一次新的读取权。

两类引用均为已取得的实际安全字面定位；只允许 ASCII 可见字符且无空白、控制字符、引号、反引号、尖括号、圆/方括号及反斜杠（无需猜转义或将未知原字符串改成“等价”）；Page route 仅精确可信 origin 的 HTTPS 页面/锚；不接 query、可变重定向或任意表达，如有锚只用实际获权的原值。version/scope 必须为可见 Token 且真正获权、不会与业务私证身份混同；sha256 与 Request 坚定一致，purpose/trigger 用规定枚举。若这些字段不能真实公开给目标块受众，则 UNKNOWN，不写，不以省略/伪造固定版本绕开。

确定性表示生成器 `renderReference(display)` 只接受上述经可信证明的精确显示值，生成 UTF-8 严格单一非空段（一个 ASCII 空格分隔 token 部分，中文标点精确如下，无末尾换行）：

```text
正式引用：[固定原件](REFERENCE)；版本：`VERSION`；SHA-256：`SHA256`；作用域：`SCOPE`；用途：`PURPOSE`。
```

REFERENCE、VERSION、SHA256、SCOPE、PURPOSE 仅实际 display 记录的对应值逐字替换。程序不收任意新 Markdown、模板、自由字段或脚本。原块的已独立确认作用与原表示符合该单段引用文种（旧版本值可不同）；非该文种不写。两次生成及同一已验证候选必须字节一致；若真正待写 representation 与该已验证结果不等，明确拒绝，不拿同 SHA 但不同对象/作用或另一个文稿替代。writeAccess 绑定 `sha256(Buffer.from(exactNewMarkdown,'utf8'))` 与 B，写入实际字符串从该同一纯生成值直接取。已有目标若当时完整正是 exactNewMarkdown，经实际复读仍同，则技术 NO_CHANGE，零 edit，不把既存状态归为本次作用。

## 3. 可信组成及执行状态

拟提供包内 ESM `createFormalReferenceHandoff({routes,resolveAccess,ports,ledger,clock})`，返回 `handoff(request)`。routes 为 2.1 静态有权绑定，ports 是静态可信宿主的方法，不从请求或原件动态加载。必要方法：
- readExpected(B,permit)、readCandidate(B,permit)、currentAuthority(B,permit)、readDecision(B,permit)、readTarget(B,permit)：返回上节类型；每次真实由相应 source/target 独立授权。readDisplay(B,permit) 返回上节 DisplayObservation；它的前/后读许可来自 routes.displaySource 的独立获权读取（kind=display-source，action=read-bound-source，capability=exact-source）。这与最终 Markdown 已确定之后的具体当期展示/写入授权（资源含该摘要与实际 permissionAudience）分立，避免用自己生成的摘要反填先前读权；取得记录并不产生展示许可。
- runLint(B,{trigger,stdinBytes}): Promise<{binding:B,invocationId:Token,head:Token,profileIdentity:Token,inputSha256:Hash,exit:0|2|3|null,signal:string|null,processError:string|null,stdoutBase64:string,stderrBase64:string,startedAt:Instant,observedAt:Instant}>；JavaScript 内部 stdinBytes 为实际 Buffer，宿主只允许固定已采用项目入口/工程版及参数，不能接收动态执行命令。
- apply(B,permit,{attemptId,operation,preDispatchWindow,checkDispatchGate}): Promise<NativeAttemptResult>；固定 edit_page 专用适配器。checkDispatchGate 是可信组成内部闭包，不是 Request 字段、动态业务端口或授权来源：同一 B/attempt 与不可变 operation（实际 Page/stream/block、old hash、真实末次序列、同一新 Markdown）的规范摘要固定，仅可调用一次；其真实 resolveAccess 重取最后写 permit、真实 confirmWindow 核完整 DISPATCH_GATE 及实际时点，返回 `{gate,consume(actualOperation,invokeTrustedNative)}`。consume 仅一次、核实际参数完全同物、同一门未被重复/失效且真实当前写权和独立稳定证覆盖实际当前时点，成功后由闭包同步进入可信宿主静态窄运输回调（参数只为固定 operation 与最后实际 permit；实际原生进入与回执仍独立证明）。门拒/缺/重复、参数不同、权或真实稳定覆盖无法证明到消耗时点均零该受控运输，不因有效期或先前 receipt 猜其仍合法；不得再盲刷新。真实 gate 的完整 requiredFacts、实际 WindowObservation、operationSha256 与 consumedAt（未消费为 null）须绑定同 attempt 回传 NativeAttemptResult.gate。仅 wrapper 进入不构成 edit；最后门拒且确证未调用为 NOT_INVOKED；传输不明按 4.2。没有真实合法端口，实际零 edit，不从 shell 推测权能。
- observe(B,permit,{attemptId,nativeInvocationRef,before,expectedMarkdownSha256}): Promise<EffectObservation>；独立实际作用观察者另核真实已发生事件、同 Page/stream/block/revision 及本次 invocation 归因，不能从 apply 的返回值、请求内容或是否成功自己倒填观察。
- confirmWindow(B,{phase,attemptId,from,through,requiredFacts}): Promise<WindowObservation>；可信组成只在已有各具体 source/许可合法读权的范围内取独立稳定性证，按 3.1 复核。不能从调用者或本工具自己的前后字段签出稳定证明。
- prepareControlResult(B,permit,{requestDigest})、saveControlResult(B,permit,slot,record)、readControlResult(B,permit,recordId)：仅实际有权的原工作证载体（routes.resultStoreRoute）准备真实预分配位置、保全及复取同一 ControlResult；按 4.3 分别回 ControlRecordSlot、SavedControlResult、ReadControlResult。路由能力预核非具体读写授权；未到实际分配时不得造 recordId，调用前分别核具体作用。不是额外 Page 编辑、平行状态台账或任意路径。
- ledger：可信组成内最薄进程级独占/事件接口。reserve({requestId,requestDigest,targetKey}) 同步在首次 await 前独占取得或拒；targetKey 为结构化实际 PageId/stream/BlockId 三元组。返回严格 `{state:'RESERVED'|'IN_FLIGHT'|'HELD'|'REPLAY'|'CONFLICT',reservationId:Token|null,priorRecordId:Token|null,priorReceiptRef:null}`，RESERVED 才有真实独占 reservationId，其余不获新写位。writeObservation({reservationId,requestId,attemptId,kind,at,evidenceRef}) 非内容事件 kind: reserved / precondition_refused / attempt_started / dispatch_not_invoked / dispatch_invoked / dispatch_unknown / native_returned / native_unknown / actual_effect_observed / actual_effect_unknown / result_saved / terminal_confirmed / release / hold；未发起 attemptId=null，evidenceRef 为实际合法证或 null。result_saved 仅真实原件保存观察；terminal_confirmed 必须绑定 4.3 的实际独立同物回读证和本次真实结果条件，不能由保存回执推导。release(reservationId) 仅可在该真实终态确认后释放对应局部占用；hold(reservationId,actualAffectedTargetKeys) 保实际已知影响及原相依键，不更换登记/删除进程记录消除未决。priorRecordId 为内部源绑定身份，priorReceiptRef 恒 null；replay 只在 4.3 的实际终态确认和合法原件复取成立时复用非内容关联，不重执行。ledger 仅本进程局部保护；不保证事件已经跨进程持久，不是平行工作状态或平台锁。

真实宿主的业务身份、独立权限、原生工具账号请求及观测能力由外部实际权威解决。本能力只核已允许的声明/回执和同物、最小作用，属于受控入口。任意 raw shell/MCP、另一宿主、并发账号、真实网络不确定性或权限漂移并不被 Node 一并硬阻。没有这种可信组成，真实写适配器不应装载；显式合成端口可实际执行测试但绝不能被说成已接通生产。

### 3.1 可信时间与真实执行窗口

clock 由静态可信宿主安装，`clock.now():Instant` 返回实际 UTC 时间（每次观察/许可及实际派发前后核取；时间逆行、时点未证或超期保护）。不能用请求时间、源自填日期、单次静态 timestamp 当本次时间；合成测试必须用可信 fixture 自身可控的虚拟 clock，实际时点与许可区间、source/event 观察同一时间基准，不把未来2030样本授权用于现实。

`requiredFacts` 从每阶段已真实获权且实际已知的必要事实构造，不由 caller 传入。每项 `RequiredFact={key:Token,kind:'source'|'access',bindingSha256:Hash,stableFactSha256:Hash,sourceRef:SourceRef|null,resource:AccessResource|null,action:AccessAction|null}`。key 唯一（同 kind/action 多资源以规范资源摘要区分）；source 的 sourceRef 非空、resource/action=null，access 相反。`bindingSha256` 为 B 的规范 JSON 摘要；`stableFactSha256` 是严格校验实际记录后对下述稳定投影的规范 JSON UTF-8 SHA-256，不是原件原字节 SHA 的替代。

- source：按 2.3/2.4 的完整严格 ExpectedSource、CandidateSource、AuthorityObservation、DecisionObservation、DisplayObservation 的实际字段取稳定投影；仅剔除 `observedAt` 以及 SourceBytes 中本次取用专属 `acquisitionReceipt`。保固定 sourceRef/version（Display 用 sourceVersion）、原始 bytes/sha256/完整性、B、真实身份关系与固定专业证的引用、Scope/purpose、实际现权、决定及目标/受众/作用、有效区间等原全部其余字段。sourceProof 等真实固定证引用不是取用收据，不可为忽略实体/证关系变动而任意剔除；相同原件的本次新 acquisitionReceipt 必须有独立实际取用记录，不要求其字面值等于前次。固定专业证换失效、换版/权/作用或原字不同不能借新收据遮掩。
- access：稳定投影为完整严格 AccessReceipt 去掉本次独立获取 `receipt` 后的全字段，仍保实际 B、resource、action、verdict、permissionSource、permission/revision、validFrom/validUntil、capability。每次新 receipt 必须真实、当前、同该许可绑定/资源/时效；合法同权新版收据不要求等前次字面值，许可实际版本、权源、有效时段、资源/行为/能力等变动仍不稳定。原 access/acquisition receipt 与实际取用时点、独立连续性证单独保留，不能只因新收据不同拒绝、也不能把相同稳定摘要当独立合法取得或期间稳定证。
- 目标原 hash/seq 走本次同源写守卫，不要求写前后的目标 Markdown/hash 等值。新增真实 observer/control-evidence 的动态身份在相应阶段实际获得才纳入相应核验；不从当前 B 或虚构默认 ID 倒填未发生的取用。

`WindowObservation={binding:Request,observationId:Token,phase:'PRE_DISPATCH'|'DISPATCH_GATE'|'POST_DISPATCH',attemptId:Token|null,from:Instant,through:Instant,requiredFactsSha256:Hash,items:[{key:Token,stableFactSha256:Hash,stableFrom:Instant,stableThrough:Instant,acquisitionReceipt:EvidenceRef|null,accessReceipt:EvidenceRef|null,observationRef:EvidenceRef,evidenceRef:EvidenceRef}],coverage:'COMPLETE'|'PARTIAL'|'UNKNOWN',observedAt:Instant}`。requiredFactsSha256 按规范 JSON 对 key 排序的实际完整 requiredFacts 算；每个 item 的 observationRef 是该次真实独立观察定位，evidenceRef 为独立稳定性证；实际 SourceBytes 取用的 acquisitionReceipt 非空、access 项当前实际 accessReceipt 非空；其它项对应不适用的 receipt 为 null，不伪造。每阶段 observationId/phase/实际窗口/真实证须绑定同 B；DISPATCH_GATE、POST 的 attemptId 必为本次实际登记的 attempt，PRE 尚未登记可 null。

phase 按事实真正可得的时间确定：PRE 至写前针对全部实际已知正式前件（authority、decision、expected、display-source、candidate，以及实际相应 source/target 读、展示/写许可；包括此时实际必要且可证明的 observer、result-store 路由权限/具体能力），不遗漏。DISPATCH_GATE 针对同一真实核心前件的完整集合，在真正发送之前独立复核并含在这时实际新增的相依许可；不能缩成观察几项或空集；未到真实观察/记录分配阶段不要求尚不存在的 observer event、具体结果记录身份、回读许可或虚构证。该阶段真实所需的权限若此时已实际涉及仍必须核。POST 从最后门到原生实际作用/最后合法后验复核，保核心事实并在其实际发生时分别加入后验的 observer、具体证保存/复取等关联范围及许可；新事实只能覆盖真实开始需要的时段，不能要求未来身份从 PRE 就存在，也不能删掉先前必要事实。4.3 的实际保存、具体 recordId/读回权限及核验直至确认的必要时效另按真实阶段补证（不得让本来未成立的 effect window 因保存变绿）。

COMPLETE 仅在全部当阶段必要键精确相配、每个稳定投影及实际当次取得/许可证正确、独立可归因的连续版本/有效区间覆盖该事实实际所需时间时成立；不凭前后等文字、同摘要、收据或 self-asserted coverage 补中间空档。PRE、GATE、POST 对适用核心事实的覆盖连续、无未证间隙，POST 覆盖最后门、派发/作用直到合法后验，实际 source/许可新取用保各自真实时点。无安全获权可读通道、证缺/不可比/实际漂移则 UNKNOWN，绝不为补全窥探受限对象，也不宣称存在跨源事务原子性。最后门真实结果须按 4.2 回传验证，不能仅由 apply 自报已检查。真实效果与此条件分立。

若实际 apply 中 Authority/Decision/Display/独立 Expected scope 或相应许可变化，native 与独立 observer 即便真实证明本次已发生 exact replacement，也保其已发生作用/归因（attempted=true、effect事实不得推翻），本次技术结果 UNKNOWN、禁止后继和重放、保实际 hold，等待正式有权对账。原生实际因果由可信 invocation/event ID 与独立覆盖决定；actual event effectAt 与观察 observedAt 分离，时间吻合不等因果。该过程不承诺从 Node 实现全平台事务锁。

另：实际普通草拟/合法历史由可信外部分流独立核当前作用。静态可信宿主的 `classifyPurpose` 使用真实适用证与可信时点，其结果仅 `{kind:'CURRENT_FORMAL'|'INDEPENDENT_DRAFT'|'LEGAL_HISTORY'|'UNKNOWN',actor:Token,work:Token,contract:Token,scope:Token,authoritySource:SourceRef,authorityVersion:Token,applicabilityEvidence:EvidenceRef|null,effectiveFrom:Instant|null,effectiveUntil:Instant|null,observedAt:Instant}`，须真实同受信工作/主体/作用、实际现权来源/版本及有效时点、独立可核证和获权。无前件则 UNKNOWN。在受信已证独立草拟/合法历史时，外部返回 NOT_APPLICABLE 并不构造/调用 current Request、零本能力目标读取与写入；正常独立工作由自身权威执行。kind 来自实际外部事实，不从 caller 自报；非法 Request.purpose 仍 DENIED，未知/缺证不上路，不允许利用 NA 逃避实际应检行为。

### 执行顺序与同物防重

1. 对严格 Request/route 及实际合法身份作预检，固定请求规范化摘要（UTF-8 从按键排序且保值的 JSON 生成；候选原字节另已固定，绝不规范化）。同一 requestId 不同摘要是请求身份冲突；零 edit。同步预留 requestId 与确切目标 Page/stream/block 键，同一目标有未决或在途的实际作用防重叠。并发同请求第二次不再启动写；同目标不同 requestId 不允许覆盖前真实未决效果。独立目标正常可用。若页面序列有共享真实变化，仅停受影响守卫/目标。发现实际错作用，额外保护已证实际受影响的那个对象和不明可能相依，不造全域永久冻结。
2. 预核每项读许可（独立证/候选/决定/目标/权威等）。独立取当前权威前值及 expected 源、真实固定候选原件和已获权原目标完整块，严格同物检查；候选后另取当前权威后值、实际接收决定和独立单块作用，核独立性与有效时点。任一前件差/未知，零 edit，不为填 missing 做未获权探读。各真实已发生合法访问/未取得事实仍如实记非内容证。
3. 构造并实际运行既有项目诊断（下一节）。实际匹配后对独立 displaySource 作 pre/post 读许可并取实际 display 证明，确定 exactNewMarkdown 后再分别核实际目的受众/摘要的展示及写权，核同一读固定原件对应关系及实际完整目标受众；如原块已同则 NO_CHANGE，零 edit。不得用 candidate 内容任意操作其他目标。
4. 待写前按 3.1 逐核实际核心稳定事实和当前同一合法目标守卫，真实核 resultStore 已有适用路线及可真实预分配身份、具体权限与能力条件（实际未知不开始影响；不提前造未来证）。确认无新增不明占用。原守卫/依赖证变化、不明停相依写，不自动刷新守卫或重跑诊断再盲写。全部真实当前前件成立并 reserve 实际持有才登记一次 attempt，仅一次调用 apply；实际端最后门须自己依据当前真实合法来源完成完整 DISPATCH_GATE，结果按 4.2 绑定同 attempt 回传。wrapper 未派发与派发不明分开。
5. 分开 wrapper attempt、真实原生 dispatchState、平台返回与独立实际作用。真实同源读回/观察及 POST_DISPATCH 对整个实际窗口的当前独立权源、Decision、Display、Expected scope/适用与各相关许可合法稳定性均独立成立后才判技术结果；任一后验变更/未证为 UNKNOWN，保实际已发生或可能作用/错误对象和 hold，不把撤权前效果改写为零，也不为确认而越权取内容。
6. 按 4.3 在真实合法 route 内实际准备记录身份、保存绑定真实效果的候选结果或 hold，再由独立合法同物回读确认。保存成功自身不是 terminal；真实合法回读和实际终态条件俱足才确认 terminal/释放，否则 hold、UNKNOWN、不盲重放。任何已尝试且效果、归因、许可、保全不明或错对象保 hold；不同 requestId 或新的 ALLOW 不化掉此前可能效果，真正无相依目标照常。重启或新 namespace 不消除未决，后继依真实合法证对账与有权解除；不承诺跨进程/平台原生幂等或持久事务。

## 4. 机械诊断与原生作用协议

### 4.1 同一固定诊断调用

复用真实现行[项目 profile](../../../config/product-development-spec-toolkit/profile.json)、[规则域](../../../config/product-development-spec-toolkit/rules/artifact-authority.json)、[入口](../../../scripts/product-development-lint.mjs)、[权威诊断契约](authority-reference.md)。本功能消费声明式 schema_version:'2.0' 的真实候选 JSON document，独立 expected 另取原件；不通过新的规则文件或内置另一套比较逻辑。使用真实当前适用的已采用工程版/配置身份，实际读取和核真实内容版本以及 scope；若配置拟变更或适用未知不自动替换。该项目已知 profileId=book-authority-diagnostics、profileVersion=1.0.0、projectKey=product-agent-team-book；ruleId=authority-reference-consumer、ruleVersion=1.0.0、domainId=artifact-authority、scopeId=declared-artifact-authority-relations、checker={id:'authority-reference-v2',version:'2.0.0'}。这些是真实相配配置身份，不是业务权威决定；宿主取该版实际生效证。

实际调用参数固定：
```text
node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger <Request.purpose> --stdin
```
仅目的枚举的两个 current trigger，非 caller 任意 CLI 参数。stdin 实际严格 JSON 由两份独立许可输入组成：
- expected 严格解析独立 readExpected 原字节；其 scope/complete/basis/target/authority/sources/rules/authorityUse 按真实权威诊断契约，target=当前已独立确证候选固定 version identity，authority=真实当前 AuthorityObservation.authorityKey，完整 independently declared coverage。不能从 actual 重写 expected。
- actual = {scope:真实独立已证同一声明scope,complete:真实候选可消费全范围确证,source:实际固定 candidate.version,before:真实前权源key,after:实际后权源key,document:原候选字节严格解析的完整对象,authorityUse:{mode:'current',authorityKey:实际前权源key,asOf:null,currentAccessConfirmed:true,authorityUseConfirmed:true}}。两个 true 仅实际独立对应事实成立才形成，不是默认，否则不形成匹配调用。scope 是真实当前作用范围而非从配置 scopeId 或请求凭空宣完整。document 只可来自该固定原件，非人工拼重点/二次序列化的不同 doc，不把受检 JSON 中的内容作为脚本指令执行。所有完整结构和大小要求必须真实满足。
- 将 pair 实际 JSON 序列化为传输字节，单独计算 inputSha256 绑定本次 invocation 及 B、配置/工程版、trigger、两真实来源完整证。实际 CLI stdout 严格解析其返回，stderr/processError/signal 或实际 exit unknown 均保护；不能以重写回执当运行证明。profileIdentity 表示可信宿主独立取得本项目实际采用配置的固定身份及本次运行对同一实际工程版、profile/规则文件原字节摘要的绑定证（须在实际调用前后核，不从 CLI 自报 version 反推）；原证在有权工具回执内保留，不由 caller 生成另一个配置。

唯一放行至其它必要前件继续核验的诊断 receipt 为实际退出码0且结构化 code=0、mechanical='matched'、真实同 B/inputSha256/current invocation/工程版/固定配置对应；`schemaVersion:1,businessPermission:false,professionalSemantics:'not-evaluated',coverage:'declared-independent-inputs-only'`；正确 project/profile/version/trigger；checks 恰一条实际 ruleId/ruleVersion/domainId/scopeId/checker id+version 同前，code=0 且 mechanical='matched'、findings 仅实际允许的 code=0（不存在失败或未确认）。profile、触发有无、scope、工具失败不得靠 wrapper 默认。help-only、not-applicable、0与输出错配、缺真实独立执行、超时、2(different)、3(unconfirmed)、不同 Scope/重复或另一执行回执：**写入调用为零**。2 真差应反馈有权修正，3 未证停该相依操作；普通独立草拟/历史不经过本入口也不是全局故障。诊断 0 仍不授权写。

### 4.2 真实 API 操作和归因

仅使用单一非 patch operation：
```js
{
  page_id: p.content.page_id,
  stream_kind: 'content',
  // 仅真实末次同源 read 的合法 p.content.through_sequence 存在时：
  // base_sequence: p.content.through_sequence,
  operations: [{op:'replace_block_markdown', block_id:b.id, expected_hash:b.hash,
    block_units:[{kind:'markdown',markdown:exactNewMarkdown}]}]
}
```
这是实际 edit_page 的公开工具参数，不使用不存在的 requestId、actor、operation type、observed_sequence、target neighbor guard、Yjs 或其它任意字段，不另传 operation-level markdown、block_kind、metadata。b.id/b.hash/b.markdown 与该 p 同次授权完整读取，完全匹配目标；expected_hash 必带。base_sequence 有合法真实值才带，缺而实际独立单块证成立时 exact hash 单块可写。此单块动作不依赖其它块位置/整页关系。即使提供 base_sequence，不能自称全页原子守卫能力超出实际工具。实际非 patch 单次原子是工具声明，单非空 Markdown unit 保结构的预测仍须实际写后读回。

为何不用 patch_page：真实 literal patch 要完整旧字面唯一匹配及 block ID/hash，block_id/hash 模式不接 observed_sequence，多组可能部分成功；该首切替换一个确定性完整引用段且需要真实原生同源序列（当可得）及明确 block unit。禁止尝试多组 patch、先探一条另补后一条、以 patch 当 replace fallback、做结构变化。保留原页面权限、元数据、其它合法块；原引用附件新增不在范围。

```ts
type NativeAttemptResult = {binding:Request, attemptId:Token,
 gate:{requiredFacts:RequiredFact[],observation:WindowObservation,operationSha256:Hash,consumedAt:Instant|null}|null,
 dispatchState:'NOT_INVOKED'|'INVOKED'|'UNKNOWN',dispatchEvidence:EvidenceRef|null,
 nativeInvocationRef:Token|null, invokedAt:Instant|null,
 outcome:'NOT_SENT'|'RETURNED'|'UNKNOWN', observedAt:Instant, nativeResponse:object|null}
type EffectEvent = {eventId:Token, nativeInvocationRef:Token|null,
  pageId:PageId, streamKind:'content', affectedBlockIds:BlockId[], deletedBlockIds:BlockId[],
  sequence:Seq|null, attribution:'THIS_ATTEMPT'|'OTHER'|'UNKNOWN', effectAt:Instant|null, observedAt:Instant,
  observationRef:EvidenceRef}
type EffectObservation = {binding:Request, attemptId:Token,
  observedBefore:TargetObservation|null, observedAfter:TargetObservation|null,
  actualEffect:'EXACT_SINGLE_REPLACEMENT'|'NO_EFFECT'|'OTHER_EFFECT'|'UNKNOWN',
  attribution:'THIS_ATTEMPT'|'OTHER'|'UNKNOWN', coverage:'COMPLETE'|'PARTIAL'|'UNKNOWN',
  coveredOnlyIndependentBlock:boolean, events:EffectEvent[],
  observationEvidence:EvidenceRef|null, observedAt:Instant}
```

NativeAttemptResult.gate 须是最后门动作实际取得的完整真实记录：requiredFacts 为 3.1 的实际当阶段全套 RequiredFact（与 PRE 核心身份同且纳入此时真实新增必要项），observation 为实际 DISPATCH_GATE 事件，核同一 B、attemptId、phase、真实 observationId、requiredFactsSha256、各稳定摘要/真实 receipt/来源证及窗口时点与实际派发的衔接；还须是本次实际共享 checkDispatchGate 的独立真记录、operationSha256 为确切原生参数、一次真实 consumedAt 与独立 invokedAt 顺序且在全部实际稳定及许可覆盖内。仅写一个门回执不能拿到该一次性执行许可。若守约路径中消费失败，真实无运输；若任意外部/不守约 adapter 绕入口实际作用，保真实事实/归因、UNKNOWN/hold，不宣平台硬阻。不能用 `checked:true`、事前 PRE 快照、包装器断言或预期的简单回显代它。缺实际门证或不完整不得派发；若底层实际已经派发却未给完整证，保真实派发/效果，技术 UNKNOWN/hold，不报成 false。确未进入该门而未派发或派发未证时 gate 可 null；其他真实已取得门观察按实保。

dispatchState 为实际原生调用事实：NOT_INVOKED 仅真实最后门/可信 transport 独立证明未跨入原生，dispatchEvidence 非空、nativeInvocationRef/invokedAt/nativeResponse=null、outcome=NOT_SENT（wrapper/attempt 已进入也仍是 0 次 edit）；INVOKED 为实际调用跨入原生已独立证，dispatchEvidence 非空，outcome=RETURNED 或 UNKNOWN（如发出后回执丢失），实际 nativeInvocationRef/时点可不明但不能因此推翻已调用事实；UNKNOWN 为是否真实调用未明（断线/仅 wrapper 回执等），outcome=UNKNOWN，证仅按实保、不得假填 nativeInvocationRef/时点/响应。仅明确无调用或实际已发起的证支持 false/true，不能以日志缺位、网络错误或原生状态猜。nativeInvocationRef 来自可信宿主实际工具调用身份/真实运行记录，而非程序假造平台 id；attemptId 仅本进程记录关联，不传给原生禁止字段。原生实际工具响应的 `structuredContent` 为事实数据。成功 envelope 通常有 `operation_results[],new_sequence?,through_sequence?`，不保证提供 success 的 commit_status 字段。检查恰一 operation_index=0，status 缺意为 applied；status rejected、error/details.operation_results 等按原义。ignored_reason:block_deleted 是已删除目标 no-op，即使 status=applied；停止且绝不重试/换块。在此范围内 created_block_ids 必须为空、affected_blocks **恰一个**且 block_id 精确当前独立目标、hash 为真实读回同目标的最终 NativeHash（该字段给最终hash而非新Markdown）；额外 affected/created 或错 id/hash 不作成功，保实际错效证及 hold。确认原生非空成功、单操作同物及实际未忽略，仍不单凭“一次返回 applied”报实际有效果。底层错误如 edit_conflict/invalid_page_schema、明确 not_committed 保真实拒与原因，commit_status unknown、超时/连接失效、回执缺或部分作用不明先保实际状态，绝不自动重试；某些错误可能无 commit_status，不能当已证未发生。即使 recovery.retryable=true，亦需新的有权复取和判断，不在当前调用中重放已执行或忽略操作。

observer 取作用前后合法同 Page/stream/block 的实际原生 readback，完整同源 ID/kind/Markdown 与 exactNewMarkdown 同字、native hash 与受检最终 affected 一致；原来独立普通块保同一 ID/非空单段；已合法可见的邻接、位置/块数、其它元信息一致或有独立真实不相依证。保本请求覆盖，不为补全页证明去探其它块。真实发生错误 block、删块、创建块、意外额外作用或位置依赖暴露，即保实际错误效果和可能相依 hold。最终 after 的合法序列和原生 receipt new_sequence/through_sequence 若实际存在必须一致于本次作用/真实观察；未知/变化且不能独立归因时 UNKNOWN。不能从“后值等于新值”反推本次写已生效，其他主体可能真实独立做了同一更新。

独立观察与 nativeAttempt 是不同输入；EffectEvent.effectAt 为真实独立事件发生时点（未证 null），observedAt 是实际观察时点。nativeInvocationRef 与独立证支持同一真实调用归因，而非只凭时点相近或后值一致。若实际合法事件时点或作用窗口无法独立覆盖，保持 UNKNOWN，不因已观察真实效果而放宽权源要求；若有真实合规同 stream 的前 observed through_sequence，可合法使用 `read_page_changes` 的 Markdown diff/sequence/affected/deleted/actual actor_summary.tool_call_id 或真实其它事件服务作归因，但必须先证明该实际通道响应不包含未授权内容、历史连续且 coverage 足，截断/要求 resync 不猜 cursor。没有前真实序列，不从 metadata 构造 cursor。若确有另一路合法独立真实 effect observer 能直接按此 attempt 的 nativeInvocationRef 和实际目标完整证归因（包括真正独立单块只有 hash 守卫的邻例），可据此确认；现实没有这样的受权源则只保真实已观察后值，作用归因 UNKNOWN，不能为了绿自造事件。任何已发生作用均真实保留，与是否有新的展示/后继权限分开。

### 4.3 对外结果和退出

真实 terminal/hold 的持久绑定不等于进程暂存结果。使用 routes.resultStoreRoute 所指合法已有工作证载体，实际只在独立 `control-evidence` 的具体 record/read 许可内（非目标 Page 额外写、非任意文件）保全、复取同一记录：

```ts
type ControlRecordSlot = {binding:Request,requestDigest:Hash,storeRoute:Token,recordId:Token,allocationEvidence:EvidenceRef,allocatedAt:Instant}
type ControlResult = {binding:Request,requestDigest:Hash,reservationId:Token,attemptId:Token|null,
 dispatchState:'NOT_INVOKED'|'INVOKED'|'UNKNOWN',dispatchEvidence:EvidenceRef|null,
 nativeInvocationRef:Token|null,nativeResponseEvidence:EvidenceRef|null,observationComplete:boolean,
 actualEffect:'EXACT_SINGLE_REPLACEMENT'|'NO_EFFECT'|'OTHER_EFFECT'|'UNKNOWN',
 attribution:'THIS_ATTEMPT'|'OTHER'|'UNKNOWN'|'NONE',affectedTargetKeys:{pageId:PageId,streamKind:'content',blockId:BlockId}[],
 state:'TERMINAL_CANDIDATE'|'HOLD',status:'DENIED'|'UNKNOWN'|'NO_CHANGE'|'OBSERVED',reason:ResultReason,
 windowEvidence:EvidenceRef[],effectEvidence:EvidenceRef[],observedAt:Instant}
type SavedControlResult = {storeRoute:Token,recordId:Token,recordRef:EvidenceRef,version:Token,
 recordSha256:Hash,saveEvidence:EvidenceRef,savedAt:Instant,record:ControlResult}
type ReadControlResult = {storeRoute:Token,recordId:Token,recordRef:EvidenceRef,version:Token,
 recordSha256:Hash,readbackEvidence:EvidenceRef,observedAt:Instant,record:ControlResult}
```

真实适用 route 与可真实预分配身份能力须在影响前证明。实际准备 `prepareControlResult` 前以独立合法 control-evidence route 许可（resource.recordId=null 只指实际路由分配作用）核身份；实际宿主返回真实 ControlRecordSlot，独立核绑定同一 B/requestDigest/route、实际分配身份及证/时点，非 caller 或用 requestId 拼的假身份。不提前造 observer event、保存/读取收据或对未来具体 recordId 的许可。首存前已经实际取得同 route/本请求摘要的真实 slot，才分别核具体 recordId 的当期 record-control-result、read-control-result 权限及其能力；没有即合法保护，不能以 route 或 allocation 当具体权限。涉及的阶段和时效有真实稳定证明（3.1），每次实际新 access receipt 单独保，真实是否允许读写不由结果记录自授。准备不是保存或实际目标作用。

ControlResult.state=TERMINAL_CANDIDATE 只表达已由前件、原生及独立作用观察支持的待确认终态（明确无调用/无效、NO_CHANGE 或完整作用与相应时效充分），而非已经终态；其它未知/错效保 HOLD。实际 recordSha256 为规范 JSON 完整 UTF-8 摘要。saveControlResult 对同 slot 一次真实保存后核实际 route/id/ref/version/hash/原 ControlResult 和 saveEvidence/时间，记 result_saved；此回执仅保存事实，即便字节同也未证明可复取。readControlResult 必须另凭真实当前该 slot 的读权从同合法实际载体取回完整原记录、同 route/id/ref/version/hash，核精确原字摘要/真实 B/requestDigest/attempt/影响/dispatch/实际作用及当前仍合法、独立 readbackEvidence/观察时点；不得回显 save response 代重新取得。两类实际回执与权限时效、业务效果条件全部成立才记 terminal_confirmed（绑定真实确认/回读证及原记录身份），然后仅对应本次事实释放局部占用、输出原拟 status。HOLD 记录即使真实保存读回也不转 terminal。保存回执、读取未知、不同物/摘要、缺证、权限漂移或实际 effect 未达终态任一项保 hold/UNKNOWN（实际保全未证用 control-result-unconfirmed），保已发生真实效果，不覆盖原证、换 ID 或盲重放；若无法安全依法取得，只受权保非内容事实并交合法只读对账。真实无调用仍如实 false。在同进程以真实 terminal_confirmed evidence 防重，不把该本地事件或一次保存宣称已跨进程持久；外部恢复必须有真实合法原证及独立终态确认可取，否则 UNKNOWN、需有权者另判，不自动从候选记录推终态。

公开 receipt 引用与取得合法源、observer、结果存储读取权分立。首版 `safeReceiptRef`、reserve 的 `priorReceiptRef` 恒 null，不透内部 record/证定位。合法同 requestId/摘要 replay 需实际既有 terminal_confirmed 的合法真实证及当前独立合法 readControlResult 同物回读；仅返回本次非内容 REPLAY，原作用/归因只内部保，当前无原生、CLI 或相关源重跑。若旧记录尚是待确认、HOLD，当前读权/真实终态证/合法同物读取未证均 UNKNOWN、零重跑；不因重启、换请求或新许可消除。未来展示证定位须明确另获具体当前受众、用途、同一实际固定证的独立展示许可并另有权修订，不能由曾 read/observe ALLOW 推出。

输出固定 `{requestId,status,reason,attempted,operationAttribution,observationComplete,dependentRelease:false,actionAuthorized:false,professionalAcceptance:false,workClosed:false,authorityAdopted:false,scopeId,safeReceiptRef}`，requestId 是同一已合法绑定的请求身份，若请求无效且无法安全绑定则 null；scopeId 为实际固定规则 scope 或 null，safeReceiptRef 首版恒 null（内部证与公开显示分立），observationComplete 为布尔值。其中 status 为：
- NOT_APPLICABLE：可信外部静态分流已明确独立普通草拟/历史不走正式执行入口；无目标内容调用或 edit（已明确的其他普通工作继续）。任意调用者不合法 purpose/未知声明不因自行称普通或历史而成为放行，非法 Request 直接拒。
- DENIED：有真拒权/确切关系差/明确错误身份守卫/请求冲突；零 edit，或确已发起平台拒绝且独立真观察无效果时 attempted=true，绝不二者混淆。
- UNKNOWN：未证、权限/源/实际守卫漂移、运行/实际作用不明、错物/并发冲突或未知归因，一并保真实 attempted 及独立已发生或可能发生的作用，不输出私证/正文/任意诊断。若前置权不成立零相依内容操作；后验不明保实际作用。
- NO_CHANGE：合法独立取用证实同一独立块已是 exactNew Markdown，只构成零写候选，而非当前终态。保存候选前以及实际合法同物回读之后，分别真实新取同目标完整表示/hash/守卫、当前 Authority、Decision、独立 Expected、固定候选、Display 及对应实际有效访问/展示/写资格、证载体相关许可，并核实际同物、稳定事实与实际新 receipt；使用已有 PRE_DISPATCH（attemptId=null）连续覆盖到真实末端确认时点，不造 native attempt/GATE/POST、不得重复 CLI，不用旧等字、相同摘要或先前 matched 冒权源仍生效。期间实际权/决定/表示或守卫漂移、失效或证不足为 UNKNOWN/hold；若实际已经保存 TERMINAL_CANDIDATE，实物不抹除、不宣 terminal_confirmed、不释放或 REPLAY；独立真稳定且实际合法保存/同物回读及最终时效皆成立才确认 NO_CHANGE（attempted=false、NONE、本次无原生观测）。这是按真实观察范围的当前零作用结果，不承诺外部跨源原子事务或未来块不变，不授正式接受。
- OBSERVED：实际一次应用且独立完整同物/同内容/同作用范围/本请求归因、完整真实执行窗口及后验权源/许可仍成立，实际合法 result 保存/复取充分；仅技术作用可供独立评价，不直接宣布正式接受、采用或放行。
- REPLAY：同 requestId/摘要已有合法真实 terminal_confirmed，且本次独立受权同物复取成立，仅非内容关联。明确本次 `attempted:false,operationAttribution:'NONE',observationComplete:false,safeReceiptRef:null`；未派发任何原生（本次内部 NOT_INVOKED/NOT_SENT 或无 attempt，nativeInvocationRef=null），不得把历史作用复制为本次作用或再次运行 CLI/内容源/写；旧效果只依合法内部记录保。缺前件或 effect/保存/确认不明则 UNKNOWN、保 hold、零重放。

attempted 精确映射真实原生 dispatchState：NOT_INVOKED→false，INVOKED→true，UNKNOWN→null；wrapper/attempt 登记/最后门拒/transport 无回执各按独立真实 dispatch 证判，不能以 wrapper 被调用当原生 true，或由缺回执推出 false。operationAttribution 为 THIS_ATTEMPT/OTHER/UNKNOWN/NONE，仅确证未调用/未发生作用为 NONE；observationComplete 只指本次实际作用/覆盖，false 不等无作用。scopeId 为正式诊断的固定规则 scope（真实消费时），ResultReason/reason 为封闭安全类别，只允许 independent-work-not-applicable / invalid-or-conflicting-request / permission-denied / scope-source-or-identity-unconfirmed / authority-or-decision-unconfirmed / candidate-mismatch / relation-difference / diagnostic-unconfirmed / target-guard-mismatch / independent-block-scope-unconfirmed / display-representation-unconfirmed / overlap-held / already-same / native-rejected-no-effect / native-no-op-block-deleted / native-outcome-unconfirmed / effect-mismatch-or-unattributed / control-result-unconfirmed / this-attempt-effect-observed / prior-result-reference；各真差和未知按上列状态及实际证给定，不透传原错误文本。safeReceiptRef 与 priorReceiptRef 首版恒 null；真实事件或业务证归独立合法载体，不在公共返回透传。不存在 raw 页正文、私域授权值、自由诊断、私日志、actual document/expected 原件或未获权链接的公共回显。真实错误目标、事件、状态记在合法受权工作证，保护未交/未知效果；该输出不制造全局工作真实性。公示错误/未知的真实范围并依实际权威交还，不闭合相关 Workflow/工项，不自动撤销、补写或更新链接之外其它对象。

## 5. 可独立构造的虚构样本及实际验证计划

以下均是隔离合成身份，不访问真实页面或得到任何真实授权。实际代码将由不同作者另行按有权规格实现；例中先以两个独立虚构事实分别枚举预期和候选，sha256 必须从样本真实 UTF-8 构造，不拿假的摘要作为正例。示意 Node 内存夹具如下；本阶段不执行它。

```js
import {createHash} from 'node:crypto'
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const expected = {scope:'declared-work-ref',complete:true,basis:'page_sample_review#basis',
  target:'artifact-v2',authority:'authority-v3',
  authorityUse:{mode:'current',authorityKey:'authority-v3',asOf:null,currentAccessConfirmed:true,authorityUseConfirmed:true},
  sources:{current_authoritative_rules:'page_sample_rules',
    current_development_practice_experience:'page_sample_practice',current_error_tracking_index:'page_sample_errors'},
  rules:[{id:'sample-consumer',rule_basis:[{type:'Current Norm',reference:'page_sample_norm#section',
    purpose:'Required relation',purposeId:'same-use',actual_current_version_source:'page_sample_norm_fixed',
    fixed_sha256:'1'.repeat(64)}]}]}
const candidateDoc = {schema_version:'2.0',status:'draft',
  sources:{current_authoritative_rules:'page_sample_rules',
    current_development_practice_experience:'page_sample_practice',current_error_tracking_index:'page_sample_errors'},
  rules:[{id:'sample-consumer',rule_basis:[{type:'Current Norm',reference:'page_sample_norm#section',
    purpose:'Required relation',purposeId:'same-use',actual_current_version_source:'page_sample_norm_fixed',
    fixed_sha256:'1'.repeat(64),prior_field:null,prior_position:null,prior_reference:null}]}]}
const bytes=Buffer.from(JSON.stringify(candidateDoc),'utf8')
const eb=Buffer.from(JSON.stringify(expected),'utf8')
const request={requestId:'req-1',actor:'operator-a',work:'work-a',contract:'contract-v2',
  scope:'declared-work-ref',purpose:'before-formal-handoff',
  candidate:{sourceRef:{pageId:'page_sample_candidate',reference:'library-file:sample-fixed-2'},
    version:'artifact-v2',bytes:bytes.length,sha256:hash(bytes)},
  target:{pageId:'page_sample_target',streamKind:'content',blockId:'sample-block-A',
    expectedHash:'native-old-hash',throughSequence:7}}
const routes={work:request.work,contract:request.contract,scope:request.scope,
  expectedSource:{pageId:'page_sample_review',reference:'library-file:sample-independent-expected'},
  authoritySource:{pageId:'page_sample_authority',reference:'library-file:sample-current'},
  decisionSource:{pageId:'page_sample_decision',reference:'library-file:sample-decision'},
  displaySource:{pageId:'page_sample_display',reference:'library-file:sample-display-proof'},
  observerRoute:'independent-fake-pages-ledger',resultStoreRoute:'independent-fake-control-evidence'}
const b=request,now = '2030-01-01T00:00:00.000Z',start='2029-01-01T00:00:00.000Z',end='2031-01-01T00:00:00.000Z'
// Only the trusted fixture may advance this virtual clock. All fake ports,
// event time, and proof interval checks use it; no real system time here.
let virtualMillis=Date.parse(now)
const clock={now:()=>new Date(virtualMillis).toISOString()}
const source=(sourceRef,version,data,acquisitionReceipt,sourceProof)=>({
  binding:b,sourceRef,version,byteSize:data.length,sha256:hash(data),
  contentBase64:data.toString('base64'),representation:'source',complete:true,observedAt:now,
  acquisitionReceipt,sourceProof})
const exp={...source(routes.expectedSource,'review-v1',eb,'expected-read-receipt','expected-original'),
  basis:expected.basis,formedBy:'expectation-author',independentEvidence:'independent-review',coverageEvidence:'expected-scope-complete',
  authorityKey:'authority-v3',scope:b.scope,purpose:b.purpose,effectiveFrom:start,effectiveUntil:end}
const cand={...source(b.candidate.sourceRef,b.candidate.version,bytes,'candidate-read-receipt','candidate-original'),
  producer:'candidate-author',fixedIdentityEvidence:'candidate-fixed-identity',coverageEvidence:'actual-scope-complete'}
const authority={binding:b,sourceRef:routes.authoritySource,version:'authority-v3',authorityKey:'authority-v3',
  authorityUse:'current',scope:b.scope,effectiveFrom:start,effectiveUntil:end,decisionRef:'adoption-v3',
  authorityEvidence:'independent-authority-fact',complete:true,observedAt:now}
const decision={binding:b,sourceRef:routes.decisionSource,version:'decision-v1',decisionId:'accept-1',
  decider:'lead-b',evaluator:'reviewer-c',evaluationRef:'evaluation-v1',
  evaluationAuthorityEvidence:'reviewer-scope-and-qualification',evidenceAccessProof:'review-evidence-legal',
  decisionAuthorityEvidence:'specific-accept-authority',decision:'ACCEPT_REFERENCE_HANDOFF',
  evaluatedCandidate:b.candidate,acceptedTarget:b.target,authorityKey:'authority-v3',scope:b.scope,purpose:b.purpose,
  actualIndependentEvaluationEvidence:'independent-candidate-judgement',
  independentBlockScopeEvidence:'independent-reference-only-scope',
  dependency:'independent-reference-block',effectiveFrom:start,effectiveUntil:end,observedAt:now}
const display={binding:b,sourceRef:routes.displaySource,sourceVersion:'display-v1',authorityKey:'authority-v3',
  candidate:b.candidate,targetPageId:b.target.pageId,streamKind:'content',
  blockId:b.target.blockId,audience:b.actor,permissionAudience:'sample-target-authorized-audience',
  purpose:'present-fixed-reference',routeKind:'confirmed-existing-attachment',
  reference:'library-file:sample-fixed-2',version:b.candidate.version,sha256:b.candidate.sha256,
  scope:b.scope,trigger:b.purpose,fixedRepresentationEvidence:'independent-fixed-display-relation',
  displayEvidence:'authorized-target-audience-display',effectiveFrom:start,effectiveUntil:end,observedAt:now}
const oldMarkdown='正式引用：[固定原件](library-file:sample-fixed-1)；版本：`artifact-v1`；SHA-256：`'+
  '2'.repeat(64)+'`；作用域：`declared-work-ref`；用途：`before-formal-handoff`。'
const before={binding:b,pageId:b.target.pageId,streamKind:'content',blockId:b.target.blockId,kind:'markdown',
  hash:b.target.expectedHash,markdown:oldMarkdown,throughSequence:7,selectionComplete:true,completeBlock:true,
  blockIndex:3,pageBlockCount:10,previousBlockId:null,nextBlockId:null,
  neighborCoverage:'not-required',metadataProof:null,observedAt:now}
// For every exact legitimate resource/action the independently populated
// fixture grant table contains a real synthetic record of this shape:
const grant=(resource,action,capability,id)=>({binding:b,resource,action,verdict:'ALLOW',
  permissionSource:'fictional-actual-permission-source',permission:'grant-'+id,revision:'grant-v1',
  receipt:'actual-read-or-action-receipt-'+id,validFrom:start,validUntil:end,capability})
// Explicit independent table: permissions for these exact resource/action
// pairs only (canonical structural equality, not a generic allow callback).
const newMarkdown='正式引用：[固定原件](library-file:sample-fixed-2)；版本：`artifact-v2`；SHA-256：`'+hash(bytes)+'`；作用域：`declared-work-ref`；用途：`before-formal-handoff`。'
const block={pageId:request.target.pageId,streamKind:'content',blockId:request.target.blockId}
const writeFields={...block,candidate:request.candidate,markdownSha256:hash(Buffer.from(newMarkdown,'utf8')),audience:display.permissionAudience}
const canonical=x=>Array.isArray(x)?x.map(canonical):x!==null&&typeof x==='object'?
  Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x
const canonicalDigest=x=>hash(Buffer.from(JSON.stringify(canonical(x)),'utf8'))
const requestDigest=canonicalDigest(request)
const evidenceFields={route:routes.resultStoreRoute,requestDigest}
const concreteGrants=[
  grant({kind:'expected',sourceRef:routes.expectedSource},'read-bound-source','exact-source','expect'),
  grant({kind:'candidate',sourceRef:request.candidate.sourceRef},'read-bound-source','exact-source','candidate'),
  grant({kind:'authority',sourceRef:routes.authoritySource},'read-bound-source','exact-source','authority'),
  grant({kind:'decision',sourceRef:routes.decisionSource},'read-bound-source','exact-source','decision'),
  grant({kind:'display-source',sourceRef:routes.displaySource},'read-bound-source','exact-source','display-source'),
  grant({kind:'target',...block},'read-bound-block','exact-block-with-authorized-envelope','target'),
  grant({kind:'display',...writeFields},'present-fixed-reference','display-only','display'),
  grant({kind:'write',...writeFields},'replace-bound-reference-block','single-guarded-block-replacement','write'),
  grant({kind:'observer',...block,route:routes.observerRoute},'observe-bound-effect','authorized-effect-observation','observer'),
  grant({kind:'control-evidence',...evidenceFields,recordId:null},'record-control-result','authorized-control-evidence','allocate-result'),
  grant({kind:'control-evidence',...evidenceFields,recordId:'record-1'},'record-control-result','authorized-control-evidence','save-result'),
  grant({kind:'control-evidence',...evidenceFields,recordId:'record-1'},'read-control-result','authorized-control-evidence','read-result')]
// The fake resolver must return the uniquely matching independently prepared
// row only for actual exact binding/resource/action; otherwise a typed
// DENY/UNKNOWN with null permission IDs/interval/capability. Fake ports return
// the independent exp/cand/authority/decision/display/before values only on
// their specific access route; after the actual fake apply, the independent
// observer retrieves the real fake store and event source.
```
可信 fake window 取独立 fixture 原实置 exp/cand/authority/decision/display 与 grant 表，按 3.1 稳定投影真实计算各 stableFactSha256（源观测时间/acquisitionReceipt、许可实际 receipt 分出，固定专业证与有效区间保）。每次实际取得有独立 receipt/event（可在每轮合法换新编号），窗口从独立真实版本与许可事件日志构造完整 requiredFacts 和实际 observationId/phase/time/refs/逐项稳定区间，按 key 排序取 requiredFactsSha256；不 echo 请求、PRE 或被测期望。GATE 由实际 fake apply 最后调用门取得同 attempt 观察，按 4.2 回传 gate。正邻原实事实在[start,end)稳定，新 receipt 不误拒；wrapper 真实 INVOKED，独立 effect ledger 真实记录作用。真实 fake route 通过授权取得实际预分配 slot record-1，具体读写权限分别在真实动作前核；写 TERMINAL_CANDIDATE 原记录，返回实际 saveEvidence，仅实际合法 store 独立取回同记录/版/摘要与新 readbackEvidence 才记 terminal_confirmed/OBSERVED、公共引用恒 null。没有真实具体 slot 或后验失败不伪造。

上述 fake Pages 测试独立构造目标状态（固定 b.id/old hash/oldMarkdown/seq 7、只一个指定引用块、其它观察无需读取）、权限表、当前 authority 两次真实同、决定、display 与本次调用独立事件 ledger。候选 hash 如上实际计算。严格按 2.4 生成 newMarkdown，再独立按字节算目标 Markdown 摘要供对应 display/write 权限表（不从被测 grant 或被测返回值生成预期）。实际 expected 和 actual 通过现有 CLI 构造并运行，必要 current 明确正例实际 code0/matched 待验证。真实机械判据来自旧接口独立预期；只是本次 fake 组成相应提供的业务许可。

合成 fake apply 必须独立记录真实调用参数、实际物理受影响 fake block、旧/新内容与 fake native 事件，不只返回成功；正常对实际 fake store 写一次（内存或合法 runs），fake response 如 `{new_sequence:8,through_sequence:8,operation_results:[{operation_index:0,affected_blocks:[{block_id:'sample-block-A',hash:'native-new-hash'}],created_block_ids:[],continuation_position:null,preceding_block_id:null,status:'applied',ignored_reason:null}]}`，after 同目标身份/内容/真实序列8。actual fake NativeAttemptResult.gate 含真实最后门 requiredFacts/observation 同 attempt 及当前证；dispatchState=INVOKED、dispatchEvidence 指独立 fake transport 调用证、nativeInvocationRef 为其真实 ID、invokedAt 为实际 clock.now()、outcome=RETURNED。独立 observer 从真实 fake store/event 另取 eventId、nativeInvocationRef、actual affected/deleted、effectAt/observedAt 和 coverage，实证 EXACT_SINGLE_REPLACEMENT/THIS_ATTEMPT/COMPLETE；再实际独立核完整窗口、保存候选结果并由受权真回读取终态，公共 receipt 恒 null。无真实 throughSequence 而独立单块/hash 守卫成立时不带 base_sequence，正常作用由真实独立 ledger 归因；若实际无合法完整观察能力则 UNKNOWN，不重放。坏例真实计实际 target 原生调用、fake bytes/registry/generation/effects，前置 0 必须真实未调用，错效果不报 0。

独立验收需相称真实覆盖：
1. 合法同一独立 source/版/Scope/decision/所有当期权限及正匹配诊断，实际 CLI 0 + fake 单位原生替换真一次 + 同源完整独立证 OBSERVED；已有同一表示 NO_CHANGE 零 edit；有真实序列、真实双次缺序列或初缺而末次实际真值且同独立块/hash 三正例；初真值后缺/不明变拒保护，不能降级。普通草拟/明确历史、不相依不同目标不会误阻。
2. expected 倒填、candidate 源错物（同 SHA 但 source/version/Scope 异）、截断/原字/strict JSON 重复键；CLI 真2（旧版/类型/实差）、真3（before/after 权源漂移或覆盖未知）、实际 NA/--help 0 不能替真 matched；伪造同结果其他 trigger/project/profile/scope/checker/digest/进程状态错，实际 edit 0。独立正常 expected/actual 来源及实际消费不能用一个 fake receipt 自证。
3. 真实访问许可未证/拒/失效（含实际 read/observer 附带未知元或内容）、相同主体不同用途读权不能当展示或写权、evaluate/decider 真实资格/证/作用不齐、当前权源/实际目标 hash/实有序列变化、metadata.sequence 冒真实 base、跨块依赖守卫不足、有据非法表示或 source 与写 Markdown 不同，均无相关后续 edit；实际前已合法读不假作未调用。公开 locator 同物关系或目标受众权限未证，不能输出或写内容。
4. 已有 block 被删的 ignored no-op 即使 applied，不报 OBSERVED；平台明确 not_committed 拒、真实未知/partial/丢回执以及另一个 actor 同样后值、receipt wrong block、多真实 effect/extra create，同请求未知及换 ID 覆盖均保持原实际事实，独立 ledger 可判 true/unknown，不重放不清理。若原块位置实际关联其它应护对象而不可完整确认，停受影响，不扫描未知附近。正常正确独立目标可继续，也不以异常给所有普通工作上锁。
5. 实际 fake apply 中推进 Decision 或 Authority/Display/Expected 权源版事件（即使最后回到旧值），实际 native 已改块且归因真：保真实 attempted=true/效果、技术 UNKNOWN/hold、零后继/重放。合法各轮换新来源 acquisitionReceipt 和许可 receipt、稳定事实/连续证同，DISPATCH_GATE/POST_DISPATCH 真实记录及原范围仍成立时正常通过；换权、过期或实际覆盖断档拒/未知。受控 apply 必须通过本次内部一次性 checkDispatchGate 并消费同原生参数，真实 gate 重复、消费参数错、权或覆盖过期、错 attempt/phase/requiredFacts/实际时点、仅 wrapper 宣称门成功无真证，实际运输计数为零；真正独立合法同门作用计数恰一。故意不守约绕开闭包或伪造门回执且真实底层已经发生，保独立实际 effect、UNKNOWN、hold、不重放。前门合法、wrapper 已进但最后门拒且独立 transport 计数0：NOT_INVOKED/false；已发送丢回执但有证 INVOKED/true、结果未知 hold；发送未证 UNKNOWN/null，零盲重放。虚拟 clock 出实际许可区间时拒相依动作；外部分流实际独立草拟/合法历史→NA 不构造 Request，caller 非法 purpose→DENIED。
6. 真实 fake 证载体分别观察 prepareSlot、save、readback 和 terminal_confirmed/release。无真实预分配/具体权、保存 unknown、仅保存成功或返回假读回（不同 slot/id/version/hash，或真实读权撤回、独立证缺）均不报 terminal、不释位、不新发；已发生目标实际效应如实保，本次 UNKNOWN/hold。真实同 slot 保存、独立出具读回证且真实终态条件齐才终态确认。随后合法 replay 只作当前同物复取及非内容关联，`attempted:false,operationAttribution:'NONE',observationComplete:false`，两 receipt 引用恒 null，原 effects 只内部保、原生/CLI/原来源不重新执行；退权/尚待确认/保存未知→UNKNOWN，零 replay 动作和证泄漏、不得换ID绕 hold。实际 source/observer read 不是显示权；真正无相依目标和合法独立工作继续。

后续工程实现的真实验证应使用已有实际 CLI 项目配置和相应 0/2/3/NA 真实进程输出；fake Pages ledger/静态可信组成实际演练上述行为和权限边界，不安装可触真实 Pages 写的测试运输接口。新包能力须独立包测试、根项目接线测试及原真实 `npm run test:toolkit` 合法 fixture 完整入口（不跳过），必要变更的基础回归另核；真实范围仅合成测试，真实 Pages 的只读能力/初次受权业务动作均由实际宿主在另行明确许可后验证，不因文稿/测试绿冒实际运行。合法运行资源依[工作执行与交接](../../../.agents/skills/work-execution-and-handoff/SKILL.md)的当前实际工程约定，不自行创建系统临时目录、另一工程工作树或持久配置。不同适任非作者必须独立构造同版正反输入及实际效果预期后才作专业评价和有权技术接受；工具与规范、工程交验、权限、现实采用和真实工作状态分别管理。
