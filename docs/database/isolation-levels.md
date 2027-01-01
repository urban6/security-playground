---
date: 2027-01-01
description: 격리 수준마다 다른 트랜잭션의 변경이 얼마나 보이는지, 두 트랜잭션을 한 단계씩 넘겨 보며 정리한 노트
aside: false
pageClass: designed
---

<script setup>
import { ref } from 'vue'
import Walls from './_isolation-levels/Walls.vue'
import { anomalies, engines, gauges, levels, lockingReads, quiz, table } from './_isolation-levels/data'

const level = ref('rc')
</script>

# 트랜잭션 격리 수준

<p class="lead">다른 트랜잭션이 바꾼 값이 나에게도 보일까? 격리 수준은 둘 사이에 세우는 벽이다. 벽이 촘촘할수록 이상 현상은 줄고, 기다리거나 다시 시도할 일은 늘어난다.</p>

<Walls v-model="level" />

- **Dirty read**: 아직 커밋되지 않은 값을 읽는다.
- **Non-repeatable read**: 같은 행을 다시 읽었더니 값이 바뀌었거나 행이 사라졌다.
- **Phantom read**: 같은 조건으로 다시 조회했더니 결과에 들어오는 행이 달라졌다.

## 두 트랜잭션을 한 단계씩

`account` 테이블에는 1번 계좌에 1000, 2번 계좌에 3000이 있다. A와 B는 같은 격리 수준이고, 결과는 InnoDB 기준이다. B가 시작을 따로 적지 않은 경우도 커밋할 때까지가 한 트랜잭션이다.

<StepTimeline
  v-model:view="level"
  :actors="['트랜잭션 A', '트랜잭션 B']"
  :scenes="anomalies" scene-label="현상"
  :views="levels" view-label="격리 수준"
  :gauges="gauges"
/>

## 표준과 실제 DB의 차이

테두리가 있는 칸이 표준과 다르다. 교과서의 표는 대개 SQL 표준이다.

<CompareTable
  corner="격리 수준"
  :cols="['Dirty', 'Non-repeatable', 'Phantom']"
  :rows="levels.map((l) => l.label)"
  :sets="table"
  legend="비교 기준"
/>

## REPEATABLE READ에서 잠금 읽기를 섞으면

InnoDB의 일반 `SELECT`는 잠그지 않고 스냅샷을 읽는다. `SELECT ... FOR UPDATE`, `UPDATE`, `DELETE`는 행을 잠가야 하므로 최신 커밋 값을 찾아간다. 둘을 섞으면 한 트랜잭션 안에서 두 시점이 만난다.

MariaDB는 `innodb_snapshot_isolation`으로 이때의 동작을 정한다. 11.6.2부터 기본값이 ON이고, 10.11과 11.4 LTS는 OFF다.

<StepTimeline
  :actors="['트랜잭션 A', '트랜잭션 B']"
  :scenes="lockingReads" scene-label="다시 읽는 대상"
  :views="engines" view-label="DB와 설정"
  :gauges="gauges"
/>

읽은 값을 고쳐 쓸 생각이라면 처음부터 `FOR UPDATE`로 읽는다. 그러면 InnoDB가 훑은 범위를 잠가서, 다른 트랜잭션은 그 행을 고치거나 사이에 새 행을 넣지 못하고 기다린다.

## 눌러서 확인하기

<QuizSet :items="quiz" />

## 참고한 문서

- [MariaDB, SET TRANSACTION](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/set-commands/set-transaction)
- [PostgreSQL, Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [MySQL, Consistent Nonlocking Reads](https://dev.mysql.com/doc/refman/8.4/en/innodb-consistent-read.html)
