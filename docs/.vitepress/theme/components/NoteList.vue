<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { data } from '../notes.data'
import { repoUrl } from '../../subjects'
import PostList from './PostList.vue'

const props = defineProps<{ dir: string }>()
const notes = computed(() => data.filter((n) => n.dir === props.dir))

// GitHub 새 파일 화면을 글 틀이 채워진 상태로 연다. 오늘 날짜는 브라우저에서 넣는다.
const newNoteUrl = ref(`${repoUrl}/new/main/docs/${props.dir}`)
onMounted(() => {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
  const value = encodeURIComponent(`---\ndate: ${today}\n---\n\n# 제목\n\n::: tip\n- \n:::\n\n`)
  newNoteUrl.value = `${repoUrl}/new/main/docs/${props.dir}?filename=${today}-note.md&value=${value}`
})
</script>

<template>
  <div class="list">
    <PostList v-if="notes.length" :notes="notes" show-sections />
    <p v-else>아직 올린 글이 없습니다.</p>
    <p class="new"><a :href="newNoteUrl" target="_blank" rel="noreferrer">새 글 쓰기</a></p>
  </div>
</template>

<style scoped>
.list {
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid var(--vp-c-divider);
}
.list > p {
  margin: 0;
}
.list .new {
  margin-top: 56px;
  font-size: 15px;
}
</style>
