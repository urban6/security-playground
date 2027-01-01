<script setup lang="ts">
// 고르면 바로 맞고 틀림과 이유를 보여 주는 확인 문제
import { computed, reactive } from 'vue'

export interface Question {
  q: string
  choices: string[]
  answer: number
  why: string
}
const props = defineProps<{ items: Question[] }>()

const picked = reactive<Record<number, number>>({})
const answered = computed(() => Object.keys(picked).length)
const right = computed(() => props.items.filter((it, i) => picked[i] === it.answer).length)
const reset = () => Object.keys(picked).forEach((k) => delete picked[Number(k)])

function toneOf(i: number, c: number) {
  if (picked[i] === undefined) return ''
  if (c === props.items[i].answer) return 'right'
  return c === picked[i] ? 'wrong' : 'rest'
}
</script>

<template>
  <div class="quiz">
    <section v-for="(it, i) in items" :key="i" :aria-label="`문제 ${i + 1}`">
      <p class="q"><span>{{ i + 1 }}</span>{{ it.q }}</p>
      <div class="choices">
        <button
          v-for="(c, j) in it.choices"
          :key="j"
          type="button"
          :class="toneOf(i, j)"
          :disabled="picked[i] !== undefined"
          @click="picked[i] = j"
        >
          {{ c }}<em v-if="toneOf(i, j) === 'right'">정답</em><em v-else-if="toneOf(i, j) === 'wrong'">고른 답</em>
        </button>
      </div>
      <p class="why" aria-live="polite">{{ picked[i] !== undefined ? it.why : '' }}</p>
    </section>
    <div class="score">
      <span>{{ items.length }}문제 중 {{ answered }}개 풀고 {{ right }}개 맞힘</span>
      <button type="button" :disabled="!answered" @click="reset">다시 풀기</button>
    </div>
  </div>
</template>

<style scoped>
.quiz {
  margin: 24px 0 32px;
}
section + section {
  margin-top: 32px;
}
.quiz .q {
  display: flex;
  gap: 12px;
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
}
.q span {
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}
.choices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.choices button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 10px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.5;
  text-align: left;
}
.choices button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.quiz button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.choices button:disabled {
  cursor: default;
}
em {
  flex-shrink: 0;
  font-size: 13px;
  font-style: normal;
  font-weight: 700;
}
.choices .right {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.choices .wrong {
  border-color: var(--pg-alert);
  background: var(--pg-alert-soft);
  color: var(--pg-alert);
}
.choices .rest {
  color: var(--vp-c-text-3);
}
.quiz .why {
  margin: 10px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.why:empty {
  display: none;
}
.score {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 15px;
  font-weight: 600;
}
.score button {
  flex-shrink: 0;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 14px;
}
.score button:disabled {
  opacity: 0.4;
}
@media (max-width: 639px) {
  .choices {
    grid-template-columns: 1fr;
  }
  .score button {
    min-height: 44px;
  }
}
</style>
