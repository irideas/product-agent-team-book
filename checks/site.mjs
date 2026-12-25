import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const root = 'src/book/.vitepress/dist/'
const pages = [
  ['index.html', '从个人委托到工作交接', '请助手调查一件事'],
  ['chapters/help.html', '个人智能体怎样协助', '每次打开软件'],
  ['chapters/work.html', '一项工作如何接续', '换人接手时']
]

test('输出只有首页、两篇独立文章及框架的错误页', () => {
  const actual = readdirSync(root, { recursive: true }).map(s => s.replaceAll('\\', '/'))
  assert.deepEqual(actual.filter(s => s.endsWith('.html')).sort(), ['404.html', ...pages.map(p => p[0])].sort())
  assert.ok(!actual.some(s => /\.(zip|pptx?|pdf)$/i.test(s)))
})

for (const [path, title, sentence] of pages) {
  test(path + ' 直接包含选定正文和相邻页面入口', () => {
    const html = readFileSync(root + path, 'utf8')
    const body = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]
    assert.ok(body?.includes('>' + title) && body.includes(sentence))
    for (const [article] of pages.slice(1)) {
      if (path !== article) assert.ok(html.includes('href="/' + article + '"'))
    }
  })
}
