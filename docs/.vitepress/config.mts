import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN', title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  description: '产品责任、专业团队与用户实际所得之间的关系',
  base: '/', lastUpdated: false, appearance: false,
  markdown: {
    config(md) {
      // Relative paths in the repository, site-root paths in the published HTML.
      const image = md.renderer.rules.image!
      md.renderer.rules.image = (tokens, index, options, env, self) => {
        const token = tokens[index]
        const src = token.attrGet('src')
        if (src?.startsWith('./public/')) token.attrSet('src', '/' + src.slice(9))
        return image(tokens, index, options, env, self)
      }
    }
  },
  head: [['meta', {name: 'robots', content:'noindex,nofollow'}]],
  themeConfig: {
    siteTitle: '产品开发 · 概念设计',
    nav: [{text:'总图', link:'/#map'}, {text:'产品责任',link:'/#owner'}, {text:'专业团队',link:'/#team'}],
    outline: {level:[2,3],label:'本页结构'}, outlineTitle:'本页结构',
    docFooter: {prev:'上篇', next:'下篇'}, outlineBadges: false,
    returnToTopLabel:'返回顶部', darkModeSwitchLabel:'切换主题'
  }
})
