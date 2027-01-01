<script setup lang="ts">
import { data } from '../notes.data'
import PostList from './PostList.vue'
</script>

<template>
  <div class="home">
    <header>
      <h1>공부하며 정리한 보안과 데이터베이스</h1>
      <p>핵심은 짧게 요약하고, 나머지는 다시 읽기 좋게 풀어 적습니다.</p>
    </header>
    <PostList :notes="data" show-subject />
  </div>
</template>

<style scoped>
.home {
  max-width: 720px;
  margin: 0 auto;
  padding: 72px 0 96px;
}
header {
  margin-bottom: 56px;
  padding-bottom: 40px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.home h1 {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.02em;
}
header p {
  margin: 10px 0 0;
  font-size: 17px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}
@media (max-width: 639px) {
  .home {
    padding: 40px 0 72px;
  }
  header {
    margin-bottom: 40px;
    padding-bottom: 28px;
  }
  .home h1 {
    font-size: 26px;
  }
}
</style>
