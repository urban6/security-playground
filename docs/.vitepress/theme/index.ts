import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import NoteHome from './components/NoteHome.vue'
import NoteList from './components/NoteList.vue'
import NoteMeta from './components/NoteMeta.vue'
import NoteToc from './components/NoteToc.vue'
import './fonts/pretendard.css'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'doc-before': () => h(NoteMeta) }),
  enhanceApp({ app }) {
    // 여기에 등록한 컴포넌트는 모든 .md에서 <NoteList /> 처럼 바로 쓸 수 있다.
    app.component('NoteHome', NoteHome)
    app.component('NoteList', NoteList)
    app.component('NoteToc', NoteToc)
  }
} satisfies Theme
