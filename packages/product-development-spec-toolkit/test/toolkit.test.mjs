import test from 'node:test'
import assert from 'node:assert/strict'
import { compileProfile, executeProfile, parseStrictJson, readInputEnvelope, selectedRules, ToolkitError } from '../index.mjs'

const checker = {
  id: 'fictional-checker', version: '1.0.0', reasonCodes: ['fictional-difference', 'fictional-unknown'],
  locationFields: { index: 'index' },
  run(expected, actual) {
    if (!actual?.confirmed) return { code: 3, findings: [{ reason: 'fictional-unknown', code: 3, location: {} }] }
    return expected?.label === actual.label ? { code: 0, findings: [] } :
      { code: 2, findings: [{ reason: 'fictional-difference', code: 2, location: { index: 0 } }] }
  }
}
function profileFixture(projectKey = 'fictional-first') {
  const rule = 'fictional-rule', domainId = 'fictional-domain'
  const profile = { schemaVersion: 1, profileId: projectKey + '-profile', version: '1.0.0', projectKey, purpose: 'Synthetic declared use.',
    include: [{ path: 'rules/fictional-domain.json', domainId, version: '1.0.0' }],
    triggers: [{ id: 'formal-fixture-use', requiredRuleIds: [rule] }, { id: 'ordinary-fixture-research', requiredRuleIds: [] }] }
  const domain = { schemaVersion: 1, domainId, version: '1.0.0', rules: [{
    id: rule, version: '1.0.0', scopeId: projectKey + '-only', triggers: ['formal-fixture-use'], effect: 'diagnostic-only',
    description: 'Fictional comparison, not permission.', checker: { id: 'fictional-checker', version: '1.0.0' }
  }] }
  const domains = new Map([['rules/fictional-domain.json', domain]])
  return { profile, domain, domains }
}
const expectError = (fn, reason) => assert.throws(fn, e => e instanceof ToolkitError && e.reason === reason)

test('strict UTF-8 JSON preserves decoded values and rejects duplicate keys before modeling', () => {
  const ok = parseStrictJson(Buffer.from('{"array":[42,true,null,"a"],"x":{"y":"z"}}'))
  assert.deepEqual(JSON.parse(JSON.stringify(ok)), { array: [42, true, null, 'a'], x: { y: 'z' } })
  for (const input of ['{"x":1,"x":2}', '{"x":1,"\\u0078":2}', '{"nested":{"x":1,"x":2}}'])
    expectError(() => parseStrictJson(input), 'duplicate-json-key')
  for (const input of ['{', '{"x":1,}', '{"x":01}', '[] trailing', '{"x":"\\ud800"}', '\uFEFF{}', '9007199254740992'])
    expectError(() => parseStrictJson(input), 'invalid-json-syntax')
  expectError(() => parseStrictJson(Buffer.from([0xc0, 0xaf])), 'invalid-utf8')
  expectError(() => readInputEnvelope('{"expected":{},"actual":{},"unchecked":true}'), 'invalid-input-envelope')
})

test('one static registered checker is reusable for two genuinely different fictional profiles', () => {
  for (const key of ['fictional-first', 'fictional-second']) {
    const { profile, domains } = profileFixture(key)
    const model = compileProfile(profile, domains, [checker])
    const result = executeProfile(model, 'formal-fixture-use', { expected: { label: 'yes' }, actual: { label: 'yes', confirmed: true } })
    assert.equal(result.code, 0); assert.equal(result.projectKey, key); assert.equal(result.businessPermission, false)
    assert.equal(result.professionalSemantics, 'not-evaluated')
    assert.equal(result.checks[0].scopeId, key + '-only'); assert.ok(result.checks[0].checker.version)
    const different = executeProfile(model, 'formal-fixture-use', { expected: { label: 'yes' }, actual: { label: 'no', confirmed: true } })
    assert.equal(different.code, 2); assert.deepEqual(different.checks[0].findings[0].location, { index: 0 })
    assert.equal(executeProfile(model, 'formal-fixture-use', { expected: {}, actual: {} }).code, 3)
    const nonApplicable = executeProfile(model, 'ordinary-fixture-research')
    assert.equal(nonApplicable.code, 0); assert.equal(nonApplicable.mechanical, 'not-applicable')
    assert.equal(nonApplicable.businessPermission, false); assert.deepEqual(nonApplicable.checks, [])
    assert.equal(executeProfile(model, 'unregistered-trigger', {}).code, 3)
    const publicRule = selectedRules(model, 'formal-fixture-use')[0]
    assert.equal(Object.hasOwn(publicRule, 'handler'), false)
    publicRule.checker.id = 'tamper'
    assert.equal(executeProfile(model, 'formal-fixture-use', { expected: {}, actual: {} }).checks[0].checker.id, checker.id)
  }
})

test('profile fields, include allowlist, registered checker version and scope coverage fail closed', () => {
  const cases = [
    ['invalid-object-shape', f => { f.profile.execute = 'whatever' }],
    ['unknown-profile-schema', f => { f.profile.schemaVersion = 2 }],
    ['invalid-include-path', f => { f.profile.include[0].path = 'rules/../outside.json' }],
    ['invalid-include-path', f => { f.profile.include[0].path = 'https://invalid.example/rule.json' }],
    ['invalid-include-path', f => { f.profile.include[0].path = 'rules\\outside.json' }],
    ['invalid-include-path', f => { f.profile.include[0].path = 'rules/other.json:stream' }],
    ['duplicate-include', f => { f.profile.include.push(f.profile.include[0]) }],
    ['duplicate-trigger', f => { f.profile.triggers.push(f.profile.triggers[0]) }],
    ['duplicate-required-rule', f => { f.profile.triggers[0].requiredRuleIds.push('fictional-rule') }],
    ['required-rule-coverage-mismatch', f => { f.profile.triggers[0].requiredRuleIds.push('missing-rule') }],
    ['incomplete-profile-includes', f => { f.domains.clear() }],
    ['include-domain-version-mismatch', f => { f.domain.version = '2.0.0' }],
    ['duplicate-rule-id', f => { f.domain.rules.push(f.domain.rules[0]) }],
    ['unknown-checker-or-version', f => { f.domain.rules[0].checker.version = '7.0.0' }],
    ['unknown-checker-or-version', f => { f.domain.rules[0].checker.id = 'unregistered' }],
    ['invalid-object-shape', f => { f.domain.rules[0].checker.module = 'external-code' }],
    ['unsupported-rule-effect', f => { f.domain.rules[0].effect = 'grant-permission' }],
    ['unregistered-rule-trigger', f => { f.domain.rules[0].triggers.push('other-trigger') }]
  ]
  for (const [reason, change] of cases) {
    const f = profileFixture(); change(f)
    expectError(() => compileProfile(f.profile, f.domains, [checker]), reason)
  }
  const f = profileFixture()
  expectError(() => compileProfile(f.profile, f.domains, [checker, checker]), 'invalid-checker-registry')
})
test('existing stable checker reason tokens can use underscores without allowing arbitrary content', () => {
  const f = profileFixture()
  const fixed = { ...checker, reasonCodes: ['fictional_fixed-version'],
    run: () => ({ code: 2, findings: [{ reason: 'fictional_fixed-version', code: 2, location: { index: 0 } }] }) }
  const r = executeProfile(compileProfile(f.profile, f.domains, [fixed]), 'formal-fixture-use', { expected: {}, actual: {} })
  assert.equal(r.code, 2)
  assert.equal(r.checks[0].findings[0].reason, 'fictional_fixed-version')
})
test('unrecognized checker diagnostics cannot echo arbitrary input values', () => {
  const f = profileFixture()
  const bad = { ...checker, run: e => ({ code: 3, findings: [{ reason: e.text, code: 3, location: {} }] }) }
  const result = executeProfile(compileProfile(f.profile, f.domains, [bad]), 'formal-fixture-use',
    { expected: { text: 'synthetic-private-sentinel' }, actual: {} })
  assert.equal(result.code, 3)
  assert.doesNotMatch(JSON.stringify(result), /synthetic-private-sentinel/)
  assert.equal(result.checks[0].findings[0].reason, 'checker-unconfirmed')
})
