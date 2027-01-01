<script setup lang="ts">
import { withBase } from 'vitepress'
import { data } from '../notes.data'
import { subjects } from '../../subjects'
import NoteRows from './NoteRows.vue'

const countOf = (dir: string) => data.filter((n) => n.dir === dir).length
const recent = data.slice(0, 10)
</script>

<template>
  <div class="home vp-raw">
    <header>
      <h1>보안과 데이터베이스<br />학습 노트</h1>
      <p>공부하며 직접 정리한 글을 과목별로 모아 둡니다.</p>
    </header>

    <nav class="subjects" aria-label="과목">
      <a v-for="s in subjects" :key="s.dir" :href="withBase(`/${s.dir}/`)">
        <span class="name">{{ s.title }}</span>
        <span class="desc">{{ s.desc }}</span>
        <span class="count">노트 {{ countOf(s.dir) }}개</span>
      </a>
    </nav>

    <section v-if="recent.length">
      <h2>최근 노트</h2>
      <NoteRows :notes="recent" show-subject />
    </section>
  </div>
</template>

<style scoped>
.home {
  max-width: 1024px;
  margin: 0 auto;
  padding: 72px 0 96px;
}
h1 {
  font-size: 44px;
  line-height: 1.25;
  font-weight: 750;
  letter-spacing: -0.025em;
}
header p {
  margin-top: 16px;
  font-size: 18px;
  color: var(--vp-c-text-2);
}
.subjects {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 56px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
}
.subjects a {
  display: flex;
  flex-direction: column;
  padding: 24px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s;
}
.subjects a + a {
  border-left: 1px solid var(--vp-c-divider);
}
.subjects a:hover {
  background: var(--vp-c-brand-soft);
}
.subjects a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}
.name {
  font-size: 19px;
  font-weight: 700;
}
.desc {
  margin: 8px 0 20px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.count {
  margin-top: auto;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}
h2 {
  margin: 64px 0 16px;
  padding: 0;
  border: 0;
  font-size: 22px;
  font-weight: 700;
}
@media (max-width: 767px) {
  .home {
    padding: 40px 0 64px;
  }
  h1 {
    font-size: 32px;
  }
  header p {
    font-size: 16px;
  }
  .subjects {
    grid-template-columns: 1fr;
    margin-top: 36px;
  }
  .subjects a {
    padding: 20px;
  }
  .subjects a + a {
    border-left: 0;
    border-top: 1px solid var(--vp-c-divider);
  }
  .desc {
    margin-bottom: 12px;
  }
  h2 {
    margin-top: 48px;
  }
}
</style>
