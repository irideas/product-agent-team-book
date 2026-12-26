import { readdirSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ConfigEnv } from 'vite'
import { defineConfigWithTheme, type DefaultTheme } from 'vitepress'

// 唯一选稿处。分组只定位首稿，不生成栏目页。根页始终是 index.md。
const sidebar: DefaultTheme.SidebarItem[] = [
  { text: '首页', link: '/' },
  {
    text: '从个人托付出发',
    items: [
      { text: '起读', link: '/chapters/introduction' },
      { text: '总纲', link: '/chapters/foundations' },
      { text: '托付', link: '/chapters/delegation' }
    ]
  },
  {
    text: '组织与任职',
    items: [{
      text: '组织', link: '/chapters/organization',
      items: [
        { text: '代表', link: '/chapters/representation' },
        { text: '任职', link: '/chapters/appointments' },
        { text: '自主', link: '/chapters/autonomy' }
      ]
    }]
  },
  {
    text: '工程体系',
    items: [{
      text: '工程', link: '/chapters/engineering',
      items: [
        { text: '规则', link: '/chapters/rules' },
        { text: '环境', link: '/chapters/environment' },
        { text: '工作', link: '/chapters/work' },
        { text: '方法', link: '/chapters/methods' },
        { text: '行为', link: '/chapters/behavior' },
        { text: '形式', link: '/chapters/formal' }
      ]
    }]
  },
  {
    text: '产品实践',
    items: [{
      text: '产品', link: '/chapters/product',
      items: [
        { text: '投入', link: '/chapters/investment' },
        { text: '需求', link: '/chapters/requirements' },
        { text: '体验', link: '/chapters/experience' },
        { text: '方案', link: '/chapters/solution' },
        { text: '实现', link: '/chapters/implementation' },
        { text: '交验', link: '/chapters/acceptance' },
        { text: '服务', link: '/chapters/service' },
        { text: '经营', link: '/chapters/operation' }
      ]
    }]
  },
  {
    text: '案例与回望',
    items: [
      { text: '实录', link: '/chapters/case' },
      { text: '结语', link: '/chapters/conclusion' }
    ]
  }
]

// 查阅内的分稿可直接取用，但不加入频道或正文顺读。
const lookup = {
  text: '查阅', link: '/lookup/',
  items: [{ text: '职责', link: '/lookup/roles' }, { text: '成果', link: '/lookup/results' }]
}

function manuscripts(items: DefaultTheme.SidebarItem[]): string[] {
  return items.flatMap(({ link, items }) => [
    ...(link ? [link.slice(1) + (link.endsWith('/') ? 'index.md' : '.md')] : []),
    ...manuscripts(items ?? [])
  ])
}

const root = fileURLToPath(new URL('..', import.meta.url))
const referencePages = manuscripts([lookup])
const readingSearchPages = new Set([...manuscripts(sidebar), ...referencePages])
const selected = new Set([...readingSearchPages, 'changelog.md'])
function excluded(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name)
    if (entry.isDirectory()) return entry.name === '.vitepress' ? [] : excluded(path)
    const source = relative(root, path).split(sep).join('/')
    return source.endsWith('.md') && !selected.has(source) ? [source] : []
  })
}

type BookBuild = { at: string; label: string }
type BookTheme = DefaultTheme.Config & { lookup: typeof lookup; bookBuild: BookBuild | null }

function buildIdentity(started: Date): BookBuild {
  const parts = new Intl.DateTimeFormat('en-GB-u-nu-latn', {
    timeZone: 'Asia/Shanghai',
    year: '2-digit', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(started)
  const short = ['year', 'month', 'day', 'hour', 'minute'].map(
    type => parts.find(part => part.type === type)?.value
  ).join('')
  if (!/^\d{10}$/.test(short)) throw new Error('Invalid book build time')
  return { at: started.toISOString(), label: '2.0 build ' + short }
}

const bookConfig = (bookBuild: BookBuild | null) => defineConfigWithTheme<BookTheme>({
  lang: 'zh-CN',
  title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  appearance: false,
  markdown: {
    config(md) {
      const render = md.renderer.rules.image!
      md.renderer.rules.image = (tokens, index, ...args) => {
        const image = render(tokens, index, ...args)
        // 只增强独立图示，保留原生资产解析、替代文字和已有链接。
        if (tokens.length !== 1) return image
        return '<button type="button" class="figure-open" aria-haspopup="dialog" title="放大图示">' + image + '</button>'
      }
    }
  },
  srcExclude: excluded(root),
  transformPageData(page) {
    if (referencePages.includes(page.relativePath)) {
      page.frontmatter.prev = false
      page.frontmatter.next = false
    }
  },
  vite: {
    publicDir: false,
    server: { strictPort: true },
    plugins: [{
      name: 'selected-book-pages',
      apply: 'serve',
      configureServer(server) {
        // 开发服务器默认对任意 .html 返回同一个外壳，亦可直接请求未选的旧稿。
        server.middlewares.use((req, res, next) => {
          const path = decodeURI((req.url ?? '').split('?')[0]).slice(1)
          const inReading = path.startsWith('chapters/') || path.startsWith(lookup.link.slice(1))
          const extensionlessPage = inReading && !path.startsWith('chapters/assets/') && !path.endsWith('/') &&
            !path.split('/').at(-1)?.includes('.')
          if (!path.endsWith('/') && !/\.(html|md)$/.test(path) && !extensionlessPage) return next()
          const file = path.endsWith('/') ? path + 'index.md' : extensionlessPage ? path + '.md' : path.replace(/\.html$/, '.md')
          if (selected.has(file)) return next()
          res.statusCode = 404
          res.end('Not Found')
        })
      }
    }]
  },
  themeConfig: {
    sidebar,
    lookup,
    bookBuild,
    socialLinks: [{ icon: 'github', link: 'https://github.com/irideas/product-agent-team-book' }],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有匹配结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '导航',
              navigateUpKeyAriaLabel: '上箭头',
              navigateDownKeyAriaLabel: '下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc'
            }
          }
        },
        async _render(src, env, md) {
          // 实际书目和唯一查阅共用源；不另维护搜索页名单。
          if (!readingSearchPages.has(env.relativePath)) return ''
          const html = await md.renderAsync(src, env)
          return env.frontmatter?.search === false ? '' : html
        }
      }
    },
    nav: sidebar.filter(group => group.items).map(group => ({
      text: group.text!,
      link: group.items![0].link!,
      activeMatch: '^(' + manuscripts(group.items!).map(file => '/' + file.slice(0, -3)).join('|') + ')(?:\\.html)?$'
    })),
    sidebarMenuLabel: '书目',
    returnToTopLabel: '回到顶部',
    skipToContentLabel: '跳到正文',
    outline: { label: '本文目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    notFound: { title: '找不到这一页', quote: '请核对链接或从首页重新选择。', linkLabel: '回到首页', linkText: '回到首页' }
  }
})

export default ({ command }: ConfigEnv) => {
  // 只在实际生产构建配置一次求值时取时；预览和旧原件不重新取时。
  const bookBuild = command === 'build' ? buildIdentity(new Date()) : null
  return bookConfig(bookBuild)
}
