# 工作关项准备性与独立来源

## 目的和定义

在当前实际 Work 需要关项判断时，将已获权的真实独立来源、准确合同版、评价与实际证据、有权整体决定/行动许可、原生及必要关系观测接在一起。部分可合法取得的来源应独立观察，未知部分明确保护；不是执行关项、完整现权解析服务、额外一律必跑门或第二状态源。

## 接口和对象

[close-work-readiness.mjs](../close-work-readiness.mjs) 导出 `createCloseReadiness({resolveAccess,ports})` 的只读 `inspect(request)`。可信组成根安装实际 resolver、native/C/D/F 独立来源 port，不由请求注册。request 为 requestId、actor、work、contract（可 null）、scope（whole-work）、mode（current/historical）、asOf（当前 null 或明确 UTC 历史时点）、target（number/issue/project 稳定身份）。没有具体目标身份或访问权时不探目标。

每次相应实际读取先独立确认作用、身份、对象、sourceIdentity/sourceVersion、sourceScope、具体授权 receipt、实际有效期及允许取得的内容；读取后再查有效条件，实际源同时绑定工作、范围、来源版本和真实观察/取得。C 负责合同、要求和实际结果/缺失及固定表示，D 为独立逐义务评价与评价权、合法充分证据，F 为前件、后继、退出、真实有权决定、动作许可及实际占用的独立来源；来源独立取得、不是工具自证或这些岗位替真实有权者发决定。具体来源的 SafeRef、作用、观察时间/覆盖与适用实际决定及其有效期分别，部分未证不伪造完整 source。

- `requestedVersionPresent` 仅表示请求中有非空合法版本标识。
- `contractVersionKnown` 只有可信 C 的独立确切 Work/Scope ContractVersion、真实合同来源及其当前或明确历史有权适用证、时间和对象同物已核才能为真。C 的 `contractVersionRef` 绑定已经独立合法取得的真实合同版与实际来源、定位、适用权源及时间；它只对现有可信来源做机械绑定核验，不是新自签凭证。其它评价/Decision/关系覆盖缺不抹掉已确证合同版，但仍不能 READY。请求非空、原生 body 摘要/编辑时间、同文字或工具状态不能建立合同版。
- 合法历史的读取或明确历史采用的证据不是今天 current READY。Outcome 若实际缺确切固定表示证，不凭观察 ID 或时间造版本。

`createProjectReadiness` / 项目 `observeNativeReadiness` 的接入约束见[组成根说明](../docs/composition.md)。真实运输必须由独立有权的可信组成根按每次具体合法作用安装；默认没有 live body 运输路径。实际内容/关系只能取有权的同一对象和应有覆盖，不从未知关联扩查。

## 判词与输出

合法部分 C/D/F 在范围内各自被观察或未取，安全来源、范围、实际缺证与覆盖分别表达。全当前准备仅当同 Work/合同固定版、整项必要集、评权和合法独立证、真实有权整体决定及具体行为许可、原生和必要关系/占用覆盖复读同物才由原 `assessClose` 产生 READY。实际已证同 Scope 必要结果缺失等可 DENIED；无真实独立证、冲突、变化、未覆盖或历史用途为 UNKNOWN。不因机械状态、局部来源或 NULL 合同阻断已合法独立部分，也不将其伪装整体验收。

输出白名单只保真实必要安全元、SafeRef/定位/作用与缺证；不回显任意 payload、body 或额外字段。READY 不授行为权限，`actionAuthorized:false`、`nativeMutationAvailable:false` 和 `dependentRelease:false` 保持。

## 可构造的只读输入、可信端口与证据

request 精确字段 `{requestId,actor,work,contract,scope,mode,asOf,target}`，前五同关项请求（contract 可 null，不以空字符串代未知），scope 只能 whole-work，mode=current 时 asOf=null，historical 时为真实过去 UTC ISO 毫秒时间。target 精确 `{number,issue,project}`，number 正安全整数，issue/project 为稳定安全标识；身份不明不查询。以下 B 表示完整 request 的实际绑定，b 表示 `{work,contract,scope}` 的关项事实绑定。

- `createCloseReadiness({resolveAccess,ports:{native,C,D,F}})` 中每一个被安装 port = `{provider,sourceIdentity,sourceVersion,read}`，C/D/F provider 不重复，来源由可信组成根实际选择；可缺失一个来源（报告 UNKNOWN，不补虚构事实）。resolveAccess 每次接收 `{binding:B,channel,provider,purpose:'inspect-close-readiness',action:'read-bound-source'}`，须从独立真实许可取得以下实际收据：同一 `binding,channel,provider,purpose,action` 五字段，以及`verdict:'ALLOW',effective:true,source,permission,revision,accessReceipt,sourceIdentity,sourceVersion,sourceScope,capability:'authorized-content',validFrom,validUntil`。严格匹配实际端口与 B，有效期为 UTC ISO 毫秒，闭开区间 [validFrom,validUntil)。metadata-only 不可读取这些内容，未获权对应 port 调用 0。read 接收 `{binding:B,access}`，真实前后确认授权完全相同；两轮重读检测实际事实与权源变更。
- native 返回 `{complete:true,sourceIdentity,sourceVersion,observedAt,target,issue,project,coverage,relationDigest,eventDigest,workflowDigest,mappingDigest}`；target = 请求 target 加真实 item、field；issue `{updatedAt,lastEditedAt,bodySha256,bodyBytes,state,status,viewerCanSetStatus,stateReason,closedAt}`，可额外实际 statusId；project `{updatedAt,optionId,status}`。时间为真实 UTC ISO 毫秒，lastEditedAt/closedAt 可 null；摘要为小写十六进制 64 位，bodyBytes 非负安全整数。coverage `{uniqueActiveRow,relationships,selectedEvents,workflows,statusMapping,beforeAfterMatch}` 为布尔，唯一行和前后匹配必须 true 方能消费其余来源；其他可能 false 则保合法部分，不能完整 READY。公开附加关系 count 仅真实已取，不能推断具体关系身份。原生体不回显，不用体摘要决定专业合同版。
- 专业 envelope（C/D/F）必需 `{channel,provider,binding:B,sourceIdentity,sourceVersion,accessReceipt,accessRevision,sourceProof,coverageProof,acquisitionProof,complete,authorityRevision,observedAt,nativeBasis,payload,sourceRef,applicability}`，实际观察时间落在本次端口读取期间及授权有效期内，sourceProof 等为真实证定位，complete 允许 false。nativeBasis 为 `{issue,project,item,field,issueRevision,lastEditedAt,bodySha256,rowRevision,optionId,relationDigest,eventDigest,workflowDigest,mappingDigest}`，与独立真实 native 同物同观察（issueRevision/rowRevision 是各 updatedAt）。安全输出只含白名单，不能由任意 payload 透传。
- sourceRef 精确 `{type,namespace,objectId,version,locator,scope,use,asOf}`。scope 等于该 port 的 sourceScope，version 为 sourceVersion 或 null；其余标识为安全 atom（字母数字开头，后仅 _ . : @ # -，最长 161），use/current-historical 与相应 asOf 同义。applicability `{verdict:'APPLICABLE',sourceIdentity,sourceVersion,locator,scope,use,asOf,decisionRef,authoritySourceRef,effectiveFrom,effectiveUntil}`，由具体实际权威采用和时间证确认，在观察时（current）或该历史时点有效；effectiveUntil 可 null。sourceIdentity/sourceVersion/locator/scope/use/asOf 需同真实来源和用途；不是自填 effective 或刚修改时间证明当前采用。缺上述适用证可保明示部分但不能作为完整事实。
- C.payload 完整精确四字段 `{contract,fulfilments,absenceObservations,actualVersions}`；前 3 同 [close-work](close-work.md) 的独立事实，每个 PRESENT 实际结果还必须唯一实际版本证 `actualVersions[]:{binding:b,result,scope,actual,representationVersion,kind,source,representationProof,authorityRevision}`，kind 对 Artifact 是 fixed-artifact-version、对 Outcome 是 fixed-outcome-observation，真实 representationVersion 等于 actual.version。Outcome 无实际固定表示不能造版。C envelope 另有 `contractVersionRef:{type:'ContractVersion',work,scope,version,source,sourceIdentity,sourceVersion,locator,authorityRevision,decisionRef,authoritySourceRef,use,asOf,evidence}`，须同真实独立合同 b、真实 native issue/project、contract.source/effective、来源和采用时间，两个实际观察及许可、native 身份/body 摘要/lastEditedAt 相同才令 contractVersionKnown=true（不要求其他专业成果俱足）。请求版本 non-null 仅 requestedVersionPresent；与真实 C 冲突/当前冒旧/证缺为 known=false。请求 null 而真正同物合同可证则 known 可真，仍需精确请求才能 READY。
- D.payload 完整精确 `{evaluations,evaluationAuthorities,evidenceAccess}`，F.payload 为 `{conditions,decision,authorization,occupancy}`，前各字段按 close-work 的实际独立逐义务证、必要条件和决定/许可；occupancy `{binding:B,authorityRevision,source,observationEvidence,state:'CLEAR'|'BUSY'|'UNKNOWN'}` 为具体当前维护/执行占用证。真实 BUSY 且其余适用证可证则 DENIED；不明不称空。
- 完整 READY 要各独立 C/D/F 同专业 revision、scope=whole-work、同实读 nativeBasis、真实适用与完整精确 payload，已知当前合同、必要结果固定表示和评价/权/证与决定，且全体原生 coverage 与真实唯一行关前态（OPEN/In review、Project In review、closedAt/stateReason null、viewerCanSetStatus true）。相应同 scope 已真证明缺失可 DENIED，即使其它来源不齐；不能用空集合伪造缺失。partial 可返回少字段/null、complete=false 与真实部分 sourceScope，保各实际调用/未取及缺项、UNKNOWN；不可用整项不完整阻断各已合法部分。

## 一组可直接构造的虚构调用

以下续接 [close-work](close-work.md) 的第一个合成例中已完整定义的 request、binding、facts 和 actual（不需要运行其中的作用端口示例）。全部资料来自预置合成内存记录、无真实访问；先构造有效完整当前样本，再构造另一合法未知合同的部分样本。真实组成绝不能从 request 推出许可或实际观察，本例的固定白名单和授权 map 仅属模拟环境。

```js
import {createCloseReadiness} from './packages/product-development-spec-toolkit/close-work-readiness.mjs'
const readyRequest = {...request,mode:'current',asOf:null,target:{number:41,issue:'issue-x',project:'project-x'}}
const iso = n => new Date(n).toISOString()
const digest = '1'.repeat(64)
function sample(partial=false) {
  const r = {...readyRequest,contract:partial?null:'contract-x2'}
  const n = {complete:true,sourceIdentity:'origin-native',sourceVersion:'source-v1',
    target:{number:41,issue:'issue-x',project:'project-x',item:'item-x',field:'field-x'},
    issue:{updatedAt:'2020-01-01T00:00:00.000Z',lastEditedAt:null,bodySha256:digest,
      bodyBytes:12,state:'OPEN',status:'In review',viewerCanSetStatus:true,stateReason:null,closedAt:null},
    project:{updatedAt:'2020-01-01T00:00:00.000Z',optionId:'option-review',status:'In review'},
    coverage:{uniqueActiveRow:true,relationships:!partial,selectedEvents:true,
      workflows:true,statusMapping:true,beforeAfterMatch:true},
    relationDigest:digest,eventDigest:digest,workflowDigest:digest,mappingDigest:digest}
  const basis = {issue:n.target.issue,project:n.target.project,item:n.target.item,field:n.target.field,
    issueRevision:n.issue.updatedAt,lastEditedAt:n.issue.lastEditedAt,bodySha256:n.issue.bodySha256,
    rowRevision:n.project.updatedAt,optionId:n.project.optionId,relationDigest:n.relationDigest,
    eventDigest:n.eventDigest,workflowDigest:n.workflowDigest,mappingDigest:n.mappingDigest}
  const payloads = {
    C:partial?{contract:null,fulfilments:null}:{
      contract:facts.contract,fulfilments:facts.fulfilments,absenceObservations:facts.absenceObservations,
      actualVersions:[{binding,result:'result-x',scope:'content-x',actual,representationVersion:'fixed-x2',
        kind:'fixed-artifact-version',source:'actual-fixed-source',representationProof:'fixed-proof',authorityRevision:'rev-x'}]},
    D:partial?{evaluations:[]}:{evaluations:facts.evaluations,
      evaluationAuthorities:facts.evaluationAuthorities,evidenceAccess:facts.evidenceAccess},
    F:partial?{conditions:[],occupancy:null}:{conditions:facts.conditions,decision:facts.decision,
      authorization:facts.authorization,occupancy:{binding:r,authorityRevision:'rev-x',
        source:'occupancy-source',observationEvidence:'occupancy-proof',state:'CLEAR'}}
  }
  const versionRef = {type:'ContractVersion',work:'work-x',scope:'whole-work',version:'contract-x2',
    source:'source-contract-x2',sourceIdentity:'origin-C',sourceVersion:'source-v1',locator:'loc-C',
    authorityRevision:'rev-x',decisionRef:'adopt-C',authoritySourceRef:'authority-C',
    use:'current',asOf:null,evidence:'actual-contract-proof'}
  const ports={}, grants=new Map(), calls=[]
  const start=Date.now()
  for(const channel of ['native','C','D','F']) {
    const provider='provider-'+channel, sourceIdentity='origin-'+channel, sourceVersion='source-v1'
    const sourceScope=partial&&channel!=='native'?'part-'+channel:'whole-work'
    grants.set(channel,{binding:structuredClone(r),channel,provider,purpose:'inspect-close-readiness',
      action:'read-bound-source',verdict:'ALLOW',effective:true,source:'grant-source-'+channel,
      permission:'permission-'+channel,revision:'permission-v1',accessReceipt:'access-'+channel,
      sourceIdentity,sourceVersion,sourceScope,capability:'authorized-content',
      validFrom:iso(start-60000),validUntil:iso(start+600000)})
    ports[channel]={provider,sourceIdentity,sourceVersion,read({access}){
      calls.push(channel)
      if(channel==='native') return {...structuredClone(n),observedAt:iso(Date.now())}
      return {channel,provider,binding:structuredClone(r),sourceIdentity,sourceVersion,
        accessReceipt:access.accessReceipt,accessRevision:'permission-v1',
        sourceProof:'source-proof-'+channel,coverageProof:'coverage-proof-'+channel,
        acquisitionProof:'acquisition-'+channel,complete:!partial,authorityRevision:'rev-x',
        observedAt:iso(Date.now()),nativeBasis:basis,payload:structuredClone(payloads[channel]),
        sourceRef:{type:'professional-'+channel,namespace:'sample',objectId:'object-'+channel,
          version:sourceVersion,locator:'loc-'+channel,scope:sourceScope,use:'current',asOf:null},
        applicability:{verdict:'APPLICABLE',sourceIdentity,sourceVersion,locator:'loc-'+channel,
          scope:sourceScope,use:'current',asOf:null,decisionRef:'adopt-'+channel,
          authoritySourceRef:'authority-'+channel,effectiveFrom:'2000-01-01T00:00:00.000Z',effectiveUntil:null},
        ...(channel==='C'?{contractVersionRef:partial?null:versionRef}:{})}
    }}
  }
  const readOnly=createCloseReadiness({ports,resolveAccess({binding,channel,provider,purpose,action}){
    const a=grants.get(channel)
    if(!a||JSON.stringify(binding)!==JSON.stringify(r)||a.provider!==provider||
       a.purpose!==purpose||a.action!==action)return null
    return structuredClone(a)
  }})
  return {r,readOnly,calls,grants}
}
const whole=sample()
const ready=await whole.readOnly.inspect(whole.r)
console.log(ready.readiness,ready.contractVersionKnown,ready.actionAuthorized,whole.calls.length) // READY true false 8
const incomplete=sample(true)
const partial=await incomplete.readOnly.inspect(incomplete.r)
console.log(partial.readiness,partial.requestedVersionPresent,partial.contractVersionKnown,incomplete.calls.length) // UNKNOWN false false 8
const deniedSource=sample(true)
deniedSource.grants.get('C').verdict='DENY'
console.log((await deniedSource.readOnly.inspect(deniedSource.r)).readiness,
  deniedSource.calls.includes('C')) // UNKNOWN false
```

实际 project 的 `observeNativeReadiness(target,{read,access,resolveAccess})` 是专业固定 transport 适配，read(args) 必由真实有权组成安装（可异步，返回固定 gh 的已解析 JSON），access 用上述 native 收据但必须匹配项目内固定 provider/sourceIdentity/sourceVersion（分别为 `book-native-readiness-provider`、`github:book-project-native`、`native-readiness-v1`，见 [接线源码](../../../scripts/product-development-close-work.mjs) 的 readinessRoute），sourceScope whole-work 或 native-body-observation。每次实际命令前重证同一收据；顺序为合法 metadata、限定同对象扩展 body/row、同查询复读、metadata 复读。端口完全不接外部任意 query 或 URL；原生 incomplete/关系未知停相依，不遍历未知关联目标。没有真实可信 transport 或 resolver、caller 塞 ALLOW/布尔、CLI `--readiness` 不能启动 body。传统 `--read-only --issue NUMBER` 仅另已获权原生元查询，不是准备性来源或写。真实接入的独立访问授权、专业证来源仍必须另外真证。
例索引：[包测试](../test/close-work-readiness.test.mjs) 中 “caller nonempty version is not independent true current ContractVersion evidence”、“actual same-scope ContractVersion independently known even if other results or native coverage unknown”、“unknown actual contract version and partial relation still legally consume distinct partial C/D/F”、“native and source diagnostic output is explicit safe whitelist, not arbitrary canary”；项目 [接线测试](../../../test/product-development-close-work.test.mjs) 中 “expanded native binding independently reads same body and row before/after, no raw body” 和 “each native read needs live trusted access; no default body retrieval from caller target”。

### 公共只读结果的消费约定

`inspect(request)` 返回字段实际名为 `readiness`（不是 status），值 READY / DENIED / UNKNOWN，另有 reason（诊断原因标识）。基础字段始终为 `readOnly:true,actionAuthorized:false,nativeMutationAvailable:false,dependentRelease:false,requestedVersionPresent,contractVersionKnown`。后两值默认 false：请求通过结构校验且 contract 非 null 才是 requestedVersionPresent=true；只有前述真实独立 C 版本/实际权源与两次已观察同物绑定证才令 contractVersionKnown=true，不等整项 READY。这些值不是行为许可、签发证或真实固定合同本体。
- 若无效请求、未来历史或首轮 native 无法确认，返回基础字段和相应 reason；首轮 native 未确认时另带 affectedSource:native，**不保证**有 native/sources/missingSources/nativeNecessaryCoverage。缺诊断字段是未形成该观察，不是证明目标内容/效果不存在。
- 若两轮 native/权或可取得来源状态发生变化，返回 UNKNOWN 并保 `priorObserved:{native,sources}` 和 `laterObserved:{native,sources}|null`；不同时间的观察分开，不拼装绿。其他专业源变化有 affectedSource 及后述常规 context。个别实际结果固定表示缺证可另带 affectedResultIndex（fulfilments 的零基位置）。
- 常规 context（两轮 native 同物及可取得状态可比）含 `native,sources,missingSources,nativeNecessaryCoverage`。native 只列安全目标、实际 Issue/Project 状态和时间、体 bytes/SHA、必要 coverage 与可见关系计数等，不含正文；automatic 仍 UNKNOWN。nativeNecessaryCoverage 只反映实际原生六覆盖布尔全真，不表示整项权源或专业结果齐全。sources 为 C、D、F 三个独立记录；missingSources 是未能保有效来源记录的 channel→原因映射，并非所有专业缺项的集合。
- 已保来源为 `{channel,observed:true,sourceRef,provider,observedAt,scope,evidenceReferences,applicability,coverage,missing,full}`。sourceRef 为前述安全 SourceRef 或 null，scope 随实际安全引用，evidenceReferences 仅安全 source/coverage/acquisition 标识（各可 null），applicability 是已确认的安全适用决定/权源/有效时间/用途或 null。coverage 形状 `{sourceComplete,wholeScope,sameNativeBasis,applicabilityProven,actualAccessChecked:true}`；后者只表示此次合法来源观测通过前后访问绑定，不能授新的访问或证明整项义务。missing 为该来源具体缺项标识列表，full 是 missing 为空的机械结果，不独立证明专业内容正确。合法局部 source 可 observed=true、full=false，missing 明示实际未齐，不将它丢为零或填充虚构完整源。
- 未保来源的分支仅返回 `{channel,observed:false,sourceRef:null,scope:null,coverage:{actualAccessAuthorized:false},missing:[...]}`，无 full/provider/observedAt 等其他字段保证；missing 包含本次失败/无 port/未授权等原因及对应必要事实项。actualAccessAuthorized=false 表示该轮未形成可确认的合法来源记录，并非对所有情形（如已读取、后复权失败、记录不绑定）的零调用或“外部无许可”证明。未授权调用前的实际零内容操作须由真实边界观察另证，已发生读取不能抹除。actualAccessChecked 与 actualAccessAuthorized 不作为同一对象的必需对称布尔字段。
- 可比合法历史用途为 UNKNOWN/historical-evidence-not-current，可能附 `historicalObservation:'BOUND'|'PARTIAL',observedAsOf`；BOUND 仅指已知非空真实合同版和各来源完整绑定当时用途，非当前 READY 或后继许可。缺访问、证或前后漂移的历史分支也可能无历史字段，保其真实缺证原因。

例如消费前文完整与部分合成调用既有的 ready/partial 结果，只投影实际接口（不透传任意真实 provider payload 或私域字段）：

```js
const project = o => ({readiness:o.readiness,reason:o.reason,
  requestedVersionPresent:o.requestedVersionPresent,contractVersionKnown:o.contractVersionKnown,
  nativeNecessaryCoverage:o.nativeNecessaryCoverage,
  sources:o.sources?.map(s=>({channel:s.channel,observed:s.observed,
    scope:s.scope,full:s.full,coverage:s.coverage,missing:s.missing})),
  actionAuthorized:o.actionAuthorized,dependentRelease:o.dependentRelease})
console.log(project(ready))   // READY, true/true, native coverage true; C/D/F observed/full=true, missing=[].
console.log(project(partial)) // UNKNOWN, false/false, native coverage false; C/D/F observed=true, full=false, nonempty missing.
// 两者 actionAuthorized=false, dependentRelease=false；早退/漂移应从实际出现的字段单独判读。
```

完整 READY 仅提供有据准备性，真实关项执行须另有有效具体授权和实际作用路径。DENIED 根据真实明确缺/拒原因处理；UNKNOWN 以实际来源记录、missing、missingSources 或漂移证找到最小待证项，仅追查真实授权及必要相依范围，保已发生合法部分观察，绝不为补满盲查内容；历史目的保持其时间范围。输出只公开实际白名单内的必要安全诊断，原专业 payload、body、任意附带字段不应由调用方再扩面暴露。

## 关项准备性诊断：逐义务覆盖契约（目标规格 0.2.0）

本节定义私有包 0.2.0 的目标公共契约，不宣称上述既有无版本诊断已实现本节能力。既有 request、稳定身份、受权 transport、native-readiness-v1、只读 inspect/assessClose、原权威关系诊断及其适用范围保持；不增加现实写端口、授权中心或工作状态副本。核心目的不是增加全局通过条件，而是让真实已合法观察的局部专业事实可被独立消费，精确指出应知、实证、未证、相依及其所处作用域，避免将某个数组有值、来源完整度或者泛缺减少误作整个必要集已满足。

### 1. 必要义务的真实基准

从当前真实已知合同版本出发建立必要集合，不从 D/F 自报次数、原生 Issue 状态、工具配置或当前结果反推合同。以既有 b={work,contract,scope}、固定 ContractVersion、真实当前（或明确合法历史）来源与作用时点、authorityRevision 为共同绑定。对同一合同：
- expected 每项唯一真实 result id、necessity、type、expectedScope（既有 contract.expected[].scope）、非空且唯一 criteria、每 criterion 唯一真实 obligation；保 result×criterion×obligation×expectedScope 的实际语义身份。合同 conditions 每项唯一 id、kind（prerequisite/successor/exit/relation），类别齐备依既有 assessClose，而不是每类别强制某个项目通用检查或任意数量。两类集合只枚举合同中真实声明的义务，不能把全书、全项目或跨域独立责任一律变成本次前件。
- `coverage.expectedSetKnown` 是独立确证整个必要义务**清单**，不是所有义务已满足。仅当 C 的合同版、实际合法来源、稳态当前或明确历史适用、whole-work 合同本体完整覆盖真证、expected 与 conditions 的必要结构及唯一键严格成立、前后同一固定清单均证时 true。合同清单的身份、完整性或结构未知、结构无效、重叠身份冲突或实际跨轮漂移均为 false；清单真实固定中某个 CONDITIONAL 的适用性未证不等于清单未知，须按下面的诊断专用结构表达。空列表、非空列表、请求中的 token、`contractVersionKnown=true` 或 generic complete 单独不足。
- C 可能真实知道完整固定合同而其成果/固定表示、缺失观察尚不齐。为独立表达这一事实，可信 C envelope 可带精确 `inventoryCoverage:{binding,sourceIdentity,sourceVersion,contractSource,authorityRevision,use,asOf,complete,coverageEvidence}`。binding 同真实合同 b，contractSource 为 contract.source，sourceIdentity/sourceVersion、authorityRevision、use/asOf 对应真实 C 来源、适用和合同版；complete=true 与 coverageEvidence 是当次独立合法确证合同本体清单完整的事实，不由 caller 自填。C 整体 complete=false 时只凭固定可证合同与该真实独立覆盖才能说清单已知；若整体 complete=true 且已有真实整个合同覆盖、原严格合同或真实独立该覆盖已证，可消费既有来源，不强造重复证据对象。coverageEvidence 是已有合法证定位，不是新自签或另一权威。缺证不返造清单；true 必须和实际 contractVersionKnown、实际严格结构及前后同物一致，不能因字段自填 true 改判断。
- REQUIRED 必要；CONDITIONAL 在**诊断库存**必须保 `applies,applicabilityEvidence` 两字段：真实同 Work/合同/具体义务的适用证成立时为布尔 `applies:true|false` 与真实证定位（false 仅证明具体不适用，不能以拒绝访问代不适用）；适用证确实未明时只用精确 `applies:null,applicabilityEvidence:null`。这对 null 是合法的不确定适用性描述，不是虚构条件或不合法清单：完整固定库存的身份/结构仍可确证，不能因此抹掉 expectedSetKnown=true；字段漏、错类型、null 与非 null 混搭、实际清单未知/结构错则不冒合法库存。布尔和定位若不能获真实适用证确认，仍不得给不适用或通过。诊断库存允许 null 不改变原完整 `assessClose` 的真实适用与必要条件规则，不能把 null 当 false 或据诊断清单完整进入 READY。OPTIONAL 非必要、不自动变关项门，与有证不适用、适用未知分立。如合同明确不适用，仍保其真实依据定位与状态，不将其它作用域的证替代。合同没有声明的义务不能由本工具创造。对 result/criterion/condition 未经独立确证覆盖的清单，仅报告不明与保留已合法源事实（可单列未关联的实际局部观察），不能输出空必要清单表示闭合。数量由真实清单派生，不写固定数。

#### 适用证定位的可展示投影

适用判词的真实私证（原 contract.expected[].applicabilityEvidence）与向当前诊断消费方展示定位是不同作用。私证仍由原实际可信 C / assessClose 用于适用判断，不作为公共 locator，也不因其词法安全或已有合法内容读权就自动输出。本契约仅新增一种可选可信 C envelope 扩展 `applicabilityPresentations`（原 C.payload 不增加字段；不改变 request 或注册新读权/授权服务）。其为逐结果的数组，记录严格且只含：

`{binding,audience,purpose,result,expectedScope,sourceIdentity,sourceVersion,authorityRevision,applicabilityEvidence,projectionEvidence,locator,verdict,permissionSource,permission,permissionRevision,permissionReceipt,validFrom,validUntil}`。

- binding 使用既有完整 B（包括本次 requestId、actor、work、contract、scope、mode、asOf、target），必须与实际独立有权读取及当前 C envelope 绑定一致。audience 为此接口的当前实际诊断接受者 token，精确等于可信宿主已真实核定的 request.actor；本接口不接受 caller 新填受众，不自动延展到群组、其他人或下游分享。无法独立确认当前实际受众/actor 同一时不展示。purpose 必须是 `present-applicability-evidence-locator`，不能把 read-bound-source 权当这一项展示权。
- result、expectedScope 为 C 已知固定合同的实际结果及该精确作用域，唯一对应真实 CONDITIONAL，sourceIdentity/sourceVersion/authorityRevision 必须同已合法取得的当前 C 真实源/版/权源。applicabilityEvidence 是与该结果实际已确证的原 private proof 精确同一的内部 token，不向输出透传；projectionEvidence 为可信宿主另外已取得的独立真实证关系定位（确证该 locator 指向这份私证获准展示的相应表示，不以该定位或 private token 本身自证），locator 为可供该实际受众显示的 SafeAtom 或 null；它不是正文、原私有值或原证的自动转换。
- verdict 为 ALLOW/DENY/UNKNOWN。permissionSource、permission、permissionRevision、permissionReceipt 为真实独立当前**展示**许可的来源、具体决定/许可身份、版和本次实际收据（非已有 read 授权的改名），各为真实 token 或 null；ALLOW 必须四者及 projectionEvidence、可见安全 locator 全具且有独立真实可信依据。validFrom/validUntil 为实际当前 UTC ISO 毫秒时间（未证可 null），ALLOW 仅于真实展示时点的闭开区间内成立，历史合同使用也核今日展示权限，非 asOf 历史许可。
- 只消费当前可信 C 已合法获得的记录，不自行探 private proof/locator 目标，不接受任意 caller 自填的 ALLOW/字串。每次从独立实际授权来源取得并核准确 audience/用途/Work/合同/结果与精确 Scope/源版/同物表示及有效期；两次对应读取，应能实证该项许可/收据/关系同版同效且显示前仍有效。重复/冲突记录、缺、拒、未证、时间/许可漂移、错键/来源/版/受众/用途、仅词法安全或合法内容读而无独立展示许可均返回该公共字段 null。projectionEvidence 与许可证明等是可信人工宿主已实际核准的必要输入；工具机械核绑定、结构、时效与同物，不认证平台外部主体或创设访问能力，无可信现权事实不假显示。
- 唯一公共适用证定位仍是 expectedResults[].applicabilityEvidenceLocator；仅当该真实私证适用判断已确证并且上述投影许可、绑定与安全表示均成立时输出 locator，否则 null。该可选字段不作为合同/评价/真实行为授权的新前件；展示记录变化或拒绝只停该展示（null），私证此前独立确认的真实适用事实仍由原严门消费。不将单独展示许可变化冒专业权威漂移，也不因展示通过让整体 READY；整个实际 C 合同/权源/其他专业事实真实变化时仍按原漂移规则保护。旧 unversioned 和无投影扩展来源保持可消费，只不假定实际获权展示。
  实施时按已实际取得的记录类型及字段的真实角色区分可另行授权展示的身份定位与仅原用途的证、许可、访问和收据；原生及 C/D/F 读取的 source、permission、revision、accessReceipt 与展示投影的六项私证/许可均属后者，各专业内部证及原用途证引用同样不可复用。合法 Work、合同、原生行及实际观察版本、专业权源/来源版本不是仅因字段名相似而被禁止；它们若需作适用证 locator，仍必须有真实独立展示许可和关系证明。两轮已授权输入只要存在未知无法分类的扩展、预算超限或候选 locator 与任何受限角色的值同一，即仅在这一公共定位返回 null（含历史和漂移快照），不改变原有专业判断、原先合法安全来源引用，也不代表工具可认证宿主或保证外部秘密不泄露。

合成正坏例（从真实独立虚构 C 预置样本造，非实际权限）：同一 result-y 的完整独立 CONDITIONAL 证 `applies:false,applicabilityEvidence:'private-proof-y'`，两个实际受众分别通过各自真实绑定的可信 C composition 读取该合同。对 request.actor='actor-a' 的 ALLOW 记录如下，B 为已实际独立合法取得的完整 request 绑定，两个读取真实同记录/独立许可同版且在有效期内：

```json
{"applicabilityPresentations":[
  {"binding":{"requestId":"req-a","actor":"actor-a","work":"work-x","contract":"contract-x2","scope":"whole-work","mode":"current","asOf":null,"target":{"number":41,"issue":"issue-x","project":"project-x"}},
   "audience":"actor-a","purpose":"present-applicability-evidence-locator","result":"result-y","expectedScope":"content-y",
   "sourceIdentity":"origin-C","sourceVersion":"source-v1","authorityRevision":"rev-x",
   "applicabilityEvidence":"private-proof-y","projectionEvidence":"independent-projection-proof",
   "locator":"displayable-locator-y","verdict":"ALLOW","permissionSource":"presentation-authority-source",
   "permission":"display-permission-a","permissionRevision":"display-rev-a","permissionReceipt":"display-receipt-a",
   "validFrom":"2000-01-01T00:00:00.000Z","validUntil":"2099-01-01T00:00:00.000Z"}
]}
```

当前合成时间若在许可有效期内且最终独立权限亦真，actor-a 的 expectedResults[result-y] 为 required:false/applicable:NOT_APPLICABLE/applicabilityEvidenceLocator:"displayable-locator-y"。另真正 request.actor='actor-b'、requestId='req-b' 的现受众仅获合法读同一合同私证但没有独立展示许可（缺该记录，或其真实 B/audience 对应记录 verdict=DENY、locator=null，不借 actor-a 的 ALLOW），则 required:false/applicable:NOT_APPLICABLE 仍同，公共 applicabilityEvidenceLocator:null。若刻意错用 actor-a 的记录、改 purpose/expectedScope/authorityRevision/sourceVersion、仅给安全字符串、许可过期或两次许可/证关系实际漂移，上述定位同样 null，不改变同一确证适用事实或增真实访问；任何版本均不回显 private-proof-y、projectionEvidence 或展示授权内部原件。独立验收应真观察各自输出与实际受权来源，验证无额外目标读取，且拒绝展示不能倒推该独立合同证不存在。

### 2. D 的完整评价和局部专业观察分立

既有 D.payload 的 evaluations/evaluationAuthorities/evidenceAccess 及完整逐义务确证不变（见 [close-work](close-work.md)）；独立评价的真实对象版、该必要 expected scope、义务、评者权限、独立性及合法充分证据，都需实际成立。C.PRESENT 和固定 actualVersions 不具时，不把局部受检对象/实际图表/证据来源或同摘要冒成完整 Artifact/Outcome。同一 criterion 的多个真正不同受检对象与作用可以各有真实局部判断，不重复计算、也不拼成全项真。

新增可选 D envelope.partialObservations（不混入原 D.payload；无则表示无这类已提供的局部观察记录，并不表示没有局部工作）。其成员必须来自可信 D 专业实际合法取得并描述的观察，严格逐条字段为：

- `{observationId,binding,authorityRevision,result,criterion,obligation,expectedScope,actualObject,actualScope,scopeRelation,scopeRelationEvidence,sourceReportedJudgement,sourceEvidenceLocator,reviewer,evaluationAuthorityLocator,evidenceAccessLocator}`。
- binding 是同 Work/合同/whole-work 的 b，authorityRevision 同实际 D 权源；result、criterion、obligation、expectedScope 必须同 C 实际必要义务（未确认 C 清单时保为**来源报告的未关联项**，不建立必要义务）。observationId 标识实际单条观察而非本次调用次数，不能从受检对象名称猜。
- actualObject 精确 `{type,namespace,objectId,version,locator}`，是独立实际受检对象而非 expected 结果，type 为 Artifact/Outcome/Evidence，version 可 null（不凭编辑时间/观测号造固定表示），locator 是该真实对象已获权可显示的安全定位。actualScope 精确 `{id,locator}`，稳定 scope id 若未证可为 null，但必须有实际具体作用的安全定位 locator；不是把预期 scope 复写成已检范围。
- scopeRelation 仅 PARTIAL 或 UNKNOWN（不是 WHOLE）：PARTIAL 必有独立实际 scopeRelationEvidence 支持该局部与 expected scope 的关系；UNKNOWN 表示关系未证，scopeRelationEvidence 可 null。不能从字符串前缀、包含字符、同源项或同 SHA 推“子域”或完整覆盖。
- sourceReportedJudgement 为 SATISFIED/FAILED/UNKNOWN，明确仅 D 实际来源就具体 local scope 出具的判词；sourceEvidenceLocator 为此 D 来源内实际证/判词定位，已有整个来源 sourceRef 仍在 sources[D] 唯一位置，不重复复制。reviewer/评价权证定位/evidenceAccessLocator 可在未确证时为 null（evaluationAuthorityLocator 为评价活动的实际许可及独立/适任证定位，evidenceAccessLocator 为合法取得相应证据的真实定位）。观察读权、评价义务的独立真实权、合法取证和实际结果用权分立；有这些定位不自动证明真实权限，需可信宿主实际独立核证。在无法证实本地评价权/范围时，只可作为“来源报告”保留、标明局部条件未证，不能冒已独立合法认可，更不能影响 whole readiness。
- 单条须同实际有权 D 读取、来源及实际用途；binding/authorityRevision/必要键冲突、非白名单字段、未知 locator 不因诊断而探读其他对象。匹配的是整个 b、真实 C result/criterion/obligation/expectedScope 稳定键及合法同源、同一适用观察。该绑定确证便是 `bindingStatus:MATCHED`；即使 actualScope.id=null、scopeRelation=UNKNOWN（实际安全 locator 仍在），合法局部仍关联于该必要身份；MATCHED 只表示该身份与来源绑定，不能证明 scope 包含、whole 评价、完整结果或真实局部评价权。**仅**必要身份/合同/稳定适用来源确实未能对应，才作为安全未关联局部报告及问题，不因为实际 scope 稳定 ID 尚无或其关系未知就移出。实际未授权、错 Work 或来源不可保不得建立关联；漂移分别保获权观察，不拼同一绑定。真实同一观察ID重复/同一实际对象、实际 scope 及同一义务证重复视为重复，不增加覆盖；同一实际作用证却相异判词/绑定为 CONFLICT，保可见的安全冲突定位，不能挑一个有利值。不同实际对象或实际 scope 的真实报告不误作重复。未有实际受权观察不得填 NONE/负证明或猜测内容。

部分证不是新 ExpectedResult 种类或允许局部 SAT 自动决定整体。whole 评价仍只能从真实完整 C 实际结果/版（含 actualVersions）和 D 对该完整必要义务独立 evaluation/authority/evidenceAccess 的真实匹配得到；若只有局部 SAT 或 FAIL，整个 expected scope 仍 UNKNOWN。完整真实必要 criterion 的 FAILED 走原 assessor 的 DENIED，局部失败在具体局部仍明确保，可作为专业纠正输入但不能替代完整判定。

### 3. F 条件逐项结构覆盖与真实判词

复用 F.payload.conditions 既有数组，每项由真实 F 来源以 b、合同 condition id/kind、state/evidence 实际形成，并分别核原必要前件、后继、退出或关系。以独立确证 C conditions 的每个 id 为逐项基准，匹配同 Work/合同和 scope、实际 kind、当前适用及证定位、authorityRevision 与原生对应事实。独立合法部分 F 来源可就具体条件给出真实源报告，不能因 sourceComplete=false 丢它，也不能据一行判词想象剩余条件已满足。

对每个必要 condition，分别表达 sourceReportedState（来源实际 SATISFIED / FAILED / NOT_APPLICABLE / UNKNOWN；未形成可归属记录则 null）及该键的结构覆盖（MATCHED / MISSING / UNCONFIRMED / CONFLICT）。MATCHED 指这一真实必要键的独立来源绑定/必要结构及证定位齐备，不意味 state SATISFIED；NOT_APPLICABLE 需要具体独立不适用证，UNKNOWN 诚实保。如果实际已合法获取 F 但没有该已知必需条件记录，应逐条件 MISSING（缺该条件的所需证，而不是证明现实条件失败）。错 binding/错 kind/不适用/过期或范围未知为 UNCONFIRMED；同真实必要键重复、相冲的实际证为 CONFLICT，不从数量猜覆盖或挑有利状态。F 来源自身不可消费或合同清单未证时不能把未知当独立无条件/关闭。真实完整适用 FAILED 的 assessor 原判不降低。

`conditionCoverageComplete` 只表示真实已知 C conditions 每个必要键都有唯一完整匹配的结构/证，未确认清单、任一缺/冲突/未证时 false；可有未满足或明确未知 state，故不等“全部 SAT”。F 的 decision/authorization/occupancy 与逐条件覆盖仍各自独立；不能由一个满足的直接前件推总体接受、退出或实际占用无冲突。实际没有发生现实 close Attempt，不推 NO_EFFECT。

### 4. 诊断输出的精确定义与兼容

目标返回在既有 readiness/reason 及原字段基础上增加 `diagnosticSchemaVersion:2`、`coverage`。原无版本输出由实现现状/旧消费方辨别，不能看到无字段就填新版。原 requestedVersionPresent/contractVersionKnown、readOnly/actionAuthorized/nativeMutationAvailable/dependentRelease、sources/missingSources/nativeNecessaryCoverage 及既有独立漂移观察、原 assessor 先证缺结果 DENIED 路径保持。在现存来源记录的 `full` 和 missing 表达中，只能继续描述来源和结构覆盖的真实缺项，不能冒必要条件已满足；纠正“存在数组就不缺”的兼容标签。例如已知 C 5 项条件但只结构覆盖 1 项时，F.missing 必保 `necessary-condition-and-successor-coverage`；D 不能因数组存在就移除实际未齐的 independent-criterion-evaluations、actual-evaluator-authority、legally-obtained-sufficient-evidence 所对应项。C 缺合同清单仍明确 contract-version-and-expected-result-set/complete-expected-result-set 及真实缺项。整体 `reason` 可保原具体决定原因，与逐项诊断并列，不以 generic 一条吞掉合法局部事实。

新 coverage 是本次诊断的只读安全投影，不存第二状态：
- `expectedSetKnown:boolean`（前述严格含义），`expectedResults` 为真实固定合同结果枚举的安全记录：`{result,type,necessity,expectedScope,required,applicable,applicabilityEvidenceLocator,fulfilmentState,representationKnown}`。required 为 true/false/null，applicable 为 APPLICABLE/NOT_APPLICABLE/UNKNOWN；REQUIRED 为 true/APPLICABLE，CONDITIONAL 仅同实际义务真实有据 true/false 分别为 true/APPLICABLE 或 false/NOT_APPLICABLE，适用未知为 null/UNKNOWN，OPTIONAL 为 false/UNKNOWN（非必要不是有证不适用，无独立适用判词）。`applicabilityEvidenceLocator: SafeAtom|null` 是公共输出适用证唯一定位字段，必须经前述独立可信 C envelope.applicabilityPresentations 中绑定实际当前受众的真实投影记录获准显示（safeAtom 词法仅必要条件，不是业务或访问许可）；没有实际合适证明、没有可安全显示的定位或未授权显示时 null，不另回显实际证文本或任意替代标识。无可见定位不伪造有据，也不自动抹去已经独立确证且可合法显示的适用判断。CONDITIONAL 适用未知时 evaluationRows 相应 required:null、wholeJudgement:UNKNOWN、wholeCoverage:UNCONFIRMED，不能作为 NOT_REQUIRED。fulfilmentState 为 PRESENT/MISSING/UNKNOWN，representationKnown 为 boolean。PRESENT/MISSING 只有真实独立同物/该实际 scope 的证，缺合法充分证为 UNKNOWN；representationKnown 只能来自独立固定表示匹配。不是新 result 业务状态。
- `evaluationRows` 每一条 `{result,criterion,obligation,expectedScope,required,wholeJudgement,wholeCoverage,partialObservations}`；required 为 true/false/null（未知），wholeJudgement 为 SATISFIED/FAILED/UNKNOWN/NOT_APPLICABLE 或 null（非必要 OPTIONAL 无真实评价结论），wholeCoverage 为 MATCHED/MISSING/UNCONFIRMED/CONFLICT/NOT_REQUIRED。wholeCoverage=MATCHED 要实际 C PRESENT 与独立版本证及完整 D 逐义务 Eval/评价权/合法实际证确切绑定，NOT_REQUIRED 只在真实 OPTIONAL 或独立证明确不适用；不是 local 报告数量。
- evaluationRows 的 partialObservations 为已匹配本必要身份的安全局部投影，字段为 observationId、actualObject、actualScope、scopeRelation、scopeRelationEvidence、sourceReportedJudgement、sourceEvidenceLocator、reviewer、evaluationAuthorityLocator/evidenceAccessLocator（真实许可可显示的安全定位或 null）、`bindingStatus:'MATCHED'|'UNCONFIRMED'|'CONFLICT'`、`localEvidenceReferenceStatus:'REFERENCED'|'UNCONFIRMED'|'CONFLICT'`。REFERENCED 仅表示实际来源报告的两类定位均安全可呈现，不证明已经机械独立确证局部评价权或充分证据；缺一或实际权限/定位未证为 UNCONFIRMED，有真实相冲证为 CONFLICT。此新增局部投影不制造第二套评价权判断器，完整评价权仍按原逐义务严门核。具体 result×criterion×obligation×expectedScope、b 以及合法同源/适用观察均匹配则 bindingStatus=MATCHED；actualScope.id=null 或 scopeRelation=UNKNOWN 不改变这个已证关联，不把它等同覆盖/作用包含、局部评价权限或完整 Eval。局部作用关系未知也如实显示关联 source report，绝不标 whole。完整来源 sourceRef 只在 sources[D]；此处定位相对该真实来源，不能被当新的权限。
- `unassociatedPartialObservations` 为同一合法 D 源可安全保留但必要身份/版本/具体有效来源对应未能建立的局部投影（并非仅 actualScope.id=null 或 scopeRelation=UNKNOWN）（同上述字段加来源报告的 result/criterion/obligation/expectedScope，bindingStatus 必为 UNCONFIRMED 或 CONFLICT）。不因未知 C 遗失合法局部，也不从它产生 expectedRows；错对象或权限未证部分不得读或透传数据。
- `conditionRows` 为每个真实必要 `{id,kind,sourceReportedState,structuralCoverage,evidenceLocator}`，structuralCoverage=MATCHED|MISSING|UNCONFIRMED|CONFLICT，evidenceLocator 为实际安全定位或 null；`conditionCoverageComplete:boolean` 如第3节。另 `unassociatedConditions` 保同一合法 F 源实际报告但必要键对应未证的安全 `{id,kind,sourceReportedState,structuralCoverage,evidenceLocator}`（structuralCoverage 仅 UNCONFIRMED/CONFLICT），不可从此制造 C 条件。`issues` 为固定、可解释的诊断原因集合（至少 inventory-unconfirmed、invalid-partial-observation、duplicate-partial-observation、conflicting-partial-observation、unassociated-partial-observation、condition-coverage-incomplete、condition-conflict、unsafe-projection、observation-drift 等有界类别；不可用 provider 任意字符串作诊断码或直接输出 unknown 键）。每项为 `{reason,result?,criterion?,conditionId?,observationId?}`，可选定位仅为已授权可显示的真实安全标识，缺真实定位时仅原因。
- expectedSetKnown=false 时不声称已知必要枚举：expectedResults/evaluationRows/conditionRows 不报告成完整必要集，默认空，仅保明确来源报告及 unassociatedPartialObservations/unassociatedConditions 的合法可见局部内容，conditionCoverageComplete=false，issues 明示 inventory-unconfirmed；安全投影不能完整呈现某键时标 unsafe-projection 并将相应覆盖未证，不用假 token、前缀截断、原文或 hash 冒身份。
- 基础早拒/未知无合法观察时仍是新版基础契约及上述空/未知 coverage；无行为许可、无相关目标读取。两轮原生/权/专业实际源有冲突时 readiness UNKNOWN，公共顶层 coverage 不合并成可信必要集；保 priorObserved/laterObserved 的原独立安全来源及各自许可下真实可见的局部、条件诊断（若后一轮未形成则 null），不把一次合法观察假零或第二次拒后读取旧内容。两轮各自诊断为观测事实、不判跨轮合同已知或当前整体完整。历史观察保其真实 asOf 和原 historicalObservation 判断，不将其用于今日关项 READY。
- 汇总覆盖字段、局部报告、sourceRef 和证定位只能经实际获得且允许向该诊断消费方显示的白名单。安全 ID 采用既有 safeAtom 规则，枚举固定白名单；不能透正文、任意 payload/unknown 键、自由文本、私域许可秘密、嵌入任意 URL/路径、canary 或把未知对象自行解引用；若不可安全呈现则标缺证/不安全投影而非泄漏或猜测。所有安全 token 是已取得证定位，不是令牌权限。正当无关合法工作不受该诊断机械阻断。

整体评判与投影分立：C 已证同实际必要结果 MISSING 可仍依原 assessClose DENIED，即使其它不全；完整真实必要 Eval FAILED 或真实条件 FAILED 的原 DENIED 判也保持。其它原严门 READY / DENIED / UNKNOWN 不因新增诊断、部分报告或受检 Scope 的字符串恢复或降级；未授权不调用，其余合法部分照常只读，任何结果不授权执行。

### 5. 可构造的合成实例与独立验收判据

以下目标新版实例以本规格前面的虚构 sample 完整请求/来源、C 已合法独立确证同一 contract-x2 为基础。例中的输入为可信真实**合成**源的增量，不能用于现实授权或执行。以两个实际必要结果/各自 criterion 对应占位身份 result-x/criterion-x/obligation-x/content-x 与 result-y/criterion-y/obligation-y/content-y；C 实际合同包含下列五个必要条件 cond-prerequisite、cond-successor、cond-exit、cond-relation、cond-second-prerequisite（第二 prerequisite 仍独立条件），合法全清单同一来源经两个观察固定，具体 D/F sourceComplete=false。C 的完整固定清单证例如 C envelope.inventoryCoverage={binding:b,sourceIdentity:'origin-C',sourceVersion:'source-v1',contractSource:'source-contract-x2',authorityRevision:'rev-x',use:'current',asOf:null,complete:true,coverageEvidence:'whole-contract-inventory-proof'}；其 contract.expected 是上述两条完整实际结果定义（均 REQUIRED，各自单一 criterion/obligation、Artifact/Outcome 类型按实际独立固定合同给定），contract.conditions 就上述五个完整唯一 id/kind，各同真实固定合同；fulfilments/actualVersions 未齐不能虚构 MISSING 观察。C contractVersionKnown=true，但真实 PRESENT/fixed actualVersions 未齐。D 源具如下两条独立局部记录（第二条同一 criterion 但实际受检对象和具体作用均不同；对另一真正必要 criterion 尚无局部或全评价，不冒已完成）。从标准 sample 的真实 D envelope 中分别取得下列新增字段；真实 D 本地证据、身份、权限和 Scope 由独立合成来源预先定义而非从请求反造：

```json
{"partialObservations":[
  {"observationId":"obs-a","binding":{"work":"work-x","contract":"contract-x2","scope":"whole-work"},
   "authorityRevision":"rev-x","result":"result-x","criterion":"criterion-x","obligation":"obligation-x","expectedScope":"content-x",
   "actualObject":{"type":"Evidence","namespace":"sample","objectId":"evidence-a","version":"v1","locator":"section-a"},
   "actualScope":{"id":"subset-a","locator":"local-a"},"scopeRelation":"PARTIAL","scopeRelationEvidence":"relation-a",
   "sourceReportedJudgement":"SATISFIED","sourceEvidenceLocator":"finding-local-a","reviewer":"reviewer-a",
   "evaluationAuthorityLocator":"local-authority-a","evidenceAccessLocator":"local-access-a"},
  {"observationId":"obs-b","binding":{"work":"work-x","contract":"contract-x2","scope":"whole-work"},
   "authorityRevision":"rev-x","result":"result-x","criterion":"criterion-x","obligation":"obligation-x","expectedScope":"content-x",
   "actualObject":{"type":"Evidence","namespace":"sample","objectId":"evidence-b","version":null,"locator":"section-b"},
   "actualScope":{"id":null,"locator":"local-b"},"scopeRelation":"UNKNOWN","scopeRelationEvidence":null,
   "sourceReportedJudgement":"SATISFIED","sourceEvidenceLocator":"finding-local-b","reviewer":"reviewer-b",
   "evaluationAuthorityLocator":null,"evidenceAccessLocator":null}
]}
```

合成 F.payload.conditions 只有 `[{binding:b,id:'cond-prerequisite',kind:'prerequisite',state:'SATISFIED',evidence:'independent-prior-proof'}]`。仍使用真实独立的本次 F provider、合法 access、sourceProof、applicability 和回读（并不把来源整体伪作 full）。预期如下（只投影关键字段，非完整新返回）：
- readiness=UNKNOWN；requestedVersionPresent=true、contractVersionKnown=true，diagnosticSchemaVersion=2，coverage.expectedSetKnown=true。两个 result 的完整义务 wholeJudgement=UNKNOWN（真实 C 实际成果/固定表示及完整 D 未足），同 criterion 下 obs-a/obs-b 两条保其实际安全定位、两者稳定必要键、b 与其合法来源绑定皆正确时 bindingStatus=MATCHED；前者 PARTIAL，后者 actualScope.id=null、scopeRelation=UNKNOWN、localEvidenceReferenceStatus=UNCONFIRMED，仍在同一 evaluationRows 的合法局部记录中而非 unassociated。二者均不证明完整评价、作用包含、局部评权或真实 Outcome；不把两个 local SAT 相加变成整体 SAT，不生成第二个完整独立 Eval。另一合成正邻由独立 D 真实将 obs-b 作用改为 result-y/criterion-y/obligation-y/content-y 时，各必要 criterion 下各保一个局部 SAT，但两完整 expectedScope 仍 UNKNOWN。
- coverage.conditionRows 精确来自既有合同五键：cond-prerequisite sourceReportedState=SATISFIED，若实际同一 b/kind/authority/证定位已确证则 structuralCoverage=MATCHED；cond-successor、cond-exit、cond-relation、cond-second-prerequisite 各 sourceReportedState=null、structuralCoverage=MISSING（缺证不是 FAILED），conditionCoverageComplete=false；F.missing 仍含 necessary-condition-and-successor-coverage，full=false。合法独立其他 work 不被阻断。
- 更改独立来源为一个真同键有证 FAILED：保实际状态，完整适用原 assessor DENIED 的判据保持；即使给出其他四项真实结构也只能 conditionCoverageComplete=true，不自动 SAT/READY。补齐独立实际完整 C PRESENT/固定表示、D 各真实全 Eval/权限/取证、F 必要条件、实际决定/授权/占用和原生覆盖且全部原条件通过，才回原 READY，actionAuthorized 仍 false。
- 单独反例：C 当前固定已知且合同清单证不可得、两列表结构错/重复或真实变更，expectedSetKnown=false，不反推清单或空集为全；如合同中可独立证实同 scope 真实必要结果 MISSING，既有 DENIED 仍保持。有真实完整固定 C 库存的合成近邻：将 result-y 的 necessity 置 CONDITIONAL，并由真实 C 明确 `applies:null,applicabilityEvidence:null`（其余字段、独立完整清单证和两轮真同不变）；预期 expectedSetKnown=true，expectedResults[result-y] 的 required:null、applicable:UNKNOWN、applicabilityEvidenceLocator:null，evaluationRows 该必要键也 required:null、wholeJudgement:UNKNOWN、wholeCoverage:UNCONFIRMED；整体不可 READY。对照真实同义务不适用证：`applies:false,applicabilityEvidence:'private-proof-y'` 且独立确证、当前受众有上述独立真展示投影许可的安全 locator='displayable-locator-y'，输出 required:false、applicable:NOT_APPLICABLE、applicabilityEvidenceLocator:'displayable-locator-y'；若无权显示该定位则 locator=null，不输出原私证。仅可安全词法而无真实适用证/显示权限不足以证明不适用；applies:null 混非null证、缺字段或真实清单错结构不能冒合法完整库存。OPTIONAL 非必要与有证不适用、CONDITIONAL 未知分别核验。对 obs-b 仅改成真实错 obligation 或实际不同合同/来源漂移、无许可，则不能给 MATCHED；实际许可未证须先目标调用0，已合法取得但不匹配只保实际可显示未关联或漂移，不能漏关联合法的 scopeRelation UNKNOWN 正邻。D 同观察重复不得增量覆盖、同真实作用冲突保冲突，不接 caller extra proof；错 Work/版/obligation/scope、实际未许可的来源不读或不关联，不从字串推 PARTIAL。同对象在前权限合法、后变化时两轮事实分别保；不同历史/current 只说明实际历史，不冒当前。故意用自由文本/canary 及非法 scope locator 验公共输出的安全白名单，不能在权限未证时探真实对象。
- 独立验收须在真实合法合成边界记录 actual port/authorization calls 与合法结果事实；未授权为零相依读取（真实 spy 观察，不以 output 布尔自证）；读后回执/权限漂移保实际发生而不暴露未获权内容。针对上述正反实际构造新的同版公共诊断消费、逐项检查（不是只看 reason/绿灯或作者复述）。既有 close-work、authority-reference、root read-only、完整 toolkit 与真正不相关基线的行为按实际相依回归；无实际真实授权不得触真实 GH mutation 或其它保护对象。

## 真实测试位置

[包准备性测试](../test/close-work-readiness.test.mjs)核真实合成独立读取与准备、合法部分、明确缺/未知、实际合同版、源/权/范围和前后变更、固定 Outcome、历史、隐私与独立正常行为。[项目接线测试](../../../test/product-development-close-work.test.mjs)核实际固定只读运输/原生观察、前置授权和无默认真实内容通道。两者不执行实际原生写，真实 C/D/F 权威和外部服务认证需要各自真实接入验证。
