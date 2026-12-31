import { createHash } from 'node:crypto'

/**
 * Limited, in-process close/propagation protocol. Providers are trusted composition
 * inputs, NOT fields accepted from a caller. No native transport is installed here.
 * A successful result does not itself confer authority or persistent idempotency.
 */
const plain = x => x !== null && typeof x === 'object' && !Array.isArray(x) &&
  Object.getPrototypeOf(x) === Object.prototype
const id = x => typeof x === 'string' && /^[A-Za-z0-9][A-Za-z0-9_.:/@-]{0,255}$/.test(x)
const keys = (x, names) => plain(x) && Object.keys(x).length === names.length &&
  names.every(k => Object.hasOwn(x, k))
const canon = x => Array.isArray(x) ? x.map(canon) : plain(x)
  ? Object.fromEntries(Object.keys(x).sort().map(k => [k, canon(x[k])])) : x
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b))
const clone = x => JSON.parse(JSON.stringify(x))
const distinct = xs => new Set(xs).size === xs.length
const list = (x, test) => Array.isArray(x) && x.every(test)
const bindingKeys = ['work', 'contract', 'scope']
const bound = (row, r) => plain(row) && same(row.binding, {
  work: r.work, contract: r.contract, scope: r.scope
})
const proof = x => id(x)
const result = (status, reason, extra = {}) => ({ status, reason, ...extra })
const unknown = reason => result('UNKNOWN', reason)
const deny = reason => result('DENIED', reason)
const pass = () => result('READY', 'independent-current-conditions-satisfied')

function request(x) {
  return keys(x, ['requestId', 'actor', ...bindingKeys]) &&
    Object.values(x).every(id) && x.scope === 'whole-work'
}

/** Contract owns the expected-result and condition lists, not the evidence producer. */
export function assessClose(r, facts) {
  if (!request(r)) return deny('invalid-request')
  if (!plain(facts) || facts.complete !== true || !id(facts.revision) ||
      !bound(facts, r)) return unknown('current-authority-or-contract-unresolved')
  const { contract, fulfilments, evaluations, decision, authorization, conditions } = facts
  if (!bound(contract, r) || contract.effective !== true ||
      !proof(contract.source) || !id(contract.acceptance) ||
      !id(contract.nativeIssue) || !id(contract.nativeProject) ||
      !list(contract.expected, e => plain(e) && id(e.id) &&
        ['REQUIRED', 'CONDITIONAL', 'OPTIONAL'].includes(e.necessity) &&
        id(e.scope) && ['Artifact', 'Outcome'].includes(e.type) &&
        list(e.criteria, id) && e.criteria.length && distinct(e.criteria) &&
        list(e.obligations,o=>plain(o)&&id(o.criterion)&&id(o.obligation)) &&
        e.obligations.length===e.criteria.length && distinct(e.obligations.map(o=>o.criterion)) &&
        e.criteria.every(k=>e.obligations.some(o=>o.criterion===k))) ||
      !contract.expected.length || !distinct(contract.expected.map(e => e.id)) ||
      !list(contract.conditions, c => plain(c) && id(c.id) &&
        ['prerequisite','successor','exit','relation'].includes(c.kind)) ||
      !distinct(contract.conditions.map(c => c.id))) return unknown('contract-coverage-unresolved')
  // This compact adapter contract requires an explicit, independently derived
  // obligation for each of these categories (including evidenced non-applicability).
  if (!['prerequisite','successor','exit','relation'].every(k => contract.conditions.some(c => c.kind === k)))
    return unknown('condition-category-unresolved')
  if (!Array.isArray(fulfilments) || !Array.isArray(evaluations) || !Array.isArray(conditions) ||
      !Array.isArray(facts.evaluationAuthorities) || !Array.isArray(facts.evidenceAccess) ||
      !Array.isArray(facts.absenceObservations))
    return unknown('evidence-coverage-unresolved')
  const seen = []
  let missing = null
  for (const e of contract.expected) {
    if (e.necessity === 'OPTIONAL') continue
    if (e.necessity === 'CONDITIONAL') {
      if (e.applies === false && proof(e.applicabilityEvidence)) continue
      if (e.applies !== true || !proof(e.applicabilityEvidence)) {
        missing ??= 'conditional-result-applicability-unresolved'; continue
      }
    }
    const fs = fulfilments.filter(f => f?.result === e.id)
    if (fs.length !== 1 || !bound(fs[0], r)) {
      missing ??= 'result-identity-or-coverage-unresolved'; continue
    }
    const f = fs[0]
    if (f.state === 'MISSING') {
      const observations=facts.absenceObservations.filter(o=>o?.result===e.id)
      const o=observations[0]
      if (f.scope===e.scope && proof(f.evidence) && observations.length===1 && bound(o,r) &&
          o.scope===e.scope && o.resultType===e.type && same(o.obligations,e.obligations) &&
          o.state==='MISSING' && o.complete===true && o.evidence===f.evidence &&
          o.authorityRevision===facts.revision && id(o.observer) &&
          proof(o.source) && proof(o.accessAuthority) && proof(o.coverageEvidence) &&
          o.accessVerdict==='ALLOW' && o.effective===true)
        return deny('required-result-known-missing')
      missing ??= 'absence-scope-or-lawful-observation-unresolved';continue
    }
    if (f.state !== 'PRESENT' || f.scope !== e.scope || !proof(f.evidence) ||
        !plain(f.actual) || f.actual.type !== e.type || !id(f.actual.id) ||
        !id(f.actual.version) || !id(f.actual.producer) || !proof(f.actual.provenance)) {
      missing ??= 'actual-result-unresolved'; continue
    }
    for (const criterion of e.criteria) {
      const matches = evaluations.filter(v => v?.result === e.id && v?.criterion === criterion)
      if (matches.length !== 1) { missing ??= 'independent-finding-unresolved'; continue }
      const v = matches[0]
      const obligation=e.obligations.find(o=>o.criterion===criterion).obligation
      if (!bound(v, r) || v.scope !== e.scope || !same(v.actual, f.actual) ||
          v.obligation!==obligation || !id(v.id) || !id(v.reviewer) || v.reviewer === f.actual.producer ||
          v.qualified !== true || v.independent !== true ||
          !proof(v.evidence) || !proof(v.expectation) || !proof(v.verification)) {
        missing ??= 'finding-not-bound-to-independent-actual'; continue
      }
      // Separate upstream facts, not self-attestations in the evaluation.
      // Each is keyed to the actual reviewer, fixed result and complete criterion.
      const relevant=x=>x?.result===e.id && x?.criterion===criterion && x?.reviewer===v.reviewer
      const auths=facts.evaluationAuthorities.filter(relevant), accesses=facts.evidenceAccess.filter(relevant)
      const a=auths[0], ac=accesses[0]
      const exact=x=>bound(x,r)&&x.scope===e.scope&&x.obligation===obligation&&
        same(x.actual,f.actual)&&x.finding===v.id&&x.authorityRevision===facts.revision
      if(auths.length!==1||!exact(a)||a.action!=='evaluate-result'||a.verdict!=='ALLOW'||
          a.effective!==true||!proof(a.source)||!proof(a.qualificationEvidence)||!proof(a.independenceEvidence)){
        missing ??= 'independent-evaluator-authority-unresolved';continue
      }
      if(accesses.length!==1||!exact(ac)||ac.action!=='obtain-evaluation-evidence'||
          ac.verdict!=='ALLOW'||ac.effective!==true||ac.complete!==true||!proof(ac.source)||
          !proof(ac.coverageEvidence)||!proof(ac.acquisitionEvidence)||
          !same(ac.observed,{evidence:v.evidence,expectation:v.expectation,verification:v.verification})){
        missing ??= 'independent-evidence-access-or-coverage-unresolved';continue
      }
      if (v.judgement === 'FAILED') return deny('necessary-criterion-failed')
      if (v.judgement !== 'SATISFIED') { missing ??= 'necessary-criterion-unresolved'; continue }
      seen.push({ result:e.id, criterion, obligation, actual:f.actual, finding:v.id })
    }
  }
  for (const c of contract.conditions) {
    const cs = conditions.filter(x => x?.id === c.id)
    if (cs.length !== 1 || !bound(cs[0], r) || cs[0].kind !== c.kind || !proof(cs[0].evidence)) {
      missing ??= 'required-condition-unresolved'; continue
    }
    if (cs[0].state === 'FAILED') return deny('required-condition-failed')
    if (!['SATISFIED','NOT_APPLICABLE'].includes(cs[0].state))
      missing ??= 'required-condition-unresolved'
  }
  if (missing) return unknown(missing)
  if (!bound(decision, r) || decision.kind !== 'overall-acceptance' ||
      decision.acceptance !== contract.acceptance || decision.effective !== true ||
      !id(decision.decider) || !proof(decision.source) || !proof(decision.id) ||
      decision.authorityVerified !== true || !same(decision.findings, seen))
    return unknown('overall-decision-unresolved')
  if (decision.verdict === 'REJECTED') return deny('overall-decision-rejected')
  if (decision.verdict !== 'ACCEPTED') return unknown('overall-acceptance-unresolved')
  if (!bound(authorization, r) || authorization.actor !== r.actor ||
      authorization.action !== 'close-work' || authorization.decision !== decision.id ||
      authorization.effective !== true || !proof(authorization.source) ||
      authorization.nativeIssue !== contract.nativeIssue || authorization.nativeProject !== contract.nativeProject ||
      authorization.exclusiveMaintainer !== true) return unknown('actual-close-authorization-unresolved')
  if (authorization.verdict === 'DENY') return deny('close-authorization-denied')
  if (authorization.verdict !== 'ALLOW') return unknown('actual-close-authorization-unresolved')
  return pass()
}

const statusName = x => typeof x === 'string' && x.length > 0
const issueShape = x => plain(x) && id(x.id) && id(x.revision) &&
  id(x.statusId) && statusName(x.status) && ['OPEN','CLOSED'].includes(x.state) &&
  (x.reason === null || statusName(x.reason)) && (x.closedAt === null || id(x.closedAt)) &&
  typeof x.canSetStatus === 'boolean'
const projectShape = x => plain(x) && id(x.id) && id(x.item) && id(x.issue) &&
  id(x.field) && id(x.option) && statusName(x.status) && id(x.revision)
const nativeReady = n => plain(n) && n.complete === true && issueShape(n.issue) &&
  projectShape(n.project) && n.project.issue === n.issue.id &&
  n.uniqueActiveItem === true && id(n.doneIssueStatusId) && id(n.doneProjectOptionId) &&
  proof(n.relationEvidence)
const doneIssue = n => n.issue.state === 'CLOSED' && n.issue.reason === 'COMPLETED' &&
  n.issue.status === 'Done' && n.issue.statusId === n.doneIssueStatusId && id(n.issue.closedAt)
const doneProject = n => n.project.status === 'Done' && n.project.option === n.doneProjectOptionId
const preClose = n => n.issue.state === 'OPEN' && n.issue.closedAt === null &&
  n.issue.reason === null && n.issue.status === 'In review' &&
  n.project.status === n.issue.status
const target = n => ({ issue:n.issue.id, project:n.project.id, item:n.project.item, field:n.project.field,
  doneIssueStatusId:n.doneIssueStatusId, doneProjectOptionId:n.doneProjectOptionId })
const sameTarget = (a,b) => same(target(a),target(b))
const authorizedTarget = (f,n) => f.authorization.nativeIssue === n.issue.id &&
  f.authorization.nativeProject === n.project.id

/** Independent observer must read actual operation events, not project a request echo.
 * A valid receipt describes the operation, but does not replace the observation.
 */
function effectMatches({operation, receipt, observation, before, after, kind}) {
  if (!plain(receipt) || !id(receipt.id) || receipt.operation !== operation.id ||
      receipt.actor !== operation.actor || receipt.kind !== kind ||
      !same(receipt.target,operation.target) || receipt.accepted !== true ||
      !plain(observation) || observation.complete !== true ||
      !Array.isArray(observation.events)) return null
  const matches = observation.events.filter(e => e?.operation === operation.id && e?.kind === kind)
  if (matches.length !== 1) return null
  const e = matches[0]
  const side = kind === 'issue-status' ? 'issue' : 'project'
  if (!proof(e.eventId) || e.receipt !== receipt.id || e.actor !== operation.actor ||
      !same(e.target,operation.target) || !same(e.before,before[side]) ||
      !same(e.after,after[side]) || e.before.revision === e.after.revision)
    return null
  // Rival events on the same actual side prevent attributing a final observation
  // solely to this request. Independent unrelated events don't block.
  if (observation.events.some(other => other !== e && other?.kind === kind &&
      same(other?.target,operation.target))) return null
  return e
}
function rowCoverage(observation,before,after) {
  const p=observation?.projectCoverage
  return observation?.complete===true && plain(p)&&p.complete===true&&proof(p.evidence)&&
    same(p.target,target(before))&&p.beforeRevision===before.project.revision&&
    p.afterRevision===after.project.revision
}
function unchangedProject(observation,before,after) {
  return rowCoverage(observation,before,after)&&same(before.project,after.project)&&
    Array.isArray(observation.events)&&!observation.events.some(e=>
      ['project-status','project-auto'].includes(e?.kind)&&
      e.target?.project===before.project.id&&e.target?.item===before.project.item)
}
function related(e,op,issueEffect) {
  return plain(e)&&(e.operation===op.id||e.attempt===op.id||e.requestId===op.requestId||
    (issueEffect&&e.causedBy===issueEffect.eventId))
}
function correlated(observation,e,op,issueEffect,priorIssueEffect) {
  return related(e,op,issueEffect)||related(e,op,priorIssueEffect)||
    (plain(e)&&proof(e.causedBy)&&observation.events.some(a=>related(a,op)&&a.eventId===e.causedBy))
}
// Evaluate every actual effect correlated by request, operation, attempt, or
// the actual native issue event. A correct own transition is not sufficient
// when a second and wrong affected target also exists.
function suspiciousEffects(observation,op,issueEffect,priorIssueEffect=null) {
  if(!Array.isArray(observation?.events))return true
  return observation.events.filter(e=>correlated(observation,e,op,issueEffect,priorIssueEffect)).some(e=>{
    if(!same(e.target,op.target)||!proof(e.eventId))return true
    if(e.kind===op.kind&&e.operation===op.id)return false
    if(priorIssueEffect&&e.kind==='issue-status'&&e.eventId===priorIssueEffect.eventId&&same(e,priorIssueEffect))return false
    return !(op.kind==='issue-status'&&e.kind==='project-auto'&&issueEffect&&
      e.causedBy===issueEffect.eventId)
  })
}
function retainObservation(record,observation,op,held,issueEffect,priorIssueEffect,late=false){
  if(!Array.isArray(observation?.events))return
  const relevant=observation.events.filter(e=>plain(e)&&(correlated(observation,e,op,issueEffect,priorIssueEffect)||
    e.target?.issue===op.target.issue||e.target?.project===op.target.project&&e.target?.item===op.target.item))
  record[late?'lateObservationComplete':'observationComplete']=observation.complete===true
  record[late?'lateProjectCoverage':'projectCoverage']=observation.projectCoverage
  record[late?'lateObservedEvents':'observedEvents']=relevant.map(e=>({eventId:e.eventId,operation:e.operation,
    attempt:e.attempt,requestId:e.requestId,kind:e.kind,actor:e.actor,target:e.target,
    receipt:e.receipt,causedBy:e.causedBy,before:e.before,after:e.after}))
  for(const e of relevant)if(correlated(observation,e,op,issueEffect,priorIssueEffect)&&!same(e.target,op.target)){
    if(id(e.target?.issue))held.add('issue:'+e.target.issue)
    // A project-row effect may have a known item but unknown issue; hold its
    // precise row independently rather than inventing an issue or global lock.
    if(id(e.target?.project)&&id(e.target?.item))held.add('row:'+e.target.project+':'+e.target.item)
  }
}
const keyRow=n=>'row:'+n.project.id+':'+n.project.item
function autoMatches(observation, issueEffect, before, after) {
  if (!plain(observation) || !rowCoverage(observation,before,after) || !Array.isArray(observation.events))
    return false
  const events = observation.events.filter(e => e?.kind === 'project-auto' &&
    same(e.target,target(before)))
  return events.length === 1 && proof(events[0].eventId) && proof(events[0].actor) && proof(events[0].operation) &&
    events[0].causedBy === issueEffect.eventId &&
    same(events[0].before,before.project) && same(events[0].after,after.project) &&
    events[0].before.revision !== events[0].after.revision &&
    !observation.events.some(e => e?.kind === 'project-status' &&
      e.target?.project===before.project.id&&e.target?.item===before.project.item)
}
function noEffectProven(observation,operation,before,after) {
  const p=observation?.noEffect
  return observation?.complete===true && Array.isArray(observation.events) &&
    plain(p) && p.settled===true && proof(p.evidence) && p.operation===operation.id &&
    p.actor===operation.actor && p.kind===operation.kind && same(p.target,operation.target) &&
    same(before,after) && same(p.before,before) && same(p.after,after) &&
    !observation.events.some(e=>related(e,operation)||same(e?.target,operation.target))
}
const noAuto = (n, facts) => plain(facts.propagation) && facts.propagation.mode === 'NO_AUTO_PROVEN' &&
  facts.propagation.complete === true && proof(facts.propagation.evidence) &&
  same(facts.propagation.target,target(n)) &&
  facts.propagation.revision === n.project.revision
const repairAllowed = (r,f,n) => bound(f.repairAuthorization,r) &&
  f.repairAuthorization.actor === r.actor &&
  f.repairAuthorization.action === 'repair-project-status' &&
  f.repairAuthorization.effective === true && f.repairAuthorization.verdict === 'ALLOW' &&
  proof(f.repairAuthorization.source) && f.repairAuthorization.decision === f.decision.id &&
  same(f.repairAuthorization.target,target(n)) &&
  f.repairAuthorization.projectRevision === n.project.revision

/**
 * No caller-supplied functions, arbitrary operations, or persisted second state.
 * Registry is process-local. Unknown same-work/native target effects stay held;
 * reconciliation and authoritative release are outside this first slice.
 */
export function createCloseWorkControl({ authority, native, observer }) {
  if (!authority || typeof authority.read !== 'function' || !native ||
      typeof native.read !== 'function' || typeof native.updateIssueStatus !== 'function' ||
      typeof native.updateProjectStatus !== 'function' || !observer ||
      typeof observer.read !== 'function') throw new TypeError('trusted-composition-required')
  const attempts = new Map(), busy = new Set(), held = new Set()
  const readAuthority = async r => clone(await authority.read(clone(r)))
  const readNative = async r => clone(await native.read(clone(r)))
  const observe = async op => clone(await observer.read(clone(op)))
  const keyIssue = n => 'issue:' + n.issue.id
  return Object.freeze({
    async execute(input) {
      if (!request(input)) return deny('invalid-request')
      const r = clone(input)
      const digest = createHash('sha256').update(JSON.stringify(canon(r))).digest('hex')
      const old = attempts.get(r.requestId)
      if (old) return old.digest === digest
        ? result('REPLAY_BLOCKED','existing-request-no-new-effect',{prior:old.outcome?.status ?? 'IN_FLIGHT'})
        : deny('request-identity-conflict')
      const slot = {digest}; attempts.set(r.requestId,slot)
      const workKey = 'work:' + r.work
      const locks = [workKey], operations = []
      let n, issued = false
      const finish = (status,reason,extra={}) => {
        slot.outcome=result(status,reason,{requestId:r.requestId,operations:clone(operations),
          dependentRelease:false,closurePropagationSatisfied:false,...extra})
        return clone(slot.outcome)
      }
      function protect() { for (const k of locks) held.add(k) }
      if (held.has(workKey) || busy.has(workKey))
        return finish('UNKNOWN','same-work-effect-unresolved-or-in-flight')
      busy.add(workKey)
      try {
        const f = await readAuthority(r)
        const verdict = assessClose(r,f)
        if (verdict.status !== 'READY') return finish(verdict.status,verdict.reason)
        n = await readNative(r)
        if (!nativeReady(n) || !authorizedTarget(f,n)) return finish('UNKNOWN','native-binding-unresolved')
        const ik=keyIssue(n), rk=keyRow(n)
        if ([ik,rk].some(k=>held.has(k)||busy.has(k))) return finish('UNKNOWN','same-native-effect-unresolved-or-in-flight')
        locks.push(ik,rk); busy.add(ik);busy.add(rk)
        if (!preClose(n) || !n.issue.canSetStatus) return finish('DENIED','native-precondition-failed')
        const f2 = await readAuthority(r), n2 = await readNative(r)
        if (assessClose(r,f2).status !== 'READY' || !same(f,f2) || !same(n,n2))
          return finish('UNKNOWN','pre-effect-authority-or-native-drift')
        const op = {id:r.requestId+':issue', requestId:r.requestId, actor:r.actor, kind:'issue-status',
          target:target(n), desired:n.doneIssueStatusId}
        const record = {operation:op.id, kind:op.kind, attempted:true, attribution:'UNKNOWN'}
        operations.push(record); issued = true
        let receipt, issueError = false
        try { receipt = await native.updateIssueStatus(clone(op)) }
        catch { issueError = true }
        let after, observation
        try { after = await readNative(r); observation = await observe(op) }
        catch { protect(); return finish('UNKNOWN','post-issue-observation-unavailable') }
        retainObservation(record,observation,op,held)
        if (!nativeReady(after) || !sameTarget(n,after)) {
          protect(); return finish('UNKNOWN','post-issue-target-unresolved')
        }
        const scene = () => ({issue:after.issue.state, issueReason:after.issue.reason,
          issueStatus:after.issue.status, projectStatus:after.project.status})
        if (noEffectProven(observation,op,n,after)) {
          record.attribution='NO_EFFECT';record.noEffectEvidence=observation.noEffect.evidence
          return finish('NOT_APPLIED','independent-settled-no-issue-effect',{scene:scene()})
        }
        let effect = effectMatches({operation:op,receipt,observation,before:n,after,kind:op.kind})
        record.attribution = effect && doneIssue(after) ? 'OBSERVED' : 'UNKNOWN'
        if (effect) record.eventId = effect.eventId
        retainObservation(record,observation,op,held,effect)
        if(suspiciousEffects(observation,op,effect)){protect();return finish('UNKNOWN','correlated-unexpected-actual-effect',{scene:scene()})}
        if (issueError || !effect || !doneIssue(after)) {
          protect(); return finish('UNKNOWN','issue-effect-or-receipt-unresolved',{scene:scene()})
        }
        // Even a proved native effect does not make a stale business decision current.
        const f3 = await readAuthority(r)
        if (assessClose(r,f3).status !== 'READY' || !same(f,f3)) {
          protect(); return finish('UNKNOWN','post-issue-authority-drift',{scene:scene()})
        }
        if (doneProject(after)) {
          if (!autoMatches(observation,effect,n,after)) {
            protect(); return finish('UNKNOWN','project-propagation-attribution-unresolved',{scene:scene()})
          }
          return finish('COMPLETED','observed-original-issue-and-auto-propagation',{
            scene:scene(), closurePropagationSatisfied:true
          })
        }
        if(!unchangedProject(observation,n,after)){
          protect();return finish('UNKNOWN','project-short-difference-or-coverage-not-proven',{scene:scene()})
        }
        // A configured or possible automatic workflow, delay, absent/ambiguous
        // events or missing exact proof are NOT evidence of no automation.
        if (!noAuto(after,f3)) {
          protect(); slot.wait={facts:clone(f3),before:clone(n),initialAfter:clone(after),op:clone(op),
            receipt:clone(receipt),issueEffect:clone(effect),operations:clone(operations),locks:[...locks]}
          return finish('WAITING','automatic-propagation-possible-or-unresolved',{scene:scene()})
        }
        if (!repairAllowed(r,f3,after)) {
          protect(); return finish('UNKNOWN','precise-project-repair-not-authorized',{scene:scene()})
        }
        const f4 = await readAuthority(r), n4 = await readNative(r)
        if (assessClose(r,f4).status !== 'READY' || !same(f3,f4) || !same(after,n4) ||
            !noAuto(n4,f4) || !repairAllowed(r,f4,n4) || !doneIssue(n4) || doneProject(n4)) {
          protect(); return finish('UNKNOWN','pre-repair-authority-or-native-drift',{scene:scene()})
        }
        const op2 = {id:r.requestId+':project', requestId:r.requestId, actor:r.actor, kind:'project-status',
          target:target(n4), desired:n4.doneProjectOptionId}
        const rec2 = {operation:op2.id,kind:op2.kind,attempted:true,attribution:'UNKNOWN'}
        operations.push(rec2)
        let receipt2, repairError=false
        try { receipt2 = await native.updateProjectStatus(clone(op2)) }
        catch { repairError=true }
        let after2, obs2
        try { after2=await readNative(r); obs2=await observe(op2) }
        catch { protect(); return finish('UNKNOWN','post-repair-observation-unavailable') }
        retainObservation(rec2,obs2,op2,held,null,effect)
        if (!nativeReady(after2) || !sameTarget(n4,after2)) {
          protect(); return finish('UNKNOWN','post-repair-target-unresolved')
        }
        if (noEffectProven(obs2,op2,n4,after2)) {
          rec2.attribution='NO_EFFECT';rec2.noEffectEvidence=obs2.noEffect.evidence
          after=after2;protect();return finish('UNKNOWN','independent-settled-no-project-effect-partial-close',{scene:scene()})
        }
        const effect2=effectMatches({operation:op2,receipt:receipt2,observation:obs2,
          before:n4,after:after2,kind:op2.kind})
        rec2.attribution = effect2 && doneProject(after2) ? 'OBSERVED' : 'UNKNOWN'
        if (effect2) rec2.eventId=effect2.eventId
        after=after2
        if(suspiciousEffects(obs2,op2,effect2,effect)||!rowCoverage(obs2,n4,after2)){
          protect();return finish('UNKNOWN','correlated-unexpected-effect-or-project-coverage',{scene:scene()})
        }
        const f5=await readAuthority(r)
        if (repairError || !effect2 || !doneProject(after) || !doneIssue(after) ||
            !same(n4.issue,after.issue) || assessClose(r,f5).status !== 'READY' || !same(f4,f5)) {
          protect(); return finish('UNKNOWN','project-repair-effect-or-current-authority-unresolved',{scene:scene()})
        }
        return finish('COMPLETED','observed-original-issue-and-authorized-project-repair',{
          scene:scene(),closurePropagationSatisfied:true
        })
      } catch {
        if (issued) protect()
        return finish('UNKNOWN',issued?'effect-or-authorization-observation-failed':'precondition-observation-failed')
      } finally {
        for (const k of locks) busy.delete(k)
      }
    },
    // The only follow-up operation of this slice. It performs read-only
    // reconciliation for the same original WAITING request, never resubmits
    // its mutation, guesses a missing event, or performs a late repair.
    async observeWaiting(input) {
      if(!request(input))return deny('invalid-request')
      const r=clone(input)
      const digest=createHash('sha256').update(JSON.stringify(canon(r))).digest('hex')
      const slot=attempts.get(r.requestId)
      if(!slot || slot.digest!==digest)return deny('original-request-not-bound')
      if(!slot.wait || slot.outcome?.status!=='WAITING')return unknown('no-waiting-attempt-to-observe')
      const w=slot.wait
      if(w.locks.some(k=>busy.has(k)))return unknown('same-target-observation-in-flight')
      for(const k of w.locks)busy.add(k)
      const obsResult=(status,reason,extra={})=>result(status,reason,{
        requestId:r.requestId,operations:clone(w.operations),dependentRelease:false,
        closurePropagationSatisfied:false,observationOnly:true,...extra
      })
      try{
        const f=await readAuthority(r), before=await readNative(r)
        const observation=await observe(w.op)
        retainObservation(w.operations[0],observation,w.op,held,w.issueEffect,null,true)
        if(suspiciousEffects(observation,w.op,w.issueEffect)){
          slot.wait=null;slot.outcome=obsResult('UNKNOWN','late-correlated-unexpected-actual-effect',
            nativeReady(before)?{scene:{issue:before.issue.state,issueReason:before.issue.reason,
              issueStatus:before.issue.status,projectStatus:before.project.status}}:{})
          return clone(slot.outcome)
        }
        const after=await readNative(r), f2=await readAuthority(r)
        if(assessClose(r,f).status!=='READY'||!same(w.facts,f)||!same(f,f2)||
          !nativeReady(after)||!same(before,after)||!sameTarget(w.before,after)||
          !same(w.initialAfter.issue,after.issue)||!doneIssue(after)){
          slot.wait=null;slot.outcome=obsResult('UNKNOWN','waiting-authority-or-native-drift')
          return clone(slot.outcome)
        }
        const scene={issue:after.issue.state,issueReason:after.issue.reason,issueStatus:after.issue.status,
          projectStatus:after.project.status}
        const actualIssue=effectMatches({operation:w.op,receipt:w.receipt,observation,
          before:w.before,after,kind:w.op.kind})
        if(!actualIssue||actualIssue.eventId!==w.issueEffect.eventId){
          slot.wait=null;slot.outcome=obsResult('UNKNOWN','prior-issue-effect-reconciliation-unresolved',{scene})
          return clone(slot.outcome)
        }
        if(!doneProject(after)){
          if(!unchangedProject(observation,w.before,after)||!same(w.initialAfter.project,after.project)){
            slot.wait=null;slot.outcome=obsResult('UNKNOWN','waiting-project-changed-without-proven-propagation',{scene})
            return clone(slot.outcome)
          }
          return obsResult('WAITING','same-actual-short-difference-remains',{scene})
        }
        if(!autoMatches(observation,actualIssue,w.before,after)){
          slot.wait=null;slot.outcome=obsResult('UNKNOWN','late-propagation-attribution-unresolved',{scene})
          return clone(slot.outcome)
        }
        const propagation=observation.events.find(e=>e.kind==='project-auto'&&same(e.target,target(w.before)))
        slot.outcome=obsResult('COMPLETED','read-only-observed-original-late-automatic-propagation',{
          scene,closurePropagationSatisfied:true,
          propagationObservation:{eventId:propagation.eventId,causedBy:propagation.causedBy,
            actor:propagation.actor,target:propagation.target,before:propagation.before,after:propagation.after}
        })
        slot.wait=null
        for(const k of w.locks)held.delete(k)
        return clone(slot.outcome)
      }catch{
        // Unknown receipt/state remains protected; cannot turn read failure
        // into automatic completion or permission to execute again.
        slot.wait=null;slot.outcome=obsResult('UNKNOWN','waiting-observation-failed')
        return clone(slot.outcome)
      }finally{for(const k of w.locks)busy.delete(k)}
    }
  })
}
