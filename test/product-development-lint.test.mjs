import test from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { loadProfile, executeProfile, ToolkitError } from '../packages/product-development-spec-toolkit/index.mjs'
import { projectLintOptions } from '../scripts/product-development-lint.mjs'

const project = fileURLToPath(new URL('../', import.meta.url))
const entry = path.join(project, 'scripts', 'product-development-lint.mjs')
const options = projectLintOptions()
const profile = path.join(options.profileRoot, 'profile.json')
const trigger = 'before-formal-handoff'
const currentScope = 'synthetic-relation-projection'
const actualSources = edition => ({
  current_authoritative_rules: 'page_fictional_adoption_' + edition,
  current_development_practice_experience: 'page_fictional_practice',
  current_error_tracking_index: 'page_fictional_tracking'
})
// Expected and actual independently enumerated, not one cloned into the
// other. Only fictional identifiers, fixed byte digests and use labels.
function independentExpected(edition = 'v6') {
  return {
    scope: currentScope, target: 'fictional-fixed-' + edition, complete: true,
    basis: 'page_fictional_independent_review#criteria', authority: 'fictional-authority-' + edition,
    authorityUse: { mode: edition === 'v5' ? 'historical' : 'current', authorityKey: 'fictional-authority-' + edition,
      asOf: edition === 'v5' ? '2000-01-01T00:00:00.000Z' : null, currentAccessConfirmed: true, authorityUseConfirmed: true },
    sources: {
      current_authoritative_rules: 'page_fictional_adoption_' + edition,
      current_development_practice_experience: 'page_fictional_practice',
      current_error_tracking_index: 'page_fictional_tracking'
    },
    rules: [{ id: 'fictional-consumer-alpha', rule_basis: [
      { type: 'Current Norm', reference: 'page_fictional_norm#necessary', purpose: 'read the same required relation',
        purposeId: 'fictional-use', actual_current_version_source: 'page_fictional_fixed_' + edition,
        fixed_sha256: (edition === 'v6' ? 'a' : 'b').repeat(64) },
      { type: 'Historical Practice', reference: 'page_fictional_history#case', purpose: 'historical evidence' }
    ] }]
  }
}
function observedActual(edition = 'v6') {
  return { scope: 'synthetic-relation-projection', complete: true, source: 'fictional-fixed-' + edition,
    before: 'fictional-authority-' + edition, after: 'fictional-authority-' + edition,
    authorityUse: { mode: edition === 'v5' ? 'historical' : 'current', authorityKey: 'fictional-authority-' + edition,
      asOf: edition === 'v5' ? '2000-01-01T00:00:00.000Z' : null, currentAccessConfirmed: true, authorityUseConfirmed: true },
    document: { schema_version: '2.0', status: 'draft', sources: actualSources(edition),
      rules: [{ id: 'fictional-consumer-alpha', rule_basis: [
        { type: 'Current Norm', reference: 'page_fictional_norm#necessary', purpose: 'read the same required relation',
          purposeId: 'fictional-use', actual_current_version_source: 'page_fictional_fixed_' + edition,
          fixed_sha256: (edition === 'v6' ? 'a' : 'b').repeat(64), prior_field: null, prior_position: null, prior_reference: null },
        { type: 'Historical Practice', reference: 'page_fictional_history#case', purpose: 'historical evidence',
          prior_field: null, prior_position: null, prior_reference: null }
      ] }],
      formation_observation: { historical_route: 'page_fictional_original_old' }
    }
  }
}
function check(result, code, reason) {
  assert.equal(result.code, code, JSON.stringify(result))
  assert.equal(result.businessPermission, false)
  assert.equal(result.professionalSemantics, 'not-evaluated')
  assert.equal(result.coverage, 'declared-independent-inputs-only')
  if (result.checks.length) {
    assert.equal(result.checks[0].checker.id, 'authority-reference-v2')
    assert.equal(result.checks[0].checker.version, '2.0.0')
    assert.equal(result.checks[0].scopeId, 'declared-artifact-authority-relations')
  }
  if (reason) assert.ok(result.checks.some(x => x.findings.some(f => f.reason === reason)) ||
    result.failure?.reason === reason, JSON.stringify(result))
  assert.doesNotMatch(JSON.stringify(result), /page_fictional|fictional-consumer-alpha|private-synthetic-sentinel/)
}
function runCli(args, data) {
  const p = spawnSync(process.execPath, [entry, ...args], { cwd: project, input: data, encoding: 'utf8', windowsHide: true })
  assert.equal(p.error, undefined); assert.equal(p.stderr, '')
  const result = JSON.parse(p.stdout)
  assert.equal(p.status, result.code)
  return result
}

test('actual project single current profile and compare adapter: old/current/history/unknown and differing relation positions', t => {
  const compiled = loadProfile({ ...options, profilePath: profile })
  const cases = [
    ['new draft same object', 0, null, () => [independentExpected(), observedActual()]],
    ['new stable same object', 0, null, () => { const a = observedActual(); a.document.status = 'stable'; return [independentExpected(), a] }],
    ['old version presented as current despite same prose', 2, 'wrong-fixed_sha256', () => {
      const a = observedActual(), r = a.document.rules[0].rule_basis[0]
      r.fixed_sha256 = 'b'.repeat(64); r.actual_current_version_source = 'page_fictional_fixed_v5'
      a.document.sources.current_authoritative_rules = 'page_fictional_adoption_v5'
      return [independentExpected(), a]
    }],
    ['actual historical time-scope independently matched', 0, null, () => [independentExpected('v5'), observedActual('v5')], 'before-formal-historical-reference-use'],
    ['historical authority cannot masquerade as current use', 3, 'authority-use-unconfirmed-or-incompatible', () => [independentExpected('v5'), observedActual('v5')]],
    ['historical current access not independently confirmed', 3, 'authority-use-unconfirmed-or-incompatible', () => {
      const a = observedActual('v5'); a.authorityUse.currentAccessConfirmed = false; return [independentExpected('v5'), a]
    }, 'before-formal-historical-reference-use'],
    ['historical as-of times disagree', 3, 'authority-use-unconfirmed-or-incompatible', () => {
      const a = observedActual('v5'); a.authorityUse.asOf = '2000-01-02T00:00:00.000Z'; return [independentExpected('v5'), a]
    }, 'before-formal-historical-reference-use'],
    ['wrong type at same target', 2, 'wrong-type', () => {
      const a = observedActual(); a.document.rules[0].rule_basis[0].type = 'Historical Practice'; return [independentExpected(), a]
    }],
    ['wrong stable identity', 2, 'missing', () => {
      const a = observedActual(); a.document.rules[0].id = 'fictional-other-consumer'; return [independentExpected(), a]
    }],
    ['wrong target version', 3, 'unproven-scope-or-version', () => {
      const a = observedActual(); a.source = 'fictional-other-fixed'; return [independentExpected(), a]
    }],
    ['wrong scope', 3, 'unproven-scope-or-version', () => {
      const a = observedActual(); a.scope = 'fictional-unrelated-projection'; return [independentExpected(), a]
    }],
    ['authority before/after changed', 3, 'authority-unconfirmed-or-changed', () => {
      const a = observedActual(); a.after = 'fictional-authority-v7'; return [independentExpected(), a]
    }],
    ['incomplete actual coverage', 3, 'unproven-scope-or-version', () => {
      const a = observedActual(); a.complete = false; return [independentExpected(), a]
    }],
    ['unregistered additional actual relation', 3, 'review-needed', () => {
      const a = observedActual(); a.document.rules[0].rule_basis.push({ type: 'Current Norm', reference: 'page_fictional_unregistered',
        purpose: 'private-synthetic-sentinel', prior_field: null, prior_position: null, prior_reference: null }); return [independentExpected(), a]
    }],
    ['unknown input envelope field', 3, 'invalid-authority-input-envelope', () => {
      const a = observedActual(); a.unknown = 'private-synthetic-sentinel'; return [independentExpected(), a]
    }]
  ]
  for (const [label, code, reason, make, selectedTrigger = trigger] of cases) {
    const [expected, actual] = make()
    const result = executeProfile(compiled, selectedTrigger, { expected, actual })
    check(result, code, reason)
    t.diagnostic(label + ': code=' + result.code + ', mechanical=' + result.mechanical)
  }
  const noCheck = executeProfile(compiled, 'ordinary-independent-research')
  check(noCheck, 0); assert.equal(noCheck.mechanical, 'not-applicable')
  assert.equal(executeProfile(compiled, 'unregistered-trigger').code, 3)
})

test('real command entry shares the same profile/adapter and actual stdin 0/2/3 behavior', () => {
  const base = ['--profile', profile, '--trigger', trigger, '--stdin']
  const good = { expected: independentExpected(), actual: observedActual() }
  check(runCli(base, JSON.stringify(good)), 0)
  const bad = observedActual(); bad.document.rules[0].rule_basis[0].fixed_sha256 = 'b'.repeat(64)
  const actualMismatch = runCli(base, JSON.stringify({ expected: independentExpected(), actual: bad }))
  check(actualMismatch, 2, 'wrong-fixed_sha256')
  assert.ok(actualMismatch.checks[0].findings.some(x => x.reason === 'wrong-fixed_sha256' &&
    x.location.section === 'rules' && x.location.index === 0 && x.location.actualRef === 0))
  check(runCli(base, '{"expected":{},"expected":{},"actual":{}}'), 3, 'duplicate-json-key')
  const unsafeProfile = 'config/product-development-spec-toolkit/../product-development-spec-toolkit/profile.json'
  check(runCli(['--profile', unsafeProfile, '--trigger', trigger, '--stdin'], JSON.stringify(good)), 3, 'invalid-local-path')
  check(runCli(['--profile', profile, '--trigger', trigger, '--trigger', trigger, '--stdin'], JSON.stringify(good)),
    3, 'invalid-or-duplicate-cli-option')
  const help = runCli(['--help'])
  check(help, 0); assert.equal(help.mechanical, 'help-only'); assert.ok(help.usage.project.command.includes('product-development-lint.mjs'))
  assert.ok(help.usage.outcomes.includes('No outcome grants authorization'))
  const ordinary = runCli(['--profile', profile, '--trigger', 'ordinary-independent-research'])
  check(ordinary, 0); assert.equal(ordinary.mechanical, 'not-applicable')
})

test('actual authorized local inputs and actual escaping-include fixture when explicit run is supplied', t => {
  const e = process.env.PDST_TEST_EXPECTED, a = process.env.PDST_TEST_ACTUAL, fixtureRoot = process.env.PDST_TEST_INVALID_PROFILE_ROOT
  if (!e || !a || !fixtureRoot) return t.skip('requires a separately authorized prepared synthetic run; no implicit temporary directory')
  check(runCli(['--profile', profile, '--trigger', trigger, '--expected', e, '--actual', a]), 0)
  check(runCli(['--profile', profile, '--trigger', trigger, '--expected', e, '--actual', e]), 3, 'same-physical-input')
  // Deliberate out-of-input-root near-neighbour is an ordinary public file,
  // not a protected object. It is rejected before reading its bytes.
  check(runCli(['--profile', profile, '--trigger', trigger, '--expected', profile, '--actual', a]), 3, 'input-outside-declared-root')
  // Caller created this synthetic profile through the authorized test run.
  // No attempted read of the path escaping its declared configuration root.
  assert.throws(() => loadProfile({ profileRoot: fixtureRoot, profilePath: path.join(fixtureRoot, 'profile.json'),
    registry: options.registry }), err => err instanceof ToolkitError && err.reason === 'invalid-include-path')
})
