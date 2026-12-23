<script setup>
import { inject, ref, onMounted, onUnmounted, watch } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()
const close = inject('close-screen', () => {})
const sections = [
  { text: '正文', href: '/introduction.html', matches: /^(introduction\.md|read\/|organization\/|development\/|evolution\/|conclusion\.md)/ },
  { text: '专题', href: '/topics/', matches: /^topics\// },
  { text: '资源', href: '/resources/', matches: /^resources\// }
]
const more = ref(null)
const hide = () => { if (more.value) more.value.open = false }
function outside(e) { if (!more.value?.contains(e.target)) hide() }
watch(() => page.value.relativePath, hide)
onMounted(() => document.addEventListener('pointerdown',outside))
onUnmounted(() => document.removeEventListener('pointerdown',outside))
</script>

<template>
  <nav class="book-links" aria-label="书籍内容">
    <a v-for="entry in sections" :key="entry.href" :href="entry.href"
       :aria-current="entry.matches.test(page.relativePath) ? 'location' : undefined"
       @click="close()">{{ entry.text }}</a>
    <details ref="more" class="book-more" @keydown.esc="hide(); more.querySelector('summary').focus()" @focusout="$event.relatedTarget && !more?.contains($event.relatedTarget) && hide()">
      <summary>更多</summary>
      <div @click="hide(); close()">
        <a href="/lookup/">术语与模型</a>
        <a href="/lookup/references.html">专业依据</a>
        <a href="/presentations/">Presentations</a>
      </div>
    </details>
  </nav>
</template>

<style>
.book-more { position: relative; margin-right: 1rem; }
.book-more summary { cursor: pointer; font-size: .9375rem; font-weight: 500; line-height: 44px; }
.book-more > div { display: grid; padding: .35rem 1rem; }
@media (min-width: 768px) {
  .book-more > div {
    position: absolute; top: 100%; right: 0; min-width: 11rem;
    background: var(--vp-c-bg); box-shadow: var(--vp-shadow-2); border-radius: 8px;
  }
}
@media (max-width: 440px) {
  .book-shell .VPNavBarTitle .title span { font-size: .84rem; }
}
</style>
