import { createContentLoader } from 'vitepress'
import { summaryOf, titleOf } from '../notes'

export interface Note {
  url: string
  title: string
  summary: string
  date: string
  dir: string
  /** 과목 안에서 공부하는 순서. 없으면 뒤에 둔다. */
  order: number
  /** 글의 ## 제목. 과목 화면의 색인에 쓴다. */
  sections: { title: string; slug: string }[]
}

declare const data: Note[]
export { data }

export default createContentLoader('*/**/*.md', {
  includeSrc: true,
  render: true,
  transform: (pages): Note[] =>
    pages
      .filter((p) => !p.url.endsWith('/') && !/\/_[^/]*$/.test(p.url))
      .map((p) => ({
        url: p.url,
        title: p.frontmatter.title ?? titleOf(p.src ?? '', decodeURI(p.url.split('/').pop()!)),
        summary: p.frontmatter.description ?? summaryOf(p.src ?? ''),
        date: toDate(p.frontmatter.date),
        dir: p.url.split('/')[1],
        order: Number(p.frontmatter.order ?? 9999),
        sections: sectionsOf(p.html ?? '')
      }))
      .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'ko'))
})

function sectionsOf(html: string) {
  return [...html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, slug, inner]) => ({
    slug,
    title: inner
      .replace(/<a class="header-anchor"[\s\S]*?<\/a>/, '')
      .replace(/<[^>]+>/g, '')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .trim()
  }))
}

function toDate(v: unknown): string {
  const d = v ? new Date(v as string) : null
  return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 10) : ''
}
