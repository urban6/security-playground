<script setup lang="ts">
// 글 제목 위에 과목과 날짜를 적는다.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data } from '../notes.data'
import { koDate, subjectName } from '../format'

const { page } = useData()
const note = computed(() => {
  const path = '/' + page.value.relativePath.replace(/\.md$/, '')
  return data.find((n) => decodeURI(n.url) === path)
})
</script>

<template>
  <p v-if="note" class="note-meta">
    <a :href="withBase(`/${note.dir}/`)">{{ subjectName(note.dir) }}</a>
    <time v-if="note.date" :datetime="note.date">{{ koDate(note.date) }}</time>
  </p>
</template>

<style scoped>
.note-meta {
  display: flex;
  gap: 12px;
  margin: 0 0 12px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
a {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
