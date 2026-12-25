// 仅供独立交验。依开篇稿图逐项取证，不由站点配置反向生成，也不参与构建。
export const expected = [
  {
    source: 'index.md', label: '首页',
    title: '探索 Personal Agent 组织 Agent Team 开展自主产品开发',
    excerpt: '问题还没发出去',
    anchors: ['subject', 'overview', 'start'],
    references: ['/chapters/introduction.html'],
    images: ['core-1.svg']
  },
  {
    source: 'chapters/introduction.md', label: '起读',
    title: '为什么助手越忙，人仍要反复接手',
    excerpt: '征询意见的材料根本没有发出去',
    anchors: ['intro-products', 'intro-benefits', 'intro-foundation', 'versions', 'continuity',
      'workplace', 'inheritance', 'intro-prototype', 'intro-domains', 'intro-next'],
    references: ['/chapters/foundations.html'],
    images: ['core-2.svg']
  },
  {
    source: 'chapters/foundations.md', label: '总纲',
    title: '怎样把托付变成可判断的产品结果',
    excerpt: '书还在，眼前却是首页',
    anchors: ['purpose', 'models', 'studies', 'engineering', 'organization', 'product',
      'outcomes', 'book-case', 'map', 'handover'],
    references: ['/chapters/introduction.html#intro-next', '/chapters/delegation.html'],
    images: ['core-4.svg']
  },
  {
    source: 'chapters/delegation.md', label: '托付',
    title: '决定做什么，哪些事可以交出去',
    excerpt: '什么选择仍要由你作',
    anchors: ['intent', 'inquiry', 'evidence', 'initiative', 'arrangements', 'fit', 'decisions',
      'practice-26', 'return', 'correction', 'silence', 'handover', 'benefit'],
    references: ['/chapters/introduction.html#continuity']
  }
]
