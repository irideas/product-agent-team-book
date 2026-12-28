import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { posix } from 'node:path'
import { expected, auxiliary, signOffSources, stages } from './selection.mjs'

const root = 'src/book/.vitepress/dist/'
const files = readdirSync(root, { recursive: true }).map(s => s.replaceAll('\\', '/'))
const pages = new Map(files.filter(file => file.endsWith('.html'))
  .map(file => [file, readFileSync(root + file, 'utf8')]))
const sources = [...expected.map(page => page.source), ...auxiliary]
const routes = sources.map(source => source.replace(/\.md$/, '.html'))
const links = html => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)]
const origin = 'https://book.invalid'

const chapters = expected.filter(page => !page.source.startsWith('lookup/'))
const addresses = chapters.map(page => '/' + page.source.replace(/^index\.md$/, '').replace(/\.md$/, '.html'))
const resultPath = 'lookup/results.html'
const references = name => JSON.parse(readFileSync('src/references/' + name + '.json', 'utf8'))
const owners = references('primary-owners')
const selectedRows = owners.rows
const shared = references('shared-work').responsible
const practices = references('practice-links')
const stageOf = new Map(selectedRows.map(row => [row[7], stages.find(stage => stage.phase === row[0])?.id]))
const sourceCards = new Map([...readFileSync('src/book/lookup/results.md', 'utf8')
  .matchAll(/^### (.+?) \{#aws-l(\d+)\}\s*$/gm)].map(match => [Number(match[2]), match[1]]))

// 从交验对象取实际关系，用原专业记录按阶段过滤，不能从导航或选稿反推期望。
function relations(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
  return new Map(main.split(/(?=<h[1-3]\b)/).filter(s => s.startsWith('<h3 '))
    .map(s => [s.match(/\sid="([^"]+)"/)[1], s]))
}

function cardRefs(section, path) {
  return [...section.matchAll(/<a href="([^"]*#aws-l(\d+))"[^>]*>([^<]+)<\/a>/g)]
    .filter(m => !m[0].includes('class="header-anchor"'))
    .map(([, href, n, label]) => {
      assert.equal(href, path + '#aws-l' + n, '成果去向 ' + n)
      assert.ok(label.trim() && stageOf.has(Number(n)), '原典引用身份 ' + n)
      return Number(n)
    })
}

function checkAssignments(results, roles) {
  const items = relations(results)
  const contributions = relations(roles)
  const explanatory = new Map()
  for (const [id, section] of [...contributions, ...[...items].filter(([id]) => id.startsWith('practice-'))]) {
    for (const [fullParagraph, paragraph] of section.matchAll(/<p>(.*?)<\/p>/gs)) {
      const numbers = [...paragraph.matchAll(/href="[^"]*#aws-l(\d+)"/g)].map(m => Number(m[1]))
      if (!numbers.length) continue
      const label = paragraph.match(/^(?:<strong>(?:主责|共同承担)<\/strong>　|<strong>)(发现|定义|设计|规划|建设|验证|发布|运行|迭代)/)?.[1]
      const phase = stages.find(stage => stage.title === label)
      if (!phase) {
        assert.equal(id, 'role-8', '缺阶段标识')
        assert.doesNotMatch(paragraph, /^<strong>(?:主责|共同承担)<\/strong>/, '赋责段缺阶段标识')
        assert.equal(explanatory.has(id), false, '重复专业说明段')
        assert.deepEqual(numbers, [547, 546, 398], '项目经理专业说明引用范围')
        assert.deepEqual(cardRefs(fullParagraph, './results.html'), [547, 546, 398], '项目经理说明引用身份')
        assert.deepEqual(numbers.map(n => stageOf.get(n)), ['launch', 'launch', 'build'], '项目经理说明原典阶段')
        explanatory.set(id, fullParagraph)
        continue
      }
      for (const n of numbers) assert.equal(stageOf.get(n), phase.id, '引用错阶段 L' + n)
    }
  }
  assert.ok(explanatory.has('role-8'), '缺项目经理专业说明引用')
  const inPhase = list => list.filter(n => stageOf.has(n)).sort((a, b) => a - b)
  assert.equal(new Set(selectedRows.map(row => row[7])).size, selectedRows.length, '独立原典身份重复')
  assert.ok([...stageOf.values()].every(Boolean), '原典阶段未知')
  assert.deepEqual([...items.keys()].filter(k => k.startsWith('aws-l')).sort(),
    [...stageOf.keys()].map(n => 'aws-l' + n).sort(), '实际原典成果范围')

  const expectedPractices = Object.entries(practices).filter(([, list]) => inPhase(list).length)
  assert.deepEqual([...items.keys()].filter(k => k.startsWith('practice-')).sort(),
    expectedPractices.map(([id]) => 'practice-' + id).sort())
  for (const [id, list] of expectedPractices) {
    const section = items.get('practice-' + id)
    assert.ok(section.includes('（P' + id + '）'))
    assert.deepEqual(cardRefs(section, ''), inPhase(list), '实践错配 P' + id)
  }
  for (const [i, role] of owners.roles.entries()) {
    const section = contributions.get('role-' + (i + 1))
    assert.ok(section.includes('>' + role.replaceAll('&', '&amp;') + '</a>'), '角色身份 ' + role)
    const assignments = [...section.matchAll(/<p><strong>(主责|共同承担)<\/strong>(.*?)<\/p>/gs)]
    const get = kind => assignments.filter(m => m[1] === kind).flatMap(m => cardRefs(m[2], './results.html'))
    const primary = selectedRows.filter(row => row[3] === role).map(row => row[7]).sort((a, b) => a - b)
    assert.deepEqual(get('主责'), primary, '主责错配 ' + role)
    assert.deepEqual(get('共同承担'), inPhase(shared[role]), '共同承担错配 ' + role)
    const explanation = explanatory.get('role-' + (i + 1))
    if (explanation) assert.equal(section.split(explanation).length, 2, '专业说明段应唯一')
    const assignmentsOnly = explanation ? section.replace(explanation, '') : section
    assert.deepEqual(cardRefs(assignmentsOnly, './results.html'), [...primary, ...inPhase(shared[role])], '多余分派 ' + role)
  }
  for (const [, kind, , owner, , , path, n] of selectedRows) {
    const card = items.get('aws-l' + n)
    assert.ok(card?.includes('（' + kind + '）') && card.includes('href="' + owners.sourceBase + path + '"'),
      '类别或原典错配 L' + n)
    const duty = card.match(/<p>(.*?)<\/p>/s)[1]
    if (owner === 'All roles') {
      assert.ok(duty.includes('All roles') && links(duty).some(([, href]) => href === './roles.html#definition'),
        '真实共同确认关系 L' + n)
    } else {
      const assigned = [owner, ...owners.roles.filter(role => shared[role].includes(n))]
      assert.deepEqual(links(duty).map(m => m[1]), assigned.map(role =>
        './roles.html#role-' + (owners.roles.indexOf(role) + 1)), '卡片职责 L' + n)
    }
  }
}

function checkLookup(body, path, source) {
  const sections = body.split(/(?=<h[1-6]\b)/)
  const sources = []
  let stage
  for (const section of sections) {
    const id = section.match(/^<h[1-6]\b[^>]*\sid="([^"]+)"/)?.[1]
    if (section.startsWith('<h2 ')) {
      stage = id
      const selected = stages.find(item => item.id === stage)
      if (path === resultPath && selected) {
        assert.equal(section.match(/^<h2[^>]*>([^<]+)/)?.[1].trim(), selected.heading ?? selected.title, '阶段标题')
      }
    }
    if (path === resultPath && id?.startsWith('practice-')) assert.equal(stage, 'practices')
    if (id?.startsWith('aws-l')) {
      assert.equal(path, resultPath, '成果不在唯一主稿')
      const n = Number(id.slice(5))
      assert.ok(stageOf.has(n) && id === 'aws-l' + n &&
        decodeHeading(section.match(/^<h3\b[^>]*>([^<]+)/)?.[1] ?? '') === sourceCards.get(n),
        '实际卡片标题与作者源不符 ' + id)
      assert.equal(stage, stageOf.get(n), '成果错阶段 ' + id)
      if (id === 'aws-l199') {
        const uses = links(section).map(([, href]) => new URL(href, origin + '/' + path))
          .filter(url => url.origin === origin && url.pathname.startsWith('/chapters/'))
        assert.deepEqual(uses.map(url => url.pathname + url.hash).sort(),
          ['/chapters/organization.html#role-signoff', '/chapters/requirements.html#design-entry', '/chapters/requirements.html#reservations'],
          '具名用例应指向相应专业判断')
      }
    }
    if (!signOffSources[source]) continue
    for (const [, href] of links(section)) {
      const url = new URL(href, origin + '/' + path)
      if (url.href !== origin + '/lookup/results.html#aws-l199') continue
      sources.push(id)
    }
  }
  if (signOffSources[source]) assert.deepEqual(sources, signOffSources[source], '引证缺失、重复或不在原节')
}

// 只判断实际 Markdown 到生成页面的转换一致性，不把作者源的文字当专业正确性预期。
function sourcePage(file) {
  const raw = readFileSync(auxiliary.includes(file) ? 'CHANGELOG.md' : 'src/book/' + file, 'utf8')
  const title = raw.match(/^# (.+)$/m)?.[1].trim()
  assert.ok(title, '实际作者源缺一级标题 ' + file)
  const anchors = [...raw.matchAll(/^#{2,6} .+\{#([^}]+)\}\s*$/gm)].map(match => match[1])
  const images = [...raw.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)].map(([, alt, source]) => {
    const path = posix.join(posix.dirname(file), source)
    assert.match(path, /^chapters\/assets\/.+\.(svg|png)$/, '图源 ' + file)
    return { path, alt }
  })
  const standalone = [...raw.matchAll(/^!\[[^\]]*\]\([^)]+\)\s*$/gm)].length
  // 现有正文相对 Markdown/节链接；VitePress 原生将本地 .md 路由转为 HTML。
  // 语义对应由独立专业判断，外部专业原典另按其实际身份核实。
  const refs = [...raw.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)\)/g)]
    .map(match => match[1]).filter(ref => /^(?:\.|\/|#|https?:|mailto:)/i.test(ref))
  return { title, anchors, images, standalone, refs }
}

function decodeHeading(text) {
  return text.replace(/&(?:amp|lt|gt|quot|#39);/g, token =>
    ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }[token])).trim()
}

function readerUrl(ref, base) {
  const url = new URL(decodeHeading(ref), base)
  if (url.origin === origin) {
    if (url.pathname.endsWith('.md')) url.pathname = url.pathname.slice(0, -3) + '.html'
    if (url.pathname.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -10)
  }
  return url.href
}

function checkPages(output) {
  assert.deepEqual([...output.keys()].sort(), ['404.html', ...routes].sort(), '当版输出路径与独立范围不符')
  const headings = new Map()
  for (const [path, html] of output) {
    const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])
    headings.set(path, new Set(anchors))
  }
  let buildIdentity
  for (const [i, path] of routes.entries()) {
    const source = sources[i]
    const { title, anchors, refs, images, standalone } = sourcePage(source)
    const html = output.get(path)
    // 路由换页时使用的焦点占位必须能和读者可操作的跳转链接区分。
    assert.match(html, /<span\b[^>]*\stabindex="-1"[^>]*><\/span>\s*<a\b[^>]*\bclass="[^"]*\bVPSkipLink\b/, '缺跨页焦点占位 ' + path)
    const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
    const heading = body?.match(/<h1\b[^>]*>([^<]+)/)?.[1]
    assert.ok(heading && decodeHeading(heading) === title, '错页或与实际作者源不符 ' + path)
    const ids = [...body.matchAll(/<h[1-6]\b[^>]*\sid="([^"]+)"/g)].map(m => m[1])
    assert.equal(new Set(ids).size, ids.length, '重复节锚 ' + path)
    for (const id of anchors) assert.ok(ids.includes(id), '缺实际作者源节锚 ' + path + '#' + id)
    checkLookup(body, path, source)
    const base = origin + '/' + path
    const citations = links(body).map(([, href]) => readerUrl(href, base))
    for (const ref of refs) {
      assert.ok(citations.includes(readerUrl(ref, base)), '源文稿实际引用未生成 ' + path + ' → ' + ref)
    }
    const pictures = [...body.matchAll(/<img\b[^>]*\ssrc="([^"]+)"[^>]*>/g)]
    assert.equal(pictures.length, images.length, '生成图与实际作者源不符 ' + path)
    const openers = body.match(/<button\b[^>]*class="figure-open"[^>]*aria-haspopup="dialog"[^>]*>\s*<img\b[^>]*>\s*<\/button>/g)
    assert.equal(openers?.length ?? 0, standalone, '独立图示缺键盘入口 ' + path)
    for (const [position, [tag, src]] of pictures.entries()) {
      const asset = new URL(src, base)
      const name = decodeURIComponent(asset.pathname.slice(1))
      const inline = /^data:image\/svg\+xml;base64,([A-Za-z0-9+/]+=*)$/.exec(src)
      if (!inline) assert.ok(asset.origin === origin && files.includes(name), '图不可取 ' + path)
      const alt = tag.match(/\salt="([^"]*)"/)?.[1]
      assert.ok(alt?.trim() && decodeHeading(alt) === images[position].alt.trim(), '实际图示说明不符 ' + src)
      const original = readFileSync('src/book/' + images[position].path)
      const actual = inline ? Buffer.from(inline[1], 'base64') : readFileSync(root + name)
      assert.ok(actual.equals(original), '图稿与实际作者源错配 ' + path)
    }
    const sidebar = html.match(/<nav [^>]*id="VPSidebarNav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
    assert.ok(sidebar, '缺书目 ' + path)
    const names = [...sidebar.matchAll(/<a\b[^>]*>[\s\S]*?<bdi\b[^>]*>([^<]+)<\/bdi>/g)].map(m => m[1])
    assert.deepEqual(names, chapters.map(page => page.label), '书目短名 ' + path)
    const entries = links(sidebar)
    assert.deepEqual(entries.map(m => m[1]), [...addresses, '/lookup/', '/changelog.html'], '全书次序或独立底部入口 ' + path)
    assert.match(sidebar, /<a [^>]*href="\/lookup\/"[^>]*>查阅<\/a>/)
    const lookup = path.startsWith('lookup/')
    const aux = auxiliary.includes(source)
    const build = sidebar.match(/<time\b[^>]*datetime="([^"]+)"[^>]*>(2\.0 build \d{10})<\/time>/)
    assert.ok(build, '真实生产 Build 与原时点缺失 ' + path)
    const at = new Date(build[1])
    assert.equal(at.toISOString(), build[1], '生产 Build 原时点')
    const parts = new Intl.DateTimeFormat('en-GB-u-nu-latn', {
      timeZone: 'Asia/Shanghai', year: '2-digit', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(at)
    const short = ['year','month','day','hour','minute'].map(type => parts.find(part => part.type === type)?.value).join('')
    assert.equal(build[2], '2.0 build ' + short, '实际制造时点与可见短号不符')
    buildIdentity ??= [build[1], build[2]]
    assert.deepEqual([build[1], build[2]], buildIdentity, '同一制品 Build 标识漂移 ' + path)
    assert.deepEqual(entries.filter(m => m[0].includes('aria-current=')).map(m => m[1]),
      [aux ? '/changelog.html' : lookup ? '/lookup/' : addresses[i]], '当前篇 ' + path)
    const pager = links(html).filter(([tag]) => tag.includes('pager-link')).map(m => m[1])
    assert.deepEqual(pager, lookup || aux ? [] : [addresses[i - 1], addresses[i + 1]].filter(Boolean),
      '顺读不得混入查阅或虚假返回 ' + path)

    const presentation = links(html).filter(([, href]) => href === '/presentation.pdf')
    assert.equal(presentation.filter(([tag]) => /\bVPNavBarMenuLink\b/.test(tag)).length, 1, '顶栏唯一宣讲 PDF ' + path)
    for (const [tag, href] of links(html)) {
      const url = new URL(href, base)
      if (url.origin !== origin) continue
      if (url.pathname === '/presentation.pdf' && !url.search && !url.hash) {
        assert.match(tag, /\b(?:VPNavBarMenuLink|VPNavScreenMenuLink)\b/, '宣讲须从顶栏独立取用 ' + path)
        assert.match(tag, /\btarget="_blank"/, '宣讲不替换当前阅读位置 ' + path)
        continue
      }
      const target = decodeURIComponent(url.pathname.slice(1)) + (url.pathname.endsWith('/') ? 'index.html' : '')
      assert.ok(routes.includes(target), '非本轮页面 ' + href)
      if (url.hash) assert.ok(headings.get(target).has(decodeURIComponent(url.hash.slice(1))),
        '断锚 ' + path + ' → ' + href)
    }
  }
}

test('当轮独立页、完整书目、当前篇、文章与节链接逐一可取', () => checkPages(pages))

test('新站仅输出正式宣讲 PDF，不含其他离线包、私有原件和开发稿', () => {
  assert.deepEqual(files.filter(file => /\.(zip|pptx?|pdf|mmd|md|bak)$/i.test(file)), ['presentation.pdf'])
  const pdf = readFileSync('src/book/public/presentation.pdf')
  assert.ok(pdf.subarray(0, 5).equals(Buffer.from('%PDF-')), '真实 PDF 文件头')
  assert.ok(readFileSync(root + 'presentation.pdf').equals(pdf), '宣讲 PDF 与原件不一致')
  for (const [path, html] of pages) {
    assert.doesNotMatch(html, /library-file:|chatgpt\.com\/space|Sentinel_|page_[a-f0-9]{32}/i, path)
  }
})

test('实际生成的原典、主责、共同承担与实践同既有独立关系相符', () => {
  checkAssignments(pages.get(resultPath), pages.get('lookup/roles.html'))
})
