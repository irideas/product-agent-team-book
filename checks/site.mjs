import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { expected } from './selection.mjs'

const root = 'src/book/.vitepress/dist/'
const files = readdirSync(root, { recursive: true }).map(s => s.replaceAll('\\', '/'))
const pages = new Map(files.filter(file => file.endsWith('.html'))
  .map(file => [file, readFileSync(root + file, 'utf8')]))
const routes = expected.map(page => page.source.replace(/\.md$/, '.html'))
const links = html => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)]
const origin = 'https://book.invalid'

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
    assert.deepEqual(names, expected.map(page => page.label), '书目短名 ' + path)
    const entries = links(sidebar)
    const hrefs = routes.map(file => file === 'index.html' ? '/' : '/' + file)
    assert.deepEqual(entries.map(m => m[1]), hrefs, '全书次序 ' + path)
    assert.deepEqual(entries.filter(m => m[0].includes('aria-current="page"')).map(m => m[1]),
      [hrefs[i]], '当前篇 ' + path)

    for (const [, href] of links(html)) {
      const url = new URL(href, base)
      if (url.origin !== origin) continue
      const target = decodeURIComponent(url.pathname.slice(1)) || 'index.html'
      assert.ok(routes.includes(target), '非本轮页面 ' + href)
      if (url.hash) assert.ok(headings.get(target).has(decodeURIComponent(url.hash.slice(1))),
        '断锚 ' + path + ' → ' + href)
    }
  }
}

test('当轮独立页、完整书目、当前篇、文章与节链接逐一可取', () => checkPages(pages))

test('真实输出缺页、双删、混入旧稿、错页及断锚均可检出', () => {
  const path = routes.at(-1)
  const missing = new Map(pages)
  missing.delete(path)
  for (const [key, html] of missing) {
    missing.set(key, html.replaceAll('href="/' + path + '"', ''))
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

test('新站输出不含离线包、未选宣讲、私有原件和开发稿', () => {
  assert.deepEqual(files.filter(file => /\.(zip|pptx?|pdf|mmd|md|bak)$/i.test(file)), [])
  for (const [path, html] of pages) {
    assert.doesNotMatch(html, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}/i, path)
  }
})
