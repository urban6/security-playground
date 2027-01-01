<script setup lang="ts">
import { data } from '../notes.data'
import PostList from './PostList.vue'
import SubjectIndex from './SubjectIndex.vue'

const recent = data.slice(0, 5)
</script>

<template>
  <div class="home">
    <h1>공부하며 정리한 보안과 데이터베이스</h1>
    <p class="lead">핵심은 짧게 요약하고, 나머지는 다시 읽기 좋게 풀어 적습니다.</p>
    <SubjectIndex />
    <section v-if="recent.length" class="recent">
      <h2>최근 글</h2>
      <PostList :notes="recent" show-subject />
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 720px;
  margin: 0 auto;
  padding: 72px 0 96px;
}
.home h1 {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.02em;
}
.home .lead {
  margin: 12px 0 40px;
  font-size: 17px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}
.home .recent {
  margin-top: 64px;
}
.home .recent > h2 {
  margin: 0 0 24px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0;
  color: var(--vp-c-text-2);
}
@media (max-width: 639px) {
  .home {
    padding: 36px 0 72px;
  }
  .home h1 {
    font-size: 26px;
  }
  .home .lead {
    margin-bottom: 28px;
  }
  .home .recent {
    margin-top: 48px;
  }
}
</style>
