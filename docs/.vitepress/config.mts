import { defineConfig } from 'vitepress'
import { buildSidebar } from './notes'
import { repoUrl, subjects } from './subjects'

export default defineConfig({
  // GitHub Pages 주소가 /security-playground/ 아래이므로 저장소 이름을 바꾸면 같이 바꾼다.
  base: '/security-playground/',
  lang: 'ko-KR',
  title: 'Security Playground',
  description: '보안과 데이터베이스를 공부하며 정리한 노트',
  // 기기가 어두운 모드여도 항상 흰 화면으로 보인다.
  appearance: false,
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: 'localhostLinks',
  srcExclude: ['**/_*.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/security-playground/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['meta', { name: 'color-scheme', content: 'light' }]
  ],
  markdown: {
    theme: 'github-light',
    config(md) {
      // 넓은 표는 좁은 화면에서 표만 옆으로 밀리게 한다.
      md.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n'
      md.renderer.rules.table_close = () => '</table></div>\n'
    },
    container: {
      tipLabel: '요약',
      infoLabel: '참고',
      warningLabel: '헷갈리는 점',
      dangerLabel: '주의',
      detailsLabel: '펼쳐 보기'
    }
  },
  transformPageData(page) {
    // 글 목록은 과목 화면에 두고, 글 옆에는 메뉴를 띄우지 않는다.
    page.frontmatter.sidebar ??= false
  },
  themeConfig: {
    nav: subjects.map((s) => ({ text: s.title, link: `/${s.dir}/`, activeMatch: `^/${s.dir}/` })),
    sidebar: buildSidebar(),
    socialLinks: [{ icon: 'github', link: repoUrl, ariaLabel: 'GitHub 저장소' }],
    editLink: { pattern: `${repoUrl}/edit/main/docs/:path`, text: '이 글 고치기' },
    outline: { level: [2, 3], label: '차례' },
    docFooter: { prev: '이전 글', next: '다음 글' },
    lastUpdated: { text: '마지막 수정', formatOptions: { dateStyle: 'medium', forceLocale: true } },
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    externalLinkIcon: true,
    notFound: {
      title: '페이지를 찾을 수 없어요',
      quote: '주소가 바뀌었거나 지워진 글이에요.',
      linkText: '첫 화면으로',
      linkLabel: '첫 화면으로'
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            displayDetails: '자세히 보기',
            resetButtonTitle: '지우기',
            backButtonTitle: '닫기',
            noResultsText: '찾은 글이 없어요:',
            footer: { selectText: '열기', navigateText: '이동', closeText: '닫기' }
          }
        }
      }
    }
  }
})
