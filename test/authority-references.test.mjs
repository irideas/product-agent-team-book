import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { compare } from '../scripts/authority-references.mjs'

// 隔离样本。两个快照的预期与实读在此共用构造器，只用来验证机械分类。
function fixture() {
  const reference = (type, reference, purpose) => ({
    type, reference, purpose, prior_field: null, prior_position: null, prior_reference: null
  })
  const skill = 'Current Skill/tool'
  const earlier = ['entry', 'planning', 'maintenance', 'admission', 'structure', 'regression']
  const refs = [
    ...earlier.map(s => reference(skill, 'https://example.org/release-a/' + s, s)),
    reference(skill, 'https://example.org/release-b/execution#delivery', 'handoff'),
    reference('Current Authority Route', 'page_current', 'adoption'),
    reference('Current Norm', 'page_management#events', 'records'),
    reference('Specific Decision', 'page_decisions#approved', 'authority'),
    reference('Historical Practice', 'page_archived', 'background'),
    reference('Case/Event Evidence', 'page_old#event', 'case')
  ]
  Object.assign(refs[2], { prior_field: 'norms', prior_position: 1, prior_reference: 'page_retired' })
  refs[6].fixed_sha256 = 'f'.repeat(64)
  refs[8].actual_current_version_source = 'page_current#records'
  refs[9].purposeId = 'authority'
  const document = {
    schema_version: '2.0', status: 'draft',
    sources: { current_authoritative_rules: 'page_current', current_development_practice_experience: 'page_practice',
      current_error_tracking_index: 'page_instances' },
    rules: [{ id: 'control-one', rule_basis: refs }],
    formation_observation: { source_field_values: { current_authoritative_rules: 'page_retired' } },
    prior_version_observations: [{ current_norm_refs: ['page_retired'] }],
    event_references: [{ current: 'page_old' }]
  }
  const instances = [
    { id: 'first', primary: 'page/block/thread-a', responsibility: 'coordinator', responsibilityId: 'coordination',
      links: ['work', 'observation-a', 'observation-b'] },
    { id: 'second', primary: 'page/block/thread-b', responsibility: 'owner',
      links: ['work', 'observation-c', 'remaining-obligation'] }
  ]
  const expected = {
    scope: 'declared', target: 'edition', complete: true, basis: 'independent-review',
    instanceBasis: 'original-observations-and-decisions', authority: 'revision-set',
    rules: structuredClone(document.rules), sources: structuredClone(document.sources), instances: structuredClone(instances)
  }
  const actual = { scope: 'declared', complete: true, document, instances, source: 'edition',
    before: 'revision-set', after: 'revision-set' }
  return { expected, actual, doc: document, refs, rows: instances }
}

function check({ expected, actual }, code, reason) {
  const receipt = compare(expected, actual)
  assert.equal(receipt.businessPermission, false)
  assert.equal(receipt.professionalSemantics, 'not-evaluated')
  assert.equal(receipt.mechanical, ({ 0: 'matched', 2: 'different', 3: 'unconfirmed' })[code])
  assert.equal(receipt.code, code, JSON.stringify(receipt))
  if (reason) assert.ok(receipt.errors.some(e => e.reason === reason), JSON.stringify(receipt))
  if (code === 0) assert.deepEqual(receipt.errors, [])
  return receipt
}

test('六项沿用、单项技能替代、合法历史，同块两线程、同工项多实例及多观察均可取', () => {
  const f = fixture()
  f.rows.reverse()
  f.refs.reverse()
  f.rows[1].links.reverse()
  check(f, 0)
})

test('仅核已声明的相依控制，不因无关实例缺席而拦截', () => {
  const f = fixture()
  delete f.expected.instances
  delete f.expected.instanceBasis
  delete f.actual.instances
  check(f, 0)
})

for (const [name, change, reason, missingRef] of [
  ['旧采用冒当前', f => { f.doc.sources.current_authoritative_rules = 'page_retired' }, 'wrong-route'],
  ['经验与实例路由调换', f => { f.doc.sources.current_development_practice_experience = 'page_instances' }, 'wrong-route'],
  ['漏实例路由', f => { delete f.doc.sources.current_error_tracking_index }, 'wrong-route'],
  ['旧维护技能', f => { f.refs[2].reference = 'https://example.org/old/maintenance' }, 'missing-basis', 2],
  ['仍用上一版接续技能', f => { f.refs[6].reference = 'https://example.org/release-a/execution#delivery' }, 'missing-basis', 6],
  ['历史规范冒现权', f => { f.refs[8].reference = 'page_historical' }, 'missing-basis', 8],
  ['历史证被当决定', f => { f.refs[10].type = 'Specific Decision' }, 'wrong-type'],
  ['同一提交错节', f => { f.refs[6].reference = 'https://example.org/release-b/execution#intake' }, 'missing-basis', 6],
  ['指向旧版来源', f => { f.refs[8].actual_current_version_source = 'page_old' }, 'wrong-actual_current_version_source'],
  ['摘要格式合法但错版', f => { f.refs[6].fixed_sha256 = 'a'.repeat(64) }, 'wrong-fixed_sha256'],
  ['权威用途身份不符', f => { f.refs[9].purposeId = 'deployment' }, 'wrong-purposeId'],
  ['漏必要引用', f => f.refs.splice(1, 1), 'missing-basis'],
  ['等数重复替换', f => { f.refs[1] = f.refs[2] }, 'duplicate-basis'],
  ['漏整个控制', f => { f.doc.rules = [] }, 'missing'],
  ['实读另有控制', f => f.doc.rules.push({ id: 'extra', rule_basis: [] }), 'unexpected'],
  ['重复控制', f => f.doc.rules.push(f.doc.rules[0]), 'duplicate'],
  ['同块两线程被合并', f => { f.rows[1].id = f.rows[0].id }, 'duplicate'],
  ['部分解除仍须保留实例', f => f.rows.splice(1, 1), 'missing'],
  ['部分解除丢失余责关联', f => f.rows[1].links.pop(), 'missing-link'],
  ['遗漏仍未解除的主源', f => f.rows.shift(), 'missing'],
  ['同实例另立主源', f => f.rows.push({ ...f.rows[0], primary: 'other' }), 'duplicate'],
  ['同块错误线程', f => { f.rows[0].primary = f.rows[1].primary }, 'wrong-primary'],
  ['待接管协调取路错误', f => { f.rows[0].responsibilityId = 'other' }, 'wrong-responsibilityId'],
  ['重复观察关系', f => f.rows[1].links.push('work'), 'duplicate-link']
]) {
  test('2 / ' + name, () => {
    const f = fixture()
    change(f)
    const receipt = check(f, 2, reason)
    if (missingRef !== undefined) assert.ok(receipt.errors.some(e => e.expectedRef === missingRef))
    assert.ok(receipt.errors.every(e => e.route || (e.idSHA256.length === 64 && Number.isInteger(e.index))))
  })
}

test('2 / 完整受检件结构错误、旧数组并存或前身三字段不成组', () => {
  for (const change of [
    f => { delete f.doc.rules },
    f => { delete f.doc.rules[0].rule_basis },
    f => { delete f.doc.rules[0].id },
    f => { f.doc.schema_version = '1.0' },
    f => { f.doc.status = 'adopted' },
    f => { f.doc.rules[0].norms = [] },
    f => { f.doc.rules[0].current_norm_refs = [] },
    f => { f.refs[0] = null },
    f => { f.refs[0].type = 'Other' },
    f => { f.refs[0].reference = 'not-a-pointer' },
    f => { f.refs[0].purpose = ' ' },
    f => { f.refs[2].prior_position = 0 },
    f => { f.refs[2].prior_field = 'other' },
    f => { delete f.refs[0].prior_position },
    f => { f.refs[2].prior_reference = null },
    f => { f.refs[6].fixed_sha256 = 'F'.repeat(64) }
  ]) {
    const f = fixture()
    change(f)
    check(f, 2)
  }
})

test('仅核实例时可独立取用，固定版与草稿均不授许可', () => {
  const f = fixture()
  f.doc.status = 'stable'
  check(f, 0)
  delete f.expected.rules
  delete f.expected.sources
  delete f.actual.document
  check(f, 0)
})

test('3 / 实读顶层不能兼作独立预期，即使前后观察一致', () => {
  for (const field of ['authority', 'basis', 'target', 'sources', 'rules', 'instanceBasis']) {
    const f = fixture()
    f.actual[field] = field === 'authority' ? 'conflicting-revision' : f.expected[field]
    check(f, 3)
  }
})

test('3 / 预期顶层不能混入另一实读版本、观察或受检文档', () => {
  for (const field of ['source', 'before', 'after', 'document']) {
    const f = fixture()
    f.expected[field] = field === 'document' ? f.doc : 'other-revision'
    check(f, 3)
  }
})

test('3 / 独立预期同一规则不可并列旧当前数组，历史观察仍可保原字', () => {
  for (const field of ['norms', 'current_norm_refs']) {
    const f = fixture()
    f.expected.rules[0][field] = ['page_retired']
    check(f, 3)
    delete f.expected.rules[0][field]
    check(f, 0)
  }
})

test('3 / 未证身份、独立范围、实读、前后漂移或截断优先于实差', () => {
  for (const change of [
    f => { f.actual = null },
    f => { f.expected = null },
    f => { f.actual.scope = 'other' },
    f => { f.expected.authority = 'stale' },
    f => { f.actual.after = 'new' },
    f => { delete f.actual.before },
    f => { delete f.actual.source },
    f => { f.expected.basis = f.actual.source },
    f => { delete f.expected.instanceBasis },
    f => { f.expected.instanceBasis = f.actual.source },
    f => { f.expected.rules[0].rule_basis.push(f.expected.rules[0].rule_basis[0]) },
    f => { f.actual.complete = false },
    f => { f.actual.truncated = true },
    f => { f.refs[1].truncated = true },
    f => { delete f.expected.rules[0].rule_basis[1].reference },
    f => { f.doc.truncated = true },
    f => { f.actual.source = 'other-revision' },
    f => { delete f.actual.document },
    f => { delete f.actual.instances },
    f => { f.rows[0].id = '' },
    f => { f.rows[0].responsibility = null },
    f => { f.rows[1].primary = null }
  ]) {
    const f = fixture()
    f.refs.pop()
    change(f)
    check(f, 3)
  }
})

test('同页同锚和同版本的两种 Pages 写法等价，不能改锚、版本、主机或原句', () => {
  const f = fixture()
  f.doc.sources.current_authoritative_rules = 'https://chatgpt.com/space/page_current'
  f.refs[8].reference = 'https://chatgpt.com/space/page_management#events'
  f.refs[8].actual_current_version_source = 'https://chatgpt.com/space/page_current#records'
  f.expected.instances[0].primary = 'page_sample#thread-a'
  f.rows[0].primary = 'https://chatgpt.com/space/page_sample#thread-a'
  const original = structuredClone(f)
  check(f, 0)
  assert.deepEqual(f, original)
  for (const bad of ['page_management#other', 'page_management?v=2#events',
    'https://example.org/space/page_management#events', 'page_management']) {
    f.refs[8].reference = bad
    assert.equal(check(f, 2, 'missing-basis').errors[0].expectedRef, 8)
  }
})

test('GitHub 固定提交、路径和行段各自精确，不能用相同摘要替代', () => {
  const f = fixture()
  const url = 'https://github.com/example/book/blob/' + 'a'.repeat(40) + '/doc.md#L3-L7'
  f.expected.rules[0].rule_basis[6].reference = url
  f.refs[6].reference = url
  check(f, 0)
  for (const bad of [url.replace('aaa', 'aba'), url.replace('doc', 'Doc'), url.replace('L7', 'L8')]) {
    f.refs[6].reference = bad
    assert.equal(check(f, 2, 'missing-basis').errors[0].expectedRef, 6)
  }
})

test('仅自然措辞变化可机械匹配，语义未评价，原句仍必填', () => {
  const f = fixture()
  f.refs[9].purpose = '说明决定适用的范围'
  f.rows[0].responsibility = '由当前协调者安排接管'
  check(f, 0)
  f.rows[0].responsibility = ' '
  check(f, 3)
})

test('同物版本等义只对该规则的一条引用有效，不能覆盖错摘要或改主目标', () => {
  const f = fixture()
  const expected = f.expected.rules[0].rule_basis[8]
  const digest = 'b'.repeat(64)
  expected.fixed_sha256 = digest
  f.refs[8].fixed_sha256 = digest
  f.refs[8].actual_current_version_source = 'page_adoption#version'
  check(f, 2, 'wrong-actual_current_version_source')
  expected.equivalences = [{ actual_current_version_source: 'page_adoption#version',
    fixed_sha256: digest, evidence: 'page_review#version-scope' }]
  check(f, 0)
  delete f.refs[8].fixed_sha256
  check(f, 0)
  f.refs[8].fixed_sha256 = 'd'.repeat(64)
  check(f, 2, 'wrong-fixed_sha256')
  f.refs[8].fixed_sha256 = digest
  f.refs[8].reference = 'page_wrong#events'
  assert.equal(check(f, 2, 'missing-basis').errors[0].expectedRef, 8)
  f.refs[8].reference = expected.reference
  f.expected.rules.push({ id: 'another', rule_basis: [{ ...expected, equivalences: [] }] })
  f.doc.rules.push({ id: 'another', rule_basis: [f.refs[8]] })
  check(f, 2, 'wrong-actual_current_version_source')
  delete expected.equivalences[0].evidence
  check(f, 3)
})

test('直接摘要取代采用取路须有该引用的独立固定证据', () => {
  const f = fixture()
  const expected = f.expected.rules[0].rule_basis[8]
  delete f.refs[8].actual_current_version_source
  f.refs[8].fixed_sha256 = 'c'.repeat(64)
  check(f, 3)
  expected.equivalences = [{ actual_current_version_source: null, fixed_sha256: 'c'.repeat(64),
    evidence: 'page_review#same-fixed-object' }]
  check(f, 0)
  delete f.refs[8].fixed_sha256
  check(f, 2, 'wrong-fixed_sha256')
})

test('独立列明的补充证据单列，不能替代规划技能、状态变化依据或实例余责', () => {
  const f = fixture()
  const extra = { ...f.refs[11], reference: 'page_additional#observation' }
  f.expected.rules[0].supplementaryEvidence = [{ ...extra, evidence: 'page_review#case' }]
  f.expected.instances[1].supplementaryEvidence = [{ link: 'another-observation', evidence: 'page_review#observation' }]
  check(f, 0)
  f.refs.push(extra)
  f.rows[1].links.push('another-observation')
  const receipt = check(f, 0)
  assert.deepEqual(receipt.supplementaryEvidence.map(x => x.reason), ['supplementary-basis', 'supplementary-link'])
  for (const i of [1, 8]) {
    const required = f.refs.splice(i, 1)[0]
    check(f, 2, 'missing-basis')
    f.refs.splice(i, 0, required)
  }
  f.rows[1].links.splice(2, 1)
  check(f, 2, 'missing-link')
  delete f.expected.rules[0].supplementaryEvidence[0].evidence
  check(f, 3)
})

test('必要用途、权限或责任未证与缺少稳定身份对端均不报匹配', () => {
  for (const change of [
    f => { f.actual.authorityConfirmed = false },
    f => { f.expected.rules[0].rule_basis[0].purposeConfirmed = false },
    f => { f.refs[0].purposeConfirmed = false },
    f => { f.rows[1].responsibilityConfirmed = false },
    f => { delete f.rows[0].responsibilityId },
    f => { delete f.expected.rules[0].rule_basis[9].purposeId },
    f => { f.refs[1].fixed_sha256 = 'e'.repeat(64) },
    f => { f.refs[1].actual_current_version_source = 'page_other' }
  ]) {
    const f = fixture()
    change(f)
    check(f, 3)
  }
})

test('受检侧不能提供等义或补证许可，同一关系不能有矛盾的独立摘要', () => {
  for (const change of [
    f => { f.refs[1].equivalences = [] },
    f => { f.doc.rules[0].supplementaryEvidence = [] },
    f => { f.rows[0].supplementaryEvidence = [] },
    f => {
      f.expected.rules[0].rule_basis[8].equivalences = ['a', 'b'].map(version => ({
        actual_current_version_source: 'page_record#' + version,
        fixed_sha256: version.repeat(64), evidence: 'page_review#fixed'
      }))
    },
    f => {
      f.expected.rules[0].supplementaryEvidence = [
        { ...f.refs[7], reference: 'page_other', evidence: 'page_review#other' }
      ]
    }
  ]) {
    const f = fixture()
    change(f)
    check(f, 3)
  }
})

test('只报位置和身份摘要，不输出源文、控制名或私有路径', () => {
  const f = fixture()
  f.refs[3].reference = 'page_sensitive'
  f.doc.rules[0].id = 'sensitive'
  assert.doesNotMatch(JSON.stringify(check(f, 2)), /sensitive|control-one/)
  const path = fileURLToPath(new URL('../scripts/authority-references.mjs', import.meta.url))
  const child = spawnSync(process.execPath, [path, 'sensitive-missing', 'other-missing'], { encoding: 'utf8' })
  assert.equal(child.status, 3)
  assert.equal(child.stderr, '')
  assert.equal(JSON.parse(child.stdout).businessPermission, false)
  assert.doesNotMatch(child.stdout, /sensitive/)
})

for (const [name, setProof] of [
  ['basis', (f, p) => { f.expected.basis = p }],
  ['instanceBasis', (f, p) => { f.expected.instanceBasis = p }],
  ['equivalences', (f, evidence) => {
    f.expected.rules[0].rule_basis[6].equivalences = [{
      actual_current_version_source: 'page_record#version', fixed_sha256: 'f'.repeat(64), evidence
    }]
    f.refs[6].actual_current_version_source = 'page_record#version'
  }],
  ['规则补证', (f, evidence) => {
    const ref = { ...f.refs[11], reference: 'page_history#original' }
    f.expected.rules[0].supplementaryEvidence = [{ ...ref, evidence }]
    f.refs.push(ref)
  }],
  ['实例补证', (f, evidence) => {
    f.expected.instances[1].supplementaryEvidence = [{ link: 'another-observation', evidence }]
    f.rows[1].links.push('another-observation')
  }]
]) {
  test('拒绝同一固定对象自证，保同页不同锚和历史原证 / ' + name, () => {
    const native = 'page_sample#target'
    const url = 'https://chatgpt.com/space/' + native
    for (const [source, proof, code] of [
      [native, url, 3], [url, native, 3], [url, url, 3],
      [native, 'https://chatgpt.com/space/page_sample#review', 0],
      [url, 'page_history#target', 0]
    ]) {
      const f = fixture()
      f.expected.target = f.actual.source = source
      setProof(f, proof)
      check(f, code)
    }
  })
}

for (const i of [8, 7]) {
  test('未预列引用 / 必要关系完整，额外' + (i === 8 ? '规范' : '权威入口') + '单列待判', () => {
    const f = fixture()
    f.refs.unshift({ ...f.refs[i], reference: 'page_extra#unlisted' })
    const receipt = check(f, 3)
    assert.deepEqual(receipt.errors, [])
    assert.deepEqual(receipt.supplementaryEvidence, [])
    assert.deepEqual(receipt.reviewNeeded.map(e => [e.reason, e.actualRef, e.code]), [['review-needed', 0, 3]])
    assert.doesNotMatch(JSON.stringify(receipt), /unlisted|control-one/)
  })
}

test('未预列引用 / 漏必要关联与错摘要仍报实差，保留待判位置', () => {
  const f = fixture()
  f.refs.push({ ...f.refs[7], reference: 'page_extra#route' })
  f.refs.splice(1, 1)
  const receipt = check(f, 2, 'missing-basis')
  assert.deepEqual(receipt.errors.map(e => e.expectedRef), [1])
  assert.deepEqual(receipt.reviewNeeded.map(e => e.actualRef), [11])
  f.refs.splice(1, 0, f.expected.rules[0].rule_basis[1])
  f.refs[6].fixed_sha256 = 'a'.repeat(64)
  assert.equal(check(f, 2, 'wrong-fixed_sha256').reviewNeeded.length, 1)
})

test('未预列引用 / 同目标另一类型不能替代必需类型，也不误拒仍在的原类型', () => {
  const f = fixture()
  f.refs.unshift({ ...f.refs[10], type: 'Specific Decision' })
  assert.equal(check(f, 3).reviewNeeded.length, 1)
  f.refs.splice(11, 1)
  check(f, 2, 'wrong-type')
})

test('未预列引用 / 混合、自证、截断、漂移仍优先于漏项和待判', () => {
  for (const change of [
    f => { f.actual.authority = f.expected.authority },
    f => { f.expected.basis = f.actual.source },
    f => { f.actual.truncated = true },
    f => { f.actual.after = 'other' }
  ]) {
    const f = fixture()
    f.refs[1].reference = 'page_extra#other'
    change(f)
    check(f, 3)
  }
})

for (const [name, link] of [['历史原证', 'page_history#event'], ['现行取路', 'page_current#route']]) {
  test('实例附加关联 / ' + name + '未预列时单列待判，独立确认后归补证', () => {
    const f = fixture()
    assert.deepEqual(check(f, 0).reviewNeeded, [])
    f.rows[1].links.push(link)
    const receipt = check(f, 3)
    assert.deepEqual(receipt.errors, [])
    assert.deepEqual(receipt.supplementaryEvidence, [])
    assert.deepEqual(receipt.reviewNeeded.map(e => [e.section, e.index, e.actualLink, e.reason, e.code]),
      [['instances', 1, 3, 'review-needed', 3]])
    assert.ok(!JSON.stringify(receipt).includes(link))
    f.expected.instances[1].supplementaryEvidence = [{ link, evidence: 'page_review#scope' }]
    const approved = check(f, 0)
    assert.deepEqual(approved.reviewNeeded, [])
    assert.deepEqual(approved.supplementaryEvidence.map(e => e.reason), ['supplementary-link'])
  })
}

test('实例附加关联 / 规则与实例同时待判，各自保实读位置', () => {
  const f = fixture()
  f.refs.unshift({ ...f.refs[7], reference: 'page_other#route' })
  f.rows[0].links.push('page_history#event')
  const receipt = check(f, 3)
  assert.deepEqual(receipt.errors, [])
  assert.deepEqual(receipt.reviewNeeded.map(e => [e.section, e.actualRef, e.actualLink, e.reason]), [
    ['rules', 0, undefined, 'review-needed'], ['instances', undefined, 3, 'review-needed']
  ])
})

test('实例附加关联 / 待判不能抵消漏项、错主源、重复或余责丢失', () => {
  for (const [change, reason] of [
    [row => row.links.shift(), 'missing-link'],
    [row => { row.primary = 'page/block/thread-a' }, 'wrong-primary'],
    [row => row.links.push('work'), 'duplicate-link'],
    [row => row.links.pop(), 'missing-link']
  ]) {
    const f = fixture()
    const row = f.rows[1]
    change(row)
    row.links.push('page_extra#observation')
    const receipt = check(f, 2, reason)
    assert.deepEqual(receipt.errors.map(e => e.reason), [reason])
    assert.deepEqual(receipt.reviewNeeded.map(e => e.actualLink), [row.links.length - 1])
  }
})

test('实例附加关联 / 混合、自证、截断及漂移优先于已证漏项', () => {
  for (const change of [
    f => { f.actual.authority = f.expected.authority },
    f => { f.expected.instanceBasis = f.actual.source },
    f => { f.actual.truncated = true },
    f => { f.actual.after = 'changed' }
  ]) {
    const f = fixture()
    f.rows[1].links[2] = 'page_extra#observation'
    change(f)
    const receipt = check(f, 3)
    assert.deepEqual(receipt.reviewNeeded, [])
    assert.ok(receipt.errors.length > 0)
  }
})
