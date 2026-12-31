# 工作关项及状态传播协议

## 目的和对象

关项不是按原生页面的当前状态判断是否完成，也不是通过关闭操作替工作接受。稳定 Work、有效 ContractVersion、各必要 ExpectedResult、实际 Artifact/Outcome 固定身份、具权独立逐义务评价、真实整体 Decision、后继与退出、具体行为授权、原生归属和实际效果须分别成立。

## 实际接口

[close-work.mjs](../close-work.mjs)：
- `assessClose(request,facts)` 是纯准备性判断。request 为确切 requestId、actor、work、contract、scope=whole-work；facts 来自可信组成根取得的实际当前合同/必要义务、逐结果和评价、独立评价权与合法充分证据、条件、有权整体决定、具体原生关项许可。不得由调用者自行设 ALLOW、角色名、旧评或作者自检代替。
- `createCloseWorkControl({authority,native,observer})` 是进程内受控协议。有可信独立原生读/实际写端口及独立观察端口才可构造；包仅提供合成作用实例，不内置真实 GitHub 写端口或授权。
- `execute(request)` 捕获实际请求、尝试、观察和结果；`observeWaiting(request)` 只允许原 WAITING 同请求只读观察，不重新写或换号补写。

## 准备和传播

同真实合同及作用域：明确合法充分独立证实必要结果缺失/未满足为 DENIED；未知、异范围、无真实评权或获取证据不相称为 UNKNOWN。真实 READY 仅关项准备条件成立，实际唯一维护许可和当前原生前态另核。

先原生 Issue 规划状态，实际 CLOSED/COMPLETED/Done、原项目唯一行及其当前状态独立读回。实际自动传播成立不补写；合理短差只在原行、原未 Done 选择、同 revision、观测覆盖已证且无竞争变化时 WAITING。先验真确无自动（不是 flag、空事件或超时）且有同实际项目行/字段/状态转换的独立具体许可、差额及前后复读，才允许一次明确项目补写。两次非原子，真实未知或已作用但部分不足时保护相依，不盲重放、不把他人同态冒本请求结果。

实际作用事件与请求/attempt/receipt、前后值、具体actor和对象分别。即便目标本身正确关闭，同请求关联实际错 Issue/row 或相异作用也须保该实际证/受影响hold；迟观测同样适用。确证未作用与未调用、实际已作用、部分、归因未知分别处理；独立无关对象不全局停止。

## 判词与边界

纯准备性 READY/DENIED/UNKNOWN；受控流程 COMPLETED、WAITING、NOT_APPLIED、UNKNOWN、DENIED、REPLAY_BLOCKED 等分别表达实际效果和可续条件。完成本协议只证明相应传播，`dependentRelease:false` 保持其他业务后继实际有权条件，不意味着生产或新行为许可。

不是平台硬锁或跨进程持久幂等服务。真实 GitHub [只读项目入口](../../../scripts/product-development-close-work.mjs)不安装写端口。

## 可构造的当前事实契约

使用普通 JS 对象，request 只接受五字段（无额外字段）：`{requestId,actor,work,contract,scope:'whole-work'}`。身份/证据标识为非空 token（ASCII 字母数字开头，后可含 _ . : / @ -，不超过 256 字符）。除特别说明外以下各记录的 binding 为同 `{work,contract,scope}`、不包括 requestId/actor。证据引用须由真实适任、具权、独立来源获得；布尔标志、token 只是结构绑定，不构成真实性证明。
- 顶层 facts：`complete:true,binding,revision,contract,fulfilments,evaluations,conditions,evaluationAuthorities,evidenceAccess,absenceObservations,decision,authorization`。后六类列表（从 fulfilments 到 absenceObservations）均明确数组。传播还可带 propagation/repairAuthorization。revision 是当前权源固定标识。
- contract：`binding,effective:true,source,acceptance,nativeIssue,nativeProject,expected,conditions`。expected 非空、id 唯一，每项 `{id,necessity,scope,type,criteria,obligations}`。type 为 Artifact 或 Outcome，necessity 为 REQUIRED/CONDITIONAL/OPTIONAL；CONDITIONAL 必另按 `applies:boolean,applicabilityEvidence` 真实证明适用性，明确 false 才跳过。criteria 非空唯一 ID 数组；obligations 为每 criterion 唯一 `{criterion,obligation}`。conditions 是合同必须条件的 `{id,kind}` 列表，四 kind prerequisite、successor、exit、relation 均须明确（含有据不适用）。
- 每个必要结果唯一 fulfilment：`binding,result,scope,state:'PRESENT',evidence,actual:{type,id,version,producer,provenance}`，scope 等于该结果的 scope。实际固定对象/版、生产者、来源独立核。若 state=MISSING，要同 scope、同 evidence，且有唯一 absenceObservations 记录 `{binding,result,scope,resultType,obligations,state:'MISSING',complete:true,evidence,authorityRevision,observer,source,accessAuthority,coverageEvidence,accessVerdict:'ALLOW',effective:true}`。仅未找到文件、调用方自填 MISSING 或异范围均不证明缺失。
- evaluations 每必要 criterion 唯一 `{binding,result,criterion,obligation,scope,actual,id,reviewer,qualified:true,independent:true,evidence,expectation,verification,judgement}`；judgement 为 SATISFIED / FAILED，其他未确证为 UNKNOWN。reviewer 非 actual.producer。另具来源的 evaluationAuthorities、evidenceAccess 每 finding 各唯一，共同键 `binding,result,criterion,obligation,scope,actual,finding,reviewer,authorityRevision,verdict:'ALLOW',effective:true,source`，前者还含 `action:'evaluate-result',qualificationEvidence,independenceEvidence`；后者含 `action:'obtain-evaluation-evidence',complete:true,coverageEvidence,acquisitionEvidence,observed:{evidence,expectation,verification}`。逐义务、同对象版、实际资格独立权和取得充分证据缺一不可。
- conditions 为合同每条件独立唯一 `{binding,id,kind,state,evidence}`，state SATISFIED/NOT_APPLICABLE/FAILED，未知值不满足。decision `{binding,kind:'overall-acceptance',acceptance,effective:true,decider,source,id,authorityVerified:true,findings,verdict}`；findings 按合同必要结果/criterion 实际遍历顺序为 `{result,criterion,obligation,actual,finding}` 的完整数组，verdict ACCEPTED/REJECTED，不以局部自主评价代整体。
- authorization `{binding,actor,action:'close-work',decision,effective:true,source,nativeIssue,nativeProject,exclusiveMaintainer:true,verdict}`，actor/决定 ID、真实原生目标和本次独占维护须具体对应，verdict ALLOW/DENY；另真实许可不通过时停，不能以 IAM 能力或角色名称替代。

虚构最薄完整准备性例（从仓根导入；只在合成内存中验证接口，不是对真实对象的许可或判断）：

```js
import {assessClose,createCloseWorkControl} from './packages/product-development-spec-toolkit/close-work.mjs'
const request = {requestId:'req-x',actor:'actor-x',work:'work-x',contract:'contract-x2',scope:'whole-work'}
const binding = {work:'work-x',contract:'contract-x2',scope:'whole-work'}
const actual = {type:'Artifact',id:'artifact-x',version:'fixed-x2',producer:'author-x',provenance:'source-artifact'}
const expected = {id:'result-x',necessity:'REQUIRED',scope:'content-x',type:'Artifact',
  criteria:['criterion-x'],obligations:[{criterion:'criterion-x',obligation:'obligation-x'}]}
const evaluation = {binding,result:'result-x',criterion:'criterion-x',obligation:'obligation-x',
  scope:'content-x',actual,id:'finding-x',reviewer:'reviewer-x',qualified:true,independent:true,
  evidence:'evidence-x',expectation:'expectation-x',verification:'verification-x',judgement:'SATISFIED'}
const authorityKey = {binding,result:'result-x',criterion:'criterion-x',obligation:'obligation-x',
  scope:'content-x',actual,finding:'finding-x',reviewer:'reviewer-x',authorityRevision:'rev-x',
  verdict:'ALLOW',effective:true}
const conditions = ['prerequisite','successor','exit','relation'].map(kind=>
  ({binding,id:'cond-'+kind,kind,state:'SATISFIED',evidence:'evidence-'+kind}))
const facts = {complete:true,binding,revision:'rev-x',
  contract:{binding,effective:true,source:'source-contract-x2',acceptance:'acceptance-x',
    nativeIssue:'issue-x',nativeProject:'project-x',expected:[expected],
    conditions:conditions.map(({id,kind})=>({id,kind}))},
  fulfilments:[{binding,result:'result-x',scope:'content-x',state:'PRESENT',evidence:'observed-artifact-x',actual}],
  evaluations:[evaluation], conditions, absenceObservations:[],
  evaluationAuthorities:[{...authorityKey,action:'evaluate-result',source:'independent-review-authority',
    qualificationEvidence:'qualification-x',independenceEvidence:'independence-x'}],
  evidenceAccess:[{...authorityKey,action:'obtain-evaluation-evidence',source:'independent-access-authority',
    complete:true,coverageEvidence:'coverage-x',acquisitionEvidence:'acquisition-x',
    observed:{evidence:'evidence-x',expectation:'expectation-x',verification:'verification-x'}}],
  decision:{binding,kind:'overall-acceptance',acceptance:'acceptance-x',effective:true,decider:'decider-x',
    source:'decision-source-x',id:'decision-x',authorityVerified:true,verdict:'ACCEPTED',
    findings:[{result:'result-x',criterion:'criterion-x',obligation:'obligation-x',actual,finding:'finding-x'}]},
  authorization:{binding,actor:'actor-x',action:'close-work',decision:'decision-x',effective:true,
    source:'action-authority-x',nativeIssue:'issue-x',nativeProject:'project-x',exclusiveMaintainer:true,verdict:'ALLOW'}}
console.log(assessClose(request,facts).status) // READY
console.log(assessClose(request,{...facts,evaluationAuthorities:[]}).status) // UNKNOWN
console.log(assessClose(request,{...facts,authorization:{...facts.authorization,verdict:'DENY'}}).status) // DENIED
```

## 可构造的受控作用端口

可信组成根安装 `authority.read(request) => facts`（真实复取）、`native.read(request) => snapshot`、`native.updateIssueStatus(operation)`、`native.updateProjectStatus(operation)`，及独立 `observer.read(operation)`。异步/同步返回均可 await。snapshot 必为 `{complete:true,uniqueActiveItem:true,relationEvidence,doneIssueStatusId,doneProjectOptionId,issue,project}`；issue `{id,revision,statusId,status,state:'OPEN'|'CLOSED',reason,closedAt,canSetStatus:boolean}`，reason/closedAt 未关闭时 null；project `{id,item,issue,field,option,status,revision}`，project.issue 同 issue.id，前态都为 In review。operation `{id,requestId,actor,kind,target,desired}`，kind 为 issue-status 或 project-status；target 为 `{issue,project,item,field,doneIssueStatusId,doneProjectOptionId}`；desired 对应该实际 Done ID，不能替换作用对象。

实际端口回执 `{id,operation,actor,kind,target,accepted:true}` 与真实执行绑定；不能仅回执或请求回显。独立 observer 返回 `{complete,events,projectCoverage,noEffect?}`，events 每项 `{eventId,operation,kind,actor,target,receipt,before,after}`，可含 requestId、attempt、causedBy。before/after 是实际被影响侧的全体快照（非全局 snapshot），真实 revision 变。自动事件 kind=project-auto 且 causedBy 为实际 issue eventId，须同原 row、实际前后和 actor/operation/eventId，无竞争。projectCoverage `{target,beforeRevision,afterRevision,complete:true,evidence}` 绑定真实 row 前后；事件覆盖不明则不能以差额证明无他人影响。明确无效果只能用独立 noEffect `{operation,actor,kind,target,before,after,settled:true,evidence}`，before/after 此时为同完整 snapshot，确无相依事件。
补写须另具 facts.propagation `{mode:'NO_AUTO_PROVEN',complete:true,evidence,target,revision}` 绑定差额实际 row revision，和 repairAuthorization `{binding,actor,action:'repair-project-status',decision,effective:true,source,verdict:'ALLOW',target,projectRevision}`；后真复读再核。没有真实无自动证或具体补权限不得操作 Project；observeWaiting 仅原请求只读。

可续上一个合成例测试实际自动传播（真实内存行更新/ledger 独立存储；无 GitHub、无真实效力）：

```js
const row = {complete:true,uniqueActiveItem:true,relationEvidence:'relation-x',
  doneIssueStatusId:'issue-done-x',doneProjectOptionId:'option-done-x',
  issue:{id:'issue-x',revision:'issue-r1',statusId:'issue-review',status:'In review',
    state:'OPEN',reason:null,closedAt:null,canSetStatus:true},
  project:{id:'project-x',item:'item-x',issue:'issue-x',field:'field-x',
    option:'option-review',status:'In review',revision:'row-r1'}}
const target = {issue:'issue-x',project:'project-x',item:'item-x',field:'field-x',
  doneIssueStatusId:'issue-done-x',doneProjectOptionId:'option-done-x'}
const ledger = [], calls = []
const originalRow = structuredClone(row.project)
const control = createCloseWorkControl({
  authority:{read:()=>structuredClone(facts)}, native:{
    read:()=>structuredClone(row),
    updateIssueStatus(op) {
      calls.push(op.id)
      const before=structuredClone(row.issue)
      Object.assign(row.issue,{revision:'issue-r2',statusId:'issue-done-x',status:'Done',
        state:'CLOSED',reason:'COMPLETED',closedAt:'2020-01-01T00:00:00Z'})
      ledger.push({operation:op.id,requestId:op.requestId,kind:'issue-status',actor:'actor-x',
        target,eventId:'event-x1',receipt:'receipt-x1',before,after:structuredClone(row.issue)})
      Object.assign(row.project,{option:'option-done-x',status:'Done',revision:'row-r2'})
      ledger.push({operation:'auto-x',kind:'project-auto',actor:'automation-x',target,
        eventId:'event-x2',causedBy:'event-x1',before:originalRow,after:structuredClone(row.project)})
      return {id:'receipt-x1',operation:op.id,actor:'actor-x',kind:'issue-status',target,accepted:true}
    },
    updateProjectStatus(op) {calls.push(op.id);throw Error('unexpected direct repair')}
  },
  observer:{read:()=>({complete:true,events:structuredClone(ledger),
    projectCoverage:{target,beforeRevision:originalRow.revision,
      afterRevision:row.project.revision,complete:true,evidence:'independent-coverage-x'}})}
})
const closed = await control.execute(request)
console.log(closed.status,calls.length,ledger.length,row.issue.state,row.project.status) // COMPLETED 1 2 CLOSED Done
```

以真实观察为准，不能靠模拟返回自报。继续验证见 [包测试](../test/close-work.test.mjs) 的 “each necessary result, evaluation, acceptance and current grant separately enforced”、“proved no automation plus exact separate authority actually repairs once”、“legitimate short difference requires actual unchanged same row and complete independent coverage”、“same request associated extra wrong actual issue defeats otherwise correct own close” 以及 “different actual independent request on unrelated issue is not a global hold”。

### 公共结果的消费约定

- `assessClose` 只返回 `{status:'READY'|'DENIED'|'UNKNOWN',reason}`，READY 是准备条件的判断，不是已执行。reason 是可用于诊断的具体原因标识，不是新的授权或独立专业证。
- `execute` 对合法新请求进入受控流程后返回 `{status,reason,requestId,operations,dependentRelease,closurePropagationSatisfied}`。status 为 COMPLETED / WAITING / NOT_APPLIED / UNKNOWN / DENIED；`operations` 从空数组开始，只有已发起相应原生操作才追加。无效请求或同 ID 不同负载为短 DENIED，重复同一负载为短 REPLAY_BLOCKED，后者另有 `prior`（原结果 status 或 IN_FLIGHT）；这些早退不保证存在 requestId、operations 或场景字段，不能据缺字段断言整个外部现场零效果。
- operations 每项实际 `{operation,kind,attempted:true,attribution}`，kind 为 issue-status 或 project-status，attribution 是 UNKNOWN / OBSERVED / NO_EFFECT。UNKNOWN 包括已发起后无法确证、回执或真实归因不明；OBSERVED 表明该具体操作已有相应真实作用归因，不等于整个关项成功；NO_EFFECT 仅由独立 settled 无作用证明，并携 `noEffectEvidence`。即使已观察到一个作用，也可能随后发现错对象、竞争、权源漂移而总体 UNKNOWN。接收者不能把 UNKNOWN 实际尝试当未调用，或把同状态当该请求真实作用。
- 独立观察返回有效 events 数组时才保操作的 `observationComplete`（真实 coverage 的布尔值）、`observedEvents`（与本次关联或同目标有关的实际事件子集，不是完整外部事件全集）以及有值时的 `projectCoverage`。观察失败时这些字段可能缺失；complete=false 或空事件不证明没有效果。每个事件在实际所见范围含 eventId、operation/attempt/requestId、kind、actor、target、receipt、causedBy、before/after，未提供字段可省；保错对象/他人相关事件，不以请求回显替实际记录。匹配具体效果时还可能有 eventId。若迟观察，操作原记录仍在，另以 `lateObservationComplete/lateObservedEvents/lateProjectCoverage` 记录实际迟证。
- `scene` 只在实际 native 现场可用的相关分支出现，形状为 `{issue,issueReason,issueStatus,projectStatus}`；scene 的终态不替代事件归因。原请求 `observeWaiting` 成功绑定并进入迟观察流程的结果含 `observationOnly:true`、原操作和标准字段；若尚无原 WAITING 或不能绑定则仅短 UNKNOWN/DENIED。实际迟自动传播 COMPLETED 可额外有 `propagationObservation:{eventId,causedBy,actor,target,before,after}`。`closurePropagationSatisfied:true` 仅相应自动传播或授权精确补写归因完成；其余正常流程 false。所有标准结果 dependentRelease=false；短结果缺该字段也不授后继许可。

按真实结果继续：COMPLETED 保实读原件和实际传播证，另依真正业务后继许可；WAITING 保已作用原 Issue 与原行，使用同一请求 observeWaiting 只读核实际迟传播，不重提或补写；NOT_APPLIED 只说明本次首次作用确证无效，重新动作须重新有权评议且不能盲重放；部分已关闭但 Project 补写 NO_EFFECT 仍是 UNKNOWN。UNKNOWN 保在途/实际效果及未证归因，停止相依后续、核查明确对象和权源；DENIED 处理具体真实缺或拒绝，不以换号规避；REPLAY_BLOCKED 检查原请求实际处理，不能充当第二次成功。有效新请求 operations=[] 的早拒/未知表示控制器本次未发起动作，不等外部无人发生操作。

例如前述合成自动传播成功后，以下是对实际公共结果的最小消费投影（非完整返回、不另发行动）：

```js
console.log({status:closed.status, reason:closed.reason, requestId:closed.requestId,
  operations:closed.operations?.map(({kind,attempted,attribution,observationComplete})=>
    ({kind,attempted,attribution,observationComplete})),
  closurePropagationSatisfied:closed.closurePropagationSatisfied,
  dependentRelease:closed.dependentRelease})
// COMPLETED; req-x; one issue-status attempted:true, attribution:OBSERVED,
// observationComplete:true; closurePropagationSatisfied:true; dependentRelease:false.
```

独立负邻：同请求关联额外错 Issue 的实际事件即使自身 scene 已 CLOSED/Done，仍读 status=UNKNOWN、保 operations 中可见相关 actual events 并保护实际受影响对象；原 WAITING 后若变更/缺证则也不能称成功。消费端只向实际获权责任者呈现必要事件/绑定证（内部快照按访问规则处理），不扩面共享、不从任意 reason 或原生状态自授权。

## 真实测试

[包作用协议测试](../test/close-work.test.mjs)实际合成状态、独立ledger及观察，核必要权源、逐评、自动/补写、迟同步、竞争/错对象、未知、重复和合法独立近邻。不是实际生产写验。[项目接线测试](../../../test/product-development-close-work.test.mjs)核固定只读模式和边界。
