import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '产品智能体团队',
  description: '从个人委托到工作交接',
  // Only these two manuscripts are selected for the engineering check.
  srcExclude: ['chapters/!(help|work).md'],
  vite: {
    server: { strictPort: true },
    preview: { strictPort: true }
  },
  themeConfig: {
    sidebar: [
      { text: '个人智能体怎样协助', link: '/chapters/help' },
      { text: '一项工作如何接续', link: '/chapters/work' }
    ],
    outline: { label: '本文目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' }
  }
})
