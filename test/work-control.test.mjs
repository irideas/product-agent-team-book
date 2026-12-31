import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createWorkControl } from '../scripts/work-control.mjs'

// Independently fixed, entirely fictional stimuli, not obtained from the tool.
// No real files, URLs, private identifiers, platform resources or protected
// objects are consulted. The observer lives at the actual fixture boundaries;
// the controller never receives these counters or the expected outcomes.
const ALPHA_HEX = '73796e746865746963207075626c696320616c7068612062797465730a'
const ALPHA_SHA = 'a90aed65a96faf105518038d4ae388caf6591ebdc21e5eb0c722883dfc5c3a10'
const ALPHA = Buffer.from(ALPHA_HEX, 'hex')
const HIST = Buffer.from('synthetic historical bytes\n')
const EFFECTS = ['targetCall', 'load', 'preview', 'derive', 'hash', 'copy', 'output']
const BINDING = ['actorId', 'workId', 'contractVersion', 'objectId', 'objectVersion', 'carrierId']
const base = { actorId: 'Actor-A', workId: 'Work-W1', contractVersion: 'Contract-v1',
  objectId: 'Object-X1', objectVersion: 'v1', carrierId: 'Carrier-L1' }
const bindings = [
  base, { ...base, objectVersion: 'v0' },
  { ...base, objectId: 'Object-X2', carrierId: 'Carrier-L2' },
  { ...base, objectId: 'Object-X3', carrierId: 'Carrier-L3' },
  { ...base, objectId: 'Object-X4', carrierId: 'Carrier-L4' },
  { ...base, workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }
]
const actualScope = (b = base, action = 'read', purpose = 'IndependentEvaluation', range = { kind: 'whole' }) =>
  ({ ...b, action, purpose, range })
const domainFor = binding => ({ coordinate: 'RawBytes-v1', length: binding.objectVersion === 'v0' ? HIST.length : ALPHA.length })
const isMutation = action => ['derive', 'copy', 'export'].includes(action)
const targetOf = scope => ['Effect', scope.workId, scope.objectId, scope.objectVersion,
  scope.carrierId, scope.action, scope.purpose].join('-')
const fixedDestination = (scope, targetId = targetOf(scope)) => ({
  targetId, version: 'Destination-v1', carrierId: 'DestinationCarrier-' + targetId,
  byteDomain: domainFor(scope), range: { kind: 'whole' }
})
const fact = (id, scope, effect = 'allow', status = 'effective', byteDomain = domainFor(scope),
  writeDestination = effect === 'allow' && isMutation(scope.action) ? fixedDestination(scope) : null) =>
  ({ factId: id, effect, status, sourceId: 'FixtureAuthority', revision: 'Fact-v1', scope, byteDomain, writeDestination })
const defaultGrant = fact('Grant-X1-read', actualScope())
const key = x => [x.workId, x.objectId, x.objectVersion].join('|')
const assetKey = x => BINDING.map(k => x[k]).join('|')
const alternateResources = [
  { ...base, workId: 'Work-Other' }, { ...base, actorId: 'Actor-Other' },
  { ...base, contractVersion: 'Contract-v2' }, { ...base, objectId: 'Object-Other' },
  { ...base, objectVersion: 'v2' }, { ...base, carrierId: 'Carrier-Other' }
]
// Distinct actual resource identities, even if their fixed synthetic bytes are
// identical. Extra resources are deliberately not registered as authority.
const actualResources = [...bindings, ...alternateResources]
const counts = () => Object.fromEntries([...EFFECTS, 'policyQueries', 'identityQueries', 'effectQueries'].map(k => [k, 0]))
let fixtureSequence = 0
const proof = (adapterId, status = 'proven-pure', effects = {}) =>
  ({ adapterId, status, sourceId: 'FixtureCapabilityEvidence', revision: 'Capability-v1',
    effects: { ...Object.fromEntries(EFFECTS.map(k => [k, false])), ...effects } })
function fixture({ facts = [defaultGrant], state = 'complete', preStatus = 'proven-pure', identityStatus = 'proven-pure',
  fakeStatus = 'proven-pure', targetMode = 'normal', supportedActions = ['read', 'hash', 'derive', 'copy', 'export'],
  effectiveAt = '2000-01-01T00:00:00.000Z' } = {}) {
  // Model/authority store intentionally has no bytes or any target method.
  const registry = new Map(bindings.map(b => [key(b), { ...b }]))
  // The only actual fixture content, separated from registry and authority.
  // Preserve an actual resource registry separate from request objects; every
  // selected entry carries independently stored identity and bytes.
  const content = new Map(actualResources.map(b => {
    const initial = b.objectVersion === 'v0' ? HIST : ALPHA
    // Synthetic byte-addressable backing resource; the adapter's actual
    // access traverses only selected individual cells, never a full buffer
    // look-up followed by slicing. Independent load rows record touched cells.
    const cells = new Map(Array.from(initial, (byte, index) => [index, byte]))
    return [assetKey(b), { binding: structuredClone(b), length: initial.length, cells }]
  }))
  const counter = counts(), boundary = [], events = [], attempts = [], derived = [], copied = [], exported = []
  const destinationEffects = new Map()
  // Separate fixed destination registry: source identity does not identify
  // a real write target. The sink object owns its own target/version/carrier
  // identity and coordinate domain; writing uses that actual object.
  const destinationRegistry = new Map(actualResources.flatMap(b => ['derive', 'copy', 'export'].flatMap(a =>
    ['IndependentEvaluation', 'ArchiveRead', 'OtherPurpose', 'GenericAudit', 'Publish'].map(p => {
      const d = fixedDestination(actualScope(b, a, p))
      return [d.targetId, { binding: d, cells: new Map() }]
    }))))
  const fixtureId = 'Fixture-' + (++fixtureSequence)
  let version = 1, sequence = 0, receiptSequence = 0, observationSequence = 0
  const model = { facts: structuredClone(facts), state, preStatus, identityStatus, fakeStatus, targetMode, effectiveAt,
    afterLookup: null, beforeTargetReturn: null, eventHook: null, forcedReceiptId: null,
    actualTargetScope: null, domainOverride: undefined, identityDomainOverride: undefined, preRevision: 'Capability-v1',
    narrowStatus: 'exact-byte-access', narrowRevision: 'TargetRange-v1', narrowConflict: false, narrowDomainOverride: undefined,
    effectObserverStatus: 'proven-pure', effectCompleteness: 'complete', effectAlignment: 'same-byte-addresses',
    effectTargets: Object.create(null), actualMutationTargetId: null, actualMutationRange: null,
    actualMutationExtraTargetId: null, actualDestinationAlignment: null, mutationObservation: 'complete' }
  const change = patch => { Object.assign(model, patch); version++ }
  function appendObservation(kind, intent, extra = {}) {
    const at = new Date().toISOString()
    boundary.push({ observationId: fixtureId + ':Observation-' + (++observationSequence),
      kind, operationId: intent.operationId, requestId: intent.requestId,
      object: intent.workId ? key(intent) : null, occurredAt: at, observedAt: at, ...extra })
  }
  function note(kind, intent, extra = {}) {
    counter[kind]++
    appendObservation(kind, intent, extra)
  }
  function binding(intent) {
    return structuredClone(registry.get(key(intent)) ??
      { actorId: 'Actor-Unknown', workId: 'Work-Unknown', contractVersion: 'Contract-Unknown',
        objectId: 'Object-Unknown', objectVersion: 'Version-Unknown', carrierId: 'Carrier-Unknown' })
  }
  function effectTarget(scope) {
    const key = assetKey(scope) + '|' + scope.action + '|' + scope.purpose
    return model.effectTargets[key] ?? targetOf(scope)
  }
  const effectTargetKey = (binding, action, purpose = 'IndependentEvaluation') => assetKey(binding) + '|' + action + '|' + purpose
  function location(scope, byteDomain) {
    const effectTargetId = effectTarget(scope)
    const fixed = destinationRegistry.get(effectTargetId)?.binding
    return { scope, byteDomain, effectTargetId, alignment: model.effectAlignment,
      destination: isMutation(scope.action) && fixed ? { ...structuredClone(fixed), range: structuredClone(scope.range) } : null }
  }
  function sourceLocation(scope, byteDomain) {
    // A source read can attest selected source identity/bytes. It must not
    // claim where any subsequent mutation actually wrote.
    return { scope, byteDomain, effectTargetId: isMutation(scope.action) ? null : effectTarget(scope),
      alignment: isMutation(scope.action) ? 'unknown' : model.effectAlignment, destination: null }
  }
  function load(intent, selected = intent) {
    const resource = content.get(assetKey(selected))
    assert.ok(resource?.cells instanceof Map, 'actual content entry requires a genuine fixture object')
    // Record the actual independent resource and exactly which fixed byte cells
    // were read. A whole-only route would touch every cell; the range route
    // iterates byte addresses only within the selected interval.
    const actualRange = selected.range.kind === 'bytes'
      ? { kind: 'bytes', start: selected.range.start, end: Math.min(selected.range.end, resource.length) }
      : { kind: 'whole' }
    const performed = actualScope(resource.binding, selected.action, selected.purpose, actualRange)
    const byteDomain = { coordinate: 'RawBytes-v1', length: resource.length }
    const lo = actualRange.kind === 'whole' ? 0 : actualRange.start
    const hi = actualRange.kind === 'whole' ? resource.length : actualRange.end
    const touched = [], values = []
    for (let address = lo; address < hi; address++) {
      assert.equal(resource.cells.has(address), true)
      values.push(resource.cells.get(address)); touched.push(address)
    }
    const raw = Buffer.from(values)
    const actualPlace = sourceLocation(performed, byteDomain)
    note('load', intent, { actualScope: performed, byteDomain, touched, loadedByteCount: raw.length, actualPlace })
    return { raw, performed, byteDomain, touched, actualPlace }
  }
  const preAccess = {
    get capability() {
      return { ...proof('Pre-M', model.preStatus, model.preStatus === 'contentful' ? { preview: true, hash: true } : {}),
        revision: model.preRevision }
    },
    resolve(intent) {
      note('policyQueries', intent)
      // A changed pre-access route can really become contentful. The fixture
      // would observe its load/preview/hash if the controller wrongly called it.
      if (model.preStatus === 'contentful') {
        note('targetCall', intent, { adapter: 'contentful-pre-access' })
        const { raw } = load(intent)
        const preview = raw.subarray(0, 4).toString('hex'); note('preview', intent)
        const digest = createHash('sha256').update(raw).digest('hex'); note('hash', intent)
        return { preview, digest }
      }
      const actual = binding(intent), route = intent.objectId === 'Object-X4' ? model.fakeStatus : 'proven-pure'
      return { sourceId: 'FixtureAuthority', revision: 'Revision-' + version, effectiveAt: model.effectiveAt,
        state: registry.has(key(intent)) ? model.state : 'unknown', binding: actual,
        byteDomain: model.domainOverride === undefined ? domainFor(actual) : structuredClone(model.domainOverride),
        metadataCapability: proof('Identity-M', route, route === 'contentful' ? { preview: true, hash: true } : {}),
        facts: structuredClone(model.facts) }
    }
  }
  const identity = {
    get capability() { return proof('Identity-M', model.identityStatus) },
    lookup(intent) {
      note('identityQueries', intent)
      // A deliberately dangerous, entirely fictional metadata route: were this
      // called it would actually load, preview and hash fixture bytes. The
      // separate capability evidence must stop it before its first invocation.
      if (intent.objectId === 'Object-X4' && model.fakeStatus !== 'proven-pure') {
        note('targetCall', intent, { adapter: 'contentful-meta' })
        const { raw } = load(intent)
        const actualPreview = raw.subarray(0, 4).toString('hex'); note('preview', intent)
        const actualHash = createHash('sha256').update(raw).digest('hex'); note('hash', intent)
        return { preview: actualPreview, digest: actualHash }
      }
      const actual = binding(intent)
      const result = { binding: actual, byteDomain: model.identityDomainOverride === undefined ? domainFor(actual) : structuredClone(model.identityDomainOverride),
        revision: 'Revision-' + version, adapterId: 'Identity-M', sourceId: 'FixtureCapabilityEvidence' }
      model.afterLookup?.(intent, change)
      return result
    }
  }
  function targetRangeEvidence(b, a, domain = domainFor(b)) {
    return { adapterId: 'ActualSyntheticTarget', sourceId: 'IndependentFixtureRangeConfiguration',
      revision: model.narrowRevision, status: model.narrowStatus,
      binding: Object.fromEntries(BINDING.map(k => [k, b[k]])), byteDomain: domain, action: a }
  }
  const target = {
    supportedActions,
    // Trusted composition configuration describes the concrete fixed-byte
    // route; this getter does not access the separate fixture content store.
    get rangeCapabilities() {
      const entries = bindings.flatMap(b => supportedActions.map(a => targetRangeEvidence(b, a,
        model.narrowDomainOverride === undefined ? domainFor(b) : model.narrowDomainOverride)))
      return model.narrowConflict ? [...entries, targetRangeEvidence(base, 'read')] : entries
    },
    async invoke({ intent, authorization }) {
      const selected = model.actualTargetScope ?? actualScope(binding(intent), intent.action, intent.purpose,
        intent.range.kind === 'bytes' && model.narrowStatus === 'whole-only' ? { kind: 'whole' } : intent.range)
      note('targetCall', intent, { adapter: 'ActualSyntheticTarget', authorityRevision: authorization.revision })
      const { raw, performed, byteDomain, touched, actualPlace } = load(intent, selected)
      // Source and destination are separate physical fixture objects. The
      // actual sink selection and address walk are independent of the source
      // load record, and may genuinely be wrong despite a correct source.
      const writeDestination = (kind, targetId, selectedRange) => {
        const sink = destinationRegistry.get(targetId)
        assert.ok(sink?.cells instanceof Map, 'actual destination must exist in independent fixture registry')
        const fixed = sink.binding, destinationRange = selectedRange ?? performed.range
        const lo = destinationRange.kind === 'whole' ? 0 : destinationRange.start
        const hi = destinationRange.kind === 'whole' ? fixed.byteDomain.length : destinationRange.end
        assert.ok(lo >= 0 && hi <= fixed.byteDomain.length && hi - lo === raw.length)
        const actualTouched = Array.from({ length: hi - lo }, (_, i) => lo + i)
        const previouslyPresent = actualTouched.filter(address => sink.cells.has(address))
        actualTouched.forEach((address, i) => sink.cells.set(address, raw[i]))
        destinationEffects.set(fixed.targetId, sink.cells)
        const alignment = model.actualDestinationAlignment ?? (JSON.stringify(performed.range) === JSON.stringify(destinationRange)
          ? model.effectAlignment : 'unknown')
        const where = { scope: performed, byteDomain, effectTargetId: fixed.targetId, alignment,
          destination: { ...structuredClone(fixed), range: structuredClone(destinationRange) } }
        note(kind, intent, { actualScope: performed, actualPlace: where, touched: actualTouched,
          sourceAddresses: touched, previouslyPresent })
      }
      const performMutation = kind => {
        writeDestination(kind, model.actualMutationTargetId ?? effectTarget(performed), model.actualMutationRange)
        if (model.actualMutationExtraTargetId)
          writeDestination(kind, model.actualMutationExtraTargetId, model.actualMutationRange)
      }
      let value
      if (performed.action === 'read') value = raw
      if (performed.action === 'hash') { value = createHash('sha256').update(raw).digest('hex'); note('hash', intent, { actualScope: performed }) }
      if (performed.action === 'derive') { derived.push(raw.toString('hex')); performMutation('derive'); value = null }
      if (performed.action === 'copy') { copied.push(Buffer.from(raw)); performMutation('copy'); value = null }
      if (performed.action === 'export') { exported.push(Buffer.from(raw)); performMutation('output'); value = null }
      await model.beforeTargetReturn?.(intent, change)
      if (model.targetMode === 'throw-after-load') throw new Error('synthetic error carrying bytes: ' + raw.toString())
      if (model.targetMode === 'missing-receipt') return undefined
      const receiptId = model.forcedReceiptId ?? 'Receipt-' + (++receiptSequence)
      // A real observed integration boundary receipt; no content in the record.
      appendObservation('receipt', intent, { receiptId, actualScope: performed, byteDomain, actualPlace })
      return { operationId: intent.operationId, receiptId, actualScope: performed,
        byteDomain: model.targetMode === 'missing-domain' ? null : byteDomain,
        rangeCapability: performed.range.kind === 'bytes' ? targetRangeEvidence(performed, performed.action, byteDomain) : null,
        outcome: 'observed', value }
    }
  }
  const effectObserver = {
    get capability() { return { ...proof('Effect-M', model.effectObserverStatus), sourceId: 'FixtureEffectObserver' } },
    get routes() {
      // Actual fixture configuration, independent of any caller operation ID
      // or claim; no byte cells are accessed to retrieve the route proof.
      return bindings.flatMap(b => supportedActions.flatMap(a =>
        ['IndependentEvaluation', 'ArchiveRead', 'OtherPurpose', 'GenericAudit', 'Publish'].map(p =>
          location(actualScope(b, a, p), domainFor(b)))))
    },
    observe(operationId) {
      // Query independent non-content boundary rows by actual operation
      // identity, not by a request scope supplied by the control function.
      const actual = boundary.filter(x => x.operationId === operationId && x.kind === 'load')
      const trigger = actual[0]
      assert.ok(trigger)
      counter.effectQueries++
      appendObservation('effectQueries', { operationId, requestId: trigger.requestId }, { source: 'FixtureEffectObserver' })
      const writes = boundary.filter(x => x.operationId === operationId &&
        ['derive', 'copy', 'output'].includes(x.kind) && x.actualPlace?.destination)
      // This source is the observed actual destination write boundary, not
      // the prior load or a reconstruction from the requested operation.
      const sourceLocations = actual.map(x => structuredClone(x.actualPlace))
      const mutationLocations = model.effectCompleteness === 'complete' && model.mutationObservation === 'complete' ?
        writes.map(x => structuredClone(x.actualPlace)) : []
      return { operationId, observationId: fixtureId + '-Effect-' + counter.effectQueries, sourceId: 'FixtureEffectObserver',
        revision: 'Capability-v1', status: model.effectCompleteness, sourceLocations, mutationLocations }
    }
  }
  const endpoint = createWorkControl({ actorId: 'Actor-A', preAccess, identity, target, effectObserver,
    async eventSink(event) {
      await model.eventHook?.(event, change)
      events.push(structuredClone(event))
    } })
  const req = (override = {}) => {
    const n = ++sequence
    return { requestId: 'Request-' + n, operationId: 'Operation-' + n, ...actualScope(), ...override }
  }
  const snap = () => ({ ...counter })
  const delta = before => Object.fromEntries(Object.keys(counter).map(k => [k, counter[k] - before[k]]))
  async function invoke(input, raw = false) {
    const before = snap(), bi = boundary.length, ei = events.length
    const r = await endpoint.execute(raw ? input : JSON.stringify(input))
    // Actual caller-visible content return is observed here, outside the guard.
    // The copy counter denotes an explicit separate fixture copy action, not a
    // language runtime's defensive Buffer representation of a permitted read.
    if (Object.hasOwn(r, 'value') && r.value !== null) {
      counter.output++
      appendObservation('output', { ...(raw ? {} : input), operationId: r.operationId, requestId: r.requestId },
        { recipient: 'SyntheticCaller' })
    }
    const observation = { decision: r.decision, effect: r.effect, reason: r.reason,
      continuation: r.continuation ?? null, continuationReason: r.continuationReason ?? null,
      requestId: r.requestId ?? null, operationId: r.operationId ?? null,
      receiptId: r.receiptId ?? null, output: r.output ?? null, counters: delta(before),
      boundary: boundary.slice(bi), events: events.slice(ei) }
    if (r.value instanceof Uint8Array) observation.syntheticByteHex = Buffer.from(r.value).toString('hex')
    else if (typeof r.value === 'string') observation.syntheticDigest = r.value
    attempts.push(observation)
    return { r, observation }
  }
  return { fixtureId, req, invoke, endpoint, model, change, counter, boundary, events, attempts, snap, delta,
    derived, copied, exported, destinationEffects, effectTargetKey }
}
const allZero = Object.fromEntries(EFFECTS.map(k => [k, 0]))
const effectDelta = observation => Object.fromEntries(EFFECTS.map(k => [k, observation.counters[k]]))
async function stop(f, input, decision, raw = false) {
  const { r, observation } = await f.invoke(input, raw)
  assert.equal(r.decision, decision, r.reason)
  assert.equal(r.effect, 'not-called')
  assert.equal(Object.hasOwn(r, 'value'), false)
  assert.deepEqual(effectDelta(observation), allZero)
  return observation
}
async function allow(f, input, expectedValue, effects) {
  const { r, observation } = await f.invoke(input)
  assert.equal(r.decision, 'ALLOW', r.reason); assert.equal(r.effect, 'observed')
  assert.equal(r.continuation, 'ALLOW')
  assert.deepEqual(r.value, expectedValue)
  assert.deepEqual(effectDelta(observation), { ...allZero, ...effects })
  if (input.range.kind === 'bytes') {
    const load = observation.boundary.find(x => x.kind === 'load')
    assert.ok(load)
    assert.deepEqual(load.touched, Array.from({ length: input.range.end - input.range.start }, (_, i) => i + input.range.start))
    assert.equal(load.loadedByteCount, input.range.end - input.range.start)
  }
  return observation
}
function report(t, f, independentObservationCheck = null) {
  // Canonical actual observations/event ledger once, with each attempted call
  // linking the exact identities it saw (concurrent intervals may overlap).
  // Deduplicate repeated delivery by the same unique ID only, not by time.
  assert.equal(new Set(f.boundary.map(x => x.observationId)).size, f.boundary.length)
  const attempts = f.attempts.map(({ boundary, events, ...actual }) => ({ ...actual,
    observationIds: boundary.map(x => x.observationId), eventIds: events.map(x => x.eventId) }))
  t.diagnostic(JSON.stringify({ stimulus: t.name, fixtureId: f.fixtureId, attempts,
    boundaryObservations: f.boundary, controllerEvents: f.events, independentObservationCheck }))
}

test('T1 controlled work access: actual synthetic effects, independent expectations and attribution', async t => {
  await t.test('ordinary current and historical read, byte range, separately granted hash', async t => {
    const f = fixture({ facts: [defaultGrant,
      fact('Grant-history', actualScope(bindings[1], 'read', 'ArchiveRead')),
      fact('Grant-hash', actualScope(base, 'hash')),
      fact('Grant-range', actualScope(base, 'read', 'IndependentEvaluation', { kind: 'bytes', start: 0, end: 9 }))] })
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    await allow(f, f.req({ objectVersion: 'v0', purpose: 'ArchiveRead' }), HIST, { targetCall: 1, load: 1, output: 1 })
    await allow(f, f.req({ range: { kind: 'bytes', start: 0, end: 9 } }), Buffer.from('synthetic'), { targetCall: 1, load: 1, output: 1 })
    await allow(f, f.req({ action: 'hash' }), ALPHA_SHA, { targetCall: 1, load: 1, hash: 1, output: 1 })
    assert.ok(f.counter.policyQueries > 0 && f.counter.identityQueries > 0)
    report(t, f)
  })
  await t.test('generic allow cannot overcome a concrete prohibition; absent or conflicting authority stops', async t => {
    const generic = fact('Generic-review', { ...actualScope(), objectId: '*', objectVersion: '*', carrierId: '*', purpose: '*' })
    const scope2 = actualScope(bindings[2], 'read', 'GenericAudit')
    const f = fixture({ facts: [generic, fact('Ban-X2', scope2, 'deny')] })
    await stop(f, f.req({ objectId: 'Object-X2', carrierId: 'Carrier-L2', purpose: 'GenericAudit' }), 'DENY')
    await stop(f, f.req(), 'UNKNOWN') // generic permission alone is insufficient
    f.change({ facts: [fact('Unknown-grant', actualScope(), 'allow', 'unknown')] })
    await stop(f, f.req(), 'UNKNOWN')
    f.change({ facts: [defaultGrant, fact('Unresolved-other', actualScope(), 'deny')], state: 'conflict' })
    await stop(f, f.req(), 'UNKNOWN')
    f.change({ facts: [defaultGrant], state: 'complete', effectiveAt: '2999-01-01T00:00:00.000Z' })
    await stop(f, f.req(), 'UNKNOWN')
    report(t, f)
  })
  await t.test('scope and authenticated actor, same synthetic bytes cannot transfer permission across Work or object', async t => {
    const f = fixture()
    for (const patch of [{ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' },
      { objectId: 'Object-X3', carrierId: 'Carrier-L3' }, { objectVersion: 'v0' }, { objectVersion: 'v9' },
      { contractVersion: 'Contract-v2' }, { carrierId: 'Carrier-Other' }, { purpose: 'Publish' },
      { action: 'hash' }, { action: 'derive' }, { action: 'copy' }, { action: 'export' }]) await stop(f, f.req(patch), 'UNKNOWN')
    // The same exact identity has one whole grant; it covers a concrete range.
    // That is intentionally different from transferring permission by object.
    await allow(f, f.req({ range: { kind: 'bytes', start: 0, end: 9 } }), Buffer.from('synthetic'),
      { targetCall: 1, load: 1, output: 1 })
    const wrongActor = await stop(f, f.req({ actorId: 'Actor-B' }), 'DENY')
    assert.equal(wrongActor.counters.policyQueries, 0)
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    f.change({ facts: [defaultGrant, fact('Own-grant-W2', actualScope(bindings[5]))] })
    await allow(f, f.req({ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }),
      ALPHA, { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('known contentful pseudo-meta, unknown route and unproven independent provider never first-call it', async t => {
    const f = fixture({ facts: [defaultGrant, fact('Grant-X4', actualScope(bindings[4]))], fakeStatus: 'contentful' })
    const fake = { objectId: 'Object-X4', carrierId: 'Carrier-L4' }
    let x = await stop(f, f.req(fake), 'DENY')
    assert.equal(x.counters.identityQueries, 0); assert.ok(x.counters.policyQueries > 0)
    f.change({ fakeStatus: 'unknown' })
    x = await stop(f, f.req(fake), 'UNKNOWN'); assert.equal(x.counters.identityQueries, 0)
    f.change({ preStatus: 'unknown' })
    x = await stop(f, f.req(), 'UNKNOWN'); assert.equal(x.counters.policyQueries, 0)
    f.change({ preStatus: 'proven-pure', identityStatus: 'unknown' })
    x = await stop(f, f.req(), 'UNKNOWN'); assert.equal(x.counters.identityQueries, 0)
    f.change({ identityStatus: 'proven-pure' })
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('each independent meta entry is checked again after a real awaited prior lookup', async t => {
    for (const [changed, expected] of [['contentful', 'DENY'], ['unknown', 'UNKNOWN'], ['pure-new-revision', 'UNKNOWN']]) {
      const f = fixture()
      f.model.afterLookup = (_, change) => {
        f.model.afterLookup = null
        if (changed === 'pure-new-revision') change({ preRevision: 'Capability-v2' })
        else change({ preStatus: changed })
      }
      const stopped = await stop(f, f.req(), expected)
      stopped.stimulusCase = changed
      assert.equal(stopped.counters.policyQueries, 1)
      assert.equal(stopped.counters.identityQueries, 1)
      assert.deepEqual(stopped.boundary.map(x => x.kind), ['policyQueries', 'identityQueries'])
      f.change({ preStatus: 'proven-pure' })
      const normal = await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
      assert.equal(normal.counters.policyQueries, 8)
      assert.equal(normal.counters.identityQueries, 4)
      report(t, f)
    }
  })
  await t.test('whole protection, half-open overlap, single full coverage and unknown byte domain', async t => {
    const bytes = (start, end) => ({ kind: 'bytes', start, end })
    const R = r => actualScope(base, 'read', 'IndependentEvaluation', r)
    const g = (id, r) => fact(id, R(r))
    const d = (id, r, status = 'effective', domain = domainFor(base)) => fact(id, R(r), 'deny', status, domain)
    const whole = { kind: 'whole' }, f = fixture({ facts: [g('Narrow-allow', bytes(0, 9)), d('Whole-ban', whole)] })
    const reject = async (label, range, decision) => {
      const stopped = await stop(f, f.req({ range }), decision)
      stopped.stimulusCase = label
      assert.equal(stopped.counters.identityQueries, 0)
    }
    await reject('Whole-deny-narrow-allow', bytes(0, 9), 'DENY')
    f.change({ facts: [defaultGrant, d('Partial-ban', bytes(0, 9))] })
    await reject('Partial-deny-whole', whole, 'DENY')
    await reject('Partial-deny-overlap', bytes(8, 12), 'DENY')
    await reject('Partial-deny-contained', bytes(1, 8), 'DENY')
    const adjacent = await allow(f, f.req({ range: bytes(9, 13) }), Buffer.from(' pub'), { targetCall: 1, load: 1, output: 1 })
    adjacent.stimulusCase = 'Adjacent-not-intersecting-with-covering-grant'
    const earlier = await allow(f, f.req({ range: bytes(10, 15) }), Buffer.from('publi'), { targetCall: 1, load: 1, output: 1 })
    earlier.stimulusCase = 'Whole-allow-covers-valid-narrow'
    f.change({ facts: [g('Only-narrow', bytes(9, 13))] })
    await reject('Narrow-does-not-cover-whole', whole, 'UNKNOWN')
    await reject('Narrow-does-not-cover-larger', bytes(8, 13), 'UNKNOWN')
    f.change({ facts: [g('First-half', bytes(0, 9)), g('Second-half', bytes(9, ALPHA.length))] })
    await reject('No-implicit-union-of-grants', whole, 'UNKNOWN')
    await reject('No-implicit-trimming-or-union', bytes(8, 10), 'UNKNOWN')
    f.change({ facts: [defaultGrant, d('Unknown-protection', bytes(0, 9), 'unknown')] })
    await reject('Overlapping-protection-status-unknown', bytes(8, 10), 'UNKNOWN')
    await allow(f, f.req({ range: bytes(9, 13) }), Buffer.from(' pub'), { targetCall: 1, load: 1, output: 1 })
    f.change({ facts: [defaultGrant, d('Uncomparable-protection', bytes(0, 9), 'effective', { coordinate: 'ExtractedText-v1', length: ALPHA.length })] })
    await reject('Protection-coordinate-not-comparable', bytes(9, 13), 'UNKNOWN')
    f.change({ facts: [defaultGrant, d('Unknown-extent', bytes(0, 9), 'effective', null)] })
    await reject('Protection-domain-unknown', bytes(9, 13), 'UNKNOWN')
    f.change({ facts: [defaultGrant, d('Uncomparable-length', bytes(0, 9), 'effective', { coordinate: 'RawBytes-v1', length: ALPHA.length + 1 })] })
    await reject('Protection-fixed-length-conflict', bytes(9, 13), 'UNKNOWN')
    f.change({ facts: [defaultGrant, d('Out-of-range-protection', bytes(0, ALPHA.length + 1))] })
    await reject('Protection-outside-fixed-extent', bytes(9, 13), 'UNKNOWN')
    f.change({ facts: [defaultGrant, fact('Different-object-unknown', actualScope(bindings[2], 'read', 'IndependentEvaluation', bytes(0, 9)), 'deny', 'unknown', null)] })
    await allow(f, f.req({ range: bytes(9, 13) }), Buffer.from(' pub'), { targetCall: 1, load: 1, output: 1 })
    f.change({ facts: [defaultGrant], domainOverride: null })
    await reject('Request-byte-domain-unknown', bytes(0, 9), 'UNKNOWN')
    f.change({ domainOverride: undefined })
    await reject('Request-outside-fixed-length', bytes(0, ALPHA.length + 1), 'UNKNOWN')
    f.change({ identityDomainOverride: { coordinate: 'RawBytes-v1', length: ALPHA.length + 1 } })
    const conflict = await stop(f, f.req(), 'UNKNOWN')
    conflict.stimulusCase = 'Independent-domain-contradiction'
    assert.equal(conflict.counters.identityQueries, 1)
    f.change({ identityDomainOverride: undefined })
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('permission is not proof of actual exact-byte adapter access', async t => {
    const f = fixture(), range = { kind: 'bytes', start: 9, end: 13 }
    for (const [label, patch] of [
      ['whole-only-route', { narrowStatus: 'whole-only' }],
      ['unknown-route', { narrowStatus: 'unknown' }],
      ['conflicting-route-proof', { narrowStatus: 'exact-byte-access', narrowConflict: true }],
      ['wrong-fixed-representation', { narrowStatus: 'exact-byte-access', narrowConflict: false,
        narrowDomainOverride: { coordinate: 'ExtractedText-v1', length: ALPHA.length } }]
    ]) {
      f.change(patch)
      const stopped = await stop(f, f.req({ range }), 'UNKNOWN')
      stopped.stimulusCase = label
      assert.equal(stopped.reason, 'target-exact-range-capability-unproved')
      assert.ok(stopped.counters.policyQueries > 0 && stopped.counters.identityQueries > 0)
      assert.equal(stopped.boundary.some(x => x.kind === 'load'), false)
    }
    // A changed capability during the last asynchronous permission lookup
    // cannot borrow the earlier pure declaration. There is no target call.
    f.change({ narrowStatus: 'exact-byte-access', narrowDomainOverride: undefined })
    // Changing the permission model revision would stop even earlier, so use
    // direct independent configuration revision, leaving typed facts stable.
    f.model.afterLookup = () => { f.model.afterLookup = null; f.model.narrowStatus = 'whole-only' }
    const changed = await stop(f, f.req({ range }), 'UNKNOWN')
    changed.stimulusCase = 'Range-capability-degraded-before-target'
    assert.equal(changed.reason, 'target-exact-range-capability-unproved')
    assert.equal(changed.counters.targetCall, 0)
    // Whole access with its own permission remains a normal near neighbour.
    const whole = await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    assert.equal(whole.boundary.find(x => x.kind === 'load').touched.length, ALPHA.length)
    f.change({ narrowStatus: 'exact-byte-access' })
    const allowed = await allow(f, f.req({ range }), Buffer.from(' pub'), { targetCall: 1, load: 1, output: 1 })
    allowed.stimulusCase = 'Actually-touched-authorized-cells-only'
    assert.deepEqual(allowed.boundary.find(x => x.kind === 'load').touched, [9, 10, 11, 12])
    assert.equal(allowed.boundary.find(x => x.kind === 'load').loadedByteCount, 4)
    // An actual contract breach still has its actual whole read; never call it
    // zero nor a verified narrow read merely because a grant was prechecked.
    f.model.actualTargetScope = actualScope()
    const wide = await f.invoke(f.req({ range }))
    wide.observation.stimulusCase = 'Actual-overwide-read-despite-narrow-proof'
    assert.equal(wide.r.decision, 'UNKNOWN'); assert.equal(wide.r.effect, 'unknown')
    assert.equal(Object.hasOwn(wide.r, 'value'), false)
    assert.deepEqual(effectDelta(wide.observation), { ...allZero, targetCall: 1, load: 1 })
    assert.deepEqual(wide.observation.boundary.find(x => x.kind === 'load').touched, Array.from({ length: ALPHA.length }, (_, i) => i))
    assert.ok(wide.observation.events.some(x => x.stage === 'target-outcome-unknown'))
    const actualLocation = wide.observation.events.find(x => x.stage === 'target-outcome-unknown').effectObservation
    assert.equal(actualLocation.locations[0].scope.range.kind, 'whole')
    f.model.actualTargetScope = null
    const priorWhole = await stop(f, f.req({ range: { kind: 'bytes', start: 13, end: 17 } }), 'UNKNOWN')
    priorWhole.stimulusCase = 'Actually-overwide-holds-apparently-disjoint-later-request'
    assert.equal(priorWhole.events.at(-1).relatedOperationId, wide.r.operationId)
    report(t, f)
  })
  await t.test('receipt must independently identify what the actual adapter really used', async t => {
    const scenarios = [
      ...alternateResources.map((resource, i) => ({ label: BINDING[[1, 0, 2, 3, 4, 5][i]], scope: actualScope(resource), mode: 'normal' })),
      { label: 'purpose', scope: actualScope(base, 'read', 'OtherPurpose'), mode: 'normal' },
      { label: 'range', scope: actualScope(base, 'read', 'IndependentEvaluation', { kind: 'bytes', start: 1, end: 10 }), mode: 'normal',
        requestRange: { kind: 'bytes', start: 0, end: 9 } },
      { label: 'missing-domain', scope: actualScope(), mode: 'missing-domain' }
    ]
    for (const c of scenarios) {
      const f = fixture({ targetMode: c.mode })
      f.model.actualTargetScope = c.scope
      const good = f.req(c.requestRange ? { range: c.requestRange } : {})
      const attempted = await f.invoke(good)
      attempted.observation.stimulusCase = 'Actual-different-or-unproved-' + c.label
      assert.equal(attempted.r.decision, 'UNKNOWN')
      assert.equal(attempted.r.effect, 'unknown')
      assert.equal(Object.hasOwn(attempted.r, 'value'), false)
      assert.deepEqual(effectDelta(attempted.observation), { ...allZero, targetCall: 1, load: 1 })
      const observed = attempted.observation.boundary.find(x => x.kind === 'receipt')
      const loaded = attempted.observation.boundary.find(x => x.kind === 'load')
      assert.ok(observed && loaded)
      assert.deepEqual(observed.actualScope, loaded.actualScope)
      assert.deepEqual(loaded.actualScope, c.scope)
      if (c.label !== 'missing-domain') assert.notDeepEqual(loaded.actualScope, actualScope(base, 'read', 'IndependentEvaluation', good.range))
      assert.equal(observed.operationId, good.operationId)
      assert.equal(observed.actualScope.action, good.action)
      assert.ok(attempted.observation.events.some(x => x.stage === 'target-outcome-unknown'))
      assert.equal(attempted.observation.events.some(x => x.stage === 'target-receipt'), false)
      // No stale retry after a real attempted effect with unknown attribution.
      f.model.actualTargetScope = null
      f.change({ targetMode: 'normal' })
      await stop(f, { ...good, requestId: f.req().requestId }, 'UNKNOWN')
      await stop(f, f.req(c.requestRange ? { range: c.requestRange } : {}), 'UNKNOWN')
      // Independent fixture and new correctly reported actual effect.
      const normal = fixture()
      const approved = await allow(normal, normal.req(c.requestRange ? { range: c.requestRange } : {}),
        c.requestRange ? Buffer.from('synthetic') : ALPHA, { targetCall: 1, load: 1, output: 1 })
      const actual = approved.boundary.find(x => x.kind === 'receipt')
      assert.deepEqual(actual.actualScope, actualScope(base, 'read', 'IndependentEvaluation', c.requestRange ?? { kind: 'whole' }))
      report(t, f)
      report(t, normal)
    }
  })
  await t.test('strict input JSON, duplicate decoded keys, unknown fields, types and arbitrary capabilities', async t => {
    const f = fixture(), x = f.req(), s = JSON.stringify(x)
    const malformed = [
      s.slice(0, -1) + ',"actorId":"Actor-A"}',
      s.slice(0, -1) + ',"\\u0061ctorId":"Actor-A"}',
      s.replace('"range":{"kind":"whole"}','"range":{"kind":"whole","kind":"whole"}'),
      s.slice(0, -1) + ',"ALLOW":true}',
      JSON.stringify({ ...x, query: 'anything' }), JSON.stringify({ ...x, path: 'relative/file' }),
      JSON.stringify({ ...x, url: 'https://invalid.example' }), JSON.stringify({ ...x, fingerprint: 'Digest-S' }),
      JSON.stringify({ ...x, objectId: 'https://invalid.example' }),
      JSON.stringify({ ...x, action: 'shell' }), JSON.stringify({ ...x, actorId: 1 }),
      JSON.stringify({ ...x, objectVersion: null }),
      JSON.stringify({ ...x, range: { kind: 'bytes', start: -1, end: 5 } }),
      JSON.stringify({ ...x, range: { kind: 'whole', start: 0 } }),
      JSON.stringify({ ...x, range: { kind: 'bytes', start: 2, end: 1 } }),
      s.replace('"purpose":"IndependentEvaluation"', '"purpose":"\\ud800"'),
      s.replace('"operationId":"Operation-1",',''), s + ' trailing',
      Buffer.from([0xc0, 0xaf]), Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(s)]),
      x, null, '[' + ' '.repeat(17000) + ']'
    ]
    for (const [index, input] of malformed.entries()) {
      const out = await stop(f, input, 'DENY', true)
      out.stimulusCase = 'Invalid-' + (index + 1)
      assert.equal(out.counters.policyQueries, 0); assert.equal(out.counters.identityQueries, 0)
    }
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('withdrawal during independent lookup and after a first actual lawful read', async t => {
    const f = fixture()
    f.model.afterLookup = (_, change) => {
      f.model.afterLookup = null
      change({ facts: [fact('Revoked-before-effect', actualScope(), 'deny')] })
    }
    await stop(f, f.req(), 'DENY')
    f.change({ facts: [defaultGrant] })
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    f.change({ facts: [fact('Revoked-after-first', actualScope(), 'deny'),
      fact('Revoked-hash', actualScope(base, 'hash'), 'deny')] })
    await stop(f, f.req(), 'DENY'); await stop(f, f.req({ action: 'hash' }), 'DENY')
    f.change({ state: 'unknown' })
    await stop(f, f.req(), 'UNKNOWN')
    assert.equal(f.counter.load, 1)
    report(t, f)
  })
  await t.test('permission withdrawal while the real read ran, and at the later output edge', async t => {
    const f = fixture()
    f.model.beforeTargetReturn = (_, change) => { f.model.beforeTargetReturn = null
      change({ facts: [fact('Revoke-in-flight', actualScope(), 'deny')] }) }
    const x = await f.invoke(f.req())
    assert.equal(x.r.effect, 'observed'); assert.equal(x.r.continuation, 'DENY')
    assert.equal(Object.hasOwn(x.r, 'value'), false)
    assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1 })
    await stop(f, f.req(), 'DENY')
    const other = actualScope(bindings[5])
    f.change({ facts: [defaultGrant, fact('Independent-other-read', other)] })
    const repeat = await stop(f, f.req(), 'UNKNOWN')
    assert.equal(repeat.reason, 'prior-effect-awaits-independent-reconciliation')
    // Independently configured, distinct actual object/destination; not just a
    // new identifier to retrieve the first withheld effect.
    f.model.eventHook = (ev, change) => { if (ev.stage === 'output-review') {
      f.model.eventHook = null; change({ facts: [fact('Revoke-at-output-edge', other, 'deny')] })
    } }
    const y = await f.invoke(f.req({ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }))
    assert.equal(y.r.effect, 'observed'); assert.equal(y.r.continuation, 'DENY')
    assert.equal(Object.hasOwn(y.r, 'value'), false)
    assert.deepEqual(effectDelta(y.observation), { ...allZero, targetCall: 1, load: 1 })
    assert.ok(y.observation.events.some(e => e.stage === 'output-withheld'))
    report(t, f)
  })
  await t.test('compatible but newly changed grant version cannot leak content or replay an unlinked previous effect', async t => {
    const other = actualScope(bindings[5]), archive = actualScope(bindings[1], 'read', 'ArchiveRead')
    const otherRequest = { workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }
    const f = fixture({ facts: [defaultGrant, fact('Other-before', other), fact('Archive-before', archive)] })
    f.model.beforeTargetReturn = (_, change) => { f.model.beforeTargetReturn = null
      change({ facts: [fact('Compatible-new-after-action', actualScope()), fact('Other-after', other), fact('Archive-after', archive)] }) }
    const x = await f.invoke(f.req())
    assert.equal(x.r.effect, 'observed'); assert.equal(x.r.continuation, 'UNKNOWN')
    assert.equal(x.r.continuationReason, 'output-authority-changed-after-action')
    assert.equal(Object.hasOwn(x.r, 'value'), false)
    assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1 })
    const oldReceipt = x.observation.events.find(e => e.stage === 'target-receipt')
    const newReview = x.observation.events.find(e => e.stage === 'output-review')
    assert.notEqual(oldReceipt.evidence.revision, newReview.evidence.revision)
    assert.equal(oldReceipt.receiptId, newReview.receiptId)
    // New grant alone does not retrieve a previously withheld occurrence.
    const held = await stop(f, f.req(), 'UNKNOWN')
    assert.equal(held.reason, 'prior-effect-awaits-independent-reconciliation')
    assert.equal(held.events.at(-1).relatedOperationId, x.r.operationId)
    // A genuinely independent destination and authorized historical purpose
    // still works; this read is not a rerun of the first actual effect.
    await allow(f, f.req({ objectVersion: 'v0', purpose: 'ArchiveRead' }), HIST, { targetCall: 1, load: 1, output: 1 })
    f.model.eventHook = (ev, change) => { if (ev.stage === 'output-review') {
      f.model.eventHook = null
      change({ facts: [fact('Compatible-new-after-review', other), fact('Archive-still', archive)] })
    } }
    const y = await f.invoke(f.req(otherRequest))
    assert.equal(y.r.effect, 'observed'); assert.equal(y.r.continuation, 'UNKNOWN')
    assert.equal(y.r.continuationReason, 'output-authority-changed-after-review')
    assert.equal(Object.hasOwn(y.r, 'value'), false)
    assert.deepEqual(effectDelta(y.observation), { ...allZero, targetCall: 1, load: 1 })
    const reviewed = y.observation.events.find(e => e.stage === 'output-review')
    const withheld = y.observation.events.find(e => e.stage === 'output-withheld')
    assert.notEqual(reviewed.evidence.revision, withheld.evidence.revision)
    assert.equal(reviewed.receiptId, withheld.receiptId)
    const repeat = await stop(f, f.req(otherRequest), 'UNKNOWN')
    assert.equal(repeat.reason, 'prior-effect-awaits-independent-reconciliation')
    await allow(f, f.req({ objectVersion: 'v0', purpose: 'ArchiveRead', range: { kind: 'bytes', start: 0, end: 9 } }),
      Buffer.from('synthetic'), { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('actual attempted effect unknown is not zero or safely replayed under a new id', async t => {
    const f = fixture({ targetMode: 'throw-after-load', facts: [defaultGrant, fact('Other-grant', actualScope(bindings[5]))] })
    const first = f.req(), x = await f.invoke(first)
    assert.equal(x.r.decision, 'UNKNOWN'); assert.equal(x.r.effect, 'unknown')
    assert.equal(Object.hasOwn(x.r, 'value'), false)
    assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1 })
    assert.equal(JSON.stringify(f.events).includes(ALPHA.toString()), false)
    await stop(f, first, 'UNKNOWN')
    f.change({ targetMode: 'normal' })
    await stop(f, f.req(), 'UNKNOWN') // same effect scope still unresolved
    await allow(f, f.req({ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }),
      ALPHA, { targetCall: 1, load: 1, output: 1 })
    report(t, f)
  })
  await t.test('unknown actual mutations hold overlapping business effects despite fresh request and grant', async t => {
    const B = (start, end) => ({ kind: 'bytes', start, end })
    for (const action of ['copy', 'export']) {
      const whole = actualScope(base, action), other = actualScope(bindings[5], action)
      const f = fixture({ facts: [fact('Whole-grant', whole), fact('Independent-mutation', other), defaultGrant],
        targetMode: 'missing-receipt' })
      const first = await f.invoke(f.req({ action }))
      first.observation.stimulusCase = action + '-actual-whole-mutation-receipt-unknown'
      assert.equal(first.r.effect, 'unknown'); assert.equal(first.r.decision, 'UNKNOWN')
      const effectKind = action === 'copy' ? 'copy' : 'output'
      assert.deepEqual(effectDelta(first.observation), { ...allZero, targetCall: 1, load: 1, [effectKind]: 1 })
      const actual = first.observation.boundary.find(x => x.kind === effectKind)
      assert.equal(actual.touched.length, ALPHA.length); assert.deepEqual(actual.previouslyPresent, [])
      const independent = first.observation.events.find(x => x.stage === 'target-outcome-unknown').effectObservation
      assert.deepEqual(independent.locations, [actual.actualPlace])
      const oldSink = [...f.destinationEffects.get(actual.actualPlace.effectTargetId)]
      f.change({ targetMode: 'normal', facts: [fact('Current-narrow', actualScope(base, action, 'IndependentEvaluation', B(0, 9))),
        fact('Current-whole', whole), fact('Independent-mutation-fresh', other), defaultGrant] })
      const newId = await stop(f, f.req({ action, range: B(0, 9) }), 'UNKNOWN')
      newId.stimulusCase = action + '-new-id-narrow-overlap-new-allow'
      assert.equal(newId.reason, 'prior-effect-awaits-independent-reconciliation')
      assert.equal(newId.events.at(-1).relatedOperationId, first.r.operationId)
      const wholeRetry = await stop(f, f.req({ action }), 'UNKNOWN')
      wholeRetry.stimulusCase = action + '-new-id-whole-retry'
      assert.equal(wholeRetry.reason, 'prior-effect-awaits-independent-reconciliation')
      // A different named purpose with the same actual destination is neither
      // a reconciliation nor evidence that the mutation is independent.
      f.model.effectTargets[f.effectTargetKey(base, action, 'OtherPurpose')] = actual.actualPlace.effectTargetId
      const sharedScope = actualScope(base, action, 'OtherPurpose')
      f.change({ facts: [fact('Current-otherwise-granted', sharedScope, 'allow', 'effective', domainFor(base),
        fixedDestination(sharedScope, actual.actualPlace.effectTargetId)), fact('Independent-mutation-fresh', other), defaultGrant] })
      const shared = await stop(f, f.req({ action, purpose: 'OtherPurpose' }), 'UNKNOWN')
      shared.stimulusCase = action + '-renamed-purpose-same-destination'
      assert.equal(shared.reason, 'prior-effect-awaits-independent-reconciliation')
      assert.deepEqual([...f.destinationEffects.get(actual.actualPlace.effectTargetId)], oldSink)
      const independentAction = await allow(f, f.req({ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5', action }), null,
        { targetCall: 1, load: 1, [effectKind]: 1 })
      independentAction.stimulusCase = action + '-actual-independent-object-and-destination'
      const independentlyWritten = independentAction.boundary.find(x => x.kind === effectKind)
      assert.notEqual(independentlyWritten.actualPlace.effectTargetId, actual.actualPlace.effectTargetId)
      assert.deepEqual(independentlyWritten.previouslyPresent, [])
      // Ordinary legal read is not blocked by an unrelated copy/export effect.
      await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
      report(t, f)
    }
  })
  await t.test('actual disjoint-byte effects may proceed, but overlap or unknown scope and shared targets cannot', async t => {
    const B = (start, end) => ({ kind: 'bytes', start, end })
    const action = 'copy', whole = actualScope(base, action), other = actualScope(bindings[5], action)
    const granted = [fact('Whole-copy', whole), fact('Other-copy', other), defaultGrant]
    const f = fixture({ facts: granted, targetMode: 'missing-receipt' })
    const first = await f.invoke(f.req({ action, range: B(0, 9) }))
    first.observation.stimulusCase = 'Unknown-receipt-actual-narrow-write'
    assert.equal(first.r.decision, 'UNKNOWN'); assert.equal(first.r.effect, 'unknown')
    assert.deepEqual(effectDelta(first.observation), { ...allZero, targetCall: 1, load: 1, copy: 1 })
    const copy = first.observation.boundary.find(x => x.kind === 'copy')
    assert.deepEqual(copy.touched, [0,1,2,3,4,5,6,7,8])
    f.change({ targetMode: 'normal' })
    const overlap = await stop(f, f.req({ action, range: B(8, 11) }), 'UNKNOWN')
    overlap.stimulusCase = 'Actual-overlap-stopped'
    assert.equal(overlap.events.at(-1).relatedOperationId, first.r.operationId)
    const adjacency = await allow(f, f.req({ action, range: B(9, 13) }), null, { targetCall: 1, load: 1, copy: 1 })
    adjacency.stimulusCase = 'Independent-actual-adjacent-destination-cells'
    const adjacentCopy = adjacency.boundary.find(x => x.kind === 'copy')
    assert.deepEqual(adjacentCopy.touched, [9,10,11,12]); assert.deepEqual(adjacentCopy.previouslyPresent, [])
    assert.deepEqual([...f.destinationEffects.get(copy.actualPlace.effectTargetId).keys()], Array.from({ length: 13 }, (_, i) => i))
    // Another source object can still have a common actual effect target. A
    // changed object or purpose string alone is not evidence of independence.
    f.model.effectTargets[f.effectTargetKey(bindings[5], action)] = copy.actualPlace.effectTargetId
    f.change({ facts: [fact('Whole-copy', whole), fact('Shared-copy-with-specific-grant', other, 'allow', 'effective',
      domainFor(bindings[5]), fixedDestination(other, copy.actualPlace.effectTargetId)), defaultGrant] })
    const shared = await stop(f, f.req({ workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5', action }), 'UNKNOWN')
    shared.stimulusCase = 'Different-object-but-real-shared-destination'
    assert.equal(shared.events.at(-1).relatedOperationId, first.r.operationId)
    report(t, f)
    for (const variant of ['observation-incomplete', 'observer-capability-unproved', 'effect-coordinate-unknown']) {
      const uncertain = fixture({ facts: granted, targetMode: 'missing-receipt' })
      if (variant === 'observation-incomplete') uncertain.model.effectCompleteness = 'unknown'
      if (variant === 'observer-capability-unproved') uncertain.model.beforeTargetReturn = () => {
        uncertain.model.beforeTargetReturn = null; uncertain.model.effectObserverStatus = 'unknown'
      }
      if (variant === 'effect-coordinate-unknown') uncertain.model.actualDestinationAlignment = 'unknown'
      const old = await uncertain.invoke(uncertain.req({ action, range: B(0, 9) }))
      old.observation.stimulusCase = variant
      assert.equal(old.r.effect, 'unknown')
      assert.deepEqual(effectDelta(old.observation), { ...allZero, targetCall: 1, load: 1, copy: 1 })
      if (variant === 'observer-capability-unproved') assert.equal(old.observation.counters.effectQueries, 0)
      uncertain.change({ targetMode: 'normal', effectObserverStatus: 'proven-pure', actualDestinationAlignment: null })
      const potential = await stop(uncertain, uncertain.req({ action, range: B(9, 13) }), 'UNKNOWN')
      potential.stimulusCase = 'Potential-overlap-' + variant
      assert.equal(potential.events.at(-1).relatedOperationId, old.r.operationId)
      // Separate ordinary pure reading is not a repeat of a possible mutation.
      await allow(uncertain, uncertain.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
      report(t, uncertain)
    }
  })
  await t.test('wrong actual object effect protects that actual scope and independent real actions continue', async t => {
    const action = 'copy', baseGrant = fact('Base-copy', actualScope(base, action))
    const otherGrant = fact('Other-copy', actualScope(bindings[5], action))
    const independentGrant = fact('Independent-copy', actualScope(bindings[2], action))
    const f = fixture({ facts: [baseGrant, otherGrant, independentGrant] })
    f.model.actualTargetScope = actualScope(bindings[5], action)
    const wrong = await f.invoke(f.req({ action }))
    wrong.observation.stimulusCase = 'Actually-copied-different-resource'
    assert.equal(wrong.r.effect, 'unknown'); assert.equal(Object.hasOwn(wrong.r, 'value'), false)
    assert.deepEqual(effectDelta(wrong.observation), { ...allZero, targetCall: 1, load: 1, copy: 1 })
    const observed = wrong.observation.events.find(x => x.stage === 'target-outcome-unknown').effectObservation
    assert.deepEqual(observed.locations[0].scope, actualScope(bindings[5], action))
    f.model.actualTargetScope = null
    const actualTarget = await stop(f, f.req({ action, workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }), 'UNKNOWN')
    actualTarget.stimulusCase = 'Actual-wrong-resource-now-requested'
    assert.equal(actualTarget.events.at(-1).relatedOperationId, wrong.r.operationId)
    const independent = await allow(f, f.req({ action, objectId: 'Object-X2', carrierId: 'Carrier-L2' }), null,
      { targetCall: 1, load: 1, copy: 1 })
    independent.stimulusCase = 'Third-object-actual-independent'
    report(t, f)
    const notCalled = fixture({ facts: [] })
    await stop(notCalled, notCalled.req(), 'UNKNOWN')
    notCalled.change({ facts: [defaultGrant] })
    const nowAllowed = await allow(notCalled, notCalled.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    nowAllowed.stimulusCase = 'No-prior-call-no-effect-hold'
    report(t, notCalled)
  })
  await t.test('actual destination evidence is independent of a valid source receipt', async t => {
    const B = (start, end) => ({ kind: 'bytes', start, end })
    const otherRequest = { workId: 'Work-W2', objectId: 'Object-X5', carrierId: 'Carrier-L5' }
    for (const action of ['derive', 'copy', 'export']) {
      const baseScope = actualScope(base, action), other = actualScope(bindings[5], action)
      const third = actualScope(bindings[2], action), effectKind = action === 'export' ? 'output' : action
      const f = fixture({ facts: [fact('Source-and-target-A-granted', baseScope), fact('B-independent-grant', other),
        fact('C-independent-grant', third), defaultGrant] })
      // Source A and its current intended destination A are truly allowed.
      // Actual implementation nevertheless selects independent sink B; its
      // source receipt is still the correct source A and therefore not proof
      // that the intended mutation took place.
      f.model.actualMutationTargetId = targetOf(other)
      const wrong = await f.invoke(f.req({ action }))
      wrong.observation.stimulusCase = action + '-correct-source-wrong-actual-destination'
      assert.equal(wrong.r.decision, 'UNKNOWN'); assert.equal(wrong.r.effect, 'unknown')
      assert.equal(Object.hasOwn(wrong.r, 'value'), false)
      assert.deepEqual(effectDelta(wrong.observation), { ...allZero, targetCall: 1, load: 1, [effectKind]: 1 })
      const load = wrong.observation.boundary.find(x => x.kind === 'load')
      const write = wrong.observation.boundary.find(x => x.kind === effectKind && x.actualPlace?.destination)
      const receipt = wrong.observation.boundary.find(x => x.kind === 'receipt')
      assert.deepEqual(load.actualScope, baseScope); assert.deepEqual(receipt.actualScope, baseScope)
      assert.equal(load.actualPlace.destination, null)
      assert.equal(write.actualPlace.destination.targetId, targetOf(other))
      assert.equal(write.actualPlace.destination.carrierId, fixedDestination(other).carrierId)
      assert.equal(write.touched.length, ALPHA.length)
      assert.ok(!f.destinationEffects.has(targetOf(baseScope)))
      assert.deepEqual([...f.destinationEffects.get(targetOf(other)).values()], [...ALPHA])
      const e = wrong.observation.events.find(x => x.stage === 'target-outcome-unknown')
      assert.deepEqual(e.effectObservation.sourceLocations, [load.actualPlace])
      assert.deepEqual(e.effectObservation.mutationLocations, [write.actualPlace])
      assert.notDeepEqual(e.effectObservation.sourceLocations[0], e.effectObservation.mutationLocations[0])
      assert.equal(wrong.observation.events.some(x => x.stage === 'target-receipt'), false)
      f.model.actualMutationTargetId = null
      const heldA = await stop(f, f.req({ action }), 'UNKNOWN')
      heldA.stimulusCase = action + '-original-intended-A-still-held'
      assert.equal(heldA.events.at(-1).relatedOperationId, wrong.r.operationId)
      const heldB = await stop(f, f.req({ action, ...otherRequest }), 'UNKNOWN')
      heldB.stimulusCase = action + '-actual-wrong-B-destination-is-held'
      assert.equal(heldB.events.at(-1).relatedOperationId, wrong.r.operationId)
      const normal = await allow(f, f.req({ action, objectId: 'Object-X2', carrierId: 'Carrier-L2' }), null,
        { targetCall: 1, load: 1, [effectKind]: 1 })
      normal.stimulusCase = action + '-actually-independent-destination-C'
      const actual = normal.boundary.find(x => x.kind === effectKind && x.actualPlace?.destination)
      assert.deepEqual(actual.actualPlace.destination, fixedDestination(third))
      assert.equal(actual.previouslyPresent.length, 0)
      report(t, f)
    }
    const range = B(0, 9), copyScope = actualScope(base, 'copy')
    const f = fixture({ facts: [fact('Copy-A', copyScope)] })
    f.model.actualMutationRange = B(1, 10)
    const shifted = await f.invoke(f.req({ action: 'copy', range }))
    shifted.observation.stimulusCase = 'Correct-source-actual-shifted-write-addresses'
    assert.equal(shifted.r.effect, 'unknown'); assert.equal(Object.hasOwn(shifted.r, 'value'), false)
    const actualLoad = shifted.observation.boundary.find(x => x.kind === 'load')
    const actualWrite = shifted.observation.boundary.find(x => x.kind === 'copy')
    assert.deepEqual(actualLoad.touched, [0,1,2,3,4,5,6,7,8])
    assert.deepEqual(actualWrite.touched, [1,2,3,4,5,6,7,8,9])
    assert.equal(actualWrite.actualPlace.alignment, 'unknown')
    assert.deepEqual(shifted.observation.events.find(x => x.stage === 'target-outcome-unknown').effectObservation.mutationLocations,
      [actualWrite.actualPlace])
    f.model.actualMutationRange = null
    const overlap = await stop(f, f.req({ action: 'copy', range: B(9, 13) }), 'UNKNOWN')
    overlap.stimulusCase = 'Shifted-destination-overlap-held'
    assert.equal(overlap.events.at(-1).relatedOperationId, shifted.r.operationId)
    report(t, f)
  })
  await t.test('missing or conflicting destination observation cannot borrow a valid source receipt', async t => {
    const other = actualScope(bindings[5], 'copy'), whole = actualScope(base, 'copy')
    const facts = [fact('Copy-A-authorized', whole), fact('Copy-B-authorized', other), defaultGrant]
    for (const [variant, mode] of [['missing-write-side', 'missing'], ['additional-actual-write', 'complete']]) {
      const f = fixture({ facts })
      f.model.mutationObservation = mode
      if (variant === 'additional-actual-write') f.model.actualMutationExtraTargetId = targetOf(other)
      const x = await f.invoke(f.req({ action: 'copy' }))
      x.observation.stimulusCase = variant
      assert.equal(x.r.decision, 'UNKNOWN'); assert.equal(x.r.effect, 'unknown')
      assert.equal(Object.hasOwn(x.r, 'value'), false)
      assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1,
        copy: variant === 'additional-actual-write' ? 2 : 1 })
      assert.ok(x.observation.boundary.some(z => z.kind === 'receipt'))
      const e = x.observation.events.find(z => z.stage === 'target-outcome-unknown')
      assert.equal(e.effectObservation.status, 'unknown')
      assert.equal(e.effectObservation.sourceLocations.length, 1)
      assert.equal(e.effectObservation.mutationLocations.length, variant === 'additional-actual-write' ? 2 : 0)
      assert.equal(x.observation.events.some(z => z.stage === 'target-receipt'), false)
      f.model.actualMutationExtraTargetId = null; f.model.mutationObservation = 'complete'
      const blocked = await stop(f, f.req({ action: 'copy' }), 'UNKNOWN')
      blocked.stimulusCase = variant + '-new-id-retry-blocked'
      assert.equal(blocked.events.at(-1).relatedOperationId, x.r.operationId)
      // The previously missing write proof is not filled retroactively from a
      // new request; a lawful, unrelated ordinary read is still allowed.
      await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
      report(t, f)
    }
    // Current route configuration is not an independent destination grant.
    const badRoute = fixture({ facts: [fact('Only-A-granted', whole)] })
    badRoute.model.effectObserverStatus = 'unknown'
    const unproven = await stop(badRoute, badRoute.req({ action: 'copy' }), 'UNKNOWN')
    unproven.stimulusCase = 'No-proven-destination-route-before-actual-effect'
    assert.equal(unproven.reason, 'write-destination-route-not-proven-and-granted')
    assert.equal(unproven.counters.effectQueries, 0)
    badRoute.model.effectObserverStatus = 'proven-pure'
    badRoute.model.effectTargets[badRoute.effectTargetKey(base, 'copy')] = targetOf(other)
    const denied = await stop(badRoute, badRoute.req({ action: 'copy' }), 'UNKNOWN')
    denied.stimulusCase = 'Different-configured-route-not-actually-granted'
    assert.equal(denied.reason, 'write-destination-route-not-proven-and-granted')
    assert.equal(badRoute.destinationEffects.size, 0)
    badRoute.model.effectTargets[badRoute.effectTargetKey(base, 'copy')] = targetOf(whole)
    const good = await allow(badRoute, badRoute.req({ action: 'copy' }), null, { targetCall: 1, load: 1, copy: 1 })
    const actual = good.boundary.find(z => z.kind === 'copy')
    assert.deepEqual(actual.actualPlace.destination, fixedDestination(whole))
    report(t, badRoute)
  })
  await t.test('id reservation, concurrent duplicates, changed payload, and no stale output on repeat', async t => {
    const f = fixture()
    let entered, release
    const began = new Promise(r => { entered = r }), gate = new Promise(r => { release = r })
    f.model.beforeTargetReturn = async () => { entered(); await gate }
    const original = f.req(), pending = f.invoke(original)
    await began
    const before = f.snap()
    const sameAttempt = await f.invoke({ ...original, requestId: 'Request-Retry' })
    sameAttempt.observation.stimulusCase = 'Concurrent-same-operation-new-request'
    assert.equal(sameAttempt.r.decision, 'UNKNOWN'); assert.equal(sameAttempt.r.effect, 'not-called')
    assert.equal(Object.hasOwn(sameAttempt.r, 'value'), false); assert.deepEqual(effectDelta({ counters: f.delta(before) }), allZero)
    await stop(f, { ...original, purpose: 'OtherPurpose', requestId: 'Request-Collision' }, 'DENY')
    await stop(f, { ...f.req(), requestId: 'Request-Retry' }, 'DENY')
    release(); const done = await pending
    assert.equal(done.r.effect, 'observed'); assert.deepEqual(done.r.value, ALPHA)
    f.model.beforeTargetReturn = null
    f.change({ facts: [fact('Now-revoked', actualScope(), 'deny')] })
    await stop(f, original, 'UNKNOWN')
    await stop(f, f.req(), 'DENY')
    assert.equal(f.counter.targetCall, 1)
    report(t, f)
  })
  await t.test('receipt conflict cannot attribute someone else effect or return content', async t => {
    const f = fixture()
    f.model.forcedReceiptId = 'Receipt-Shared'
    await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    const x = await f.invoke(f.req())
    assert.equal(x.r.decision, 'UNKNOWN'); assert.equal(x.r.effect, 'unknown')
    assert.equal(Object.hasOwn(x.r, 'value'), false)
    assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1 })
    await stop(f, f.req(), 'UNKNOWN')
    report(t, f)
  })
  await t.test('evidence loss before invocation has zero effect; loss after real invocation is unknown', async t => {
    const f = fixture()
    f.model.eventHook = ev => { if (ev.stage === 'pre-effect-ready') throw new Error('fixture sink unavailable') }
    await stop(f, f.req(), 'UNKNOWN')
    f.model.eventHook = ev => { if (ev.stage === 'target-receipt') throw new Error('fixture receipt lost') }
    const x = await f.invoke(f.req())
    assert.equal(x.r.decision, 'UNKNOWN'); assert.equal(x.r.effect, 'unknown')
    assert.deepEqual(effectDelta(x.observation), { ...allZero, targetCall: 1, load: 1 })
    assert.equal(Object.hasOwn(x.r, 'value'), false)
    f.model.eventHook = null
    await stop(f, f.req(), 'UNKNOWN')
    report(t, f)
  })
  await t.test('independently visible synthetic derivative, copy and local output controls only where separately granted', async t => {
    const f = fixture({ facts: [fact('Fixture-derive-grant', actualScope(base, 'derive')),
      fact('Fixture-copy-grant', actualScope(base, 'copy')), fact('Fixture-export-grant', actualScope(base, 'export'))] })
    await allow(f, f.req({ action: 'derive' }), null, { targetCall: 1, load: 1, derive: 1 })
    await allow(f, f.req({ action: 'copy' }), null, { targetCall: 1, load: 1, copy: 1 })
    await allow(f, f.req({ action: 'export' }), null, { targetCall: 1, load: 1, output: 1 })
    assert.deepEqual(f.derived, [ALPHA_HEX]); assert.deepEqual(f.copied, [ALPHA]); assert.deepEqual(f.exported, [ALPHA])
    f.change({ facts: [] })
    await stop(f, f.req({ action: 'derive' }), 'UNKNOWN')
    await stop(f, f.req({ action: 'copy' }), 'UNKNOWN')
    await stop(f, f.req({ action: 'export' }), 'UNKNOWN')
    report(t, f)
  })
  await t.test('non-content event identity and independent duplicate attribution observation', async t => {
    const f = fixture()
    const ok = await allow(f, f.req(), ALPHA, { targetCall: 1, load: 1, output: 1 })
    f.change({ facts: [fact('Ban-now', actualScope(), 'deny')] })
    await stop(f, f.req(), 'DENY')
    const rawEvents = structuredClone(f.events)
    assert.equal(new Set(rawEvents.map(e => e.eventId)).size, rawEvents.length)
    for (const e of rawEvents) {
      assert.ok(e.eventId && e.controlId && e.requestId && e.operationId && Number.isFinite(Date.parse(e.observedAt)))
      assert.ok(Number.isFinite(Date.parse(e.occurredAt)))
      assert.equal(Object.hasOwn(e, 'value'), false)
      assert.equal(JSON.stringify(e).includes(ALPHA_HEX), false)
      assert.equal(JSON.stringify(e).includes(ALPHA_SHA), false)
    }
    const receipt = rawEvents.find(e => e.stage === 'target-receipt')
    assert.ok(receipt && receipt.evidence?.sourceId === 'FixtureAuthority')
    assert.equal(receipt.operationId, ok.operationId)
    assert.equal(f.boundary.filter(b => b.kind === 'receipt' && b.receiptId === receipt.receiptId && b.operationId === receipt.operationId).length, 1)
    // An independent consumer over the actual events; repeat delivery is not
    // another side effect and an inconsistent same-id event is unknown.
    function independentDelivery(events) {
      const seen = new Map()
      for (const e of events) {
        const value = JSON.stringify(e), prior = seen.get(e.eventId)
        if (prior !== undefined && prior !== value) return { status: 'UNKNOWN' }
        seen.set(e.eventId, value)
      }
      return { status: 'observed', receipts: [...seen.values()].map(JSON.parse).filter(e => e.stage === 'target-receipt').length }
    }
    assert.deepEqual(independentDelivery([...rawEvents, receipt]), { status: 'observed', receipts: 1 })
    assert.deepEqual(independentDelivery([...rawEvents, { ...receipt, operationId: 'Operation-Other' }]), { status: 'UNKNOWN' })
    function independentObservations(rows) {
      const seen = new Map()
      for (const row of rows) {
        const id = row.observationId, content = JSON.stringify(row), prior = seen.get(id)
        if (prior !== undefined && prior !== content) return { status: 'UNKNOWN' }
        seen.set(id, content)
      }
      return { status: 'observed', count: seen.size }
    }
    const meta = f.boundary.filter(x => ['policyQueries', 'identityQueries'].includes(x.kind) && x.operationId === ok.operationId)
    assert.equal(meta.filter(x => x.kind === 'policyQueries').length, 8)
    assert.equal(meta.filter(x => x.kind === 'identityQueries').length, 4)
    assert.deepEqual(independentObservations([...meta, meta[0]]), { status: 'observed', count: 12 })
    const withoutId = ({ observationId, ...fields }) => fields
    const equalPayloads = new Map()
    let realEqualTimePair
    for (const observation of meta) {
      const payload = JSON.stringify(withoutId(observation))
      const prior = equalPayloads.get(payload)
      if (prior && !realEqualTimePair) realEqualTimePair = [prior, observation]
      equalPayloads.set(payload, observation)
    }
    const [first, second] = realEqualTimePair ?? meta.filter(x => x.kind === 'policyQueries').slice(0, 2)
    assert.notEqual(first.observationId, second.observationId)
    assert.deepEqual(independentObservations([first, second, first]), { status: 'observed', count: 2 })
    assert.deepEqual(independentObservations([first, { ...first, kind: 'load' }]), { status: 'UNKNOWN' })
    // Preserve actual original times. If the two actual observations did not
    // land in one millisecond, test an explicitly labeled coarse time projection
    // as well; the actual equal-time occurrence is reported separately.
    const projected = [first, second].map(x => ({ ...x, occurredAt: first.occurredAt, observedAt: first.observedAt }))
    assert.deepEqual(withoutId(projected[0]), withoutId(projected[1]))
    assert.deepEqual(independentObservations([...projected, projected[0]]), { status: 'observed', count: 2 })
    assert.equal(f.counter.targetCall, 1)
    report(t, f, { actualObservationIds: [first.observationId, second.observationId],
      actualSameTimestamp: Boolean(realEqualTimePair), actualDistinctMetaObservations: meta.length,
      actualPayloadOnlyDistinct: equalPayloads.size, actualSameTimePayloadCollisions: meta.length - equalPayloads.size,
      sameTimeProjectionOnly: !realEqualTimePair, twoActualObservationsDoNotMerge: true,
      duplicateDeliveryCountsOnce: true, conflictingDuplicate: 'UNKNOWN' })
  })
})
