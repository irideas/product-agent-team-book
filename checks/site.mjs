import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { expected, signOffSources } from './selection.mjs'

const root = 'src/book/.vitepress/dist/'
const files = readdirSync(root, { recursive: true }).map(s => s.replaceAll('\\', '/'))
const pages = new Map(files.filter(file => file.endsWith('.html'))
  .map(file => [file, readFileSync(root + file, 'utf8')]))
const routes = expected.map(page => page.source.replace(/\.md$/, '.html'))
const links = html => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)]
const origin = 'https://book.invalid'

const chapters = expected.filter(page => !page.source.startsWith('lookup/'))
const addresses = chapters.map(page => '/' + page.source.replace(/^index\.md$/, '').replace(/\.md$/, '.html'))
const resultPath = 'lookup/results.html'
const cards = new Map([
  ['aws-l175', '可测试的接受条件（L175）'],
  ['aws-l174', '获准采用的需求（L174）'],
  ['aws-l199', '跨专业需求确认（L199）'],
  ['aws-l200', '定义阶段出口决定（L200）']
])

function checkLookup(body, path, source) {
  const sections = body.split(/(?=<h[1-6]\b)/)
  const sources = []
  for (const section of sections) {
    const id = section.match(/^<h[1-6]\b[^>]*\sid="([^"]+)"/)?.[1]
    if (id?.startsWith('aws-l')) {
      assert.equal(path, resultPath, '成果不在唯一主稿')
      assert.ok(cards.has(id) && section.match(/^<h3\b[^>]*>([^<]+)/)?.[1].trim() === cards.get(id),
        '卡名与原行不符 ' + id)
      if (id === 'aws-l199') {
        const uses = links(section).map(([, href]) => new URL(href, origin + '/' + path))
          .filter(url => url.origin === origin && url.pathname.startsWith('/chapters/'))
        assert.deepEqual(uses.map(url => url.pathname + url.hash).sort(),
          ['/chapters/organization.html#role-signoff', '/chapters/requirements.html#design-entry', '/chapters/requirements.html#reservations'],
          '具名用例应指向相应专业判断')
      }
    }
    if (!signOffSources[source]) continue
    for (const [, href, label] of section.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>([^<]+)<\/a>/g)) {
      const url = new URL(href, origin + '/' + path)
      if (label !== '跨专业需求确认' && url.hash !== '#aws-l199') continue
      assert.equal(label, '跨专业需求确认')
      assert.equal(url.href, origin + '/lookup/results.html#aws-l199', '确认引证错指')
      sources.push(id)
    }
  }
  if (signOffSources[source]) assert.deepEqual(sources, signOffSources[source], '引证缺失、重复或不在原节')
}

function checkPages(output) {
  assert.deepEqual([...output.keys()].sort(), ['404.html', ...routes].sort(), '选稿范围不符')
  const headings = new Map()
  for (const [path, html] of output) {
    const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
    headings.set(path, new Set(anchors))
  }
  for (const [i, path] of routes.entries()) {
    const { title, excerpt, anchors, references = [], images = [] } = expected[i]
    const html = output.get(path)
    const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
    assert.ok(body?.match(/<h1\b[^>]*>([^<]+)/)?.[1].trim() === title && body.includes(excerpt), '错页或缺正文 ' + path)
    const ids = [...body.matchAll(/<h[1-6]\b[^>]*\sid="([^"]+)"/g)].map(m => m[1])
    assert.equal(new Set(ids).size, ids.length, '重复节锚 ' + path)
    for (const id of anchors) assert.ok(ids.includes(id), '缺节锚 ' + path + '#' + id)
    checkLookup(body, path, expected[i].source)
    const base = origin + '/' + path
    const citations = links(body).map(([, href]) => new URL(href, base).href)
    for (const ref of references) {
      assert.ok(citations.includes(new URL(ref, base).href), '缺正文引用 ' + path + ' → ' + ref)
    }
    const pictures = [...body.matchAll(/<img\b[^>]*\ssrc="([^"]+)"[^>]*>/g)]
    assert.equal(pictures.length, images.length, '缺图或多图 ' + path)
    for (const [position, [tag, src]] of pictures.entries()) {
      const asset = new URL(src, base)
      const name = decodeURIComponent(asset.pathname.slice(1))
      assert.ok(asset.origin === origin && files.includes(name), '图不可取 ' + src)
      assert.ok(tag.match(/\salt="([^"]*)"/)?.[1].trim(), '缺图示说明 ' + src)
      const original = readFileSync('src/book/chapters/assets/' + images[position])
      assert.ok(readFileSync(root + name).equals(original), '图稿与正文错配 ' + path)
    }
    const sidebar = html.match(/<nav [^>]*id="VPSidebarNav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
    assert.ok(sidebar, '缺书目 ' + path)
    const names = [...sidebar.matchAll(/<a\b[^>]*>[\s\S]*?<bdi\b[^>]*>([^<]+)<\/bdi>/g)].map(m => m[1])
    assert.deepEqual(names, chapters.map(page => page.label), '书目短名 ' + path)
    const entries = links(sidebar)
    assert.deepEqual(entries.map(m => m[1]), [...addresses, '/lookup/'], '全书次序或查阅入口 ' + path)
    assert.match(sidebar, /<a [^>]*href="\/lookup\/"[^>]*>查阅<\/a>/)
    const lookup = path.startsWith('lookup/')
    assert.deepEqual(entries.filter(m => m[0].includes('aria-current=')).map(m => m[1]),
      [lookup ? '/lookup/' : addresses[i]], '当前篇 ' + path)
    const pager = links(html).filter(([tag]) => tag.includes('pager-link')).map(m => m[1])
    assert.deepEqual(pager, lookup ? [] : [addresses[i - 1], addresses[i + 1]].filter(Boolean),
      '顺读不得混入查阅或虚假返回 ' + path)

    for (const [, href] of links(html)) {
      const url = new URL(href, base)
      if (url.origin !== origin) continue
      const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
      assert.ok(routes.includes(target), '非本轮页面 ' + href)
      if (url.hash) assert.ok(headings.get(target).has(decodeURIComponent(url.hash.slice(1))),
        '断锚 ' + path + ' → ' + href)
    }
  }
}

test('当轮独立页、完整书目、当前篇、文章与节链接逐一可取', () => checkPages(pages))

test('真实输出缺页、双删、混入旧稿、错页及断锚均可检出', () => {
  const path = 'lookup/index.html'
  const missing = new Map(pages)
  missing.delete(path)
  for (const [key, html] of missing) {
    missing.set(key, html.replaceAll('href="/lookup/"', ''))
  }
  assert.throws(() => checkPages(missing), /选稿范围/)
  assert.throws(() => checkPages(new Map(pages).set('chapters/refs.html', pages.get(path))), /选稿范围/)
  assert.throws(() => checkPages(new Map(pages).set(path, pages.get('index.html'))), /错页/)
  const noLink = pages.get('index.html').replace(/<main\b[\s\S]*?<\/main>/, body =>
    body.replace(/href="(?!#)[^"]+"/g, ''))
  assert.throws(() => checkPages(new Map(pages).set('index.html', noLink)), /缺正文引用/)
  const broken = pages.get(path).replace('class="header-anchor" href="#',
    'class="header-anchor" href="#invalid-section-')
  assert.throws(() => checkPages(new Map(pages).set(path, broken)), /断锚/)
})

test('同数错图、短名错置和指向存在但错误的节都拒收', () => {
  const home = pages.get('index.html')
  const other = pages.get('chapters/introduction.html').match(/<img [^>]*src="([^"]+)"/)[1]
  const swapped = home.replace(/(<img [^>]*src=")[^"]+/, '$1' + other)
  assert.throws(() => checkPages(new Map(pages).set('index.html', swapped)), /图稿与正文错配/)
  const mislabeled = home.replace('>起读</bdi>', '>托付</bdi>')
  assert.throws(() => checkPages(new Map(pages).set('index.html', mislabeled)), /书目短名/)
  const path = 'chapters/delegation.html'
  const misleading = pages.get(path).replace('introduction.html#continuity', 'introduction.html#intro-next')
  assert.throws(() => checkPages(new Map(pages).set(path, misleading)), /缺正文引用/)
})

test('同名同址引证少一处、错指相邻卡、重复卡、错用例和查阅回首页均拒收', () => {
  const req = 'chapters/requirements.html'
  const change = (path, before, after, reason) => {
    const original = pages.get(path)
    const html = original.replace(before, after)
    assert.notEqual(html, original, '反例未改变目标')
    assert.throws(() => checkPages(new Map(pages).set(path, html)), reason)
  }
  const citation = /<a href="[^"]*results.html#aws-l199">跨专业需求确认<\/a>/
  change(req, citation, '', /引证缺失/)
  change(req, /(<h3 id="reservations"[\s\S]*?)(<a href="[^"]*results.html#aws-l199">跨专业需求确认<\/a>)([\s\S]*?<h2 id="design-entry"[^>]*>.*?<\/h2>)/,
    '$1$3$2', /不在原节/)
  change(req, 'results.html#aws-l199', 'results.html#aws-l200', /确认引证错指/)
  change(resultPath, /<h3 id="aws-l199"[^>]*>.*?<\/h3>/, '$&$&', /重复节锚/)
  change(resultPath, 'requirements.html#reservations', 'requirements.html#commitments', /具名用例/)
  change(resultPath, '定义阶段出口决定（L200）', '跨专业需求确认（L199）', /卡名与原行/)
  change(req, 'href="/lookup/"', 'href="/"', /查阅入口/)
  change(resultPath, '</main>', '</main><a class="pager-link next" href="/">下一篇</a>', /虚假返回/)
})

test('新站输出不含离线包、未选宣讲、私有原件和开发稿', () => {
  assert.deepEqual(files.filter(file => /\.(zip|pptx?|pdf|mmd|md|bak)$/i.test(file)), [])
  for (const [path, html] of pages) {
    assert.doesNotMatch(html, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}/i, path)
  }
})
