import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { hash } from 'node:crypto'

const decode = bytes => new TextDecoder('utf-8', { fatal: true }).decode(bytes)
const read = path => decode(readFileSync('src/' + path))
const records = name => JSON.parse(read('references/' + name + '.json'))

test('稿件身份按文件名核对，不依赖目录顺序或旧合编的字节摘要', () => {
  const originals = records('manuscripts').map(item => item.id)
  assert.equal(originals.length, new Set(originals).size)
  const files = readdirSync('src/book/chapters').filter(f => f.endsWith('.md'))
  assert.deepEqual(files.sort(), [...originals, 'glossary', 'refs'].map(id => id + '.md').sort())
  const images = new Set()
  for (const file of files) {
    const text = read('book/chapters/' + file)
    assert.match(text, /^# /, file)
    assert.doesNotMatch(text, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}|<script|<iframe|[A-Z]:\\Users\\/i, file)
    for (const [, name] of text.matchAll(/!\[[^\]]*\]\(assets\/([^)]+)\)/g)) images.add(name)
  }
  assert.deepEqual([...images].sort(), readdirSync('src/book/chapters/assets').filter(f => f !== 'sources').sort())
})

test('中文正文严格使用 UTF-8，拒绝损坏的输入', () => {
  assert.match(read('book/chapters/help.md'), /^# 个人智能体怎样协助/)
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
