# Security Playground

보안과 데이터베이스를 공부하며 정리한 노트입니다. Markdown으로 쓰고 [VitePress](https://vitepress.dev)로 만듭니다.

사이트: https://urban6.github.io/security-playground/

## 글 추가

과목 폴더에 `.md` 파일을 하나 만들고 `main`에 올리면 메뉴, 목록, 검색에 자동으로 들어갑니다.

| 폴더 | 과목 |
| --- | --- |
| `docs/infosec` | 정보보호 |
| `docs/system-network` | 시스템·네트워크 보안 |
| `docs/database` | 데이터베이스 |

```md
---
date: 2027-01-01
---

# 제목

본문
```

- 파일 이름이 주소가 됩니다. 영문 소문자와 하이픈을 권합니다. 예: `digital-signature.md`
- `date`는 첫 화면의 최근 순서에 쓰입니다. 메뉴 순서를 정하려면 `order: 1`처럼 적습니다.
- 과목 안에 폴더를 만들면 메뉴에서 묶음이 됩니다. 묶음 이름은 그 폴더 `index.md`의 제목이고, 없으면 폴더 이름입니다. 이름이 `_`로 시작하는 파일은 올라가지 않습니다.
- 본문에 `<T>`나 이중 중괄호를 쓸 때는 백틱으로 감쌉니다. 그대로 쓰면 빌드가 실패합니다.

### 컴퓨터에서

```bash
npm ci
npm run docs:dev   # http://localhost:5173/security-playground/
```

새 파일은 개발 서버를 다시 켜야 메뉴에 나타납니다.

### 휴대폰에서

사이트의 과목 화면에서 **GitHub에서 새 글 쓰기**를 누르면 글 틀이 채워진 편집 화면이 열립니다.

## 강조 상자

`::: tip`, `::: info`, `::: warning`, `::: danger`, `::: details 제목`으로 열고 `:::`로 닫습니다.

## 글마다 디자인한 페이지

`docs/database/isolation-levels.md`가 견본입니다. frontmatter에 `aside: false`와 `pageClass: designed`를 적고, 아래 부품에 데이터를 넣어 씁니다. 그 글에만 쓰는 그림과 데이터는 글 옆에 `_`로 시작하는 폴더를 만들어 둡니다.

| 부품 | 쓰임 |
| --- | --- |
| `<StepTimeline>` | 두 주체가 주고받는 과정을 한 단계씩 넘겨 보기 |
| `<CompareTable>` | 기준을 바꿔 가며 보는 비교표 |
| `<QuizSet>` | 고르면 바로 이유가 나오는 확인 문제 |

새 부품은 `docs/.vitepress/theme/components`에 만들고 `theme/index.ts`에 등록합니다. 검색에는 `.md` 본문만 들어가므로, 찾고 싶은 낱말은 본문에도 적습니다.

## 글꼴

[Pretendard](https://github.com/orioncactus/pretendard), SIL Open Font License 1.1
