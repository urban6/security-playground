<script setup lang="ts">
// 요약 바로 아래의 목차. 글의 ## 제목에서 저절로 만들어진다. 넣는 위치는 config.mts의 insertToc가 정한다.
import { onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()
const box = ref<HTMLElement>()
const passed = ref(false)
let observer: IntersectionObserver | undefined

// 목차가 화면 위로 지나가면 돌아가는 단추를 보인다.
onMounted(() => {
  if (!box.value) return
  observer = new IntersectionObserver(([e]) => (passed.value = !e.isIntersecting && e.boundingClientRect.top < 0))
  observer.observe(box.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <nav v-if="page.headers.length > 1" id="toc" ref="box" class="toc" aria-label="목차">
    <p>목차</p>
    <ol>
      <li v-for="h in page.headers" :key="h.slug">
        <a :href="`#${h.slug}`">{{ h.title }}</a>
      </li>
    </ol>
    <a v-show="passed" class="back" href="#toc">목차로</a>
  </nav>
</template>

<style scoped>
.toc {
  margin: 0 0 48px;
  padding: 0 24px;
}
.toc p {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.7;
}
.toc ol {
  columns: 2;
  column-gap: 32px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: toc;
}
.toc li {
  display: flex;
  margin: 0;
  break-inside: avoid;
  counter-increment: toc;
  font-size: 16px;
  line-height: 1.5;
}
.toc li::before {
  content: counter(toc);
  flex: 0 0 22px;
  padding: 6px 0;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.toc li a {
  flex: 1;
  padding: 6px 0;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.toc li a:hover {
  text-decoration: underline;
}
.back {
  position: fixed;
  right: max(20px, calc(50vw - 480px));
  bottom: 24px;
  z-index: 10;
  padding: 9px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1) !important;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none !important;
}
.back:hover {
  border-color: var(--vp-c-brand-1);
}
@media (max-width: 639px) {
  .toc {
    padding: 0 18px;
    margin-bottom: 40px;
  }
  .toc ol {
    columns: 1;
  }
  .toc li a,
  .toc li::before {
    padding: 8px 0;
  }
}
@media print {
  .back {
    display: none;
  }
}
</style>
