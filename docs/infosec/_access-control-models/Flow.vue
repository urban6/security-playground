<script setup lang="ts">
// 화살표는 정보가 흐르는 방향이다. 읽기는 객체에서 주체로, 쓰기는 주체에서 객체로 흐른다.
type Arrow = { act: string; ok: boolean; x: number; from: number; to: number }
const HIGH = 30
const ME = 110
const LOW = 190
const models: { name: string; goal: string; desc: string; arrows: Arrow[] }[] = [
  {
    name: 'Bell-LaPadula',
    goal: '기밀성: 위로만 흐른다',
    desc: '위 등급 읽기 금지, 위 등급 쓰기 허용, 아래 등급 읽기 허용, 아래 등급 쓰기 금지',
    arrows: [
      { act: '읽기', ok: false, x: 120, from: HIGH, to: ME },
      { act: '쓰기', ok: true, x: 220, from: ME, to: HIGH },
      { act: '읽기', ok: true, x: 120, from: LOW, to: ME },
      { act: '쓰기', ok: false, x: 220, from: ME, to: LOW }
    ]
  },
  {
    name: 'Biba',
    goal: '무결성: 아래로만 흐른다',
    desc: '위 등급 읽기 허용, 위 등급 쓰기 금지, 아래 등급 읽기 금지, 아래 등급 쓰기 허용',
    arrows: [
      { act: '읽기', ok: true, x: 120, from: HIGH, to: ME },
      { act: '쓰기', ok: false, x: 220, from: ME, to: HIGH },
      { act: '읽기', ok: false, x: 120, from: LOW, to: ME },
      { act: '쓰기', ok: true, x: 220, from: ME, to: LOW }
    ]
  }
]
const levels = [
  { y: HIGH, text: '높은 등급' },
  { y: ME, text: '주체' },
  { y: LOW, text: '낮은 등급' }
]
const dir = (a: Arrow) => Math.sign(a.to - a.from)
const start = (a: Arrow) => a.from + dir(a) * 12
const end = (a: Arrow) => a.to - dir(a) * 12
const mid = (a: Arrow) => (a.from + a.to) / 2
</script>

<template>
  <figure>
    <div class="models">
      <div v-for="m in models" :key="m.name">
        <p class="name">
          <strong>{{ m.name }}</strong> {{ m.goal }}
        </p>
        <svg viewBox="0 0 300 220" role="img" :aria-label="`${m.name}: ${m.desc}`">
          <g v-for="l in levels" :key="l.y">
            <line x1="76" x2="296" :y1="l.y" :y2="l.y" :class="l.y === ME ? 'me' : 'level'" />
            <text x="0" :y="l.y + 5" :class="{ strong: l.y === ME }">{{ l.text }}</text>
          </g>
          <g v-for="a in m.arrows" :key="a.act + a.from + a.to" :class="a.ok ? 'ok' : 'no'">
            <line :x1="a.x" :x2="a.x" :y1="start(a)" :y2="end(a)" class="line" />
            <path
              :d="`M${a.x - 5} ${end(a) - dir(a) * 8} L${a.x} ${end(a)} L${a.x + 5} ${end(a) - dir(a) * 8}`"
              class="line head"
            />
            <path
              v-if="!a.ok"
              :d="`M${a.x - 6} ${mid(a) - 6} l12 12 m0 -12 l-12 12`"
              class="cross"
            />
            <text :x="a.x + 14" :y="mid(a) + 5">{{ a.act }}</text>
          </g>
        </svg>
      </div>
    </div>
    <figcaption class="caption">
      그림 1. 화살표는 정보가 흐르는 방향이다. 실선은 허용, 점선에 ×표는 금지다. 같은 등급끼리는 두 모델 모두 읽고 쓸 수 있다.
    </figcaption>
  </figure>
</template>

<style scoped>
figure {
  margin: 32px 0;
}
.models {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px 48px;
}
.vp-doc p.name {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.5;
}
svg {
  display: block;
  width: 100%;
  max-width: 340px;
  height: auto;
}
text {
  font-size: 14px;
  fill: var(--vp-c-text-1);
}
.strong {
  font-weight: 700;
}
.no text {
  fill: var(--vp-c-text-2);
}
.level {
  stroke: #c9cbc8;
  stroke-width: 1;
}
.me {
  stroke: var(--vp-c-text-1);
  stroke-width: 2;
}
.line {
  fill: none;
  stroke: var(--vp-c-text-1);
  stroke-width: 1.8;
}
.no .line {
  stroke: var(--vp-c-text-3);
  stroke-dasharray: 2 4;
}
.no .head {
  stroke-dasharray: none;
}
.cross {
  fill: none;
  stroke: #a33a2c;
  stroke-width: 1.8;
}
.vp-doc figcaption.caption {
  margin: 20px 0 0;
}
@media (max-width: 639px) {
  .models {
    grid-template-columns: 1fr;
  }
}
</style>
