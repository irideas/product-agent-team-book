import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Product Agent Team', lang: 'zh-CN',
  description: '电子书 2.0 开发试读，未正式出版',
  head: [['meta', { name: 'robots', content: 'noindex' }]],
  themeConfig: {
    sidebar: [{
      text: '2.0 · 试读',
      items: [
        { text: '能通知同事出发吗', link: '/' },
        { text: '三项研究与问题地图', link: '/foundations' },
        { text: '一次查询的九个判断', link: '/query' },
        { text: '组织与换任', link: '/teams' },
        { text: 'P26 委托与决定', link: '/p26' },
        { text: '核验一个交付组合', link: '/engineering' },
        { text: 'P18 评价与接收', link: '/p18' },
        { text: 'P30 改进与收尾', link: '/p30' },
        { text: '范围与预算谁能决定', link: '/roles' },
        { text: '查阅专业成果', link: '/cards' }
      ]
    }],
    search: { provider: 'local', options: { translations: {
      button: { buttonText: '查找', buttonAriaLabel: '搜索试读稿' },
      modal: {
        noResultsText: '没有找到相关段落', resetButtonTitle: '重置',
        footer: { selectText: '打开', navigateText: '选择', closeText: '关闭' }
      }
    } } },
    outline: { level: [2, 3], label: '本页' },
    sidebarMenuLabel: '目录', returnToTopLabel: '回到开头',
    docFooter: { prev: '上一篇', next: '下一篇' }
  }
})
