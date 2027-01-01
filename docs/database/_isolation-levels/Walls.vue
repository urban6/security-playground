<script setup lang="ts">
// 격리 수준을 두 트랜잭션 사이의 벽으로 그린 그림. 벽을 지나는 선이 SQL 표준이 허용하는 현상이다.
const levels = [
  { name: 'READ UNCOMMITTED', open: [true, true, true] },
  { name: 'READ COMMITTED', open: [false, true, true] },
  { name: 'REPEATABLE READ', open: [false, false, true] },
  { name: 'SERIALIZABLE', open: [false, false, false] }
]
const names = ['Dirty', 'Non-repeatable', 'Phantom']
const y = (i: number) => 24 + i * 34
</script>

<template>
  <figure>
    <div class="walls">
      <div v-for="l in levels" :key="l.name">
        <svg
          viewBox="0 0 160 112"
          role="img"
          :aria-label="`${l.name}: ${names.map((n, i) => `${n} ${l.open[i] ? '허용' : '막음'}`).join(', ')}`"
        >
          <line x1="46" x2="46" y1="4" y2="108" class="wall" />
          <g v-for="(o, i) in l.open" :key="i" :class="o ? 'open' : 'shut'">
            <line v-if="o" x1="46" x2="46" :y1="y(i) - 6" :y2="y(i) + 6" class="hole" />
            <text x="156" :y="y(i) - 6" text-anchor="end">{{ names[i] }}</text>
            <line :x1="156" :x2="o ? 8 : 54" :y1="y(i)" :y2="y(i)" class="line" />
            <path v-if="o" :d="`M14 ${y(i) - 4} L7 ${y(i)} L14 ${y(i) + 4}`" class="line" />
          </g>
        </svg>
        <span>{{ l.name }}</span>
      </div>
    </div>
    <figcaption class="caption">
      그림 1. 벽의 왼쪽이 나, 오른쪽이 다른 트랜잭션이다. 벽을 지나 들어오는 선이 SQL 표준이 허용하는 현상이다.
    </figcaption>
  </figure>
</template>

<style scoped>
figure {
  margin: 36px 0 32px;
}
.walls {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px 24px;
}
svg {
  display: block;
  width: 100%;
  height: auto;
}
.walls span {
  display: block;
  margin-top: 10px;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.4;
}
text {
  font-size: 12px;
  fill: var(--vp-c-text-3);
}
.open text {
  font-weight: 600;
  fill: var(--vp-c-text-1);
}
.wall {
  stroke: var(--vp-c-text-1);
  stroke-width: 5;
}
.hole {
  stroke: var(--vp-c-bg);
  stroke-width: 7;
}
.line {
  fill: none;
  stroke: var(--vp-c-text-1);
  stroke-width: 1.5;
}
.shut .line {
  stroke: var(--vp-c-text-3);
  stroke-dasharray: 2 4;
}
.vp-doc figcaption.caption {
  margin: 20px 0 0;
}
@media (max-width: 639px) {
  .walls {
    grid-template-columns: 1fr 1fr;
    gap: 28px 24px;
  }
}
</style>
