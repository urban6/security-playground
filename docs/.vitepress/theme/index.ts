import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import CompareTable from './components/CompareTable.vue'
import NoteHome from './components/NoteHome.vue'
import NoteList from './components/NoteList.vue'
import QuizSet from './components/QuizSet.vue'
import StepTimeline from './components/StepTimeline.vue'
import './fonts/pretendard.css'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // 여기에 등록한 컴포넌트는 모든 .md에서 <NoteList /> 처럼 바로 쓸 수 있다.
    app.component('StepTimeline', StepTimeline)
    app.component('CompareTable', CompareTable)
    app.component('QuizSet', QuizSet)
    app.component('NoteHome', NoteHome)
    app.component('NoteList', NoteList)
  }
} satisfies Theme
