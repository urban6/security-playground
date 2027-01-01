<script setup lang="ts">
// 기준을 바꿔 가며 보는 비교표. 첫 번째 기준과 달라지는 칸을 표시한다.
import { computed, ref, useId } from 'vue'

export interface Cell {
  text: string
  tone: 'alert' | 'safe' | 'wait'
}
export interface TableSet {
  key: string
  label: string
  note: string
  cells: Cell[][]
}
const props = defineProps<{
  corner: string
  cols: string[]
  rows: string[]
  sets: TableSet[]
  legend: string
}>()

const id = useId()
const key = ref(props.sets[0].key)
const set = computed(() => props.sets.find((s) => s.key === key.value)!)
const differs = (r: number, c: number) => set.value.cells[r][c].text !== props.sets[0].cells[r][c].text
</script>

<template>
  <div class="compare">
    <div class="tabs" role="radiogroup" :aria-label="legend">
      <label v-for="s in sets" :key="s.key" :class="{ on: s.key === key }">
        <input v-model="key" type="radio" :name="id" :value="s.key" />{{ s.label }}
      </label>
    </div>
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <th scope="col">{{ corner }}</th>
            <th v-for="c in cols" :key="c" scope="col">{{ c }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in rows" :key="r">
            <th scope="row">{{ r }}</th>
            <td v-for="(c, j) in cols" :key="c" :class="[set.cells[i][j].tone, { differs: differs(i, j) }]">
              {{ set.cells[i][j].text }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note" aria-live="polite">{{ set.note }}</p>
  </div>
</template>

<style scoped>
.compare {
  margin: 24px 0 32px;
}
.tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: var(--vp-c-default-soft);
}
label {
  position: relative;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 22px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
label.on {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
label:has(:focus-visible) {
  outline: 2px solid var(--vp-c-brand-1);
}
input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.scroll {
  margin-top: 14px;
  overflow-x: auto;
}
.compare table {
  display: table;
  width: 100%;
  margin: 0;
  border-collapse: separate;
  border-spacing: 4px;
  table-layout: fixed;
}
.compare tr,
.compare tr:nth-child(2n) {
  border: 0;
  background: none;
}
.compare th,
.compare td {
  padding: 12px 8px;
  border: 0;
  border-radius: 8px;
  text-align: center;
  font-size: 15px;
  line-height: 1.4;
}
.compare th {
  background: none;
  color: var(--vp-c-text-2);
  font-size: 14px;
  white-space: normal;
}
.compare th:first-child {
  width: 30%;
  padding-left: 0;
  text-align: left;
}
.compare th[scope='row'] {
  color: var(--vp-c-text-1);
  overflow-wrap: anywhere;
}
.compare td {
  font-weight: 600;
}
.alert {
  background: var(--pg-alert-soft);
  color: var(--pg-alert);
}
.safe {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.wait {
  background: var(--pg-wait-soft);
  color: var(--pg-wait);
}
.differs {
  box-shadow: inset 0 0 0 2px currentColor;
}
.compare .note {
  min-height: 3.4em;
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
@media (max-width: 639px) {
  .compare table {
    border-spacing: 3px;
  }
  .compare th,
  .compare td {
    padding: 10px 3px;
    font-size: 13px;
  }
  .compare th:first-child {
    width: 31%;
  }
  .compare th[scope='row'] {
    font-size: 12px;
  }
  .compare .note {
    min-height: 6.8em;
  }
}
</style>
