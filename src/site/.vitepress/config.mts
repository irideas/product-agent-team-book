import { labelTables } from './table-labels.mjs'
import { captionFigures } from './figure-captions.mjs'
import { readFileSync } from 'node:fs'
import { defineConfig, type DefaultTheme } from 'vitepress'

import chapters from './chapters.json'
import { withChanges } from '../../../scripts/edition.mjs'

// MiniSearch splits at punctuation. Keep those tokens for exact queries, then
// expose Chinese phrases inside a longer heading or sentence to prefix search.
// Index-time only: the reader does not need a segmenter or a second index.
const segmenter = new Intl.Segmenter('zh', { granularity: 'word' })
function indexTerms(text: string, field?: string) {
  const tokens = text.split(/[\n\r\p{Z}\p{P}]+/u)
  if (field !== 'title' && field !== 'text') return tokens
  const extra = new Set<string>()
  for (const [phrase] of text.matchAll(/\p{Script=Han}{4,}/gu)) {
    let previous = ''
    for (const { segment, index } of segmenter.segment(phrase)) {
      if (field === 'title') {
        if (index && phrase.length - index >= 2) extra.add(phrase.slice(index))
      } else if (index > previous.length && previous.length >= 2 && segment.length >= 2) {
        extra.add(previous + segment)
      }
      previous = segment
    }
  }
  return tokens.concat([...extra])
}

// Compact labels belong only to the sidebar. The contents and chapter
// footer keep the full titles from the same three-level catalogue.
const short: Record<string,string> = {
  'development-cycle':'产品开发生命周期', 'development-basis':'产品定义与开发体系',
  introduction:'引言',
  'phase-discover':'Discover 判断机会', 'phase-define':'Define 明确承诺',
  'phase-design':'Design 选择方案', 'phase-plan':'Plan 落实条件',
  'phase-build':'Build 实现增量', 'phase-verify':'Verify 验证与确认',
  'phase-launch':'Launch 开放服务', 'phase-operate':'Operate 维持服务',
  'phase-iterate':'Iterate 重议方向',
  'eng-testing':'行为测试与诊断', 'eng-combination':'库存导出',
  'eng-governance':'工程约束与 Lint', 'eng-assets':'体系建设与交付',
  'topic-decisions':'研发决策与知识管理', 'topic-workspace':'信息治理与工程文档',
  'configuration-delivery':'配置、版本与交付', 'topic-autonomy':'自主与监督',
  'topic-value':'产品价值与投入', 'eng-development':'开发技术与重构', 'eng-work-management':'研发活动与工作管理',
  'topic-work-management':'产品研发的组织与交付', 'topic-prototype':'业务规则与版本演进', 'value-operation':'收益实现与持续经营', 'delivery-identity':'跨应用产品契约', 'topic-roles':'角色与专业分工',
  'role-path-4':'UI/UX 设计师',
  collaboration:'个人智能体协作设计', 'working-agreements':'通用工作规范', delegate:'Delegate 岗位要求', owner:'产品判断与提问', team:'团队组织与专业角色',
  responsibility:'跨阶段职责交接', product:'产品模型与约定', system:'工程体系的采用与裁剪',
  outcomes:'成果依赖与接收', practices:'专业实践（30 项）', disciplines:'跨阶段专业判断',
  service:'现场纠偏与恢复', autonomy:'自主范围与能力保持',
  'professional-autonomy':'回归、发布建议与接管', conclusion:'结语',
  specials:'专题集目录', 'reading-aids':'查阅', scope:'来源的采用与取舍', 'talk-web':'逐页讲稿与投影'
}
const auxiliary = new Set(['topic-channel','reference-channel','presentation-channel','resources-channel'])
const body = chapters.filter(t => !auxiliary.has(t.id))
const sequence = body.flatMap(t => t.items.flatMap(g => g.items))
const directory = sequence.find(ch => ch.id === 'overview')!
function chapterStart(topic: typeof chapters[number]) {
  const entries = topic.items.flatMap(g => g.items)
  const lead = entries.find(ch => 'lead' in ch && ch.lead)
  if (auxiliary.has(topic.id)) return entries[0].link
  return lead?.link ?? directory.link + '#' + topic.id
}
type Destination = {text:string, link:string, id:string, anchor?:boolean, label?:string}
const routeLink = (ch: Destination) => ch.anchor ? ch.link+'.html#'+ch.id : ch.link
function groupLink(topic: typeof chapters[number], group: typeof topic.items[number]) {
  const hub = group.items.find(ch => 'hub' in ch && ch.hub)
  if (hub) return hub.link
  if (topic.id === 'reference-channel') return chapterStart(topic)+'#'+group.id
}
function sidebar(tree: typeof chapters) {
  return tree.map(topic => {
    const entry = { text: topic.text, link: chapterStart(topic) }
    const items = topic.items.flatMap<DefaultTheme.SidebarItem>(group => {
      if (group.id.startsWith('browse-')) return []
      const links = group.items.filter(ch => !('lead' in ch && ch.lead) && !('hub' in ch && ch.hub)).map(ch => ({
        link: routeLink(ch), text: ('kind' in ch && ch.kind === 'case' ? '综合案例 · ' : '') + (short[ch.id] ?? ('label' in ch ? ch.label : ch.text)),
        ...('pages' in ch && ch.pages ? { collapsed: true, items: ch.pages.map(page => ({
          link:page.link, text:short[page.id] ?? page.text.replace(/的跨阶段工作$/, '').replace(/ 的专业主责$/, '')
        })) } : {})
      }))
      if (!auxiliary.has(topic.id) || ('compact' in group && group.compact)) return links
      return [{
        text: short[group.id] ?? group.text,
        link: groupLink(topic, group),
        ...(links.length ? {collapsed:tree.length>1 && !['opening','opportunity'].includes(group.id),items:links} : {})
      }]
    })
    return items.length ? { ...entry, collapsed: !['part-opening','part-foundation'].includes(topic.id) && tree.length > 1, items } : entry
  })
}
const section = (id:string) => sidebar(chapters.filter(t => t.id===id))

// A main chapter can open on its own page or at its introduction on the map.
type Crumb = {text:string, link:string}
const parents = new Map<string,Crumb[]>()
const channels = new Map<string,string>()
const rootCrumb = {text:'主线',link:directory.link+'#contents'}
const crumb = ({text,link}:Crumb) => ({text,link:link.endsWith('/') || link.includes('#') ? link : link+'.html'})
for (const topic of chapters) {
  const entries = topic.items.flatMap(group=>group.items)
  const main = !auxiliary.has(topic.id)
  const start = chapterStart(topic)
  for (const group of topic.items) for (const ch of group.items) {
    const ancestors:Crumb[] = main && ch!==directory ? [rootCrumb] : []
    if (ch !== directory && start.split('#')[0] !== ch.link) {
      ancestors.push(crumb({text:topic.text,link:start}))
    }
    const home = groupLink(topic, group)
    const linkedSection = 'anchor' in ch && ch.anchor
    if (!main && home && (home !== ch.link || linkedSection) && !group.id.startsWith('browse-')) {
      ancestors.push(crumb({text:group.text,link:home}))
    }
    // The matrix and the phase selector share a page. Neither owns that page.
    if (!linkedSection) {
      parents.set(ch.link,ancestors)
      channels.set(ch.link,topic.id)
    }
    if ('pages' in ch && ch.pages) for (const detail of ch.pages) {
      const section = crumb({text:'label' in ch ? ch.label : ch.text,link:routeLink(ch)})
      parents.set(detail.link,[...ancestors,section])
      channels.set(detail.link,topic.id)
    }
  }
}

export default defineConfig({
  lang: 'zh-CN', title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  description: '以软件产品开发生命周期为主线，探索 Personal Agent 组织 Agent Team 自主研发的协作条件、工程体系与专业方法。',
  // Leave both the fixed header and the parent trail visible on H1 deep links.
  scrollOffset: 166,
  base: '/', lastUpdated: false, appearance: false,
  outDir: '../review/site',
  transformPageData(page) {
    const route = '/' + page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const channel = channels.get(route)
    page.frontmatter.bookArea = channel ? (auxiliary.has(channel) ? channel : 'main') : ''
    page.frontmatter.parents = parents.get(route) ?? []
    const i = sequence.findIndex(ch => ch.link.slice(1) + (ch.link.endsWith('/') ? 'index' : '') + '.md' === page.relativePath)
    const adjacent = (n: number) => i>=0 && sequence[n] ? {text: sequence[n].text, link:sequence[n].link} : false
    page.frontmatter.prev = adjacent(i-1)
    page.frontmatter.next = adjacent(i+1)
    if (page.relativePath === 'index.md') Object.assign(page.frontmatter,{sidebar:false,outline:false})
    if (/^(talks\/web|presentations\/)/.test(page.relativePath)) Object.assign(page.frontmatter, {
      bookArea:'presentation-channel', sidebar:false, parents:[], pageClass:'presentation-page', outline:false
    })
    // Long essays need in-page navigation. The directory already lists its sections.
    if (page.relativePath.startsWith('resources/')) Object.assign(page.frontmatter,{sidebar:false,outline:false,parents:[],pageClass:'resource-page'})
    if (page.relativePath === 'topics/index.md') page.frontmatter.outline = false
    if (page.frontmatter.outline === false || !page.headers.length) page.frontmatter.aside = false
  },
  markdown: {
    headers: { level: [2, 3] },
    config(md) {
      labelTables(md)
      captionFigures(md)
      // Preserve links from existing source, including the PDF-bound lecture.
      md.core.ruler.before('normalize','book-overview-links',state=>{
        state.src = withChanges(state.src).replace(/\]\(\.\.\/index\.md#(?!(?:practice-resources|skills-[a-z-]+|presentations)\b)/g,'](../read/index.md#')
      })
      // Relative paths in the repository, site-root paths in the published HTML.
      const linkOpen = md.renderer.rules.link_open
      md.renderer.rules.link_open = (tokens, index, options, env, self) => {
        const link = tokens[index]
        if (link.attrGet('class') === 'header-anchor') {
          const heading = link.attrGet('aria-label')?.replace(/^Permalink to "(.+)"$/, '$1').replace(/\s*\{#[^}]+\}$/, '')
          // Group headings on the book map link to their opening chapter.
          if (heading) link.attrSet('aria-label', '定位到“' + heading.replace(/^\[([^\]]+)\]\([^)]+\)$/, '$1') + '”')
        }
        return linkOpen ? linkOpen(tokens,index,options,env,self) : self.renderToken(tokens,index,options)
      }
      const image = md.renderer.rules.image!
      md.renderer.rules.image = (tokens, index, options, env, self) => {
        const token = tokens[index]
        const src = token.attrGet('src')
        if (src?.includes('/public/')) token.attrSet('src', '/' + src.split('/public/')[1])
        // Reserve local figures' actual aspect ratio before cross-chapter scrolling.
        const localSvg = src?.match(/\/public\/([\w.-]+\.svg)$/)
        if (localSvg) {
          const svg = readFileSync(new URL('../public/' + localSvg[1], import.meta.url), 'utf8')
          const size = svg.match(/<svg\b[^>]*\bviewBox=["']0\s+0\s+(\d+)\s+(\d+)["']/)
          if (size) {
            token.attrSet('width', size[1])
            token.attrSet('height', size[2])
          }
        }
        if (src?.includes('/public/lecture/')) {
          token.attrSet('loading','lazy')
          token.attrSet('decoding','async')
          token.attrSet('width','1920')
          token.attrSet('height','1080')
        }
        const tag = image(tokens, index, options, env, self)
        if (localSvg || src?.includes('/public/lecture/')) {
          const label = md.utils.escapeHtml('放大查看' + (token.content || '图示'))
          return '<span class="book-figure book-diagram">' + tag +
            '<button hidden type="button" class="figure-open" aria-label="' + label +
            '" aria-haspopup="dialog">放大查看</button></span>'
        }
        return tag
      }
    }
  },
  head: [
    ['meta', {name: 'robots', content:'noindex,nofollow'}],
    ['link', {rel: 'icon', type: 'image/svg+xml', href: '/mark.svg'}]
  ],
  themeConfig: {
    sidebarMenuLabel: '目录', outlineTitle: '本章导航',
    siteTitle: 'Product Agent Team',
    logo: {src: '/mark.svg', alt: ''},
    sidebar: {
      ...Object.fromEntries([...channels].filter(([link, id]) =>
        id === 'reference-channel' && !/^\/(lookup|topics\/roles)\//.test(link)
      ).map(([link]) => [link+'.md', section('reference-channel')])),
      '/topics/roles/':section('reference-channel'), '/topics/':section('topic-channel'), '/lookup/':section('reference-channel'),
      '/talks/':[], '/presentations/':[], '/resources/':[], '/':sidebar(body)
    },
    bookLinks: [
      {id:'main',text:'主线',href:sequence[0].link+'.html'},
      ...['topic-channel','reference-channel','resources-channel','presentation-channel'].map(id=>{
        const t=chapters.find(e=>e.id===id)!
        return {id, text:id==='presentation-channel'?'prezi':id==='topic-channel'?'专题':t.text,href:t.items[0].items[0].link}
      }),
      {id:'repository',text:'github',href:'https://github.com/irideas/product-agent-team-book'}
    ],
    search: {provider:'local', options:{
      miniSearch: { options: { tokenize: indexTerms } },
      // The search index needs individual headings to reach a card. The book
      // itself keeps native disclosures, with one original fragment per card.
      _render(source, env, md) {
        const html = md.render(source, env)
        if (env.frontmatter?.search === false) return ''
        return html.replace(/<details class="result-card" id="(aws-l\d+)">\s*<summary>(.*?)<\/summary>/g,
          '<h3>$2<a href="#$1"></a></h3><details>')
      },
      translations:{
      button:{buttonText:'搜索全书',buttonAriaLabel:'搜索全书'},
      modal:{displayDetails:'显示正文摘录',resetButtonTitle:'清空搜索',backButtonTitle:'返回',
        noResultsText:'未找到相关内容',footer:{selectText:'打开',navigateText:'选择',closeText:'关闭'}}
    }}},
    outline: {level:[2,3],label:'本章导航'},
    docFooter: {prev:'上一章', next:'下一章'}, outlineBadges: false,
    returnToTopLabel:'返回顶部', darkModeSwitchLabel:'切换主题'
  }
})
