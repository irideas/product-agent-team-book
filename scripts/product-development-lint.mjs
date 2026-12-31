import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { compare } from './authority-references.mjs'
import { runLintCli } from '../packages/product-development-spec-toolkit/cli.mjs'

// Trusted project composition only. The independent toolkit never imports
// product-specific code or resolves a reference to its underlying target.
// Neither the reference text nor the rule's own identity is printed.
const reasons = [
  'unproven-scope-or-version', 'authority-unconfirmed-or-changed', 'missing-comparison-input',
  'incomplete-controls', 'wrong-schema-or-status', 'wrong-route', 'invalid-rules-or-id',
  'duplicate', 'unexpected', 'missing', 'unconfirmed-purposeId', 'wrong-purposeId',
  'unconfirmed-fixed_sha256', 'wrong-fixed_sha256', 'unconfirmed-version-source',
  'wrong-actual_current_version_source', 'parallel-current-basis', 'invalid-rule-basis',
  'invalid-basis', 'duplicate-basis', 'supplementary-basis', 'missing-basis', 'wrong-type',
  'review-needed', 'invalid-authority-input-envelope', 'authority-use-unconfirmed-or-incompatible'
]
const locations = {
  section: ['rules'], side: ['actual', 'expected'], index: 'index', actualRef: 'index', expectedRef: 'index',
  route: ['current_authoritative_rules', 'current_development_practice_experience', 'current_error_tracking_index']
}
const common = ['scope', 'complete', 'truncated', 'authorityConfirmed', 'purposeConfirmed', 'responsibilityConfirmed']
function envelope(x, required, allowed) {
  return x && typeof x === 'object' && !Array.isArray(x) &&
    required.every(k => Object.hasOwn(x, k)) && Object.keys(x).every(k => allowed.includes(k))
}
function compareAuthority(expected, actual, check) {
  // This cut covers declared control/reference relations only. The fixed
  // observed schema-2.0 document remains a raw input to the existing compare;
  // unrelated document extensions are not silently made new requirements.
  const e = ['scope', 'complete', 'basis', 'target', 'authority', 'sources', 'rules', 'authorityUse']
  const a = ['scope', 'complete', 'source', 'before', 'after', 'document', 'authorityUse']
  if (!envelope(expected, e, [...common, ...e]) || !envelope(actual, a, [...common, ...a]))
    return { code: 3, findings: [{ reason: 'invalid-authority-input-envelope', code: 3, location: {} }] }
  // The caller's independent real acquisition is still required. These typed
  // declarations bind the actual intended current/historical use and fixed
  // authority snapshot, not authority, access or effective status themselves.
  const mode = check.trigger === 'before-formal-historical-reference-use' ? 'historical' : 'current'
  function use(u, key) {
    const fields = ['mode', 'authorityKey', 'asOf', 'currentAccessConfirmed', 'authorityUseConfirmed']
    if (!envelope(u, fields, fields) || u.mode !== mode || typeof key !== 'string' || !key.trim() ||
        u.authorityKey !== key || u.currentAccessConfirmed !== true || u.authorityUseConfirmed !== true) return false
    if (mode === 'current') return u.asOf === null
    if (typeof u.asOf !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(u.asOf)) return false
    try { return new Date(u.asOf).toISOString() === u.asOf } catch { return false }
  }
  if (!use(expected.authorityUse, expected.authority) || !use(actual.authorityUse, actual.before) ||
      expected.authorityUse.asOf !== actual.authorityUse.asOf)
    return { code: 3, findings: [{ reason: 'authority-use-unconfirmed-or-incompatible', code: 3, location: {} }] }
  const { authorityUse: expectedUse, ...expectedProjection } = expected
  const { authorityUse: actualUse, ...actualProjection } = actual
  const result = compare(expectedProjection, actualProjection)
  const finding = (row, code) => ({
    reason: row.reason, code: row.code ?? code,
    location: Object.fromEntries(Object.keys(locations).filter(k => Object.hasOwn(row, k) && row[k] !== undefined).map(k => [k, row[k]]))
  })
  return { code: result.code, findings: [
    ...result.errors.map(row => finding(row, ['unproven-scope-or-version', 'authority-unconfirmed-or-changed',
      'missing-comparison-input', 'incomplete-controls'].includes(row.reason) ? 3 : 2)),
    ...result.reviewNeeded.map(row => finding(row, 3)),
    ...result.supplementaryEvidence.map(row => finding(row, 0))
  ] }
}
const registry = [{
  id: 'authority-reference-v2', version: '2.0.0', reasonCodes: reasons,
  locationFields: locations, run: compareAuthority
}]
const worktree = fileURLToPath(new URL('../', import.meta.url))
const profileRoot = path.join(worktree, 'config', 'product-development-spec-toolkit')
// This product's local linked worktree and project-run area are siblings
// under the product development root. Public or other authorized callers
// can use stdin without a local evidence directory.
const inputRoot = path.resolve(worktree, '..', '..', 'runs')
export function projectLintOptions() {
  return { profileRoot, inputRoot, help: {
    command: 'node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger before-formal-handoff --stdin',
    inputs: 'Use independently acquired expected and actual snapshots; each adds authorityUse with mode, authorityKey, asOf, currentAccessConfirmed and authorityUseConfirmed.',
    historical: 'Use before-formal-historical-reference-use with each actual, independently established as-of time and current lawful retrieval. Historical authority is not current authority.'
  }, registry: registry.map(r => ({ ...r, reasonCodes: [...r.reasonCodes],
    locationFields: Object.fromEntries(Object.entries(r.locationFields).map(([k, v]) => [k, Array.isArray(v) ? [...v] : v])) })) }
}
if (import.meta.main) {
  const receipt = await runLintCli(process.argv.slice(2), projectLintOptions())
  process.stdout.write(JSON.stringify(receipt) + '\n')
  process.exitCode = receipt.code
}
