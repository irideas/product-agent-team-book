// node scripts/authority-references.mjs <独立预期.json> <实读快照.json>，仅本地 JSON。
// 两份：scope（同一明确范围）、complete:true。缺证、截断、不可访问不得标为完整。
// 预期：basis 独立覆盖依据、target 受检版本身份、authority 相关权源版本组合的固定身份。
// 实读：source 同一受检版本身份、before 和 after 前后复取的同口径权源身份。
// 核控制：实读 document 放原 schema_version 2.0 对象；预期顶层 sources 与 rules
// 由不同适任者独立列明。按规则 id、type、reference 核必要关系。版本、节锚、
// Git 提交和行段逐一核对；只将同一 Pages 服务的 HTTPS 前缀换成原生表示。
// 仅预期侧：某条必要引用可附 equivalences:[{actual_current_version_source,
// fixed_sha256,evidence}]，逐项列同一固定件的另一个版本取路及独立证据指针。
// 版本取路为 null 表示直接以摘要固定。不可用此表改引用本身、类型、节锚或摘要。
// 预期规则可附 supplementaryEvidence:[{...引用,evidence}]，另列已核的非必要原证；
// 预期实例可附 supplementaryEvidence:[{link,evidence}]，不得覆盖主源及必需关系。
// purpose 和 responsibility 保留原句，不逐字比较；有稳定身份时双方分别给
// purposeId、responsibilityId。未能确认必要权威、用途或责任，须在相应快照、
// 引用或实例明示 authorityConfirmed、purposeConfirmed 或 responsibilityConfirmed 为 false。
// 缺证不以文案猜测；程序不读取证明目标或替代不同适任者的实际专业判断。
// 核实例：两份顶层 instances: [{id, primary, responsibility, links:[真实关联身份]}]。
// 预期另须 instanceBasis，据原观察、未解余责与有权解除证独立列出，不复制处置状态。
// 两类可分别核。只比较声明，不证明取证授权、语义正确、实时有效或业务接受。
import { readFileSync } from 'node:fs'
import { hash } from 'node:crypto'

const routes = ['current_authoritative_rules', 'current_development_practice_experience', 'current_error_tracking_index']
const roles = new Set(['Current Norm', 'Specific Decision', 'Current Skill/tool',
  'Current Authority Route', 'Historical Practice', 'Case/Event Evidence'])
const text = s => typeof s === 'string' && s.trim().length > 0
const unique = list => new Set(list).size === list.length
const result = (code, errors, supplementaryEvidence = [], reviewNeeded = []) => ({
  code, businessPermission: false, mechanical: ({ 0: 'matched', 2: 'different', 3: 'unconfirmed' })[code],
  professionalSemantics: 'not-evaluated', errors, supplementaryEvidence, reviewNeeded
})
const unknown = reason => result(3, [{ reason }])
const partial = x => x?.truncated || x?.complete === false
const pointer = s => text(s) && /^(?:page_|[a-z][a-z0-9+.-]*:)\S+$/i.test(s)

function validRef(r) {
  return roles.has(r?.type) && pointer(r.reference) && text(r.purpose) &&
    (r.actual_current_version_source === undefined || text(r.actual_current_version_source)) &&
    (r.fixed_sha256 === undefined || (text(r.fixed_sha256) && /^[a-f0-9]{64}$/.test(r.fixed_sha256)))
}

function validPrior({ prior_field: field, prior_position: position, prior_reference: reference }) {
  return (field === null && position === null && reference === null) ||
    (['norms', 'current_norm_refs'].includes(field) && Number.isSafeInteger(position) && position > 0 && text(reference))
}

function validRoutes(sources) {
  const values = routes.map(k => sources?.[k])
  return values.every(pointer) && unique(values.map(canonical))
}

// 不解码、不折叠路径、不移除查询参数、版本或片段。其它服务按原字。
const canonical = s => typeof s === 'string'
  ? s.replace(/^https:\/\/chatgpt\.com\/space\/(page_[\w-]+(?:[?#]\S*)?)$/, '$1') : s
const key = r => JSON.stringify([r.type, canonical(r.reference)])
const has = (o, field) => Object.hasOwn(o, field)
const confirmed = (o, field) => !has(o, field) || o[field] === true
const unconfirmed = item => item && typeof item === 'object' &&
  ['authorityConfirmed', 'purposeConfirmed', 'responsibilityConfirmed'].some(field => !confirmed(item, field))
const mixed = item => item && (has(item, 'equivalences') || has(item, 'supplementaryEvidence'))
// 只拒绝证明直接指回受检固定对象，不从同页关系推断独立性。
const selfProof = (value, source) => canonical(value) === canonical(source)
const proof = (item, source) => pointer(item?.evidence) && !selfProof(item.evidence, source) &&
  !partial(item) && !unconfirmed(item)

function validExpectedRef(r, source) {
  if (!validRef(r) || partial(r) || unconfirmed(r)) return false
  const alternatives = has(r, 'equivalences') ? r.equivalences : []
  return Array.isArray(alternatives) && alternatives.every(a => proof(a, source) &&
    text(a.fixed_sha256) && /^[a-f0-9]{64}$/.test(a.fixed_sha256) &&
    a.fixed_sha256 === (r.fixed_sha256 ?? alternatives[0].fixed_sha256) &&
    (a.actual_current_version_source === null || pointer(a.actual_current_version_source))) &&
    unique(alternatives.map(a => canonical(a.actual_current_version_source)))
}

function validExpectedRule(r, source) {
  const extra = has(r, 'supplementaryEvidence') ? r.supplementaryEvidence : []
  return !has(r, 'norms') && !has(r, 'current_norm_refs') &&
    Array.isArray(r.rule_basis) && r.rule_basis.length && r.rule_basis.every(ref => validExpectedRef(ref, source)) &&
    Array.isArray(extra) && extra.every(a => proof(a, source) && a.type !== 'Current Authority Route' && validExpectedRef(a, source)) &&
    unique([...r.rule_basis, ...extra].map(key))
}

function validInstance(r) {
  return text(r.primary) && text(r.responsibility) && Array.isArray(r.links) && r.links.every(text)
}

function validExpectedInstance(r, source) {
  const extra = has(r, 'supplementaryEvidence') ? r.supplementaryEvidence : []
  return Array.isArray(extra) && extra.every(a => proof(a, source) && text(a.link)) &&
    unique([...r.links, ...extra.map(a => a.link)].map(canonical))
}

// 仅输出位置、稳定身份摘要与固定诊断。实读重复不能覆盖第一条或抵消缺项。
function compareRows(section, expected, actual, findings, check) {
  const { errors, supplementaryEvidence } = findings
  if (![expected, actual].every(rows => Array.isArray(rows) &&
      rows.every(r => text(r?.id) && !partial(r))) || !unique(expected.map(r => r.id))) return false
  const needed = new Map(expected.map(r => [r.id, r]))
  const seen = new Set()
  const at = (id, side, index) => ({ section, side, index, idSHA256: hash('sha256', id) })
  for (const [index, row] of actual.entries()) {
    const report = (reason, detail = {}, code = 2) => {
      const list = reason === 'review-needed' ? findings.reviewNeeded : code === 0 ? supplementaryEvidence : errors
      list.push({ ...at(row.id, 'actual', index), reason, ...detail, code })
    }
    if (seen.has(row.id)) report('duplicate')
    else if (!needed.has(row.id)) report('unexpected')
    else check(needed.get(row.id), row, report)
    seen.add(row.id)
  }
  for (const [i, row] of expected.entries()) {
    if (!seen.has(row.id)) errors.push({ ...at(row.id, 'expected', i), reason: 'missing' })
  }
  return true
}

function checkIdentity(want, got, field, report, location = {}) {
  const id = field + 'Id'
  if (!has(want, id) && !has(got, id)) return
  if (!text(want[id]) || !text(got[id])) report('unconfirmed-' + id, location, 3)
  else if (canonical(want[id]) !== canonical(got[id])) report('wrong-' + id, location)
}

function checkVersion(want, got, report, location) {
  const source = canonical(got.actual_current_version_source)
  const expectedSource = canonical(want.actual_current_version_source)
  const alternative = want.equivalences?.find(a => canonical(a.actual_current_version_source) === (source ?? null))
  const digest = want.fixed_sha256 ?? alternative?.fixed_sha256
  // 缺独立摘要不能验证单侧新增的摘要。绝不以等义说明覆盖明示的不同摘要。
  if (got.fixed_sha256 !== undefined && !digest) report('unconfirmed-fixed_sha256', location, 3)
  else if (digest !== got.fixed_sha256 && !(alternative && source && got.fixed_sha256 === undefined)) {
    report('wrong-fixed_sha256', location)
  }
  if (source !== expectedSource && !alternative) {
    if (expectedSource === undefined) report('unconfirmed-version-source', location, 3)
    else report('wrong-actual_current_version_source', location)
  }
}

function checkRule(want, row, report) {
  if (has(row, 'norms') || has(row, 'current_norm_refs')) report('parallel-current-basis')
  if (!Array.isArray(row.rule_basis)) return report('invalid-rule-basis')
  const required = new Map(want.rule_basis.map((ref, i) => [key(ref), i]))
  const extra = new Map((want.supplementaryEvidence ?? []).map(ref => [key(ref), ref]))
  const seen = new Set()
  const pending = []
  for (const [i, ref] of row.rule_basis.entries()) {
    const at = { actualRef: i }
    if (!validRef(ref) || !validPrior(ref)) {
      report('invalid-basis', at)
      continue
    }
    const k = key(ref)
    if (seen.has(k)) report('duplicate-basis', at)
    seen.add(k)
    const expectedRef = required.get(k)
    const match = expectedRef === undefined ? extra.get(k) : want.rule_basis[expectedRef]
    if (!match) {
      pending.push(i)
      continue
    }
    const location = { ...at, expectedRef }
    if (expectedRef === undefined) report('supplementary-basis', at, 0)
    checkIdentity(match, ref, 'purpose', report, location)
    checkVersion(match, ref, report, location)
  }
  // 先核必要覆盖。只有同目标缺必要类型时才可确定类型不符，不按位置推断替换。
  const missingTargets = new Set()
  for (const [k, i] of required) {
    if (seen.has(k)) continue
    missingTargets.add(canonical(want.rule_basis[i].reference))
    report('missing-basis', { expectedRef: i })
  }
  for (const actualRef of pending) {
    if (missingTargets.has(canonical(row.rule_basis[actualRef].reference))) report('wrong-type', { actualRef })
    else report('review-needed', { actualRef }, 3)
  }
}

function checkInstance(want, row, report) {
  if (canonical(want.primary) !== canonical(row.primary)) report('wrong-primary')
  checkIdentity(want, row, 'responsibility', report)
  const links = row.links.map(canonical)
  const required = want.links.map(canonical)
  const extra = new Set((want.supplementaryEvidence ?? []).map(a => canonical(a.link)))
  if (!unique(links)) report('duplicate-link')
  required.forEach((link, i) => { if (!links.includes(link)) report('missing-link', { expectedLink: i }) })
  links.forEach((link, i) => {
    if (required.includes(link)) return
    if (extra.has(link)) report('supplementary-link', { actualLink: i }, 0)
    else report('review-needed', { actualLink: i }, 3)
  })
}

export function compare(expected, actual) {
  if (![expected, actual].every(s => s?.complete === true && !partial(s) && !unconfirmed(s) && text(s.scope)) ||
      !text(expected.basis) || !text(expected.target) || selfProof(expected.basis, actual.source) ||
      ['basis', 'target', 'authority', 'sources', 'rules', 'instanceBasis', 'equivalences', 'supplementaryEvidence'].some(k => Object.hasOwn(actual, k)) ||
      ['source', 'before', 'after', 'document', 'equivalences', 'supplementaryEvidence'].some(k => Object.hasOwn(expected, k)) ||
      expected.scope !== actual.scope || expected.target !== actual.source) return unknown('unproven-scope-or-version')
  if (!text(expected.authority) || actual.before !== actual.after || actual.before !== expected.authority) {
    return unknown('authority-unconfirmed-or-changed')
  }
  const controls = Object.hasOwn(expected, 'rules')
  const instances = Object.hasOwn(expected, 'instances')
  if ((!controls && !instances) || controls !== Object.hasOwn(actual, 'document') ||
      controls !== Object.hasOwn(expected, 'sources') || instances !== Object.hasOwn(actual, 'instances')) {
    return unknown('missing-comparison-input')
  }

  const errors = []
  const findings = { errors, supplementaryEvidence: [], reviewNeeded: [] }
  if (controls) {
    const doc = actual.document
    if (partial(expected.sources) || unconfirmed(expected.sources) || !validRoutes(expected.sources) ||
        !Array.isArray(expected.rules) || !expected.rules.length ||
        !expected.rules.every(r => text(r?.id) && !partial(r) && !unconfirmed(r) && validExpectedRule(r, actual.source)) ||
        !unique(expected.rules.map(r => r.id)) || doc == null || partial(doc) || unconfirmed(doc) || mixed(doc) ||
        partial(doc.sources) || unconfirmed(doc.sources) ||
        (Array.isArray(doc.rules) && doc.rules.some(r => partial(r) || unconfirmed(r) || mixed(r) ||
          (Array.isArray(r?.rule_basis) && r.rule_basis.some(ref => partial(ref) || unconfirmed(ref) || mixed(ref)))))) return unknown('incomplete-controls')
    if (doc.schema_version !== '2.0' || !['draft', 'stable'].includes(doc.status)) errors.push({ reason: 'wrong-schema-or-status' })
    for (const route of routes) {
      if (canonical(doc.sources?.[route]) !== canonical(expected.sources[route])) errors.push({ route, reason: 'wrong-route' })
    }
    if (!compareRows('rules', expected.rules, doc.rules, findings, checkRule)) errors.push({ reason: 'invalid-rules-or-id' })
  }
  if (instances) {
    if (!text(expected.instanceBasis) || selfProof(expected.instanceBasis, actual.source) ||
        ![expected, actual].every(s => Array.isArray(s.instances) && s.instances.every(r => r && !unconfirmed(r) && validInstance(r))) ||
        actual.instances.some(mixed) || !expected.instances.every(r => validExpectedInstance(r, actual.source)) ||
        !compareRows('instances', expected.instances, actual.instances, findings, checkInstance)) {
      return unknown('unproven-instance-coverage-or-identity')
    }
  }
  // 输入未证优先。未预列的补充关系待专业判断，不能覆盖已证实差。
  const code = errors.some(e => e.code === 3) ? 3 : errors.length ? 2 : findings.reviewNeeded.length ? 3 : 0
  return result(code, errors, findings.supplementaryEvidence, findings.reviewNeeded)
}

function read(path) {
  if (/^[\\/]{2}/.test(path)) throw new Error('local files only')
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path)))
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  let receipt = unknown('two-readable-local-inputs-required')
  try {
    if (args.length === 2 && args[0] !== args[1]) receipt = compare(read(args[0]), read(args[1]))
  } catch {
    // 读取或解析失败不得误报业务差异或输出私域数据。
  }
  console.log(JSON.stringify(receipt))
  process.exitCode = receipt.code
}
