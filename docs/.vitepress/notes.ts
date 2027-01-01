// docs/<과목>/ 아래의 .md 파일에서 제목, 요약, 순서를 읽는다. 파일만 추가하면 목록에 자동으로 나온다.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'
import { subjects } from './subjects'

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/** 제목은 frontmatter의 title, 본문의 첫 # 제목, 파일 이름 순서로 정한다. */
export function titleOf(src: string, fallback: string): string {
  const { front, body } = split(src)
  const fromFront = field(front, 'title')
  if (fromFront) return fromFront
  const heading = body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').match(/^#\s+(.+)$/m)
  return heading ? heading[1].replace(/[`*]/g, '').trim() : fallback
}

function split(src: string) {
  const m = src.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  return m ? { front: m[1], body: m[2] } : { front: '', body: src }
}

function field(front: string, key: string): string | undefined {
  const m = front.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'))
  return m?.[1].replace(/^(['"])(.*)\1$/, '$2') || undefined
}

interface Entry {
  order: number
  item: DefaultTheme.SidebarItem
}

function readDir(dir: string, base: string): DefaultTheme.SidebarItem[] {
  const entries: Entry[] = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name.startsWith('_')) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      // 하위 폴더는 접히는 묶음이 된다. 글이 없는 폴더(이미지 등)는 뺀다.
      const items = readDir(full, `${base}${e.name}/`)
      if (!items.length) continue
      const index = path.join(full, 'index.md')
      const src = fs.existsSync(index) ? fs.readFileSync(index, 'utf8') : ''
      entries.push({
        order: orderOf(src),
        item: { text: titleOf(src, e.name), link: src ? `${base}${e.name}/` : undefined, collapsed: false, items }
      })
    } else if (e.name.endsWith('.md') && e.name !== 'index.md') {
      const src = fs.readFileSync(full, 'utf8')
      const slug = e.name.slice(0, -3)
      entries.push({ order: orderOf(src), item: { text: titleOf(src, slug), link: `${base}${slug}` } })
    }
  }
  return entries
    .sort((a, b) => a.order - b.order || a.item.text!.localeCompare(b.item.text!, 'ko', { numeric: true }))
    .map((e) => e.item)
}

/** frontmatter에 order가 있으면 그 순서로, 없으면 뒤에 가나다순으로 둔다. */
function orderOf(src: string): number {
  const n = Number(field(split(src).front, 'order'))
  return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER
}

/** 화면에는 보이지 않고, 글 아래의 이전 글과 다음 글을 과목 안에서 잇는 데 쓴다. */
export function buildSidebar(): DefaultTheme.SidebarMulti {
  return Object.fromEntries(
    subjects.map((s) => [`/${s.dir}/`, readDir(path.join(docsDir, s.dir), `/${s.dir}/`)])
  )
}

/** 목록에 보일 한두 문장. frontmatter의 description, 없으면 첫 문단을 쓴다. */
export function summaryOf(src: string): string {
  const { front, body } = split(src)
  const fromFront = field(front, 'description')
  if (fromFront) return fromFront
  const text = body
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .find((b) => b && !/^(#|:::|<|\||[-*+]\s|\d+\.\s|>|!\[)/.test(b))
  if (!text) return ''
  const plain = text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
  return plain.length > 120 ? `${plain.slice(0, 120).trimEnd()}…` : plain
}
