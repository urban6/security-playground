---
date: 2027-01-01
order: 10
description: 기밀성, 무결성, 가용성, 인증, 부인방지. 무엇을 지키고, 어떤 공격에 깨질까.
---

# 정보보호 5대 요소

::: tip
- **기밀성, 무결성, 가용성**이 기본 3요소(CIA)다.
- **인증, 부인방지**를 더하면 [5대 요소](#다섯-가지-요소)가 된다.
- 엿보기만 하면 <b class="blue">수동적</b>, 바꾸거나 끼어들면 <b class="orange">능동적</b> [공격](#수동적-공격과-능동적-공격)이다.
:::

## 다섯 가지 요소

| 요소 | 뜻 | 깨는 것 | 지키는 것 |
| --- | --- | --- | --- |
| **기밀성**<br>Confidentiality | 허락된 사람만 본다 | 도청, 트래픽 분석 | 암호화, 접근통제 |
| **무결성**<br>Integrity | 허락 없이 바뀌지 않는다 | 변조 | 해시, 전자서명 |
| **가용성**<br>Availability | 필요할 때 쓸 수 있다 | DoS, DDoS | 이중화, 백업 |
| **인증**<br>Authentication | 상대와 출처가 진짜다 | 위장 | 비밀번호, 전자서명 |
| **부인방지**<br>Non-repudiation | 한 일을 부정하지 못한다 | 보낸 사실 부인 | 전자서명 |

부인방지 대신 **책임추적성**(Accountability)을 다섯째로 넣는 책도 있다.

## 수동적 공격과 능동적 공격

| 구분 | <span class="blue">수동적(소극적)</span> | <span class="orange">능동적(적극적)</span> |
| --- | --- | --- |
| 하는 일 | 엿보기만 한다 | 바꾸거나 끼어든다 |
| 예 | 도청, 트래픽 분석 | 위장, 재전송, 변조, DoS |
| 깨지는 것 | 기밀성 | 무결성, 가용성, 인증 |
| 대응 | 알아채기 어려워 **예방**이 먼저 | 다 막기 어려워 **탐지와 복구**가 먼저 |

## 헷갈리는 짝

| 짝 | 앞의 것 | 뒤의 것 |
| --- | --- | --- |
| 무결성과 인증 | 내용이 그대로인가 | 누가 보냈는가 |
| 인증과 인가 | 누구인지 확인한다 | 무엇을 해도 되는지 정한다 |
| 부인방지와 책임추적성 | 했다는 증거를 남긴다 | 누가 했는지 기록으로 찾는다 |
| 메시지 인증 코드와 전자서명 | 부인방지 **안 됨**. 둘이 같은 키를 쓴다 | 부인방지 **됨**. 서명자만 개인키를 가진다 |

전자서명도 **기밀성은 지키지 못한다.** 내용을 감추지 않기 때문이다.

## 확인 문제

**1.** 은행이 고객의 이체 요청을 메시지 인증 코드로 확인했다. 이것만으로 할 수 없는 일은?

1. 이체 금액이 바뀌었는지 확인한다
2. 같은 키를 가진 쪽이 보냈는지 확인한다
3. 고객이 보냈다는 것을 제3자에게 증명한다
4. 키가 없는 사람이 꾸민 요청을 걸러 낸다

::: details 정답
**3번.** 은행도 같은 키를 가지므로 은행이 만든 요청일 수도 있다. 부인방지에는 전자서명이 필요하다.
:::

**2.** 공격과 주로 깨지는 요소를 잘못 짝지은 것은?

1. 접속을 한꺼번에 몰아 서버를 멈춘다: 가용성
2. 남의 계정인 척 로그인한다: 인증
3. 누가 누구와 자주 통신하는지 지켜본다: 기밀성
4. 보내는 도중에 계좌번호를 바꾼다: 기밀성

::: details 정답
**4번.** 내용을 바꾸었으니 무결성이다. 3번은 트래픽 분석이라 기밀성이 맞다.
:::

::: details 더 알아두기
- 공격을 넷으로 나누기도 한다. 가로막기는 가용성, 가로채기는 기밀성, 수정은 무결성, 위조(fabrication)는 인증을 깬다.
- 해시만 붙이면 공격자가 내용과 해시를 함께 바꿀 수 있다. 일부러 바꾸는 것까지 잡으려면 메시지 인증 코드나 전자서명을 쓴다.
- 메시지 인증 코드의 약자도 MAC이지만, [접근통제 모델](./access-control-models)의 MAC과는 다르다.
- 인증은 인증성, 책임추적성은 책임성, 재전송은 재연이라고도 쓴다.
:::

::: details 참고한 문서
- [NIST 용어집, Information Assurance](https://csrc.nist.gov/glossary/term/information_assurance)
- [NIST 용어집, Non-repudiation](https://csrc.nist.gov/glossary/term/non_repudiation)
- [NIST 용어집, Accountability](https://csrc.nist.gov/glossary/term/accountability)
- [NIST 용어집, Message Authentication Code](https://csrc.nist.gov/glossary/term/message_authentication_code)
- [IETF, RFC 3552](https://www.rfc-editor.org/rfc/inline-errata/rfc3552.html)
- [Open University, Active attacks](https://www.open.edu/openlearn/digital-computing/network-security/content-section-3.4)
- [Baeldung, 가로막기·가로채기·수정·위조](https://www.baeldung.com/cs/security-interruption-interception-modification-fabrication)
:::
