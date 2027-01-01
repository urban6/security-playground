---
date: 2027-01-01
---

# 트랜잭션 격리 수준

::: info 예시 글
화면이 어떻게 보이는지 확인하려고 넣은 글입니다.
:::

격리 수준은 동시에 도는 트랜잭션이 서로의 변경을 어디까지 볼 수 있는지 정한다. 높일수록 이상 현상은 줄고 동시성은 떨어진다.

## 이상 현상

- **Dirty read**: 아직 커밋되지 않은 값을 읽는다.
- **Non-repeatable read**: 같은 행을 두 번 읽었는데 값이 다르다.
- **Phantom read**: 같은 조건으로 두 번 조회했는데 행이 새로 생기거나 사라진다.

## 수준별로 허용하는 현상

SQL 표준 기준이다.

| 격리 수준 | Dirty | Non-repeatable | Phantom |
| --- | :---: | :---: | :---: |
| READ UNCOMMITTED | 가능 | 가능 | 가능 |
| READ COMMITTED | 막음 | 가능 | 가능 |
| REPEATABLE READ | 막음 | 막음 | 가능 |
| SERIALIZABLE | 막음 | 막음 | 막음 |

::: tip 핵심
아래로 내려갈 때마다 막는 현상이 하나씩 늘어난다.
:::

## InnoDB에서는

기본값은 `REPEATABLE READ`다. 일반 `SELECT`는 트랜잭션에서 처음 읽은 시점의 스냅샷을 계속 본다.

```sql
SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;

START TRANSACTION;
SELECT balance FROM account WHERE id = 1;
-- 다른 세션이 balance를 바꾸고 커밋
SELECT balance FROM account WHERE id = 1; -- 바뀐 값이 보인다
COMMIT;
```

::: warning 헷갈리는 점
`SELECT ... FOR UPDATE`는 스냅샷이 아니라 최신 커밋 값을 읽고 잠근다. 그래서 같은 트랜잭션 안에서도 일반 `SELECT`와 결과가 다를 수 있다.
:::

::: details 확인 문제: REPEATABLE READ에서 표준이 허용하는 현상은?
Phantom read.
:::
