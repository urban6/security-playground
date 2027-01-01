<script setup lang="ts">
// 화살표는 정보가 흐르는 방향이다. 읽기는 객체에서 주체로, 쓰기는 주체에서 객체로 흐른다.
type Arrow = { act: string; ok: boolean; x: number; from: number; to: number }
const HIGH = 14
const ME = 78
const LOW = 142
const arrows = (up: boolean): Arrow[] => [
  { act: '읽기', ok: !up, x: 58, from: HIGH, to: ME },
  { act: '쓰기', ok: up, x: 114, from: ME, to: HIGH },
  { act: '읽기', ok: up, x: 58, from: LOW, to: ME },
  { act: '쓰기', ok: !up, x: 114, from: ME, to: LOW }
]
const models = [
  {
    name: 'Bell-LaPadula',
    goal: '기밀성: 위로만',
    color: 'blue',
    desc: '위 등급 읽기 금지, 위 등급 쓰기 허용, 아래 등급 읽기 허용, 아래 등급 쓰기 금지',
    arrows: arrows(true)
  },
  {
    name: 'Biba',
    goal: '무결성: 아래로만',
    color: 'orange',
    desc: '위 등급 읽기 허용, 위 등급 쓰기 금지, 아래 등급 읽기 금지, 아래 등급 쓰기 허용',
    arrows: arrows(false)
  }
]
const levels = [
  { y: HIGH, text: '높음' },
  { y: ME, text: '주체' },
  { y: LOW, text: '낮음' }
]
const dir = (a: Arrow) => Math.sign(a.to - a.from)
const start = (a: Arrow) => a.from + dir(a) * 9
const end = (a: Arrow) => a.to - dir(a) * 9
const mid = (a: Arrow) => (a.from + a.to) / 2
</script>

<template>
  <figure>
    <div v-for="m in models" :key="m.name">
      <p :class="m.color">
        <strong>{{ m.name }}</strong
        ><br />{{ m.goal }}
      </p>
      <svg viewBox="0 0 160 156" role="img" :aria-label="`${m.name}: ${m.desc}`" :class="m.color">
        <g v-for="l in levels" :key="l.y">
          <line x1="34" x2="158" :y1="l.y" :y2="l.y" :class="l.y === ME ? 'me' : 'level'" />
          <text x="0" :y="l.y + 4" :class="{ strong: l.y === ME }">{{ l.text }}</text>
        </g>
        <g v-for="a in m.arrows" :key="a.act + a.from + a.to" :class="a.ok ? 'ok' : 'no'">
          <line :x1="a.x" :x2="a.x" :y1="start(a)" :y2="end(a)" class="line" />
          <path
            :d="`M${a.x - 5} ${end(a) - dir(a) * 7} L${a.x} ${end(a)} L${a.x + 5} ${end(a) - dir(a) * 7}`"
            class="line head"
          />
          <path v-if="!a.ok" :d="`M${a.x - 5} ${mid(a) - 5} l10 10 m0 -10 l-10 10`" class="line cross" />
          <text :x="a.x + 10" :y="mid(a) + 4">{{ a.act }}</text>
        </g>
      </svg>
    </div>
    <figcaption>진한 화살표는 허용, ×는 금지다.</figcaption>
  </figure>
</template>

<style scoped>
figure {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 20px;
  max-width: 480px;
  margin: 24px 0 28px;
}
.vp-doc figure p {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.5;
}
svg {
  display: block;
  width: 100%;
  max-width: 210px;
  height: auto;
}
text {
  font-size: 12.5px;
  fill: var(--vp-c-text-1);
}
.strong {
  font-weight: 700;
}
.level {
  stroke: #d3d5d8;
}
.me {
  stroke: var(--vp-c-text-1);
  stroke-width: 2;
}
.line {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
}
.ok text {
  font-weight: 600;
  fill: currentColor;
}
.no text {
  fill: var(--vp-c-text-2);
}
.no .line {
  stroke: var(--vp-c-text-3);
  stroke-width: 1.4;
  stroke-dasharray: 2 4;
}
.no .head,
.no .cross {
  stroke-dasharray: none;
}
.vp-doc figcaption {
  grid-column: 1 / -1;
  margin: 14px 0 0;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
</style>
