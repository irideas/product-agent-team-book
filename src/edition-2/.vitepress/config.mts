import { defineConfig } from 'vitepress'
import groups from '../contents.json'
import publication from '../build.json'

const segmenter = new Intl.Segmenter('zh', { granularity: 'word' })
function indexTerms(text: string, field?: string) {
  const tokens = text.split(/[\n\r\p{Z}\p{P}]+/u)
  if (field !== 'title' && field !== 'text') return tokens
  const extra = new Set<string>()
  for (const [phrase] of text.matchAll(/\p{Script=Han}{2,}/gu)) {
    let previous = ''
    for (const { segment, index } of segmenter.segment(phrase)) {
      if (index && field === 'title') extra.add(phrase.slice(index))
      if (segment.length >= 2) extra.add(segment)
      if (previous && previous.length + segment.length >= 3) extra.add(previous + segment)
      previous = segment
    }
  }
  return tokens.concat([...extra])
}

const title = '探索 Personal Agent 组织 Agent Team 开展自主产品开发'
export default defineConfig({
  title, lang: 'zh-CN', base: '/2.0/',
  description: '怎样判断一项软件产品投入，组织两支团队，采用工程方法，核实用户实际所得。',
  themeConfig: {
    siteTitle: 'Product Agent Team',
    nav: [
      { text:'2.0 正文', link:'/' },
      ...(publication.presentation ? [{ text:'宣讲', link:'/presentation' }] : []),
      { text:'1.0 冻结版', link:'https://product-agent-team.irideas.pro/1.0/' }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/irideas/product-agent-team-book' }],
    sidebar: groups.map(([text, list]) => ({
      text: String(text), items: (list as string[][]).map(([id, name]) =>
        ({ text: name, link: id === 'index' ? '/' : '/' + id }))
    })),
    search: { provider:'local', options: {
      miniSearch: { options: { tokenize: indexTerms } },
      translations: {
        button: { buttonText:'查找', buttonAriaLabel:'搜索 2.0 正文' },
        modal: { noResultsText:'没有找到相关段落', resetButtonTitle:'重置',
          footer: { selectText:'打开', navigateText:'选择', closeText:'关闭' } }
      }
    } },
    outline: { level:[2,3], label:'本章导航' },
    sidebarMenuLabel:'全书目录',returnToTopLabel:'回到开头',
    docFooter: { prev:'上一篇', next:'下一篇' }
  }
})
