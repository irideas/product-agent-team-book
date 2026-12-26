import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { hash } from 'node:crypto'
import { posix } from 'node:path'
import config from '../src/book/.vitepress/config.mts'
import { expected, signOffSources } from './selection.mjs'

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
  for (const name of ['checks', 'changes']) {
    assert.throws(() => check([...root, name], scripts), assert.AssertionError)
  }
  for (const change of [
    { test: 'node --test' },
    { test: scripts.test + ' test/site.test.mjs' },
    { check: 'npm test && npm run build' },
    { check: 'npm test && npm run test:site && npm run build' },
    { 'test:site': 'node --test test/frozen.test.mjs' }
  ]) assert.throws(() => check(root, { ...scripts, ...change }), assert.AssertionError)
})

function selected(items) {
  return items.flatMap(({ link, items }) => [
    ...(link ? [link.replace(/^\//, '').replace(/(^|\/)$/, '$1index') + '.md'] : []),
    ...selected(items ?? [])
  ])
}

test('选稿符合独立交验依据，源和导航一起丢失仍会报错', () => {
  const approved = expected.map(page => page.source)
  const check = (sources, links) => {
    assert.deepEqual(links, approved)
    assert.deepEqual(sources.sort(), [...approved].sort())
  }
  const current = readdirSync('src/book', { recursive: true })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => !path.startsWith('.vitepress/') && path.endsWith('.md') && !config.srcExclude.includes(path))
  const links = selected([...config.themeConfig.sidebar, config.themeConfig.lookup])
  check(current, links)
  const missing = approved.at(-1)
  assert.throws(() => check(current.filter(path => path !== missing), links.slice(0, -1)), assert.AssertionError)
  for (const name of ['work', 'methods', 'behavior', 'formal', 'investment', 'solution', 'implementation', 'acceptance', 'service', 'operation']) {
    const omit = paths => paths.filter(path => path !== 'chapters/' + name + '.md')
    assert.throws(() => check(omit(current), omit(links)), assert.AssertionError)
  }
  assert.throws(() => check([...current, 'chapters/refs.md'], links), assert.AssertionError)
})

test('保留归档稿，逐篇核本轮新增稿、首页和章内用图', () => {
  const originals = records('manuscripts').map(item => item.id)
  assert.equal(originals.length, new Set(originals).size)
  const retained = [...originals, 'glossary', 'refs'].map(id => 'chapters/' + id + '.md')
  const files = ['index.md', ...['chapters', 'lookup'].flatMap(dir =>
    readdirSync('src/book/' + dir).filter(f => f.endsWith('.md')).map(f => dir + '/' + f))]
  assert.deepEqual(files.sort(), [...new Set([...retained, ...expected.map(page => page.source)])].sort())
  const images = new Set()
  for (const file of files) {
    const text = read('book/' + file)
    assert.match(text, /^# /, file)
    assert.doesNotMatch(text, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}|<script|<iframe|[A-Z]:\\Users\\/i, file)
    const selected = expected.find(page => page.source === file)
    const used = []
    for (const [, alt, ref] of text.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
      const image = posix.join(posix.dirname(file), ref)
      assert.match(image, /^chapters\/assets\/[^/]+\.(png|svg)$/, file)
      if (selected) assert.ok(alt.trim(), image)
      used.push(posix.basename(image))
      images.add(posix.basename(image))
    }
    if (selected) assert.deepEqual(used, selected.images ?? [], '当轮图稿不符 ' + file)
  }
  assert.deepEqual([...images].sort(), readdirSync('src/book/chapters/assets').filter(f => f !== 'sources').sort())
})

test('原稿中三处跨专业确认按各自所在节核实，出口决定另指', () => {
  for (const [file, sections] of Object.entries(signOffSources)) {
    const source = read('book/' + file)
    const check = text => {
      let section
      const actual = []
      for (const match of text.matchAll(/^#{2,6} .+\{#([^}]+)\}$|\[跨专业需求确认\]\(([^)]+)\)/gm)) {
        if (match[1]) section = match[1]
        else {
          assert.equal(match[2], '../lookup/results.md#aws-l199')
          actual.push(section)
        }
      }
      assert.deepEqual(actual, sections)
    }
    check(source)
    assert.throws(() => check(source.replace('aws-l199', 'aws-l200')), assert.AssertionError)
  }
})

test('中文正文严格使用 UTF-8，拒绝损坏的输入', () => {
  assert.throws(() => decode(Buffer.from([0xd6, 0xd0])), TypeError)
})

test('可维护图源与实际 SVG 成对且同修订', () => {
  const dir = 'book/chapters/assets/'
  for (const file of readdirSync('src/' + dir + 'sources')) {
    const digest = hash('sha256', read(dir + 'sources/' + file))
    const svg = read(dir + file.replace(/\.mmd$/, '.svg'))
    assert.ok(svg.includes('sha256:' + digest), file)
    assert.doesNotMatch(svg, /<script|\bon\w+=|(?:href|src)="(?:https?:|file:)/i, file)
  }
})

const owners = records('primary-owners')
const cards = read('references/results.md')
const byLine = new Map(owners.rows.map(row => [row[7], row]))

function checkCards(text) {
  const seen = new Set()
  let phase, role
  for (const m of text.matchAll(/^## (.+)$|^### (.+)$|<details class="result-card" id="aws-l(\d+)">([\s\S]*?)<\/details>/gm)) {
    if (m[1]) { phase = owners.phases.indexOf(m[1]) + 1; role = undefined; continue }
    if (m[2]) { role = m[2]; continue }
    const line = Number(m[3])
    assert.ok(byLine.has(line) && !seen.has(line), 'unknown or duplicate L' + line)
    seen.add(line)
    const [stage, kind, , owner, , , path] = byLine.get(line)
    assert.equal(stage, phase, 'phase L' + line)
    assert.equal(owner, role, 'role L' + line)
    assert.ok(m[4].includes(kind + ' · [') && m[4].includes('](' + owners.sourceBase + path + ')'), 'source L' + line)
  }
  assert.equal(seen.size, byLine.size)
}

test('按原行核阶段、类别、责任人及来源，包含共同签认的特殊情形', () => {
  assert.equal(byLine.size, 286)
  assert.equal(owners.rows.length, byLine.size)
  assert.equal(owners.rows.filter(r => r[1] === 'Outcome').length, 53)
  checkCards(cards)
  assert.equal(byLine.get(199)[3], 'All roles')
  assert.equal(byLine.get(402)[3], 'Developer')
})

test('同一张卡被重复、错配阶段、错配主责或替换原件时不能通过', () => {
  assert.throws(() => checkCards(cards.replace('aws-l119', 'aws-l120')), /duplicate|source|role/)
  assert.throws(() => checkCards(cards.replace('## Discover', '## Plan')), /phase/)
  assert.throws(() => checkCards(cards.replace('### Product Owner', '### Architect')), /role/)
  assert.throws(() => checkCards(cards.replace('opportunity-brief.md', 'other.md')), /source/)
})

test('实践与共同承担使用同一批真实卡，重复使用不增加卡数', () => {
  const practices = Object.values(records('practice-links'))
  const shared = records('shared-work')
  assert.equal(shared.revision, owners.revision)
  assert.deepEqual(Object.keys(shared.responsible).sort(), [...owners.roles].sort())
  const roles = Object.values(shared.responsible)
  for (const lines of [...practices, ...roles]) {
    assert.equal(new Set(lines).size, lines.length)
    for (const line of lines) assert.ok(byLine.has(line), 'L' + line)
  }
  assert.equal(practices.length, 30)
  assert.equal(practices.flat().length, 425)
  assert.equal(new Set(practices.flat()).size, byLine.size)
  assert.equal(roles.flat().length, 118)
})
