<script setup lang="ts">
import { withBase } from 'vitepress'
import type { Note } from '../notes.data'
import { koDate, subjectName } from '../format'

defineProps<{ notes: Note[]; showSubject?: boolean; showSections?: boolean }>()
</script>

<template>
  <div class="posts">
    <article v-for="n in notes" :key="n.url">
      <h2><a :href="withBase(n.url)">{{ n.title }}</a></h2>
      <p v-if="n.summary" class="summary">{{ n.summary }}</p>
      <p v-if="showSubject || n.date" class="meta">
        <span v-if="showSubject">{{ subjectName(n.dir) }}</span>
        <time v-if="n.date" :datetime="n.date">{{ koDate(n.date) }}</time>
      </p>
      <ul v-if="showSections && n.sections.length" class="sections" :aria-label="`${n.title}의 목차`">
        <li v-for="s in n.sections" :key="s.slug">
          <a :href="`${withBase(n.url)}#${s.slug}`">{{ s.title }}</a>
        </li>
      </ul>
    </article>
  </div>
</template>

<style scoped>
.posts article + article {
  margin-top: 44px;
}
.posts h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.015em;
}
.posts h2 a {
  color: var(--vp-c-text-1);
  font-weight: inherit;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.posts h2 a:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}
.posts .summary {
  margin: 8px 0 0;
  font-size: 16px;
  line-height: 1.75;
  color: var(--vp-c-text-1);
}
.posts .meta {
  display: flex;
  gap: 12px;
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.posts .sections {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}
.posts .sections li {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
}
.posts .sections a {
  display: inline-block;
  padding: 5px 0;
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-decoration-color: var(--vp-c-divider);
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}
.posts .sections a:hover {
  text-decoration-color: currentColor;
}
</style>
