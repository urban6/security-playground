# Security Playground

보안과 데이터베이스를 공부하며 정리한 노트입니다. Markdown으로 쓰고 [VitePress](https://vitepress.dev)로 만듭니다.

사이트: https://urban6.github.io/security-playground/

흰 화면에 글이 위에서 아래로 이어지는 블로그 모양입니다. 기기가 어두운 모드여도 흰 화면으로 보입니다.

## 글 추가

과목 폴더에 `.md` 파일을 하나 만들고 `main`에 올리면 목록과 검색에 자동으로 들어갑니다.

| 폴더 | 과목 |
| --- | --- |
| `docs/infosec` | 정보보호 |
| `docs/system-network` | 시스템·네트워크 보안 |
| `docs/database` | 데이터베이스 |

```md
---
date: 2027-01-01
description: 목록에 보일 한두 문장
---

# 제목

::: tip
- 이것만 읽어도 복습이 되는 핵심
- 두세 줄
:::

본문
```

- 파일 이름이 주소가 됩니다. 영문 소문자와 하이픈을 권합니다. 예: `digital-signature.md`
- `description`이 없으면 첫 문단이 목록에 보입니다.
- 첫 화면의 최근 글은 `date` 순서입니다. 과목 안에서는 `order`가 작은 글이 먼저 나오고, `order`가 없으면 뒤에 붙습니다.
- 요약 아래의 목차와 첫 화면, 과목 화면의 색인은 `#`, `##` 제목에서 저절로 만들어집니다.
- 이름이 `_`로 시작하는 파일은 올라가지 않습니다.
- 본문에 `<T>`나 이중 중괄호를 쓸 때는 백틱으로 감쌉니다. 그대로 쓰면 빌드가 실패합니다.

### 길이와 색

- 휴대폰에서 몇 번 넘기면 끝나는 길이로 씁니다. 문단보다 짧은 줄, 작은 표, 그림을 먼저 씁니다.
- 같은 말은 한 번만 적습니다. 곁가지와 참고한 문서는 글 끝의 `::: details`에 접어 둡니다.
- 포인트 색은 파랑 하나입니다. 두 가지를 견줄 때만 `<span class="blue">`와 `<span class="orange">`를 짝으로 씁니다. 색은 `docs/.vitepress/theme/style.css` 위쪽에서 바꿉니다.

### 자주 쓰는 것

- `::: tip` 글 맨 위의 요약. 제목 바로 아래에 둡니다. `[낱말](#제목)`처럼 적으면 그 내용을 설명하는 곳으로 갑니다.
- `::: details 질문` 누르면 답이 펼쳐지는 확인 문제
- `::: warning` 헷갈리는 점
- 상자는 모두 `:::`로 닫습니다.
- 그 글에만 쓰는 그림은 글 옆에 `_`로 시작하는 폴더를 만들어 Vue 컴포넌트로 둡니다. 예: `docs/infosec/_access-control-models`

### 컴퓨터에서

```bash
npm ci
npm run docs:dev   # http://localhost:5173/security-playground/
```

### 휴대폰에서

사이트의 과목 화면 아래에서 **새 글 쓰기**를 누르면 글 틀이 채워진 편집 화면이 열립니다.

## 글꼴

[Pretendard](https://github.com/orioncactus/pretendard), SIL Open Font License 1.1
