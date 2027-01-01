// 과목 목록. 과목을 늘리려면 여기에 한 줄 추가하고 docs/<dir>/index.md를 만든다.
export interface Subject {
  dir: string
  title: string
  desc: string
}

export const subjects: Subject[] = [
  { dir: 'infosec', title: '정보보호', desc: '암호, 인증, 접근 통제, 보안 프로토콜, 관리 체계' },
  { dir: 'system-network', title: '시스템·네트워크 보안', desc: '운영체제, 프로토콜, 공격 기법과 방어, 로그 분석' },
  { dir: 'database', title: '데이터베이스', desc: '모델링, 정규화, SQL, 트랜잭션, 인덱스와 튜닝' }
]

export const repoUrl = 'https://github.com/urban6/security-playground'
