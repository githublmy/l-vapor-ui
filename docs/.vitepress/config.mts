import { defineConfig } from 'vitepress'

// GitHub Pages 项目站点挂在仓库子路径下（https://<user>.github.io/l-vapor-ui/）
export default defineConfig({
  title: 'vapor-ui',
  description: '面向 uni-app x 蒸汽（Vapor）模式的组件库',
  base: '/l-vapor-ui/',
  lang: 'zh-CN',
  head: [['link', { rel: 'icon', href: '/l-vapor-ui/favicon.svg', type: 'image/svg+xml' }]],
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '组件', link: '/components/button', activeMatch: '/components/' },
      { text: '主题定制', link: '/guide/theming' },
      { text: '更新日志', link: '/guide/changelog' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '属性传值约定', link: '/guide/props-convention' },
            { text: '主题定制', link: '/guide/theming' },
            { text: '更新日志', link: '/guide/changelog' }
          ]
        }
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Text 文本', link: '/components/text' },
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Icon 图标', link: '/components/icon' }
          ]
        },
        {
          text: '布局与数据',
          items: [
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Cell 单元格', link: '/components/cell' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Tree 树形视图', link: '/components/tree' }
          ]
        }
      ]
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/githublmy/l-vapor-ui' }],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  }
})
