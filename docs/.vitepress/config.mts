import { labelTables } from './table-labels.mjs'
import { defineConfig } from 'vitepress'

import chapters from './chapters.json'

// Compact labels belong only to the sidebar. The contents and chapter
// footer keep the full titles from the same three-level catalogue.
const short: Record<string,string> = {
  overview:'总纲与目录', introduction:'引言', opening:'全书起点',
  opportunity:'机会与方案', implementation:'计划与交付', improvement:'开放与改进',
  'phase-discover':'Discover 判断机会', 'phase-define':'Define 明确承诺',
  'phase-design':'Design 选择方案', 'phase-plan':'Plan 落实条件',
  'phase-build':'Build 实现增量', 'phase-verify':'Verify 核实开放条件',
  'phase-launch':'Launch 开放服务', 'phase-operate':'Operate 维持服务',
  'phase-iterate':'Iterate 重议方向',
  'topic-engineering':'工程采用（预留）', 'topic-workspace':'工作空间与证据',
  'topic-owner':'产品责任与委任', 'topic-team':'团队与能力建设',
  'topic-roles':'PDLC 14 种专业角色', 'topic-prototype':'约定、原型与实现',
  'topic-web':'Web 产品实践', 'topic-operations':'持续研发与接管',
  collaboration:'协作方式', owner:'共同履责与提问', team:'团队与专业角色',
  responsibility:'职责与交接', product:'产品与约定', system:'通用工程体系',
  outcomes:'生命周期与成果', disciplines:'跨阶段专业判断',
  service:'纠偏与恢复', autonomy:'自主范围与能力',
  'professional-autonomy':'回归、发布与接管', conclusion:'结语',
  terms:'术语', scope:'来源与取舍', 'talk-web':'逐页讲稿'
}
const sequence = chapters.filter(t => t.id !== 'specials')
  .flatMap(t => t.items.flatMap(g => g.items))

export default defineConfig({
  lang: 'zh-CN', title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  description: '产品责任、专业团队与用户实际所得之间的关系',
  base: '/', lastUpdated: false, appearance: false,
  srcExclude: ['talks/booking.md'],
  transformPageData(page) {
    const i = sequence.findIndex(ch => (ch.link === '/' ? 'index' : ch.link.slice(1)) + '.md' === page.relativePath)
    if (i >= 0) {
      if (i > 0) page.frontmatter.prev ??= sequence[i - 1].text
      if (i + 1 < sequence.length) page.frontmatter.next ??= sequence[i + 1].text
    }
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
      text: topic.text, collapsed: !['part-opening','part-development'].includes(topic.id),
      items: topic.items.map(group => ({
        text: short[group.id] ?? group.text, collapsed: !['opening','opportunity'].includes(group.id),
        items: group.items.map(({id, link, text}) => ({
          link,
          text: short[id] ?? text
        }))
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
