<script setup lang="ts">
import { withBase } from 'vitepress'
import type { Note } from '../notes.data'
import { subjects } from '../../subjects'

defineProps<{ notes: Note[]; showSubject?: boolean }>()
const nameOf = (dir: string) => subjects.find((s) => s.dir === dir)?.title ?? dir
</script>

<template>
  <ul class="rows vp-raw">
    <li v-for="n in notes" :key="n.url">
      <a :href="withBase(n.url)">
        <span class="title">{{ n.title }}</span>
        <span class="meta">
          <span v-if="showSubject">{{ nameOf(n.dir) }}</span>
          <time v-if="n.date" :datetime="n.date">{{ n.date.replaceAll('-', '. ') }}.</time>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.rows {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--vp-c-divider);
}
.rows li {
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.rows a {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 4px 24px;
  padding: 14px 0;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.rows a:hover .title,
.rows a:focus-visible .title {
  color: var(--vp-c-brand-1);
}
.title {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.meta {
  display: flex;
  gap: 14px;
  flex-shrink: 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 639px) {
  .rows a {
    flex-direction: column;
  }
}
</style>
