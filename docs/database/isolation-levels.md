---
date: 2027-01-01
description: 다른 트랜잭션이 바꾼 값이 나에게 언제 보이는지를 정하는 네 단계. 표준의 정의와 InnoDB, PostgreSQL의 실제 동작을 함께 정리했다.
---

<script setup>
import Walls from './_isolation-levels/Walls.vue'
</script>

# 트랜잭션 격리 수준

::: tip
- 격리 수준은 다른 트랜잭션의 변경이 **나에게 언제 보이는지**를 정한다.
- [네 단계](#네-단계)다. 한 단계 올릴 때마다 [dirty, non-repeatable, phantom read](#세-가지-이상-현상)를 차례로 하나씩 더 막는다.
- 기본값은 InnoDB가 **REPEATABLE READ**, PostgreSQL이 **READ COMMITTED**이고, [표준과 다르게 동작하는 곳](#표준과-실제-db)이 있다.
- InnoDB에서는 일반 `SELECT`와 `FOR UPDATE`를 [섞을 때 조심한다](#innodb에서-조심할-곳). 앞은 스냅샷을, 뒤는 최신 커밋 값을 찾아간다.
:::

두 트랜잭션이 같은 데이터를 동시에 다루면 서로의 변경이 섞여 보일 수 있다. 완전히 막으면 안전하지만 서로 기다리는 시간이 늘어난다. 그래서 얼마나 막을지를 네 단계로 나누어 고르게 한 것이 격리 수준이다.

<Walls />

## 세 가지 이상 현상

계좌 1의 잔액이 1000일 때, A가 읽는 동안 B가 값을 바꾼다고 하자.

### Dirty read

**아직 커밋되지 않은 값을 읽는다.** B가 롤백하면 A는 세상에 없던 값을 읽은 셈이 된다.

| | 트랜잭션 A | 트랜잭션 B |
| --- | --- | --- |
| 1 | | 잔액을 500으로 수정 |
| 2 | 잔액 조회 → **500** | |
| 3 | | 롤백 |

### Non-repeatable read

**같은 행을 다시 읽었는데 값이 다르다.** B가 커밋까지 마쳤으므로 500은 진짜 값이지만, A에게는 한 트랜잭션 안에서 값이 바뀌었다.

| | 트랜잭션 A | 트랜잭션 B |
| --- | --- | --- |
| 1 | 잔액 조회 → 1000 | |
| 2 | | 잔액을 500으로 수정하고 커밋 |
| 3 | 잔액 조회 → **500** | |

### Phantom read

**같은 조건으로 다시 조회했는데 행이 늘거나 줄었다.** 앞의 현상은 이미 읽은 행이 바뀌는 것이고, 이것은 조건에 맞는 행의 모임이 바뀌는 것이다.

| | 트랜잭션 A | 트랜잭션 B |
| --- | --- | --- |
| 1 | 잔액 1000 이상 조회 → 2건 | |
| 2 | | 잔액 2000인 계좌를 추가하고 커밋 |
| 3 | 잔액 1000 이상 조회 → **3건** | |

## 네 단계

- **READ UNCOMMITTED**: 커밋되지 않은 값도 보인다.
- **READ COMMITTED**: 커밋된 값만 보인다. `SELECT`를 할 때마다 그 시점의 스냅샷을 새로 만든다.
- **REPEATABLE READ**: 첫 `SELECT`에서 만든 스냅샷을 트랜잭션이 끝날 때까지 쓴다.
- **SERIALIZABLE**: 하나씩 차례로 실행한 것과 같은 결과를 보장한다.

SERIALIZABLE을 지키는 방법은 DB마다 다르다. InnoDB는 트랜잭션 안의 일반 `SELECT`에도 공유 잠금을 걸어 상대를 기다리게 한다. PostgreSQL은 기다리게 하지 않고, 차례로 실행한 결과와 어긋날 수 있으면 한쪽에 오류를 낸다.

## 표준과 실제 DB

먼저 외울 것은 SQL 표준의 표다. 교과서에 나오는 것도 대개 이 표다.

| 격리 수준 | Dirty | Non-repeatable | Phantom |
| --- | --- | --- | --- |
| READ UNCOMMITTED | 허용 | 허용 | 허용 |
| READ COMMITTED | 막음 | 허용 | 허용 |
| REPEATABLE READ | 막음 | 막음 | 허용 |
| SERIALIZABLE | 막음 | 막음 | 막음 |

표준은 각 수준이 최소한 막아야 할 것만 정한다. DB가 더 막는 것은 괜찮고, 실제로 두 곳이 다르다.

1. **READ UNCOMMITTED의 dirty read**: PostgreSQL에는 없다. 이 수준으로 정해도 READ COMMITTED처럼 동작한다.
2. **REPEATABLE READ의 phantom read**: PostgreSQL은 막는다. InnoDB도 일반 `SELECT`만 쓰면 막는다.

## InnoDB에서 조심할 곳

REPEATABLE READ의 일반 `SELECT`는 잠그지 않고 스냅샷을 읽는다. 반면 `SELECT ... FOR UPDATE`, `UPDATE`, `DELETE`는 행을 잠가야 하므로 최신 커밋 값을 찾아간다. 한 트랜잭션에서 둘을 섞으면 두 시점이 만난다.

```sql
START TRANSACTION;
SELECT balance FROM account WHERE id = 1;
-- 1000. 이때 다른 트랜잭션이 500으로 바꾸고 커밋한다.

SELECT balance FROM account WHERE id = 1;
-- 여전히 1000. 스냅샷을 읽었다.

SELECT balance FROM account WHERE id = 1 FOR UPDATE;
-- 설정에 따라 500 또는 오류
```

마지막 조회의 결과는 MariaDB의 `innodb_snapshot_isolation` 설정이 정한다.

| 설정 | 기본값인 버전 | 결과 |
| --- | --- | --- |
| OFF | 10.11, 11.4 LTS | 최신 값 500을 읽는다 |
| ON | 11.6.2부터 | 오류 1020을 내고 트랜잭션을 되돌린다 |

PostgreSQL도 같은 상황에서 직렬화 오류를 낸다. 오류가 나는 쪽을 쓴다면 교착 상태 때처럼 트랜잭션을 처음부터 다시 시도하는 코드가 필요하다.

읽은 값을 고쳐 쓸 생각이라면 처음부터 `FOR UPDATE`로 읽는 편이 낫다. 그러면 InnoDB가 훑은 범위를 잠가서, 다른 트랜잭션은 그 행을 고치거나 사이에 새 행을 넣지 못하고 기다린다.

## 스스로 확인하기

::: details SQL 표준의 READ COMMITTED에서 일어날 수 있는 현상은?
Non-repeatable read와 phantom read. 커밋되지 않은 값만 막는다.
:::

::: details InnoDB의 REPEATABLE READ에서 스냅샷은 언제 만들어질까?
트랜잭션의 첫 일반 `SELECT`를 실행할 때. `START TRANSACTION`만으로는 만들어지지 않는다. 시작할 때 바로 만들려면 `START TRANSACTION WITH CONSISTENT SNAPSHOT`을 쓴다.
:::

::: details PostgreSQL에서 READ UNCOMMITTED로 정하면 dirty read가 일어날까?
일어나지 않는다. READ COMMITTED와 똑같이 동작한다.
:::

::: details Non-repeatable read와 phantom read의 차이는?
앞은 이미 읽은 행의 값이 바뀌거나 사라지는 것, 뒤는 조건에 맞는 행의 모임이 달라지는 것이다.
:::

## 참고한 문서

- [MariaDB, SET TRANSACTION](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/set-commands/set-transaction)
- [PostgreSQL, Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [MySQL, Consistent Nonlocking Reads](https://dev.mysql.com/doc/refman/8.4/en/innodb-consistent-read.html)
