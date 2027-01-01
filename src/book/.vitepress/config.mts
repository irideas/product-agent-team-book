import type { ConfigEnv } from 'vite'
import { defineConfigWithTheme, type DefaultTheme } from 'vitepress'
import path from 'node:path'
import { requireBookSourceSelection, installBookReferenceGuard } from './book-source-selection.mjs'

// 此处保留已经形成的通用站点技术配置方法；当前没有已接收的新版书目或查阅输入。
function manuscripts(items: DefaultTheme.SidebarItem[]): string[] {
  return items.flatMap(({ link, items }) => {
    if (link && !/^\/(?:[a-z0-9][a-z0-9-]*\/)*[a-z0-9][a-z0-9-]*\/?$/.test(link)) {
      throw new Error('Invalid selected book navigation route.')
    }
    return [...(link ? [link.slice(1) + (link.endsWith('/') ? 'index.md' : '.md')] : []),
      ...manuscripts(items ?? [])]
  })
}

type Lookup = DefaultTheme.SidebarItem & { text: string; link: string }
type BookBuild = { at: string; label: string }
type BookTheme = DefaultTheme.Config & { lookup: Lookup; bookBuild: BookBuild | null }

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

// 后继实际技术设计认可这些机制后，由获准的新书目和查阅对象提供真实参数。
// 此工厂不决定专业内容范围、阅读任务或是否允许制造。
export async function configureBook({ command }: ConfigEnv, sidebar: DefaultTheme.SidebarItem[], lookup: Lookup, selection: unknown) {
  // A real host must first establish the accepted complete source, separate
  // publication authority, and current controlled projection. The default
  // exported configuration below still cannot load any book.
  const plan = await requireBookSourceSelection(selection)
  if (command !== 'build') throw new Error('Accepted-source development serving is not enabled by this construction slice.')
  const referencePages = manuscripts([lookup])
  const readingPages = manuscripts(sidebar)
  const sameSet = (actual: string[], expected: string[]) => actual.length === expected.length &&
    new Set(actual).size === actual.length && actual.every(x => expected.includes(x))
  if (!sameSet(referencePages, plan.lookup) || !sameSet(readingPages, plan.reading)) {
    throw new Error('Book navigation and the admitted source inventory differ.')
  }
  const readingSearchPages = new Set([...readingPages, ...referencePages])
  const runRoot = path.dirname(plan.srcDir)
  // 只在实际构建配置这次求值时取时；预览和旧原件不重新取时。
  const bookBuild = command === 'build' ? buildIdentity(new Date()) : null
  return defineConfigWithTheme<BookTheme>({
  srcDir: plan.srcDir,
  srcExclude: plan.srcExclude,
  // No automatic nested config discovery or arbitrary path rewrite.
  additionalConfig: {},
  outDir: path.join(runRoot, 'build-output'),
  cacheDir: path.join(runRoot, 'framework-cache'),
  lang: 'zh-CN',
  title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  appearance: false,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' }]],
  markdown: {
    html: false,
    attrs: false,
    include: false,
    snippet: false,
    container: { customContainers: { 'book-case': '本书实录' } },
    config(md) {
      installBookReferenceGuard(md, plan)
      const render = md.renderer.rules.image!
      md.renderer.rules.image = (tokens, index, ...args) => {
        const image = render(tokens, index, ...args)
        // 只增强独立图示，保留原生资产解析、替代文字和已有链接。
        if (tokens.length !== 1) return image
        return '<button type="button" class="figure-open" aria-haspopup="dialog" title="放大图示">' + image + '</button>'
      }
    }
  },
  transformPageData(page) {
    if (referencePages.includes(page.relativePath)) {
      page.frontmatter.prev = false
      page.frontmatter.next = false
    }
  },
  vite: {
    publicDir: plan.publicDir,
    cacheDir: path.join(runRoot, 'vite-cache'),
    server: { strictPort: true },
    plugins: [{
      name: 'selected-book-pages',
      enforce: 'pre',
      async buildStart() {
        // Still a cooperative current-run boundary, not an OS sandbox.
        await requireBookSourceSelection(selection)
      },
      configResolved(config) {
        if (path.resolve(config.publicDir) !== path.resolve(plan.publicDir)) {
          throw new Error('Vite public resource root differs from the admitted projection.')
        }
      }
    }]
  },
  themeConfig: {
    logo: { src: '/mark.svg', alt: '' },
    siteTitle: 'Product Agent Team',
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
    nav: [...sidebar.filter(group => group.items).map(group => ({
      text: group.text!,
      link: group.items![0].link!,
      activeMatch: '^(' + manuscripts(group.items!).map(file => '/' + file.slice(0, -3)).join('|') + ')(?:\\.html)?$'
    }))],
    sidebarMenuLabel: '书目',
    returnToTopLabel: '回到顶部',
    skipToContentLabel: '跳到正文',
    outline: { label: '本文目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    notFound: { title: '找不到这一页', quote: '请核对链接或从首页重新选择。', linkLabel: '回到首页', linkText: '回到首页' }
  }
  })
}

// 开发基础接入不等于新版书已形成。不得通过空书、旧书或读取旧构建进入正式书站。
// 新书接收及其实际技术验证设计完成后，才由对应工作正式配置真实输入并恢复入口。
export default () => {
  throw new Error('No accepted new book source: book development/build is unavailable on the engineering foundation.')
}
