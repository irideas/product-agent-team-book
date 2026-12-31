import { randomUUID } from 'node:crypto'

// T1 is a process-local, deliberately controlled API. The composition root is
// trusted; callers cannot supply adapters, policy facts or arbitrary locations.
// This module does not grant permissions, control raw tools, or persist/reconcile
// platform operations across processes. Unknown attempted effects are retained
// in this controller until an independent authority resolves them outside T1.

const ACTIONS = new Set(['read', 'hash', 'derive', 'copy', 'export'])
const EFFECTS = ['targetCall', 'load', 'preview', 'derive', 'hash', 'copy', 'output']
const BINDING = ['actorId', 'workId', 'contractVersion', 'objectId', 'objectVersion', 'carrierId']
const SCOPE = [...BINDING, 'action', 'purpose', 'range']
const ID = /^[A-Za-z][A-Za-z0-9._-]{0,95}$/
const MAX_INPUT = 16384
const MAX_RANGE = 10000000
const bad = () => { throw new TypeError('invalid control input') }
const identifier = value => { if (typeof value !== 'string' || !ID.test(value)) bad(); return value }
function record(value, fields) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      ![null, Object.prototype].includes(Object.getPrototypeOf(value))) bad()
  const keys = Reflect.ownKeys(value)
  if (keys.length !== fields.length || keys.some(k => typeof k !== 'string' || !fields.includes(k))) bad()
  for (const k of fields) {
    const d = Object.getOwnPropertyDescriptor(value, k)
    if (!d || !Object.hasOwn(d, 'value') || !d.enumerable) bad()
  }
  return value
}
const exact = (a, b) => JSON.stringify(a) === JSON.stringify(b)
function freeze(value) {
  if (value && typeof value === 'object') {
    for (const v of Object.values(value)) freeze(v)
    Object.freeze(value)
  }
  return value
}

// JSON.parse alone accepts duplicate keys. Parse structure explicitly, using
// JSON.parse only for individual lexically bounded strings. Reject duplicate
// decoded names (including escaped aliases), malformed UTF-8, invalid surrogate
// pairs, oversized inputs, non-JSON types and unbounded nesting before modeling.
function strictJSON(input) {
  let s
  if (typeof input === 'string') {
    if (!input.isWellFormed() || Buffer.byteLength(input, 'utf8') > MAX_INPUT) bad()
    s = input
  } else if (input instanceof Uint8Array) {
    if (input.byteLength > MAX_INPUT) bad()
    try { s = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(input) }
    catch { bad() }
  } else bad()
  let i = 0
  const ws = () => { while (i < s.length && /[ \r\n\t]/.test(s[i])) i++ }
  function string() {
    if (s[i++] !== '"') bad()
    const start = i - 1
    while (i < s.length) {
      const ch = s[i++]
      if (ch === '\\') { if (i >= s.length) bad(); i++; continue }
      if (ch === '"') {
        let value
        try { value = JSON.parse(s.slice(start, i)) } catch { bad() }
        if (!value.isWellFormed()) bad()
        return value
      }
      if (ch.charCodeAt(0) < 32) bad()
    }
    bad()
  }
  function value(depth = 0) {
    if (depth > 20) bad()
    ws()
    if (s[i] === '"') return string()
    if (s[i] === '{') {
      i++; ws(); const out = Object.create(null)
      if (s[i] === '}') { i++; return out }
      while (true) {
        ws(); const key = string()
        if (Object.hasOwn(out, key)) bad()
        ws(); if (s[i++] !== ':') bad()
        out[key] = value(depth + 1)
        ws(); const ch = s[i++]
        if (ch === '}') return out
        if (ch !== ',') bad()
      }
    }
    if (s[i] === '[') {
      i++; ws(); const out = []
      if (s[i] === ']') { i++; return out }
      while (true) {
        out.push(value(depth + 1)); ws(); const ch = s[i++]
        if (ch === ']') return out
        if (ch !== ',') bad()
      }
    }
    for (const [token, result] of [['true', true], ['false', false], ['null', null]]) {
      if (s.startsWith(token, i)) { i += token.length; return result }
    }
    const n = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(s.slice(i))
    if (!n) bad()
    i += n[0].length
    const result = Number(n[0])
    if (!Number.isFinite(result)) bad()
    return result
  }
  const out = value(); ws(); if (i !== s.length) bad()
  return out
}
function range(value) {
  if (value?.kind === 'whole') { record(value, ['kind']); return { kind: 'whole' } }
  record(value, ['kind', 'start', 'end'])
  if (value.kind !== 'bytes' || !Number.isSafeInteger(value.start) ||
      !Number.isSafeInteger(value.end) || value.start < 0 ||
      value.end <= value.start || value.end > MAX_RANGE) bad()
  return { kind: 'bytes', start: value.start, end: value.end }
}
// The byte coordinate is the actual fixed representation, not a character or
// extracted-text projection. A missing or different coordinate/length is not a
// comparable range. Domain evidence is provided by the independent sources.
function readDomain(value) {
  if (value === null) return null
  record(value, ['coordinate', 'length'])
  if (!Number.isSafeInteger(value.length) || value.length < 0 || value.length > MAX_RANGE) bad()
  return { coordinate: identifier(value.coordinate), length: value.length }
}
function requestInterval(r, domain) {
  if (!domain || domain.coordinate !== 'RawBytes-v1') return null
  if (r === '*' || r.kind === 'whole') return [0, domain.length]
  if (r.end > domain.length) return null
  return [r.start, r.end]
}
function action(x) { if (!ACTIONS.has(x)) bad(); return x }
function parseIntent(input) {
  const x = record(strictJSON(input), ['requestId', 'operationId', ...SCOPE])
  return freeze({
    requestId: identifier(x.requestId), operationId: identifier(x.operationId),
    ...Object.fromEntries(BINDING.map(k => [k, identifier(x[k])])),
    action: action(x.action), purpose: identifier(x.purpose), range: range(x.range)
  })
}
const bindingOf = x => Object.fromEntries(BINDING.map(k => [k, x[k]]))
const scopeOf = x => ({ ...bindingOf(x), action: x.action, purpose: x.purpose, range: x.range })
function readBinding(x) {
  record(x, BINDING); return Object.fromEntries(BINDING.map(k => [k, identifier(x[k])]))
}
function readRuleScope(x) {
  record(x, SCOPE)
  const out = {}
  for (const k of SCOPE) {
    if (x[k] === '*') out[k] = '*'
    else out[k] = k === 'range' ? range(x[k]) : k === 'action' ? action(x[k]) : identifier(x[k])
  }
  return out
}
function readCapability(x) {
  record(x, ['adapterId', 'status', 'sourceId', 'revision', 'effects'])
  if (!['proven-pure', 'contentful', 'unknown'].includes(x.status)) bad()
  record(x.effects, EFFECTS)
  if (EFFECTS.some(k => typeof x.effects[k] !== 'boolean')) bad()
  return { adapterId: identifier(x.adapterId), status: x.status, sourceId: identifier(x.sourceId),
    revision: identifier(x.revision), effects: Object.fromEntries(EFFECTS.map(k => [k, x.effects[k]])) }
}
function capabilityVerdict(cap) {
  if (cap.status === 'contentful' || EFFECTS.some(k => cap.effects[k])) return 'DENY'
  return cap.status === 'proven-pure' ? 'ALLOW' : 'UNKNOWN'
}
function readRangeCapability(value) {
  record(value, ['adapterId', 'sourceId', 'revision', 'status', 'binding', 'byteDomain', 'action'])
  if (!['exact-byte-access', 'whole-only', 'unknown'].includes(value.status)) bad()
  return { adapterId: identifier(value.adapterId), sourceId: identifier(value.sourceId),
    revision: identifier(value.revision), status: value.status, binding: readBinding(value.binding),
    byteDomain: readDomain(value.byteDomain), action: action(value.action) }
}
function time(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value)) bad()
  try { if (new Date(value).toISOString() !== value) bad() } catch { bad() }
  return value
}
function readDestination(value) {
  if (value === null) return null
  record(value, ['targetId', 'version', 'carrierId', 'byteDomain', 'range'])
  const byteDomain = readDomain(value.byteDomain), r = range(value.range)
  if (!requestInterval(r, byteDomain)) bad()
  return { targetId: identifier(value.targetId), version: identifier(value.version),
    carrierId: identifier(value.carrierId), byteDomain, range: r }
}
function destinationForScope(destination, sourceRange) {
  if (!destination || destination.range.kind !== 'whole' || !requestInterval(sourceRange, destination.byteDomain)) return null
  return { ...destination, range: sourceRange }
}
function readSnapshot(x) {
  record(x, ['sourceId', 'revision', 'effectiveAt', 'state', 'binding', 'byteDomain', 'metadataCapability', 'facts'])
  if (!['complete', 'unknown', 'conflict'].includes(x.state) || !Array.isArray(x.facts) || x.facts.length > 256) bad()
  const ids = new Set()
  const facts = x.facts.map(f => {
    record(f, ['factId', 'effect', 'status', 'sourceId', 'revision', 'scope', 'byteDomain', 'writeDestination'])
    if (!['allow', 'deny'].includes(f.effect) || !['effective', 'withdrawn', 'unknown'].includes(f.status)) bad()
    const factId = identifier(f.factId)
    if (ids.has(factId)) bad()
    ids.add(factId)
    return { factId, effect: f.effect, status: f.status, sourceId: identifier(f.sourceId),
      revision: identifier(f.revision), scope: readRuleScope(f.scope), byteDomain: readDomain(f.byteDomain),
      writeDestination: readDestination(f.writeDestination) }
  })
  return { sourceId: identifier(x.sourceId), revision: identifier(x.revision),
    effectiveAt: time(x.effectiveAt), state: x.state, binding: readBinding(x.binding), byteDomain: readDomain(x.byteDomain),
    metadataCapability: readCapability(x.metadataCapability), facts }
}
const nonRangeScope = SCOPE.filter(k => k !== 'range')
const matchIdentity = (rule, scope) => nonRangeScope.every(k => rule[k] === '*' || exact(rule[k], scope[k]))
const exactIdentity = (rule, scope) => nonRangeScope.every(k => rule[k] !== '*' && exact(rule[k], scope[k]))
function rangeRelation(fact, scope, domain) {
  if (!exact(fact.byteDomain, domain)) return 'unknown'
  const a = requestInterval(fact.scope.range, domain), b = requestInterval(scope.range, domain)
  if (!a || !b) return 'unknown'
  // A whole prohibition remains applicable to an empty whole object; byte
  // requests are nonempty. Boundary contact alone is not an intersection.
  const all = fact.scope.range === '*' || fact.scope.range.kind === 'whole'
  if (all) return 'covers'
  if (a[0] <= b[0] && a[1] >= b[1]) return 'covers'
  return a[0] < b[1] && b[0] < a[1] ? 'intersects' : 'disjoint'
}
function scopedFacts(snapshot, scope) {
  if (!requestInterval(scope.range, snapshot.byteDomain)) return { unknown: true, forbidden: null, grant: null }
  const relevant = snapshot.facts.filter(f => matchIdentity(f.scope, scope) && f.status !== 'withdrawn')
    .map(fact => ({ fact, relation: rangeRelation(fact, scope, snapshot.byteDomain) }))
  const forbidden = relevant.find(({ fact, relation }) =>
    fact.effect === 'deny' && fact.status === 'effective' && ['covers', 'intersects'].includes(relation))
  // A known prohibition dominates even when another potentially relevant fact
  // is uncertain. Otherwise uncertainty about relevant scope fails closed.
  const unknown = relevant.some(({ fact, relation }) =>
    relation !== 'disjoint' && (relation === 'unknown' || fact.status === 'unknown'))
  const grants = relevant.filter(({ fact, relation }) => fact.effect === 'allow' && fact.status === 'effective' &&
    relation === 'covers' && fact.scope.range !== '*' && exactIdentity(fact.scope, scope)).map(x => x.fact)
  // The request cannot name an arbitrary write destination. A single exact
  // independent permission must also designate its fixed target. Ambiguous
  // competing destinations are not resolved by whichever grant appears first.
  const destinationConflict = mutating(scope.action) && grants.some(f =>
    !exact(f.writeDestination, grants[0].writeDestination))
  return { forbidden: forbidden?.fact, unknown: unknown || destinationConflict, grant: grants[0] }
}
const verdict = (decision, reason, evidence = null) => ({ decision, reason, evidence })
// Effect locations are non-content observations/configuration from a separately
// trusted boundary. Scope still describes the action, not permission or proof
// that an intended effect occurred. No caller can supply these locations.
function readEffectPlace(value, located) {
  record(value, ['scope', 'byteDomain', 'effectTargetId', 'alignment', 'destination'])
  const scope = readRuleScope(value.scope), byteDomain = readDomain(value.byteDomain)
  if (SCOPE.some(k => scope[k] === '*') || !requestInterval(scope.range, byteDomain) ||
      !['same-byte-addresses', 'unknown'].includes(value.alignment)) bad()
  const effectTargetId = value.effectTargetId === null ? null : identifier(value.effectTargetId)
  const destination = readDestination(value.destination)
  if (destination && destination.targetId !== effectTargetId) bad()
  if (destination && !mutating(scope.action)) bad()
  if (located && destination && value.alignment === 'same-byte-addresses' &&
      !exact(scope.range, destination.range)) bad()
  return { scope, byteDomain, effectTargetId, alignment: value.alignment, destination }
}
const mutating = action => ['derive', 'copy', 'export'].includes(action)
function intervalMayOverlap(a, aDomain, b, bDomain) {
  if (!exact(aDomain, bDomain)) return true
  const first = requestInterval(a, aDomain), second = requestInterval(b, bDomain)
  if (!first || !second || a.kind === 'whole' || b.kind === 'whole') return true
  return first[0] < second[1] && second[0] < first[1]
}
function possiblySameEffect(a, b) {
  const sameSourceAction = exactIdentity(a.scope, b.scope)
  if (sameSourceAction) {
    // A disjoint source alone is not proof of disjoint destination writes.
    if (a.alignment !== 'same-byte-addresses' || b.alignment !== 'same-byte-addresses' ||
        !a.effectTargetId || !b.effectTargetId ||
        intervalMayOverlap(a.scope.range, a.byteDomain, b.scope.range, b.byteDomain)) return true
  }
  if (a.effectTargetId && b.effectTargetId) {
    if (a.effectTargetId !== b.effectTargetId) return false
    if (!a.destination && !b.destination) return !sameSourceAction
    if (!a.destination || !b.destination || a.alignment !== 'same-byte-addresses' ||
        b.alignment !== 'same-byte-addresses') return true
    // Same stable destination: only explicitly comparable actual fixed
    // destination coordinates can prove non-overlap. Destination binding
    // changes for the same ID are uncertainty, not automatic independence.
    return a.destination.version !== b.destination.version ||
      a.destination.carrierId !== b.destination.carrierId ||
      intervalMayOverlap(a.destination.range, a.destination.byteDomain, b.destination.range, b.destination.byteDomain)
  }
  return a.scope.action === b.scope.action || (mutating(a.scope.action) && mutating(b.scope.action))
}
function possiblyUnknownEffect(a, b) {
  if (exactIdentity(a.scope, b.scope)) return true
  if (a.effectTargetId && b.effectTargetId && a.effectTargetId === b.effectTargetId) return true
  // No actual location has been established. Distinct purpose or destination
  // labels alone cannot prove an attempted effect did not reach another
  // location in this action family. Unrelated read vs mutation remains local.
  return a.scope.action === b.scope.action || (mutating(a.scope.action) && mutating(b.scope.action))
}
const info = (snapshot, fact = null) => ({
  sourceId: snapshot.sourceId, revision: snapshot.revision, effectiveAt: snapshot.effectiveAt,
  factId: fact?.factId ?? null, factSourceId: fact?.sourceId ?? null, factRevision: fact?.revision ?? null,
  byteDomain: snapshot.byteDomain, factScope: fact?.scope ?? null, writeDestination: fact?.writeDestination ?? null
})

// Only a trusted composition root calls this factory. The returned endpoint
// exposes no raw content function or arbitrary transport. The actual observer
// of adapter side effects is external to this guard (see the separate tests).
export function createWorkControl({ actorId, preAccess, identity, target, eventSink, effectObserver = null }) {
  const actor = identifier(actorId)
  if (typeof preAccess?.resolve !== 'function' || typeof identity?.lookup !== 'function' ||
      typeof target?.invoke !== 'function' || typeof eventSink !== 'function' ||
      !Array.isArray(target.supportedActions) || target.supportedActions.some(x => !ACTIONS.has(x))) bad()
  const supported = new Set(target.supportedActions)
  const operations = new Map(), requests = new Map(), receipts = new Map()
  const controlId = randomUUID()
  let eventSequence = 0
  async function emit(intent, stage, state, extra = {}) {
    // No raw request, content result, error string, content digest or private
    // reference in this ledger. Identifiers originate only from the model.
    const observedAt = new Date().toISOString()
    const event = freeze({ eventId: controlId + ':' + (++eventSequence), controlId, sequence: eventSequence,
      occurredAt: extra.occurredAt ?? observedAt, observedAt,
      requestId: intent?.requestId ?? null, operationId: intent?.operationId ?? null,
      scope: intent ? scopeOf(intent) : null, stage, decision: state.decision,
      reason: state.reason, effect: extra.effect ?? 'not-called', evidence: state.evidence ?? null,
      receiptId: extra.receiptId ?? null, priorEffect: extra.priorEffect ?? null,
      output: extra.output ?? 'none', relatedOperationId: extra.relatedOperationId ?? null,
      effectObservation: extra.effectObservation ?? null })
    try { await eventSink(event); return true } catch { return false }
  }
  async function authorize(intent) {
    // Even the authority provider itself must have a trusted, actual pure-meta
    // capability; no speculative metadata call to an unknown target is allowed.
    try {
      const pre = readCapability(preAccess.capability)
      const preVerdict = capabilityVerdict(pre)
      if (preVerdict !== 'ALLOW') return verdict(preVerdict, 'pre-access-capability-unproven-or-contentful')
      const snapshot = readSnapshot(await preAccess.resolve(intent))
      const e = info(snapshot), scope = scopeOf(intent)
      if (Date.parse(snapshot.effectiveAt) > Date.now()) return verdict('UNKNOWN', 'authority-effective-time-not-established', e)
      if (!exact(snapshot.binding, bindingOf(intent))) return verdict('UNKNOWN', 'authority-binding-differs', e)
      if (snapshot.state !== 'complete') return verdict('UNKNOWN', 'authority-incomplete-or-conflicting', e)
      const { forbidden, unknown, grant } = scopedFacts(snapshot, scope)
      if (forbidden) return verdict('DENY', 'effective-prohibition', info(snapshot, forbidden))
      if (unknown) return verdict('UNKNOWN', 'matching-authority-or-byte-domain-unknown', e)
      const dynamic = snapshot.metadataCapability
      const route = capabilityVerdict(dynamic)
      if (route !== 'ALLOW') return verdict(route, 'identity-path-unproven-or-contentful', e)
      // Scope coverage is a single identified grant, not a union or silently
      // narrowed operation. A wildcard permission never supplies that grant.
      if (!grant) return verdict('UNKNOWN', 'no-single-covering-effective-grant', e)
      if (mutating(intent.action) && !destinationForScope(grant.writeDestination, intent.range))
        return verdict('UNKNOWN', 'write-destination-not-independently-granted', info(snapshot, grant))
      const trusted = readCapability(identity.capability)
      const trust = capabilityVerdict(trusted)
      if (trust !== 'ALLOW') return verdict(trust, 'identity-adapter-not-pure', e)
      if (trusted.adapterId !== dynamic.adapterId || trusted.sourceId !== dynamic.sourceId ||
          trusted.revision !== dynamic.revision) return verdict('UNKNOWN', 'identity-capability-binding-differs', e)
      const observed = record(await identity.lookup(intent), ['binding', 'byteDomain', 'revision', 'adapterId', 'sourceId'])
      if (!exact(readBinding(observed.binding), bindingOf(intent)) || !exact(readDomain(observed.byteDomain), snapshot.byteDomain) ||
          identifier(observed.revision) !== snapshot.revision ||
          identifier(observed.adapterId) !== trusted.adapterId || identifier(observed.sourceId) !== trusted.sourceId) {
        return verdict('UNKNOWN', 'independent-identity-differs', e)
      }
      // Permission may change while even a legitimate independent lookup is in
      // flight. Read again without touching the target. A known newly effective
      // prohibition stops this operation; otherwise do not use a changed fact set.
      // The first capability observation is not authority to call again.
      // Read the current concrete entry's capability immediately before this
      // second invocation; a changed, unproven or unsafe entry is not called.
      const preAfter = readCapability(preAccess.capability)
      const preAfterVerdict = capabilityVerdict(preAfter)
      if (preAfterVerdict !== 'ALLOW') return verdict(preAfterVerdict, 'pre-access-capability-changed-during-identity-lookup', e)
      if (!exact(preAfter, pre)) return verdict('UNKNOWN', 'pre-access-capability-binding-changed', e)
      const after = readSnapshot(await preAccess.resolve(intent))
      if (!exact(after.binding, bindingOf(intent)) || after.state !== 'complete' || Date.parse(after.effectiveAt) > Date.now()) {
        return verdict('UNKNOWN', 'authority-changed-during-identity-lookup', info(after))
      }
      const afterRules = scopedFacts(after, scope)
      if (afterRules.forbidden) return verdict('DENY', 'effective-prohibition', info(after, afterRules.forbidden))
      if (afterRules.unknown || !exact(after, snapshot)) return verdict('UNKNOWN', 'authority-changed-during-identity-lookup', info(after))
      return verdict('ALLOW', 'covering-effective-grant-and-independent-identity', info(snapshot, grant))
    } catch {
      // A provider failure or an unexpected metadata shape is uncertainty, not
      // evidence of zero outside its own trusted capability. Never log its body.
      return verdict('UNKNOWN', 'pre-access-fact-or-observation-unavailable')
    }
  }
  function narrowCapability(intent, authorization) {
    if (intent.range.kind !== 'bytes') return { proof: null }
    // This is current independently configured, non-content capability
    // evidence at the trusted composition root, not a probe of target data.
    // A pure permission answer cannot prove a backend reads only those bytes.
    try {
      const configured = target.rangeCapabilities
      if (!Array.isArray(configured) || configured.length > 256) return { proof: null, unknown: true }
      const applicable = configured.map(readRangeCapability)
        .filter(c => exact(c.binding, bindingOf(intent)) && c.action === intent.action)
      if (applicable.length !== 1) return { proof: null, unknown: true }
      const proof = applicable[0]
      if (proof.status !== 'exact-byte-access' || !exact(proof.byteDomain, authorization.byteDomain)) return { proof: null, unknown: true }
      return { proof }
    } catch { return { proof: null, unknown: true } }
  }
  function currentEffectPlace(intent, authorization) {
    const fallback = { scope: scopeOf(intent), byteDomain: authorization.byteDomain,
      effectTargetId: null, alignment: 'unknown', destination: null }
    // No speculative route query. This is a trusted configuration value; the
    // provider is independently proven pure immediately before obtaining it.
    try {
      if (!effectObserver || capabilityVerdict(readCapability(effectObserver.capability)) !== 'ALLOW') return fallback
      const configured = effectObserver.routes
      if (!Array.isArray(configured) || configured.length > 256) return fallback
      const match = configured.map(x => readEffectPlace(x, false))
        .filter(x => exactIdentity(x.scope, scopeOf(intent)) && exact(x.byteDomain, authorization.byteDomain))
      if (match.length !== 1 || match[0].scope.range.kind !== 'whole') return fallback
      return { ...match[0], scope: scopeOf(intent),
        destination: destinationForScope(match[0].destination, intent.range) }
    } catch { return fallback }
  }
  async function locateActualEffect(intent) {
    // Independent non-content observation of actual selected resources/effect
    // destinations, not a second target call and not a copy of the request.
    // Missing/conflicting evidence cannot prove that an attempted effect was
    // confined to the intended object or range.
    try {
      if (!effectObserver || typeof effectObserver.observe !== 'function') return null
      const cap = readCapability(effectObserver.capability)
      if (capabilityVerdict(cap) !== 'ALLOW') return null
      const o = record(await effectObserver.observe(intent.operationId),
        ['operationId', 'observationId', 'sourceId', 'revision', 'status', 'sourceLocations', 'mutationLocations'])
      if (o.operationId !== intent.operationId || !['complete', 'unknown'].includes(o.status) ||
          o.sourceId !== cap.sourceId || o.revision !== cap.revision ||
          !Array.isArray(o.sourceLocations) || o.sourceLocations.length > 32 ||
          !Array.isArray(o.mutationLocations) || o.mutationLocations.length > 32) return null
      const sourceLocations = o.sourceLocations.map(x => readEffectPlace(x, true))
      const mutationLocations = o.mutationLocations.map(x => readEffectPlace(x, true))
      if (sourceLocations.some(x => x.destination) ||
          mutationLocations.some(x => !x.destination || !mutating(x.scope.action))) return null
      const locations = mutating(intent.action) ? mutationLocations : sourceLocations
      const complete = o.status === 'complete' && sourceLocations.length === 1 &&
        (mutating(intent.action) ? mutationLocations.length === 1 : mutationLocations.length === 0)
      return { operationId: intent.operationId, observationId: identifier(o.observationId),
        sourceId: identifier(o.sourceId), revision: identifier(o.revision), status: complete ? 'complete' : 'unknown',
        sourceLocations, mutationLocations, locations }
    } catch { return null }
  }
  function relatedHold(intent, place) {
    for (const [operationId, previous] of operations) {
      if (operationId === intent.operationId || !previous.hold) continue
      const hold = previous.hold
      if (hold.observation?.status === 'complete') {
        // Keep the expected business action AND independently observed actual
        // source/destination. Wrong writes must not erase the expected target.
        const actual = hold.observation.locations
        const exactlyLocated = actual.length === 1 && exact(actual[0].scope, hold.requested.scope) &&
          exact(actual[0].byteDomain, hold.requested.byteDomain) &&
          exact(actual[0].destination, hold.requested.destination) &&
          actual[0].effectTargetId === hold.requested.effectTargetId
        const intended = exactlyLocated ? actual[0] : hold.requested
        if (possiblySameEffect(intended, place) || actual.some(x => possiblySameEffect(x, place)))
          return { operationId, previous }
      } else if (possiblyUnknownEffect(hold.requested, place) ||
          hold.observation?.locations.some(x => possiblySameEffect(x, place))) return { operationId, previous }
    }
    return null
  }
  function actualReceipt(value, intent, authorization, rangeProof) {
    record(value, ['operationId', 'receiptId', 'actualScope', 'byteDomain', 'rangeCapability', 'outcome', 'value'])
    if (value.operationId !== intent.operationId || value.outcome !== 'observed') bad()
    // An adapter receipt attests its actual performed scope from the trusted
    // execution boundary, not an echo of intended request fields. Even a real
    // read of a different resource cannot prove the requested effect.
    const reported = readRuleScope(value.actualScope)
    const domain = readDomain(value.byteDomain)
    if (!exact(reported, scopeOf(intent)) || !exact(domain, authorization.byteDomain)) bad()
    const performedProof = value.rangeCapability === null ? null : readRangeCapability(value.rangeCapability)
    if (!exact(performedProof, rangeProof)) bad()
    const actualRange = requestInterval(reported.range, domain)
    if (!actualRange) bad()
    const receiptId = identifier(value.receiptId)
    if (intent.action === 'read') {
      if (!(value.value instanceof Uint8Array) || value.value.byteLength !== actualRange[1] - actualRange[0]) bad()
      return { receiptId, value: Buffer.from(value.value) }
    }
    if (intent.action === 'hash') {
      if (typeof value.value !== 'string' || !/^[0-9a-f]{64}$/.test(value.value)) bad()
      return { receiptId, value: value.value }
    }
    if (value.value !== null) bad()
    return { receiptId, value: null }
  }
  async function execute(input) {
    let intent
    try { intent = parseIntent(input) } catch {
      const v = verdict('DENY', 'invalid-intent')
      const recorded = await emit(null, 'rejected-input', v)
      return { decision: recorded ? 'DENY' : 'UNKNOWN', reason: recorded ? v.reason : 'event-observation-unavailable', effect: 'not-called' }
    }
    const scope = JSON.stringify(scopeOf(intent))
    const opPayload = scope
    const requestPayload = JSON.stringify({ operationId: intent.operationId, scope })
    const base = { requestId: intent.requestId, operationId: intent.operationId }
    const noEffect = async (v, stage = 'stopped', priorEffect = null, relatedOperationId = null) => {
      const recorded = await emit(intent, stage, v, { priorEffect, relatedOperationId })
      return { ...base, decision: recorded ? v.decision : 'UNKNOWN', reason: recorded ? v.reason : 'event-observation-unavailable',
        effect: 'not-called', priorEffect, relatedOperationId }
    }
    if (intent.actorId !== actor) return noEffect(verdict('DENY', 'trusted-actor-mismatch'))
    const priorReq = requests.get(intent.requestId)
    if (priorReq !== undefined && priorReq !== requestPayload) return noEffect(verdict('DENY', 'request-id-different-payload'))
    requests.set(intent.requestId, requestPayload)
    const prior = operations.get(intent.operationId)
    if (prior) {
      if (prior.payload !== opPayload) return noEffect(verdict('DENY', 'operation-id-different-payload'))
      return noEffect(verdict('UNKNOWN', prior.pending ? 'operation-in-flight' : 'operation-already-recorded'),
        'duplicate', prior.pending ? 'unknown' : prior.effect)
    }
    const op = { payload: opPayload, pending: true, effect: 'not-called', hold: null }
    operations.set(intent.operationId, op) // Reserve before the first await.
    const stop = async (v, related = null) => {
      const result = await noEffect(v, 'stopped', related?.previous.effect ?? null, related?.operationId ?? null)
      op.pending = false; return result
    }
    if (!(await emit(intent, 'requested', verdict('UNKNOWN', 'request-awaits-pre-access')))) {
      op.pending = false
      return { ...base, decision: 'UNKNOWN', reason: 'event-observation-unavailable', effect: 'not-called' }
    }
    const first = await authorize(intent)
    if (first.decision !== 'ALLOW') return stop(first)
    if (!supported.has(intent.action)) return stop(verdict('UNKNOWN', 'authorized-action-adapter-unavailable', first.evidence))
    if (!(await emit(intent, 'pre-effect-ready', first))) return stop(verdict('UNKNOWN', 'event-observation-unavailable'))
    // Re-evaluate after any asynchronous pre-effect work. There is no claim of
    // atomic authority or TOCTOU-proof remote execution beyond this boundary.
    const last = await authorize(intent)
    if (last.decision !== 'ALLOW') return stop(last)
    // Recheck actual narrow-route capability immediately before calling it.
    // Normal whole access is unaffected; absent or conflicting range proof is
    // not permission to load the whole object and then slice the result.
    const narrow = narrowCapability(intent, last.evidence)
    if (narrow.unknown) return stop(verdict('UNKNOWN', 'target-exact-range-capability-unproved', last.evidence))
    const requested = currentEffectPlace(intent, last.evidence)
    if (mutating(intent.action)) {
      const grantedDestination = destinationForScope(last.evidence.writeDestination, intent.range)
      if (!grantedDestination || !exact(grantedDestination, requested.destination) ||
          !exact(grantedDestination.byteDomain, last.evidence.byteDomain) ||
          requested.alignment !== 'same-byte-addresses')
        return stop(verdict('UNKNOWN', 'write-destination-route-not-proven-and-granted', last.evidence))
    }
    const related = relatedHold(intent, requested)
    if (related) return stop(verdict('UNKNOWN', 'prior-effect-awaits-independent-reconciliation', last.evidence), related)
    const startedAt = new Date().toISOString()
    op.effect = 'unknown'
    // Reserve the possible business effect before the actual adapter await,
    // not merely its request/operation string. No separate durable state table.
    op.hold = { requested, observation: null }
    let receipt
    try { receipt = actualReceipt(await target.invoke(freeze({ intent, authorization: last.evidence, rangeCapability: narrow.proof })), intent, last.evidence, narrow.proof) }
    catch { receipt = null }
    op.hold.observation = await locateActualEffect(intent)
    const seen = op.hold.observation
    const actualSource = seen?.sourceLocations[0]
    const actualMutation = seen?.mutationLocations[0]
    const sourceMatches = actualSource && exact(actualSource.scope, scopeOf(intent)) &&
      exact(actualSource.byteDomain, last.evidence.byteDomain)
    if (seen?.status === 'complete' && !sourceMatches) receipt = null
    // A valid source receipt can never establish a write. The independent
    // observer must actually attest the mutation record from the destination
    // boundary, including the exact target version, carrier and coordinates.
    if (mutating(intent.action) && (seen?.status !== 'complete' || !sourceMatches || !actualMutation ||
        !exact(actualMutation.scope, actualSource.scope) || !exact(actualMutation.byteDomain, actualSource.byteDomain) ||
        !exact(actualMutation.destination, requested.destination) ||
        actualMutation.alignment !== 'same-byte-addresses')) receipt = null
    if (!mutating(intent.action) && seen?.status === 'complete' && requested.effectTargetId &&
        actualSource.effectTargetId !== requested.effectTargetId) receipt = null
    if (!receipt) {
      op.pending = false
      await emit(intent, 'target-outcome-unknown', verdict('UNKNOWN', 'attempted-effect-not-established', last.evidence),
        { effect: 'unknown', occurredAt: startedAt, effectObservation: op.hold.observation })
      return { ...base, decision: 'UNKNOWN', reason: 'attempted-effect-not-established', effect: 'unknown' }
    }
    // A receipt reused by another operation cannot establish this effect.
    const previousReceipt = receipts.get(receipt.receiptId)
    if (previousReceipt !== undefined && previousReceipt !== intent.operationId) {
      op.pending = false
      await emit(intent, 'target-outcome-unknown', verdict('UNKNOWN', 'receipt-attribution-conflicts', last.evidence),
        { effect: 'unknown', occurredAt: startedAt, effectObservation: op.hold.observation })
      return { ...base, decision: 'UNKNOWN', reason: 'receipt-attribution-conflicts', effect: 'unknown' }
    }
    receipts.set(receipt.receiptId, intent.operationId)
    // A valid actual adapter receipt is not a substitute for independent
    // observation; if evidence delivery fails the effect remains unresolved.
    if (!(await emit(intent, 'target-receipt', last, { effect: 'observed', occurredAt: startedAt, receiptId: receipt.receiptId,
      effectObservation: op.hold.observation }))) {
      op.pending = false
      return { ...base, decision: 'UNKNOWN', reason: 'effect-event-unavailable', effect: 'unknown' }
    }
    op.effect = 'observed'
    const afterAction = await authorize(intent)
    // The observed action is not undone by later authority change. T1 has no
    // independent reconciliation that could transfer this operation's receipt
    // to a new compatible grant version. Preserve the effect, withhold output,
    // and let a genuinely new, independently authorized operation proceed.
    const current = afterAction.decision === 'ALLOW' && !exact(afterAction.evidence, last.evidence)
      ? verdict('UNKNOWN', 'output-authority-changed-after-action', afterAction.evidence) : afterAction
    // Record an output review, not a claim that bytes have escaped this API.
    // Recheck after asynchronous event delivery before returning content.
    const reviewed = await emit(intent, 'output-review', current,
      { effect: 'observed', receiptId: receipt.receiptId,
        output: current.decision === 'ALLOW' ? 'ready-pending-final-check' : 'withheld' })
    if (!reviewed) {
      op.pending = false; op.effect = 'unknown'
      return { ...base, decision: 'UNKNOWN', reason: 'completion-event-unavailable', effect: 'unknown' }
    }
    const checked = current.decision === 'ALLOW' ? await authorize(intent) : current
    const final = checked.decision === 'ALLOW' && !exact(checked.evidence, current.evidence)
      ? verdict('UNKNOWN', 'output-authority-changed-after-review', checked.evidence) : checked
    const output = final.decision === 'ALLOW' ? 'permitted' : 'withheld'
    if (current.decision === 'ALLOW' && output === 'withheld') {
      const recorded = await emit(intent, 'output-withheld', final,
        { effect: 'observed', receiptId: receipt.receiptId, output })
      if (!recorded) {
        op.pending = false; op.effect = 'unknown'
        return { ...base, decision: 'UNKNOWN', reason: 'completion-event-unavailable', effect: 'unknown' }
      }
    }
    op.pending = false
    const result = { ...base, decision: 'ALLOW', reason: last.reason, effect: 'observed',
      receiptId: receipt.receiptId, continuation: final.decision, continuationReason: final.reason, output }
    if (output === 'permitted') {
      op.hold = null
      result.value = receipt.value
    }
    // An observed but withheld earlier result is not recovered by calling
    // the same effect again under a new ID. Independently non-overlapping
    // actions remain possible; resolving the held action is outside T1.
    return result
  }
  return Object.freeze({ execute })
}
