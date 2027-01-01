import { subjects } from '../subjects'
import { data } from './notes.data'

export const subjectName = (dir: string) => subjects.find((s) => s.dir === dir)?.title ?? dir

/** 2027-01-01 → 2027년 1월 1일 */
export function koDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${y}년 ${m}월 ${d}일`
}

/** 과목 안에서는 order 순서로, 없으면 뒤에 최근 글부터 둔다. */
export const notesOf = (dir: string) => data.filter((n) => n.dir === dir).sort((a, b) => a.order - b.order)
