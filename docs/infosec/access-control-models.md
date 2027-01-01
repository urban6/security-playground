---
date: 2027-01-01
description: 권한을 정하는 기준으로 갈리는 DAC, MAC, RBAC와 기밀성, 무결성을 지키는 Bell-LaPadula, Biba 모델. 서로 헷갈리는 곳 위주로 정리했다.
---

<script setup>
import Flow from './_access-control-models/Flow.vue'
</script>

# 접근통제 모델

::: tip
- [DAC, MAC, RBAC](#dac-mac-rbac)는 **권한을 무엇으로 정하느냐**로 갈린다. 차례로 소유자의 재량, 중앙의 정책, 맡은 역할이다.
- [Bell-LaPadula](#bell-lapadula-기밀성)는 **기밀성** 모델이다. 위를 읽지 못하고(No Read Up) 아래에 쓰지 못한다(No Write Down).
- [Biba](#biba-무결성)는 **무결성** 모델이다. 방향이 정반대라 아래를 읽지 못하고(No Read Down) 위에 쓰지 못한다(No Write Up).
- 등급으로 판단하는 Bell-LaPadula와 Biba는 **둘 다 MAC**이다. [헷갈리는 짝](#헷갈리는-짝)은 표로 모았다.
:::

접근통제(access control)는 주체(subject)가 객체(object)에 무엇을 할 수 있는지 정하고 지키게 하는 일이다. 사용자와 프로세스가 주체이고, 파일과 데이터베이스가 객체다. 접근제어라고 쓴 책도 있는데 같은 말이다.

## DAC, MAC, RBAC

| 구분 | DAC | MAC | RBAC |
| --- | --- | --- | --- |
| 정하는 쪽 | 객체의 소유자 | 중앙의 정책 | 역할을 배정하는 관리자 |
| 판단 기준 | 주체의 신원 | 보안 등급 | 맡은 역할 |
| 강점 | 유연하다 | 엄격하다 | 사람이 바뀌어도 관리가 쉽다 |
| 약점 | 권한이 퍼지기 쉽다 | 유연하지 못하다 | 세밀한 예외를 두기 어렵다 |

### DAC, 임의적 접근통제

Discretionary Access Control. **소유자가 재량껏 권한을 준다.** 리눅스에서 파일 주인이 `chmod`로 권한을 바꾸는 것이 가까운 예다.

누가 무엇을 할 수 있는지를 표로 그리면 행이 주체, 열이 객체인 접근 행렬(access matrix)이 된다. 이 표를 나누어 저장하는 방법이 두 가지다.

- **접근통제 목록**(ACL, Access Control List): 객체마다 접근할 수 있는 주체를 적는다. 행렬의 열이다.
- **자격 목록**(capability list): 주체마다 접근할 수 있는 객체를 적는다. 행렬의 행이다.

약점은 권한을 준 뒤의 일을 막지 못한다는 것이다. 읽을 수 있는 사람이 내용을 복사해 남에게 넘길 수 있다. 프로그램은 실행한 사람의 권한으로 움직이므로 **트로이목마**에도 약하다.

### MAC, 강제적 접근통제

Mandatory Access Control. **중앙에서 정한 정책을 모든 주체와 객체에 똑같이 적용한다.** 주체의 인가 등급(clearance)과 객체에 붙은 보안 레이블(label)을 비교해 허용할지 정한다. 객체를 만든 소유자도 이 결정을 바꾸지 못한다.

### RBAC, 역할 기반 접근통제

Role-Based Access Control. **권한은 역할에 주고, 사용자는 역할을 받는다.** 담당자가 바뀌면 권한을 하나하나 고치지 않고 역할만 다시 배정한다. DAC나 MAC의 한 종류가 아니라 별도의 모델이다.

함께 나오는 것이 직무 분리(separation of duty)다. 충돌하는 일을 한 사람이 혼자 끝내지 못하게 한다.

- **정적 직무 분리**(SSD): 충돌하는 역할을 한 사용자에게 함께 **배정**하지 않는다.
- **동적 직무 분리**(DSD): 배정은 할 수 있지만 한 세션에서 함께 **활성화**하지 못한다.

## 정보가 흐르는 방향

Bell-LaPadula와 Biba의 금지 규칙은 모두 네 개다. 따로 외우면 섞이기 쉬우니 정보가 어디로 흐르는지를 본다. 읽으면 정보가 객체에서 주체로 오고, 쓰면 주체에서 객체로 간다.

<Flow />

Bell-LaPadula는 비밀이 아래로 새면 안 되므로 위로만 흐르게 한다. Biba는 믿을 수 없는 정보가 위를 더럽히면 안 되므로 아래로만 흐르게 한다. 허용된 화살표만 보면 한 모델 안에서는 방향이 모두 같다.

## Bell-LaPadula: 기밀성

1. **단순 보안 속성**(simple security property): **No Read Up.** 주체의 등급이 객체와 같거나 높을 때만 읽는다.
2. **스타 속성**(\*-property): **No Write Down.** 객체의 등급이 주체와 같거나 높을 때만 쓴다.
3. **강한 스타 속성**(strong \*-property): 읽기와 쓰기를 모두 하려면 등급이 **같아야** 한다.
4. **임의적 보안 속성**(discretionary security property): 등급이 맞아도 접근 행렬에서 허용된 접근이어야 한다.

아래에 쓰지 못하게 하는 까닭은 높은 등급의 주체가 읽은 비밀을 낮은 등급의 문서에 옮겨 적을 수 있기 때문이다. 위에서 본 트로이목마가 몰래 하는 일도 이것이다.

대신 위에 쓰는 것은 막지 않는다. 낮은 등급의 주체가 보지도 못하는 높은 등급의 문서를 망가뜨릴 수 있으므로 **무결성은 지키지 못한다.**

::: info 원래 보고서의 쓰기는 두 가지다
1976년 보고서는 쓰기를 둘로 나눈다. 보지 않고 쓰기만 하는 append는 같거나 높은 등급에, 보면서 고치는 write는 같은 등급에만 할 수 있다. 교과서의 스타 속성은 앞의 것을, 강한 스타 속성은 뒤의 것을 가리킨다고 보면 된다.
:::

## Biba: 무결성

Biba의 등급은 비밀의 정도가 아니라 **믿을 수 있는 정도**다.

1. **단순 무결성 속성**(simple integrity property): **No Read Down.** 객체의 등급이 주체와 같거나 높을 때만 읽는다.
2. **스타 무결성 속성**(integrity \*-property): **No Write Up.** 주체의 등급이 객체와 같거나 높을 때만 쓴다.
3. **호출 속성**(invocation property): 자기보다 등급이 높은 주체를 호출하지 못한다.

검증된 회계 프로그램이 출처를 모르는 파일을 읽으면 결과까지 믿을 수 없게 된다. 그래서 아래를 읽지 못하게 한다.

::: info 교과서의 Biba는 원래 보고서의 일부다
1977년 보고서에는 여러 정책이 나온다. 위의 세 규칙은 그중 엄격한 무결성(strict integrity) 정책이고, 흔히 Biba 모델이라고 하면 이것을 말한다.
:::

## 헷갈리는 짝

| 짝 | 구분하는 기준 |
| --- | --- |
| 단순 속성과 스타 속성 | 두 모델 모두 **단순은 읽기, 스타는 쓰기** |
| Bell-LaPadula와 Biba | 기밀성은 위로만, 무결성은 아래로만 흐른다 |
| Biba와 Clark-Wilson | 둘 다 무결성. Biba는 등급으로, Clark-Wilson은 정해진 절차(well-formed transaction)와 직무 분리로 지킨다 |
| ACL과 자격 목록 | ACL은 객체마다(열), 자격 목록은 주체마다(행) |
| 그룹과 역할 | 그룹은 사용자의 모음, 역할은 권한의 모음 |
| 정적과 동적 직무 분리 | 정적은 배정할 때, 동적은 세션에서 활성화할 때 막는다 |

이름도 책마다 다르다. 단순 보안 속성은 단순 보안 규칙, 스타 속성은 \*-속성이나 스타 보안 규칙이라고도 한다.

## 스스로 확인하기

등급은 극비, 비밀, 일반 순으로 높다고 하자.

**문제 1.** 비밀 등급의 주체에게 Bell-LaPadula의 단순 보안 속성과 스타 속성만 적용했다. 할 수 있는 일은?

1. 극비 문서를 읽는다
2. 일반 문서에 쓴다
3. 극비 문서에 내용을 보지 않고 쓴다
4. 극비 문서를 읽으면서 고친다

::: details 정답과 풀이
**3번.** 위로 쓰는 것은 스타 속성이 막지 않는다. 1번과 4번은 위를 읽으므로 단순 보안 속성에, 2번은 아래에 쓰므로 스타 속성에 걸린다.
:::

**문제 2.** 접근통제 방식과 상황을 잘못 짝지은 것은?

1. DAC: 파일을 만든 사람이 동료에게 읽기 권한을 준다
2. MAC: 문서의 소유자가 ACL을 고쳐 등급이 낮은 동료도 읽게 한다
3. MAC: 인가 등급이 문서의 등급보다 낮아 읽지 못한다
4. RBAC: 부서를 옮긴 직원의 역할을 바꾸자 권한도 함께 바뀐다

::: details 정답과 풀이
**2번.** 소유자가 재량으로 권한을 주는 것은 DAC다. MAC에서는 소유자도 정해진 정책을 바꾸지 못한다.
:::

**문제 3.** Biba 모델에 대한 설명으로 옳은 것은?

1. 비밀이 낮은 등급으로 새는 것을 막는다
2. 낮은 등급의 주체가 높은 등급의 객체에 쓸 수 있다
3. 높은 등급의 주체가 낮은 등급의 객체를 읽을 수 없다
4. 객체의 소유자가 재량으로 등급 규칙을 풀어 줄 수 있다

::: details 정답과 풀이
**3번.** No Read Down이다. 1번은 기밀성이므로 Bell-LaPadula의 목표이고, 2번은 No Write Up에 어긋난다. Biba는 MAC이므로 4번도 틀리다.
:::

**문제 4.** 한 직원이 지급 요청과 지급 승인 역할을 모두 배정받았지만, 한 세션에서는 둘 중 하나만 쓸 수 있다. 무엇을 적용한 것인가?

1. 정적 직무 분리
2. 동적 직무 분리
3. 호출 속성
4. 강한 스타 속성

::: details 정답과 풀이
**2번.** 배정은 허용하고 함께 활성화하는 것만 막았다. 정적 직무 분리라면 두 역할을 처음부터 함께 배정하지 못한다.
:::

## 참고한 문서

- [NIST, Assessment of Access Control Systems (NISTIR 7316)](https://www.govinfo.gov/content/pkg/GOVPUB-C13-c259b09b0a792f1b4ec649f11a1d62f8/pdf/GOVPUB-C13-c259b09b0a792f1b4ec649f11a1d62f8.pdf)
- [NIST, Role Based Access Control FAQs](https://csrc.nist.gov/projects/role-based-access-control/faqs)
- [NIST 용어집, Discretionary Access Control](https://csrc.nist.gov/glossary/term/discretionary_access_control)
- [NIST 용어집, Mandatory Access Control](https://csrc.nist.gov/glossary/term/mandatory_access_control)
- [Bell과 LaPadula, Unified Exposition and Multics Interpretation (1976)](https://apps.dtic.mil/sti/pdfs/ADA023588.pdf)
- [Biba, Integrity Considerations for Secure Computer Systems (1977)](https://apps.dtic.mil/sti/tr/pdf/ADA039324.pdf)
- [코넬대 강의 노트, Commercial Security Policies (Clark-Wilson)](https://www.cs.cornell.edu/courses/cs513/2005fa/L12.html)
