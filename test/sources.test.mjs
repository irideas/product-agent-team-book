import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { hash } from 'node:crypto'
import { posix } from 'node:path'
import createConfig from '../src/book/.vitepress/config.mts'
import { expected, auxiliary, signOffSources, stages } from './selection.mjs'

const config = createConfig({ command: 'serve', mode: 'development' })

const decode = bytes => new TextDecoder('utf-8', { fatal: true }).decode(bytes)
const read = path => decode(readFileSync('src/' + path))
const records = name => JSON.parse(read('references/' + name + '.json'))

test('根目录不恢复旧入口，三项前测与站点后测分处原生构建两侧', () => {
  const root = readdirSync('.')
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
  const check = (entries, commands) => {
    for (const name of ['checks', 'changes']) assert.ok(!entries.includes(name), `仓根仍有 ${name}`)
    assert.equal(commands.test, 'node --test --test-concurrency=1 test/admission.test.mjs test/sources.test.mjs test/frozen.test.mjs')
    assert.equal(commands.build, 'vitepress build src/book')
    assert.equal(commands['test:site'], 'node --test test/site.test.mjs')
    assert.equal(commands.check, 'npm test && npm run build && npm run test:site')
  }
  check(root, scripts)
})

function selected(items) {
  return items.flatMap(({ link, items }) => [
    ...(link ? [link.replace(/^\//, '').replace(/(^|\/)$/, '$1index') + '.md'] : []),
    ...selected(items ?? [])
  ])
}

test('当版实际源及导航均与独立路径范围一致，不允许隐藏正文冒清退', () => {
  const reading = expected.map(page => page.source)
  const approved = [...reading, ...auxiliary]
  assert.equal(new Set(approved).size, approved.length, '独立路径范围重复')
  const current = readdirSync('src/book', { recursive: true })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => !path.startsWith('.vitepress/') && path.endsWith('.md'))
  const unapproved = current.filter(path => !approved.includes(path))
  const missing = approved.filter(path => !current.includes(path))
  assert.deepEqual({ unapproved, missing }, { unapproved: [], missing: [] },
    '实际作者源仍有当版范围外的稿件或缺失，不因导航隐藏而通过')
  const links = selected([...config.themeConfig.sidebar, config.themeConfig.lookup])
  assert.deepEqual(links, reading, '真实导航/查阅缺少已核定路径或混入未采用路径')
  assert.ok(!(config.srcExclude ?? []).some(path => current.includes(path)),
    '禁止使用排除配置保留未处置阅读源')
})

test('实际正文可读，图资源正确消费且不存在无正文用途的阅读图', () => {
  const files = readdirSync('src/book', { recursive: true })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => !path.startsWith('.vitepress/') && path.endsWith('.md'))
  const assetNames = readdirSync('src/book/chapters/assets').filter(f => f !== 'sources')
  const images = new Set()
  for (const file of files) {
    const text = read('book/' + file)
    if (auxiliary.includes(file)) {
      assert.match(text, /^---\nsearch: false\nprev: false\nnext: false\n---\n\n<!-- @include: \.\.\/\.\.\/CHANGELOG\.md -->\n$/, file)
      continue
    }
    assert.match(text, /^# /, file)
    assert.doesNotMatch(text, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}|<script|<iframe|[A-Z]:\\Users\\/i, file)
    for (const [, alt, ref] of text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      const image = posix.join(posix.dirname(file), ref)
      assert.match(image, /^chapters\/assets\/[^/]+\.(png|svg)$/, file)
      assert.ok(alt.trim(), '缺实际图示说明 ' + image)
      assert.ok(assetNames.includes(posix.basename(image)), '实际图原件缺失 ' + image)
      images.add(posix.basename(image))
    }
  }
  assert.deepEqual([...images].sort(), assetNames.sort(),
    '实际作者图与正文消费不符；清楚处置旧图或正确去处方可通过')
})

test('实际已受专业来路指向同一确认对象，授权决定另指', () => {
  for (const [file, sections] of Object.entries(signOffSources)) {
    let section
    const actual = []
    for (const match of read('book/' + file).matchAll(/^#{2,6} .+\{#([^}]+)\}$|\[[^\]]+\]\(([^)]+#aws-l199)\)/gm)) {
      if (match[1]) section = match[1]
      else {
        assert.equal(match[2], '../lookup/results.md#aws-l199')
        actual.push(section)
      }
    }
    assert.deepEqual(actual, sections)
  }
})

test('有维护用途的图源配对实际 SVG，已有源摘要据真实字节判断', () => {
  const dir = 'book/chapters/assets/'
  for (const file of readdirSync('src/' + dir + 'sources')) {
    const source = read(dir + 'sources/' + file)
    const svg = read(dir + file.replace(/\.mmd$/, '.svg'))
    assert.ok(source.trim(), '空图源 ' + file)
    assert.match(svg, /<svg\b/, file)
    const declared = svg.match(/sha256:([a-f0-9]{64})/i)?.[1]
    if (declared) assert.equal(declared.toLowerCase(), hash('sha256', source), '真实声明的源摘要不符 ' + file)
    assert.doesNotMatch(svg, /<script|\bon\w+=|(?:href|src)="(?:https?:|file:)/i, file)
  }
})

const owners = records('primary-owners')
const shared = records('shared-work')
const practices = records('practice-links')
const cards = read('book/lookup/results.md')
const byLine = new Map(owners.rows.map(row => [row[7], row]))

test('唯一查阅实际成果与独立原典的阶段、类别、责任及身份逐项相符', () => {
  const seen = new Set()
  const sections = cards.split(/(?=^#{2,3} )/m)
  let phase
  for (const section of sections) {
    const heading = section.match(/^## (.+?) \{#([^}]+)\}/)
    if (heading) { phase = stages.find(stage => stage.id === heading[2]); continue }
    const card = section.match(/^### .+?（L(\d+)） \{#aws-l(\d+)\}\s*$/m)
    if (!card) continue
    const line = Number(card[1])
    assert.equal(card[2], card[1], '原行身份 L' + line)
    assert.ok(byLine.has(line) && !seen.has(line), '未知或重复原典 L' + line)
    seen.add(line)
    const [stage, kind, , owner, , , path] = byLine.get(line)
    assert.equal(stage, phase?.phase, '阶段 L' + line)
    const duty = section.trim().split(/\r?\n\r?\n/)[1]
    assert.ok(duty.includes('（' + kind + '）') && section.includes('](' + owners.sourceBase + path + ')'),
      '类别或原典 L' + line)
    if (owner === 'All roles') {
      // L199 不是独立岗位或十四人固定签认。
      assert.ok(duty.includes('All roles') && duty.includes('./roles.md#definition'), '共同确认原义 L' + line)
    } else {
      const assigned = [owner, ...owners.roles.filter(role => shared.responsible[role].includes(line))]
      const actual = [...duty.matchAll(/\]\(\.\/roles\.md#role-(\d+)\)/g)].map(m => Number(m[1]))
      assert.deepEqual(actual, assigned.map(role => owners.roles.indexOf(role) + 1), '实际卡片角色 L' + line)
    }
  }
  assert.equal(owners.rows.length, byLine.size, '独立原典数据身份重复')
  assert.deepEqual([...seen].sort((a,b) => a-b), [...byLine.keys()].sort((a,b) => a-b), '实际原典卡片范围不一致')
})

test('真实机器关系仅引用同一批原典，不维护第二套中文详卡', () => {
  const present = readdirSync('src/references')
  for (const retired of ['results.md', 'manuscripts.json', 'interpretation.json']) {
    assert.ok(!present.includes(retired), '已迁出的重复专业源仍存 ' + retired)
  }
  assert.equal(shared.revision, owners.revision)
  assert.deepEqual(Object.keys(shared.responsible).sort(), [...owners.roles].sort())
  for (const lines of [...Object.values(practices), ...Object.values(shared.responsible)]) {
    assert.equal(new Set(lines).size, lines.length, '关系重复')
    for (const line of lines) assert.ok(byLine.has(line), '关系错指 L' + line)
  }
})
