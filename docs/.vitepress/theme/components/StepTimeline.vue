<script setup lang="ts">
// 두 주체가 주고받는 과정을 한 단계씩 넘겨 보는 그림. 트랜잭션, 핸드셰이크, 공격 흐름에 두루 쓴다.
import { computed, ref, useId, watch } from 'vue'

export type Tone = 'alert' | 'safe' | 'wait'
export interface Step {
  /** 0은 왼쪽, 1은 오른쪽 주체 */
  who: 0 | 1
  code: string
  out?: string
  tone?: Tone
  /** 이 단계가 끝난 뒤의 상태. 적지 않은 값은 앞 단계 값을 그대로 쓴다. */
  state?: Record<string, string>
}
export interface View {
  steps: Step[]
  verdict: { tone: Tone; title: string; text: string }
}
export interface Scene {
  key: string
  label: string
  ask: string
  views: Record<string, View>
}

const props = defineProps<{
  actors: [string, string]
  views: { key: string; label: string }[]
  viewLabel: string
  scenes: Scene[]
  sceneLabel: string
  gauges: { key: string; label: string }[]
}>()

const view = defineModel<string>('view')
const ownView = ref(props.views[0].key)
const viewKey = computed({
  get: () => view.value ?? ownView.value,
  set: (v) => {
    ownView.value = v
    view.value = v
  }
})

const id = useId()
const sceneKey = ref(props.scenes[0].key)
const shown = ref(1)
const scene = computed(() => props.scenes.find((s) => s.key === sceneKey.value)!)
const current = computed(() => scene.value.views[viewKey.value])
const steps = computed(() => current.value.steps)
const done = computed(() => shown.value >= steps.value.length)

// 장면을 바꾸면 처음부터, 수준만 바꾸면 보던 단계를 지킨다.
watch(sceneKey, () => (shown.value = 1))
watch(steps, (s) => (shown.value = Math.min(shown.value, s.length)))

const state = computed(() => Object.assign({}, ...steps.value.slice(0, shown.value).map((s) => s.state ?? {})))
</script>

<template>
  <div class="timeline">
    <div class="pickers">
      <fieldset>
        <legend>{{ sceneLabel }}</legend>
        <label v-for="s in scenes" :key="s.key" :class="{ on: s.key === sceneKey }">
          <input v-model="sceneKey" type="radio" :name="`${id}-scene`" :value="s.key" />{{ s.label }}
        </label>
      </fieldset>
      <fieldset>
        <legend>{{ viewLabel }}</legend>
        <label v-for="v in views" :key="v.key" :class="{ on: v.key === viewKey }">
          <input v-model="viewKey" type="radio" :name="`${id}-view`" :value="v.key" />{{ v.label }}
        </label>
      </fieldset>
    </div>

    <p class="ask">{{ scene.ask }}</p>

    <div class="stage">
      <div class="heads" aria-hidden="true">
        <span>{{ actors[0] }}</span><span>{{ actors[1] }}</span>
      </div>
      <ol>
        <li
          v-for="(s, i) in steps"
          :key="`${sceneKey}-${viewKey}-${i}`"
          :class="[s.who ? 'right' : 'left', { later: i >= shown, now: i === shown - 1 }]"
          :aria-current="i === shown - 1 ? 'step' : undefined"
        >
          <span class="who">{{ i + 1 }}. {{ actors[s.who] }}</span>
          <code>{{ s.code }}</code>
          <!-- 결과 자리를 미리 잡아 두어, 넘길 때 버튼이 밀리지 않게 한다. -->
          <span v-if="s.out" class="out" :class="[s.tone, { hidden: i >= shown }]">{{ s.out }}</span>
        </li>
      </ol>
    </div>

    <dl class="gauges">
      <div v-for="g in gauges" :key="g.key">
        <dt>{{ g.label }}</dt>
        <dd>{{ state[g.key] ?? '없음' }}</dd>
      </div>
    </dl>

    <div class="controls">
      <button type="button" :disabled="shown <= 1" @click="shown = 1">처음으로</button>
      <button type="button" :disabled="shown <= 1" @click="shown--">이전</button>
      <button type="button" class="main" :disabled="done" @click="shown++">다음 단계</button>
      <span class="count">{{ shown }} / {{ steps.length }}</span>
    </div>

    <div class="verdict" :class="done ? current.verdict.tone : 'pending'" aria-live="polite">
      <template v-if="done">
        <strong>{{ current.verdict.title }}</strong>
        <span>{{ current.verdict.text }}</span>
      </template>
      <span v-else>끝까지 넘기면 결과가 나와요.</span>
    </div>
  </div>
</template>

<style scoped>
.timeline {
  margin: 24px 0 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
}
.pickers {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  padding: 20px 24px;
  background: var(--vp-c-bg-soft);
}
fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
legend {
  margin-bottom: 8px;
  padding: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
label {
  position: relative;
  padding: 7px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
}
label:hover {
  border-color: var(--vp-c-brand-1);
}
label.on {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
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
.timeline .ask {
  margin: 0;
  padding: 20px 24px 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
}
.gauges {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 0 16px;
  margin: 20px 24px 0;
}
.gauges dt {
  font-size: 13px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.gauges dd {
  margin: 2px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.stage {
  position: relative;
  margin: 20px 24px 0;
}
.heads {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  padding-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
}
.stage ol {
  position: relative;
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.stage ol::before {
  content: '';
  position: absolute;
  inset: 0 auto 0 calc(50% - 1px);
  width: 2px;
  background: var(--vp-c-divider);
}
.stage li {
  position: relative;
  width: calc(50% - 14px);
  margin: 0;
  padding: 10px 14px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  line-height: 1.5;
  transition: opacity 0.2s;
}
.stage li.right {
  margin-left: auto;
}
.stage li.later {
  opacity: 0.5;
  border-style: dashed;
}
.stage li.now {
  border-color: var(--vp-c-text-1);
}
.who {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.stage code {
  display: block;
  margin-top: 2px;
  padding: 0;
  background: none;
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  overflow-wrap: anywhere;
}
.out {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  font-size: 14px;
  font-weight: 600;
}
.out.hidden {
  visibility: hidden;
}
.alert.out,
.alert.verdict {
  background: var(--pg-alert-soft);
}
.alert.out,
.alert.verdict strong {
  color: var(--pg-alert);
}
.safe.out,
.safe.verdict {
  background: var(--vp-c-brand-soft);
}
.safe.out,
.safe.verdict strong {
  color: var(--vp-c-brand-1);
}
.wait.out,
.wait.verdict {
  background: var(--pg-wait-soft);
}
.wait.out,
.wait.verdict strong {
  color: var(--pg-wait);
}
.controls {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 20px 24px;
}
.controls button {
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  user-select: none;
}
.controls button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.controls button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.controls button.main {
  border-color: transparent;
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}
.controls button:disabled {
  opacity: 0.4;
  cursor: default;
}
.count {
  margin-left: auto;
  font-size: 14px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.verdict {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  min-height: 88px;
  padding: 14px 24px;
  font-size: 15px;
  line-height: 1.65;
}
.verdict.pending {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}
@media (max-width: 639px) {
  .pickers,
  .controls,
  .verdict {
    padding-inline: 16px;
  }
  .timeline .ask {
    padding-inline: 16px;
  }
  .stage,
  .gauges {
    margin-inline: 16px;
  }
  .heads {
    display: none;
  }
  .stage li {
    width: calc(100% - 36px);
  }
  .stage ol::before {
    display: none;
  }
  .gauges {
    gap: 0 10px;
  }
  .gauges dd {
    font-size: 18px;
  }
  .controls button {
    min-height: 44px;
    padding: 0 12px;
  }
  .verdict {
    min-height: 112px;
  }
}
</style>
