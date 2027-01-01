# 高影响完成报告事实校验

## 1. 作用
仅现有 Work 关闭现况、Milestone 现况、工作集合登记三类高影响完成声明，选定正确路径在真实足够证后只送相称的完成事实。未证或矛盾零该完成发送，可另报真实待核，不生成状态或决定，不代 0.2/0.3/#525，不强迫普通报告、其它 Scope 或全平台。现 Toolkit 独立 `completion-report-fact-check.mjs`、同名 `specs/` 和 `test/`，薄项目固定入口 `scripts/product-development-completion-report.mjs`；纯 Node 无新增依赖、动态执行或服务。真实 Root 组合沿已证实际 gh 定向读→同次确证校验→封闭渲染→实际 send；raw-send 仍未禁。

## 2. 输入独立
`prepareCompletionReport({schemaVersion:1,claim,expected,observation,actionEvidence?})` strict record，`claim={claimId,kind:OBSERVED_STATE|ATTRIBUTED_EFFECT,scope:WORK_STATE|MILESTONE_STATE|WORK_REGISTRATION,target,facts}`；`expected={claimId,scope,target,source:{sourceRef,sourceVersion},facts}` 从已经存在的真实有权决定或当前正式合同独立取得，不从待验 observation 反建；新登记对象初始 native ID 未知，先真绑定计划稳定对象，再由实际 create 回执或独立正式固定对应身份。`observation={claimId,scope,target,queryRef,observerRef,readStartedAt,readCompletedAt,facts,coverage}` 均实际同 claimId、scope、target；共同 repoId、稳定 native ID、number 正整数，不能名称或数量代。宿主读取前确认真实角色、范围和权限，实际 gh 进程、原响应、源版本、独立人及访问许可由外层真取；共同账号或字面 observerRef、authorityRef、配置 Boolean、schema 都不证明。缺权限、独立预期或真实取证能力先停止，纯函数不访问工具、不自授。

## 3. 三个 typed scope
同一断言字段须与 expected 及实际 facts 精确匹配，未主张分支不增读；不能凭其它证补该断言。
- WORK_STATE：`target={repoId,workId,number}`；`facts={issueState:OPEN|CLOSED,stateReason?:COMPLETED|NOT_PLANNED|REOPENED,project?:{projectId,rowId,optionId,status},event?:{eventId,kind:ClosedEvent|ReopenedEvent|ProjectStatusChanged,occurredAt}}`。声称项目状态则实际完整 projectItems 及唯一未归档同 row、Project、option，声称 event 则实际同对象唯一事件和 timeline 相应完整范围。仅当前 issue 状态无需 event 或 attempt，项目未证不冒 Done。
- MILESTONE_STATE：`target={repoId,milestoneId,number}`；`facts={milestoneState:OPEN|CLOSED,members?:[{workId,number,issueState?,project?:同上}]}`。声称完整成员或完成须独立真 exact member identity set 及真实完整页；声称成员状态逐个实际证；所有成员关不能推里程碑本身 CLOSED。只称里程碑当前 OPEN 或 CLOSED 而不表达成员整体完成则实际单对象状态足。
- WORK_REGISTRATION：`target={repoId,milestoneId,number,projectId}`；`facts={works:[{workId,number,title,body:{byteSize,sha256},labels:[string],issueState,milestone:{milestoneId,number},project:{projectId,rowId,optionId,status}}],nativeRelations:[{kind:HARD_BLOCKED_BY|PARENT_OF|LOCAL_RELATED,fromWorkId,toWorkId}],contractStatements?:[{workId,sourceVersion,statementSha256}]}`，仅已批准的本次确切登记集合和所称相应关系而非全仓。完整登记时 title 实际原生值严格同独立批准 title，不能由正文摘要代；body 实际 UTF8 原字 B/SHA、labels 集合、milestone、issue、Project 实际同物。每个 work 的实际 milestone、project 通过真实逐项原生绑定的字段同 target 身份，不能把 caller 共同 target 冒实际归属，Project 仍须唯一未归档目标行。硬 edges 被阻挡→直接前件、组成父→子并真两端或等效完整原生证；LOCAL_RELATED 实际双端 relatesTo 同一对 native IDs 及相关完整范围（无序 pair），不冒 hard 或 machine 全图；实际 533↔534 是正邻。独立合同固定声明只可输出“该合同声明局部”，不可冒原生已登记。

## 4. 覆盖、时间、归因
coverage 为每实际 subject+channel 唯一封闭 `{channel,subjectId,queryRef,pageReads:[{requestCursor,endCursor,hasNextPage,observedIds}],observedIds}`；channel 仅 ISSUE、PROJECT_ITEMS、MILESTONE_MEMBERS、LABELS、TIMELINE、HARD_BLOCKED_BY、PARENT、CHILDREN、RELATED。单实体真实无分页读允许如实记录非分页 query，不能伪造页；涉及集合或 edge 实际页序连续、最后 hasNextPage=false、每页及全体 IDs 和 actual 相符。重复、错 row、未全或未证则拒精确完整 claim，不静默缩小。caller COMPLETE=true 不代真实页。
业务 event.occurredAt、独立 read window[begin,end]、真实 send、receipt、visible 是不同时间；UTC 严格解析并保原精度，无法证顺序或实际漂移则拒具体断言，不设无据 TTL。可以报告早于观察的真实历史 event（event<=实际覆盖观察结束），只表达截至真实 readEnd 当前观察；准备阶段不得预填未来 sentAt。发送前已知漂移重新实际取读。发送实际 receipt 后验核同次真实 send 不得早于必要事件或观察，若之前真的已发送则保真实效果并纠正，不冒历史未送。ATTRIBUTED_EFFECT 额外 `actionEvidence={operationId,attemptId,requestDigest,targetDigest,dispatchRef,receiptRef,nativeEffectRefs,dispatchTime,receiptTime}` 同真实有权请求及实际 dispatch，独立实际同一 attempt、对象的 effect 或真实等效因果及可证时序；仅最终状态对上或成功文字不够，缺归因拒原 claim，需另外准备限定 OBSERVED_STATE（不自动改 claim）。

## 5. 摘要、输出与实际发送
严格记录白名单、仅指定 nullable，禁止 undefined、NaN 和未知字段；UTF8 JSON canonical，固定 Unicode 不 normalize，对象键 code point 排序，数字 safe integers，集合（member、works、labels、relations、coverage、IDs）按唯一稳定 tuple 排序且重复拒，pageReads 按真实原序。SHA256 按 schemaVersion 与 schema 类型域分隔；claimDigest 实际绑定本次 claimId、kind、scope、target、断言和 expected 独立 source identity/version 及相应预期；observationDigest 实际绑定同次 query、readWindow、coverage、核用事实。
输出 `{disposition:SEND_OBSERVED_FACT|SEND_ATTRIBUTED_EFFECT|BLOCK_COMPLETION,reason:OK|MALFORMED|IDENTITY_MISMATCH|EXPECTED_UNRESOLVED|INCOMPLETE_COVERAGE|FACT_CONFLICT|TIME_UNKNOWN_OR_CONFLICT|ATTRIBUTION_UNRESOLVED|UNSUPPORTED_SCOPE,claimDigest?,observationDigest?,readCompletedAt?,confirmedFacts?,unconfirmedScope?:枚举[]}`，confirmedFacts 仅相符的三 scope typed 投影与主张字段，绝不任意对象、原文或自由诊断透传。固定模板只渲染已核事实和截至实际观察时间（有证历史事件时间可另写），根同一受控 Host 实际绑定本次 claimDigest、observationDigest、实际消息 bytes/hash 与实际目标后 send；PASS 之后不可自由追加整 M12、全书已成、发布或更强归因。BLOCK 完成 send=0。
后验三个独立层次：①平台实际确认受理、提交（真实同一目标、实际 messageId、receipt、time、可证内容绑定）；②目标对话中实际存在同次消息（真实合法 read exact identity/内容）；③用户实际已读（无专门真证始终 UNKNOWN）。三者不互代；未知只核同次真实可查元，不重发或探其它隐私。纯函数 precheck 不声称已经发送。固定公开参考 [DSH 委派执行规范](https://github.com/irideas/dsh-plugin-dot-use-dsh/blob/db39d991d75be2a455f1201cc612d13e933a176f/specs/04-execution.md#L47-L50) 及 L82–83、89、95、108–109 仅支持过程和后验分立，不是本项目正式现权。

## 6. 必测
- #517 错误真送 07:46:13.408101 早于 ClosedEvent 07:46:20、Done 07:46:23、独立观察 end 07:47:29.1511964，replay precheck fake completion sender=0，后验保真的历史发送但判错；真纠正 07:47:42.443534 后于合法观察，为现况及历史事件合法正邻，无 attempt 合法，强归因仍拒。
- M11 517/518/519/520 正确四 vs 错 508/517/518/519 同数拒；成员均闭而 Milestone OPEN 不能称后者闭。
- M12 实际 approved exact3：title、body B/SHA、labels、真实各 work milestone/project/行、硬组成和双端 local 正邻；即使正文及其余都同但 title 错，完整登记拒、fake completion sender=0；共同 target 表面正确而单项实际 Milestone 或 Project 归属错、未知或未真实逐项绑定亦拒 0，正常实际同物过。首实际宿主摘要未知 BLOCK/0，后真实 fresh 核 08:17 真 send accepted 作为自然正邻，绝不重发；合同声明非原生、错 row/id/hash/端、缺页、重复、不完整、expected 从 observed 反建（外层 Host 须真实守）、伪授权或漂移拒。
- Canonical 不同合法集合顺序同、异身份日期 scope/expected version 不相同；PASS 后非法增义、错消息绑定或目标、未知 receipt 不重复。Fake 受控 sender 实际次数、纯函数外部零调用；非私域合成样例和可核实际元，禁止新造 Work、真用户发送或关项。

## 7. 责任与限域
报者交真实原件，观察者独立真取原生身份、角色、权限、覆盖和观察，预期由真实治理决定而非结果反建，实际获权 Root 或报者使用已证组合，仅发送该 scope。真实 Root 首次 BLOCK、第二 PASS 已证明受控路径有限可用，不证明外部原生 raw 发送禁、普遍可信传输或全局强制、其它各 Scope 或工作合法性。实际固定 Node Host 绑定若无法证，保未接入，使用当前合法已证选定组合及独立后验，不把未实现能力正式采用或变普遍门。
