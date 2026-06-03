import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Claude Code 实战教程',
  description: '通过真实项目学习 Claude Code 的完整实战教程',
  lang: 'zh-CN',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#6366F1' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:locale', content: 'zh_CN' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      {
        text: '入门实战',
        items: [
          { text: '01 - 第一个项目', link: '/docs/01-第一个项目' },
          { text: '02 - 代码重构', link: '/docs/02-代码重构' },
          { text: '03 - 添加功能', link: '/docs/03-添加功能' }
        ]
      },
      {
        text: '进阶实战',
        items: [
          { text: '04 - 多模块项目', link: '/docs/04-多模块项目' },
          { text: '05 - 代码审查', link: '/docs/05-代码审查' },
          { text: '06 - 大型重构', link: '/docs/06-大型重构' }
        ]
      },
      {
        text: 'API 开发',
        items: [
          { text: '07 - 构建聊天机器人', link: '/docs/07-构建聊天机器人' },
          { text: '08 - 工具调用应用', link: '/docs/08-工具调用应用' },
          { text: '09 - MCP集成', link: '/docs/09-MCP集成' }
        ]
      },
      {
        text: '高级实战',
        items: [
          { text: '10 - 自动化工作流', link: '/docs/10-自动化工作流' },
          { text: '11 - 自定义扩展', link: '/docs/11-自定义扩展' },
          { text: '12 - 企业级项目', link: '/docs/12-企业级项目' }
        ]
      },
      {
        text: '附录',
        items: [
          { text: '常用技能', link: '/docs/附录A-常用技能' },
          { text: '工具清单', link: '/docs/附录B-工具清单' },
          { text: '最佳实践', link: '/docs/附录C-最佳实践' },
          { text: 'FAQ', link: '/docs/附录D-FAQ' }
        ]
      }
    ],

    sidebar: {
      '/docs/': [
        {
          text: '📖 入门实战',
          collapsed: false,
          items: [
            { text: '01 - 第一个项目', link: '/docs/01-第一个项目' },
            { text: '02 - 代码重构', link: '/docs/02-代码重构' },
            { text: '03 - 添加功能', link: '/docs/03-添加功能' }
          ]
        },
        {
          text: '🚀 进阶实战',
          collapsed: false,
          items: [
            { text: '04 - 多模块项目', link: '/docs/04-多模块项目' },
            { text: '05 - 代码审查', link: '/docs/05-代码审查' },
            { text: '06 - 大型重构', link: '/docs/06-大型重构' }
          ]
        },
        {
          text: '🔌 API 开发',
          collapsed: false,
          items: [
            { text: '07 - 构建聊天机器人', link: '/docs/07-构建聊天机器人' },
            { text: '08 - 工具调用应用', link: '/docs/08-工具调用应用' },
            { text: '09 - MCP集成', link: '/docs/09-MCP集成' }
          ]
        },
        {
          text: '⚡ 高级实战',
          collapsed: false,
          items: [
            { text: '10 - 自动化工作流', link: '/docs/10-自动化工作流' },
            { text: '11 - 自定义扩展', link: '/docs/11-自定义扩展' },
            { text: '12 - 企业级项目', link: '/docs/12-企业级项目' }
          ]
        },
        {
          text: '📚 附录',
          collapsed: false,
          items: [
            { text: 'A - 常用技能', link: '/docs/附录A-常用技能' },
            { text: 'B - 工具清单', link: '/docs/附录B-工具清单' },
            { text: 'C - 最佳实践', link: '/docs/附录C-最佳实践' },
            { text: 'D - FAQ', link: '/docs/附录D-FAQ' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/anthropics/claude-code' }
    ],

    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2026 Claude Code Tutorial'
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '页面导航'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    }
  }
})
