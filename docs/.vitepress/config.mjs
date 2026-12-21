import { defineConfig } from 'vitepress'

export default defineConfig({
  // Preserve document IDs in the local search index across clean checkouts.
  buildConcurrency: 1,
  vite: { plugins: [{
    name: 'book-client-packages',
    apply: 'build',
    generateBundle(_, bundle) {
      const packages = new Set()
      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk') continue
        for (const key of Object.keys(item.modules)) {
          const id = key.replaceAll('\\', '/').split('/node_modules/').at(-1)
          if (id === key.replaceAll('\\', '/')) continue
          packages.add(id.split('/').slice(0, id.startsWith('@') ? 2 : 1).join('/'))
        }
      }
      console.log('Included dependencies', [...packages].sort().join(', '))
    }
  }] },
  lang: 'zh-CN',
  title: '个人 AI 助手与智能体团队：把想法做成产品',
  titleTemplate: ':title · 把想法做成产品',
  description: '软件产品研发中的分工、可靠交付与持续改进',
  appearance: false,
  head: [['link', { rel: 'icon', href: '/mark.svg' }]],
  themeConfig: {
    siteTitle: '把想法做成产品',
    logo: '/mark.svg',
    nav: [{ text: '导读', link: '/' }, { text: '读全书', link: '/read/delegate', activeMatch: '/read/' }, { text: '专业参照', link: '/reference/guide', activeMatch: '/reference/' }, { text: '宣讲附录', link: '/talks' }],
    sidebar: {
      "/read/": [
        {
          "text": "一　谁能长期代表委托人",
          "items": [
            {
              "text": "代表与持续委托",
              "link": "/read/delegate"
            },
            {
              "text": "谁可以改承诺",
              "link": "/read/mandate"
            }
          ]
        },
        {
          "text": "二　团队凭什么独立承责",
          "items": [
            {
              "text": "专业责任与决定权",
              "link": "/read/team"
            }
          ]
        },
        {
          "text": "三　软件产品承诺了什么",
          "items": [
            {
              "text": "发现、定义与改变的边界",
              "link": "/read/product"
            },
            {
              "text": "投入、采用与真实受益",
              "link": "/read/value"
            },
            {
              "text": "业务事实与多种模型",
              "link": "/read/models"
            }
          ]
        },
        {
          "text": "四　不同专业如何共同交付",
          "items": [
            {
              "text": "跨越九个阶段的专业判断",
              "link": "/read/phases"
            },
            {
              "text": "十四种专业贡献",
              "link": "/read/roles"
            },
            {
              "text": "15A　通用工程体系",
              "link": "/read/system"
            },
            {
              "text": "方法的组合与取舍",
              "link": "/read/methods"
            }
          ]
        },
        {
          "text": "五　换人后，工作如何接续",
          "items": [
            {
              "text": "按用途辨认事实源",
              "link": "/read/information"
            },
            {
              "text": "哪份规则现在有效",
              "link": "/read/handover"
            }
          ]
        },
        {
          "text": "六　Web 产品怎样才算可用",
          "items": [
            {
              "text": "从特性到用户任务",
              "link": "/read/web"
            },
            {
              "text": "隐私、身份与可访问性",
              "link": "/read/privacy"
            },
            {
              "text": "真实入口与限时保护",
              "link": "/read/evidence"
            },
            {
              "text": "配置、回归和分批开放",
              "link": "/read/release"
            }
          ]
        },
        {
          "text": "七　怎样逐步扩大委派",
          "items": [
            {
              "text": "自主性与异常接管",
              "link": "/read/autonomy"
            },
            {
              "text": "试一试 · 通行证",
              "link": "/read/try"
            }
          ]
        }
      ],
      "/talk/": [
        {
          "text": "宣讲附录",
          "items": [
            {
              "text": "两种读路",
              "link": "/talks"
            },
            {
              "text": "从想法到交付",
              "link": "/talk/main"
            },
            {
              "text": "讲者备注与练习",
              "link": "/talk/guide"
            },
            {
              "text": "会议室预约",
              "link": "/talk/room"
            }
          ]
        }
      ],
      "/reference/": [
        {
          "text": "专业参照",
          "items": [
            {
              "text": "读法与适用边界",
              "link": "/reference/guide"
            },
            {
              "text": "从角色反查",
              "link": "/reference/owners"
            },
            {
              "text": "从实践反查",
              "link": "/reference/practices"
            },
            {
              "text": "术语辨析",
              "link": "/reference/terms"
            },
            {
              "text": "信源、吸收与取舍",
              "link": "/reference/sources"
            }
          ]
        },
        {
          "text": "阶段中的专业成果",
          "items": [
            {
              "text": "Discover",
              "link": "/reference/discover"
            },
            {
              "text": "Define",
              "link": "/reference/define"
            },
            {
              "text": "Design",
              "link": "/reference/design"
            },
            {
              "text": "Plan",
              "link": "/reference/plan"
            },
            {
              "text": "Build",
              "link": "/reference/build"
            },
            {
              "text": "Verify",
              "link": "/reference/verify"
            },
            {
              "text": "Launch",
              "link": "/reference/launch"
            },
            {
              "text": "Operate",
              "link": "/reference/operate"
            },
            {
              "text": "Iterate",
              "link": "/reference/iterate"
            }
          ]
        }
      ]
    },
    outline: { label: '本页内容', level: 2 },
    sidebarMenuLabel: '章节', returnToTopLabel: '回到顶部',
    docFooter: { prev: '上一节', next: '下一节' },
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        detailedView: true,
        miniSearch: {
          options: {
            // 连续汉字逐双字索引，查询与构建共用同一独立函数。
            tokenize: (value) => {
              const runs = value.match(/[\u3400-\u9fff]+|[a-zA-Z0-9]+/g) || []
              return runs.flatMap(run => {
                if (!/^[\u3400-\u9fff]/.test(run) || run.length < 2) return [run]
                return Array.from({length:run.length - 1}, (_,i) => run.slice(i,i+2))
              })
            }
          },
          searchOptions:{ combineWith:'AND', fuzzy:false, prefix:true }
        },
        translations: {button: {buttonText: '搜书',buttonAriaLabel: '搜索全书'}, modal: {
          displayDetails: '显示上下文', resetButtonTitle: '清除', backButtonTitle: '返回', noResultsText: '没有找到', footer:{ selectText: '选择', selectKeyAriaLabel: '回车', navigateText:'切换', navigateUpKeyAriaLabel:'向上',navigateDownKeyAriaLabel:'向下',closeText:'关闭',closeKeyAriaLabel:'退出' }
        }}
      }
    }
  }
})
