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

## 真实测试位置

[包准备性测试](../test/close-work-readiness.test.mjs)核真实合成独立读取与准备、合法部分、明确缺/未知、实际合同版、源/权/范围和前后变更、固定 Outcome、历史、隐私与独立正常行为。[项目接线测试](../../../test/product-development-close-work.test.mjs)核实际固定只读运输/原生观察、前置授权和无默认真实内容通道。两者不执行实际原生写，真实 C/D/F 权威和外部服务认证需要各自真实接入验证。
