<script setup lang="ts">
// 과목별 색인. 글 파일을 넣으면 제목이 저절로 들어간다.
import { withBase } from 'vitepress'
import { data } from '../notes.data'
import { subjects } from '../../subjects'

const rows = subjects.map((s) => ({ ...s, notes: data.filter((n) => n.dir === s.dir) }))
</script>

<template>
  <nav class="index" aria-label="과목별 색인">
    <section v-for="s in rows" :key="s.dir">
      <h2><a :href="withBase(`/${s.dir}/`)">{{ s.title }}</a></h2>
      <ul v-if="s.notes.length">
        <li v-for="n in s.notes" :key="n.url">
          <a :href="withBase(n.url)">{{ n.title }}</a>
        </li>
      </ul>
      <p v-else>아직 글이 없습니다.</p>
    </section>
  </nav>
</template>

<style scoped>
.index section {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
  padding: 14px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.index section:last-child {
  border-bottom: 1px solid var(--vp-c-divider);
}
.index h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.6;
  letter-spacing: 0;
}
.index ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.index li {
  margin: 0;
}
.index a {
  display: inline-block;
  padding: 4px 0;
  color: var(--vp-c-text-1);
  font-weight: inherit;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.index li a {
  color: var(--vp-c-brand-1);
  font-size: 17px;
  line-height: 1.6;
}
.index a:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
.index p {
  margin: 0;
  padding: 4px 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-3);
}
@media (max-width: 639px) {
  .index section {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 12px 0;
  }
  .index li a {
    padding: 6px 0;
  }
}
</style>
