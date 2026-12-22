import { labelTables } from './table-labels.mjs'
import { defineConfig } from 'vitepress'

import chapters from './chapters.json'

export default defineConfig({
  lang: 'zh-CN', title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  description: '产品责任、专业团队与用户实际所得之间的关系',
  base: '/', lastUpdated: false, appearance: false,
  srcExclude: ['talks/booking.md'],
  transformPageData(page) {
    if (page.relativePath === 'talks/web.md') {
      page.frontmatter.outline = {level:2,label:'宣讲章节'}
      page.frontmatter.next = false
    }
    if (page.relativePath.startsWith('topics/')) {
      Object.assign(page.frontmatter, { prev: false, next: false, outline: false })
    }
  },
  markdown: {
    headers: { level: [2, 3] },
    config(md) {
      labelTables(md)
      // Relative paths in the repository, site-root paths in the published HTML.
      const image = md.renderer.rules.image!
      md.renderer.rules.image = (tokens, index, options, env, self) => {
        const token = tokens[index]
        const src = token.attrGet('src')
        if (src?.includes('/public/')) token.attrSet('src', '/' + src.split('/public/')[1])
        if (src?.includes('/public/lecture/')) {
          token.attrSet('loading','lazy')
          token.attrSet('decoding','async')
          token.attrSet('width','1920')
          token.attrSet('height','1080')
        }
        const tag = image(tokens, index, options, env, self)
        return src?.includes('/public/') ? '<span class="book-figure" tabindex="0" role="group" aria-label="关系图，超出宽度时可横向滚动">' + tag + '</span>' : tag
      }
    }
  },
  head: [
    ['meta', {name: 'robots', content:'noindex,nofollow'}],
    ['link', {rel: 'icon', type: 'image/svg+xml', href: '/mark.svg'}]
  ],
  themeConfig: {
    aside: false, sidebarMenuLabel: '全书目录', outlineTitle: '本章导航',
    logo: {src: '/mark.svg', alt: ''},
    siteTitle: '自主产品开发',
    sidebar: chapters.map(topic => ({
      text: topic.text, collapsed: false,
      items: topic.items.map(group => ({
        text: group.text, collapsed: false,
        items: group.items.map(({link, text}) => ({link, text}))
      }))
    })),
    nav: [{text:'总纲与目录',link:'/'},{text:'术语',link:'/lookup/terms'},{text:'来源',link:'/lookup/sources'},
      {text:'九阶段',items:chapters.find(t => t.id === "part-development")!.items.map(g => ({text:g.text, items:g.items.map(({link,text})=>({link,text}))}))},{text:'专题集',link:'/#specials'},{text:'随书宣讲',link:'/talks/web'}],
    search: {provider:'local'},
    outline: {level:[2,3],label:'本章导航'},
    docFooter: {prev:'上一章', next:'下一章'}, outlineBadges: false,
    returnToTopLabel:'返回顶部', darkModeSwitchLabel:'切换主题'
  }
})
