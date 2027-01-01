---
date: 2027-01-01
order: 20
description: DAC, MAC, RBAC는 무엇으로 권한을 정할까. Bell-LaPadula와 Biba는 어느 방향을 막을까.
---

<script setup>
import Flow from './_access-control-models/Flow.vue'
</script>

# 접근통제 모델

::: tip
- **DAC**는 소유자, **MAC**은 중앙의 정책, **RBAC**는 역할로 [권한을 정한다](#dac-mac-rbac).
- <b class="blue">Bell-LaPadula는 기밀성</b>, <b class="orange">Biba는 무결성</b>을 지킨다. [막는 방향은 정반대다](#bell-lapadula와-biba).
:::

## DAC, MAC, RBAC

| 방식 | 권한을 정하는 것 | 기억할 점 |
| --- | --- | --- |
| **DAC** 임의적<br>Discretionary | 소유자의 재량 | 유연하지만 트로이목마에 약하다 |
| **MAC** 강제적<br>Mandatory | 중앙의 정책, 보안 등급 | 소유자도 바꾸지 못한다 |
| **RBAC** 역할 기반<br>Role-Based | 맡은 역할 | 담당자가 바뀌면 역할만 바꾼다 |

## Bell-LaPadula와 Biba

둘 다 등급으로 판단하는 **MAC 모델**이다. 주체(사용자)가 읽고 쓸 때 정보가 흐르는 방향을 화살표로 그렸다.

<Flow />

| 규칙 | <span class="blue">Bell-LaPadula</span> | <span class="orange">Biba</span> |
| --- | --- | --- |
| **단순 속성**: 읽기 | No Read Up | No Read Down |
| **스타(\*) 속성**: 쓰기 | No Write Down | No Write Up |

Bell-LaPadula의 **강한 스타 속성**은 같은 등급에서만 읽고 쓰게 한다.

## 헷갈리는 짝

| 짝 | 앞의 것 | 뒤의 것 |
| --- | --- | --- |
| ACL과 자격 목록 | 객체마다 주체를 적는다 | 주체마다 객체를 적는다 |
| 정적과 동적 직무 분리 | 함께 배정하지 못한다 | 한 세션에서 함께 쓰지 못한다 |
| Biba와 Clark-Wilson | 등급으로 무결성을 지킨다 | 정해진 절차와 직무 분리로 무결성을 지킨다 |

## 확인 문제

**1.** 등급이 극비, 비밀, 일반 순으로 높다. Bell-LaPadula의 단순 속성과 스타 속성만 적용할 때, 비밀 등급의 주체가 할 수 있는 일은?

1. 극비 문서를 읽는다
2. 일반 문서에 쓴다
3. 극비 문서에 보지 않고 쓴다
4. 극비 문서를 읽으면서 고친다

::: details 정답
**3번.** 위에 쓰는 것은 막지 않는다. 1번과 4번은 위를 읽고, 2번은 아래에 쓴다.
:::

**2.** 잘못 짝지은 것은?

1. DAC: 소유자가 동료에게 읽기 권한을 준다
2. MAC: 소유자가 재량으로 등급 규칙을 풀어 준다
3. RBAC: 역할을 바꾸면 권한도 바뀐다
4. Biba: 자기보다 낮은 등급의 객체를 읽지 못한다

::: details 정답
**2번.** 소유자의 재량으로 정하는 것은 DAC다.
:::

::: details 더 알아두기
- 책에 따라 접근제어, 단순 보안 규칙, 스타 보안 규칙이라고도 쓴다.
- Biba의 등급은 비밀의 정도가 아니라 믿을 수 있는 정도다.
- Bell-LaPadula는 등급이 맞아도 접근 행렬에서 허용해야 한다(임의적 보안 속성).
- Biba는 자기보다 등급이 높은 주체를 호출하지 못하게 한다(호출 속성).
:::

::: details 참고한 문서
- [NIST, Assessment of Access Control Systems (NISTIR 7316)](https://www.govinfo.gov/content/pkg/GOVPUB-C13-c259b09b0a792f1b4ec649f11a1d62f8/pdf/GOVPUB-C13-c259b09b0a792f1b4ec649f11a1d62f8.pdf)
- [NIST, Role Based Access Control FAQs](https://csrc.nist.gov/projects/role-based-access-control/faqs)
- [NIST 용어집, Mandatory Access Control](https://csrc.nist.gov/glossary/term/mandatory_access_control)
- [Bell과 LaPadula의 1976년 보고서](https://apps.dtic.mil/sti/pdfs/ADA023588.pdf)
- [Biba의 1977년 보고서](https://apps.dtic.mil/sti/tr/pdf/ADA039324.pdf)
- [코넬대 강의 노트, Clark-Wilson](https://www.cs.cornell.edu/courses/cs513/2005fa/L12.html)
:::
