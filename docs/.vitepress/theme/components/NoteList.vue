<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { data } from '../notes.data'
import { repoUrl } from '../../subjects'
import NoteRows from './NoteRows.vue'

const props = defineProps<{ dir: string }>()
const notes = computed(() => data.filter((n) => n.dir === props.dir))

// GitHub 새 파일 화면을 글 틀이 채워진 상태로 연다. 오늘 날짜는 브라우저에서 넣는다.
const newNoteUrl = ref(`${repoUrl}/new/main/docs/${props.dir}`)
onMounted(() => {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
  const value = encodeURIComponent(`---\ndate: ${today}\n---\n\n# 제목\n\n`)
  newNoteUrl.value = `${repoUrl}/new/main/docs/${props.dir}?filename=${today}-note.md&value=${value}`
})
</script>

<template>
  <NoteRows v-if="notes.length" :notes="notes" />
  <p v-else class="empty">아직 올린 노트가 없어요.</p>
  <p class="new">
    <a :href="newNoteUrl" target="_blank" rel="noreferrer">GitHub에서 새 글 쓰기</a>
  </p>
</template>

<style scoped>
.empty {
  padding: 28px 0;
  margin: 0;
  border-block: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}
.new {
  font-size: 15px;
}
</style>
