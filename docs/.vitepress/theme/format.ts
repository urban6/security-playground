import { subjects } from '../subjects'

export const subjectName = (dir: string) => subjects.find((s) => s.dir === dir)?.title ?? dir

/** 2027-01-01 → 2027년 1월 1일 */
export function koDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${y}년 ${m}월 ${d}일`
}
