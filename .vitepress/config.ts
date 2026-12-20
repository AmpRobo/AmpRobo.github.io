import { defineConfig, type DefaultTheme } from 'vitepress'

// https://vitepress.dev/reference/site-config
//
// Bilingual site, same layout as amphix-doc:
//   - English (default)  → docs/**/*.md       served at /
//   - Simplified Chinese → docs/zh/**/*.md    served at /zh/
// The home page is drawn by AmpRoboHome.vue, which holds the copy for both locales.

const GITHUB_URL = 'https://github.com/AmpRobo'
const DOCS_URL = 'https://amprobo.github.io/amphix-doc/'

type Labels = {
  openSource: string
  products: string
  services: string
  media: string
  contact: string
  docs: string
}

const en: Labels = {
  openSource: 'Open Source',
  products: 'Products',
  services: 'Services',
  media: 'Media',
  contact: 'Contact',
  docs: 'Docs',
}

const zh: Labels = {
  openSource: '开源',
  products: '产品',
  services: '服务',
  media: '荣誉',
  contact: '联系我们',
  docs: '文档',
}

// The nav bar follows the sections of the home page, then links to the developer docs.
function nav(l: Labels, prefix: string): DefaultTheme.NavItem[] {
  return [
    { text: l.openSource, link: `${prefix}/#open-source` },
    { text: l.products, link: `${prefix}/#products` },
    { text: l.services, link: `${prefix}/#services` },
    { text: l.media, link: `${prefix}/#media` },
    { text: l.contact, link: `${prefix}/#contact` },
    { text: l.docs, link: prefix ? `${DOCS_URL}zh/` : DOCS_URL },
  ]
}

export default defineConfig({
  title: 'AmpRobo',
  srcDir: 'docs',
  // Organization site: served from https://amprobo.github.io/
  base: '/',
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/logo.png' }],
    ['meta', { name: 'theme-color', content: '#0077be' }],
    // Display face for the home page headings (AmpRoboHome.vue); falls back to the theme font offline
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap' },
    ],
    ['meta', { property: 'og:title', content: 'AmpRobo' }],
    ['meta', { property: 'og:description', content: 'Amphibious mobile manipulators with a screw-drive mechanism, open-source robotics software and underwater inspection services.' }],
    ['meta', { property: 'og:image', content: 'https://amprobo.github.io/img/services/hull-cleaning.png' }],
  ],

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'Amphibious mobile manipulators with a screw-drive mechanism, open-source robotics software and underwater inspection services.',
      themeConfig: {
        nav: nav(en, ''),
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      description: '螺旋驱动两栖移动作业机器人、开源机器人软件与水下检测服务。',
      themeConfig: {
        nav: nav(zh, '/zh'),
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳到正文',
        notFound: {
          title: '页面未找到',
          quote: '你要找的页面不存在，可能已被移动或删除。',
          linkLabel: '返回首页',
          linkText: '返回首页',
        },
      },
    },
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logo.png',
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
  },
})
