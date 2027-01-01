// 결과 값은 MariaDB 10.11(InnoDB)과 PostgreSQL 16에서 같은 순서로 실행해 확인했다.
import type { Scene, Step } from '../../.vitepress/theme/components/StepTimeline.vue'
import type { Cell, TableSet } from '../../.vitepress/theme/components/CompareTable.vue'
import type { Question } from '../../.vitepress/theme/components/QuizSet.vue'

export const levels = [
  { key: 'ru', label: 'READ UNCOMMITTED' },
  { key: 'rc', label: 'READ COMMITTED' },
  { key: 'rr', label: 'REPEATABLE READ' },
  { key: 's', label: 'SERIALIZABLE' }
]

const A = 0
const B = 1
const READ = 'SELECT balance FROM account WHERE id = 1;'
const COUNT = 'SELECT COUNT(*) FROM account WHERE balance >= 1000;'
const UPDATE = 'UPDATE account SET balance = 500 WHERE id = 1;'
const INSERT = 'INSERT INTO account VALUES (3, 2000);'

// ── Dirty read ──────────────────────────────────────────────
const dirty = (seen: string): Step[] => [
  { who: A, code: 'START TRANSACTION;', state: { saved: '1000' } },
  { who: B, code: 'START TRANSACTION;' },
  { who: B, code: UPDATE, out: '아직 커밋 안 함', state: { pending: '500' } },
  {
    who: A,
    code: READ,
    out: seen,
    tone: seen === '500' ? 'alert' : 'safe',
    state: { seen }
  },
  { who: B, code: 'ROLLBACK;', out: '500은 없던 일', state: { pending: '없음' } },
  { who: A, code: READ, out: '1000', state: { seen: '1000' } }
]

// ── Non-repeatable read ─────────────────────────────────────
const nonRepeatable = (second: string): Step[] => [
  { who: A, code: 'START TRANSACTION;', state: { saved: '1000' } },
  { who: A, code: READ, out: '1000', state: { seen: '1000' } },
  { who: B, code: UPDATE, state: { pending: '500' } },
  { who: B, code: 'COMMIT;', state: { saved: '500', pending: '없음' } },
  { who: A, code: READ, out: second, tone: second === '500' ? 'alert' : 'safe', state: { seen: second } },
  { who: A, code: 'COMMIT;' }
]

// ── Phantom read ────────────────────────────────────────────
const phantom = (second: string): Step[] => [
  { who: A, code: 'START TRANSACTION;', state: { saved: '2건' } },
  { who: A, code: COUNT, out: '2건', state: { seen: '2건' } },
  { who: B, code: INSERT, state: { pending: '3건' } },
  { who: B, code: 'COMMIT;', state: { saved: '3건', pending: '없음' } },
  { who: A, code: COUNT, out: second, tone: second === '3건' ? 'alert' : 'safe', state: { seen: second } },
  { who: A, code: 'COMMIT;' }
]

export const anomalies: Scene[] = [
  {
    key: 'dirty',
    label: 'Dirty read',
    ask: 'B가 바꾸기만 하고 커밋하지 않은 값을 A가 읽을까?',
    views: {
      ru: {
        steps: dirty('500'),
        verdict: {
          tone: 'alert',
          title: '일어난다',
          text: 'A가 읽은 500은 B가 롤백하면서 없던 값이 됐다. 그 값으로 계산했다면 결과도 틀린다.'
        }
      },
      rc: {
        steps: dirty('1000'),
        verdict: { tone: 'safe', title: '막는다', text: 'A는 마지막으로 커밋된 값만 읽는다. 기다리지도 않는다.' }
      },
      rr: {
        steps: dirty('1000'),
        verdict: { tone: 'safe', title: '막는다', text: 'A는 자기 스냅샷에 있는 커밋된 값을 읽는다.' }
      },
      s: {
        steps: [
          ...dirty('1000').slice(0, 3),
          { who: A, code: READ, out: 'B가 끝날 때까지 기다림', tone: 'wait' },
          { who: B, code: 'ROLLBACK;', out: '500은 없던 일', state: { pending: '없음' } },
          { who: A, code: '기다리던 SELECT가 이어짐', out: '1000', tone: 'safe', state: { seen: '1000' } }
        ],
        verdict: {
          tone: 'wait',
          title: '막는 대신 기다린다',
          text: 'InnoDB는 이 수준의 SELECT를 공유 잠금 읽기로 바꾼다. 그래서 B가 잠근 행 앞에서 멈춘다.'
        }
      }
    }
  },
  {
    key: 'nonrepeatable',
    label: 'Non-repeatable read',
    ask: '같은 행을 두 번 읽는 사이에 B가 바꾸고 커밋하면, A의 두 번째 값이 달라질까?',
    views: {
      ru: {
        steps: nonRepeatable('500'),
        verdict: { tone: 'alert', title: '일어난다', text: '한 트랜잭션 안에서 1000이 500으로 바뀌었다.' }
      },
      rc: {
        steps: nonRepeatable('500'),
        verdict: {
          tone: 'alert',
          title: '일어난다',
          text: 'SELECT를 할 때마다 스냅샷을 새로 만들기 때문에, 그 사이 커밋된 값이 보인다.'
        }
      },
      rr: {
        steps: nonRepeatable('1000'),
        verdict: {
          tone: 'safe',
          title: '막는다',
          text: '첫 SELECT에서 만든 스냅샷을 끝까지 쓴다. 실제 값이 500이어도 A에게는 1000이다.'
        }
      },
      s: {
        steps: [
          ...nonRepeatable('1000').slice(0, 2),
          { who: B, code: UPDATE, out: 'A가 끝날 때까지 기다림', tone: 'wait' },
          { who: A, code: READ, out: '1000', tone: 'safe' },
          { who: A, code: 'COMMIT;' },
          { who: B, code: '기다리던 UPDATE가 이어짐', state: { pending: '500' } }
        ],
        verdict: {
          tone: 'wait',
          title: '막는 대신 기다리게 한다',
          text: 'A의 SELECT가 행에 공유 잠금을 걸어서, 이번에는 B가 멈춘다.'
        }
      }
    }
  },
  {
    key: 'phantom',
    label: 'Phantom read',
    ask: '같은 조건으로 두 번 세는 사이에 B가 행을 넣으면, A의 건수가 늘어날까?',
    views: {
      ru: {
        steps: phantom('3건'),
        verdict: { tone: 'alert', title: '일어난다', text: '처음에는 없던 행이 두 번째 조회에 나타났다.' }
      },
      rc: {
        steps: phantom('3건'),
        verdict: { tone: 'alert', title: '일어난다', text: '두 번째 조회의 새 스냅샷에는 B가 넣은 행이 들어 있다.' }
      },
      rr: {
        steps: phantom('2건'),
        verdict: {
          tone: 'safe',
          title: '표준은 허용하지만 InnoDB는 막는다',
          text: '일반 SELECT는 스냅샷만 보므로 2건 그대로다. 잠금 읽기를 섞으면 달라지는데, 그건 아래에서 따로 본다.'
        }
      },
      s: {
        steps: [
          ...phantom('2건').slice(0, 2),
          { who: B, code: INSERT, out: 'A가 끝날 때까지 기다림', tone: 'wait' },
          { who: A, code: COUNT, out: '2건', tone: 'safe' },
          { who: A, code: 'COMMIT;' },
          { who: B, code: '기다리던 INSERT가 이어짐', state: { pending: '3건' } }
        ],
        verdict: {
          tone: 'wait',
          title: '막는 대신 기다리게 한다',
          text: 'A가 훑은 범위의 틈까지 잠겨서, B는 그 사이에 새 행을 넣지 못한다.'
        }
      }
    }
  }
]

export const gauges = [
  { key: 'saved', label: '커밋된 값' },
  { key: 'pending', label: 'B의 커밋 전 값' },
  { key: 'seen', label: 'A가 본 값' }
]

// ── REPEATABLE READ에서 잠금 읽기를 섞었을 때 ───────────────
export const engines = [
  { key: 'off', label: 'MariaDB, 스냅샷 격리 OFF' },
  { key: 'on', label: 'MariaDB, 스냅샷 격리 ON' },
  { key: 'pg', label: 'PostgreSQL' }
]

const IDS = 'SELECT id FROM account WHERE balance >= 1000'
const lockRow = (last: Step): Step[] => [
  ...nonRepeatable('1000').slice(0, 5),
  { who: A, code: 'SELECT balance FROM account WHERE id = 1 FOR UPDATE;', ...last }
]
const lockRange = (last: Step): Step[] => [
  { who: A, code: 'START TRANSACTION;', state: { saved: '1, 2' } },
  { who: A, code: `${IDS};`, out: '1, 2', state: { seen: '1, 2' } },
  { who: B, code: INSERT, state: { pending: '1, 2, 3' } },
  { who: B, code: 'COMMIT;', state: { saved: '1, 2, 3', pending: '없음' } },
  { who: A, code: `${IDS};`, out: '1, 2', tone: 'safe' },
  { who: A, code: `${IDS} FOR UPDATE;`, ...last }
]
const last = (out: string, tone: Step['tone'], seen?: string) =>
  ({ out, tone, ...(seen ? { state: { seen } } : {}) }) as Step

export const lockingReads: Scene[] = [
  {
    key: 'row',
    label: '같은 행',
    ask: '스냅샷으로 1000을 읽은 뒤 FOR UPDATE로 다시 읽으면?',
    views: {
      off: {
        steps: lockRow(last('500', 'alert', '500')),
        verdict: {
          tone: 'alert',
          title: '한 트랜잭션에서 1000과 500을 모두 본다',
          text: '일반 SELECT는 스냅샷을, 잠금 읽기는 최신 커밋 값을 읽는다.'
        }
      },
      on: {
        steps: lockRow(last('ERROR 1020', 'wait')),
        verdict: {
          tone: 'wait',
          title: '오류를 내고 트랜잭션을 되돌린다',
          text: '스냅샷 뒤에 바뀐 행은 잠그지 않는다. 애플리케이션은 교착 상태 때처럼 처음부터 다시 시도한다.'
        }
      },
      pg: {
        steps: lockRow(last('could not serialize access due to concurrent update', 'wait')),
        verdict: {
          tone: 'wait',
          title: '직렬화 오류를 낸다',
          text: '스냅샷 뒤에 바뀐 행은 잠그거나 고칠 수 없다. 트랜잭션을 처음부터 다시 시도한다.'
        }
      }
    }
  },
  {
    key: 'range',
    label: '조건에 맞는 범위',
    ask: '스냅샷으로 두 행을 본 뒤, 같은 조건을 FOR UPDATE로 다시 조회하면?',
    views: {
      off: {
        steps: lockRange(last('1, 2, 3', 'alert', '1, 2, 3')),
        verdict: {
          tone: 'alert',
          title: '없던 행이 나타난다',
          text: '잠금 읽기에는 B가 넣은 3번이 보인다. InnoDB의 REPEATABLE READ에서도 phantom을 만나는 경우다.'
        }
      },
      on: {
        steps: lockRange(last('ERROR 1020', 'wait')),
        verdict: {
          tone: 'wait',
          title: '오류를 내고 트랜잭션을 되돌린다',
          text: '스냅샷에 없던 행을 만나면 섞어 보여 주지 않고 멈춘다.'
        }
      },
      pg: {
        steps: lockRange(last('1, 2', 'safe')),
        verdict: {
          tone: 'safe',
          title: '그대로 두 행이다',
          text: '잠금 읽기도 같은 스냅샷에서 행을 찾으므로 3번은 보이지 않는다.'
        }
      }
    }
  }
]

// ── 비교표 ──────────────────────────────────────────────────
const yes: Cell = { text: '허용', tone: 'alert' }
const no: Cell = { text: '막음', tone: 'safe' }
const part: Cell = { text: '조건부', tone: 'wait' }

export const table: TableSet[] = [
  {
    key: 'std',
    label: 'SQL 표준',
    note: '한 단계 올라갈 때마다 막는 현상이 하나씩 늘어난다. 표준은 최소한 막아야 할 것을 정하므로, DB가 더 막아도 된다.',
    cells: [
      [yes, yes, yes],
      [no, yes, yes],
      [no, no, yes],
      [no, no, no]
    ]
  },
  {
    key: 'innodb',
    label: 'InnoDB',
    note: '기본값은 REPEATABLE READ다. 일반 SELECT만 쓰면 둘 다 막지만, 스냅샷 격리 설정이 OFF일 때 잠금 읽기나 UPDATE를 섞으면 최신 값이 보인다.',
    cells: [
      [yes, yes, yes],
      [no, yes, yes],
      [no, part, part],
      [no, no, no]
    ]
  },
  {
    key: 'pg',
    label: 'PostgreSQL',
    note: '기본값은 READ COMMITTED다. READ UNCOMMITTED로 정해도 READ COMMITTED처럼 움직이고, REPEATABLE READ는 phantom까지 막는다.',
    cells: [
      [no, yes, yes],
      [no, yes, yes],
      [no, no, no],
      [no, no, no]
    ]
  }
]

// ── 확인 문제 ───────────────────────────────────────────────
export const quiz: Question[] = [
  {
    q: 'SQL 표준의 READ COMMITTED에서 일어날 수 있는 현상은?',
    choices: ['Dirty read만', 'Non-repeatable read와 phantom read', 'Phantom read만', '세 가지 모두'],
    answer: 1,
    why: '커밋되지 않은 값만 막는다. 다른 트랜잭션이 커밋한 변경은 행의 값이든 새 행이든 보일 수 있다.'
  },
  {
    q: 'InnoDB의 REPEATABLE READ에서 스냅샷은 언제 만들어질까?',
    choices: [
      'START TRANSACTION을 실행할 때',
      'SELECT를 실행할 때마다',
      '트랜잭션의 첫 일반 SELECT를 실행할 때',
      'COMMIT할 때'
    ],
    answer: 2,
    why: 'START TRANSACTION만으로는 만들어지지 않는다. 그 사이에 커밋된 값은 첫 SELECT에 보인다. 시작할 때 바로 만들려면 START TRANSACTION WITH CONSISTENT SNAPSHOT을 쓴다.'
  },
  {
    q: 'PostgreSQL에서 READ UNCOMMITTED로 정하면 dirty read가 일어날까?',
    choices: ['일어난다', '일어나지 않는다'],
    answer: 1,
    why: 'PostgreSQL은 이름은 받아들이지만 READ COMMITTED와 똑같이 동작한다.'
  },
  {
    q: '스냅샷 격리 설정이 OFF인 InnoDB의 REPEATABLE READ에서, 일반 SELECT로 1000을 읽은 뒤 다른 트랜잭션이 500으로 바꾸고 커밋했다. 이어서 SELECT ... FOR UPDATE를 하면?',
    choices: ['500', '1000', '오류가 난다', '상대가 끝날 때까지 기다린다'],
    answer: 0,
    why: '잠금 읽기는 스냅샷이 아니라 최신 커밋 값을 읽는다. 상대는 이미 커밋했으니 기다릴 일도 없다. 설정이 ON이면 오류 1020이 난다.'
  }
]
