<script setup lang="ts">
// 격리 수준을 두 트랜잭션 사이의 벽으로 그린다. 열린 구멍이 표준이 허용하는 현상이다.
import { useId } from 'vue'
const level = defineModel<string>({ required: true })
const id = useId()

const levels = [
  { key: 'ru', name: 'READ UNCOMMITTED', open: [true, true, true], sum: '세 가지 모두 샌다' },
  { key: 'rc', name: 'READ COMMITTED', open: [false, true, true], sum: '커밋된 변경은 샌다' },
  { key: 'rr', name: 'REPEATABLE READ', open: [false, false, true], sum: '새로 생긴 행만 샌다' },
  { key: 's', name: 'SERIALIZABLE', open: [false, false, false], sum: '아무것도 새지 않는다' }
]
const names = ['Dirty', 'Non-repeatable', 'Phantom']
const y = (i: number) => 40 + i * 40
</script>

<template>
  <fieldset class="walls">
    <legend>SQL 표준에서 수준마다 새는 것. 벽을 고르면 아래 그림도 그 수준으로 바뀐다.</legend>
    <label v-for="l in levels" :key="l.key" :class="{ on: l.key === level }">
      <input v-model="level" type="radio" :name="id" :value="l.key" />
      <svg
        viewBox="0 0 200 142"
        role="img"
        :aria-label="names.map((n, i) => `${n} ${l.open[i] ? '허용' : '막음'}`).join(', ')"
      >
        <text x="6" y="14" class="side">A</text>
        <text x="194" y="14" class="side" text-anchor="end">B</text>
        <rect x="66" y="0" width="12" height="142" rx="3" class="wall" />
        <g v-for="(o, i) in l.open" :key="i">
          <rect v-if="o" x="65" :y="y(i) - 8" width="14" height="16" class="hole" />
          <text x="194" :y="y(i) - 7" text-anchor="end" class="name" :class="{ open: o }">{{ names[i] }}</text>
          <template v-if="o">
            <line x1="194" x2="12" :y1="y(i)" :y2="y(i)" class="leak" />
            <path :d="`M19 ${y(i) - 5} L10 ${y(i)} L19 ${y(i) + 5}`" class="leak" />
          </template>
          <line v-else x1="194" x2="84" :y1="y(i)" :y2="y(i)" class="stop" />
        </g>
      </svg>
      <strong>{{ l.name }}</strong>
      <span>{{ l.sum }}</span>
    </label>
  </fieldset>
</template>

<style scoped>
.walls {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 28px 0 8px;
  padding: 0;
  border: 0;
  min-width: 0;
}
legend {
  margin-bottom: 12px;
  padding: 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
label {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  line-height: 1.5;
  cursor: pointer;
}
label:hover {
  border-color: var(--vp-c-text-3);
}
label.on {
  border-color: var(--vp-c-brand-1);
  box-shadow: inset 0 0 0 1px var(--vp-c-brand-1);
}
label:has(:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
svg {
  display: block;
  width: 100%;
  height: auto;
}
strong {
  margin-top: 12px;
  font-size: 14px;
  font-weight: 700;
}
label span {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.side {
  font-size: 15px;
  font-weight: 700;
  fill: var(--vp-c-text-1);
}
.name {
  font-size: 13px;
  fill: var(--vp-c-text-2);
}
.name.open {
  font-weight: 600;
  fill: var(--pg-alert);
}
.wall {
  fill: var(--vp-c-text-2);
}
.hole {
  fill: var(--vp-c-bg);
}
.leak {
  fill: none;
  stroke: var(--pg-alert);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.stop {
  stroke: var(--vp-c-text-3);
  stroke-width: 2;
  stroke-dasharray: 2 5;
  stroke-linecap: round;
}
@media (max-width: 767px) {
  .walls {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  label {
    padding: 12px;
  }
  strong {
    font-size: 13px;
  }
  label span {
    font-size: 13px;
  }
}
</style>
