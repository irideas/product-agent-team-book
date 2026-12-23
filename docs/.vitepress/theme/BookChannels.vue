<script setup>
import { inject } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()
const close = inject('close-screen', () => {})
const sections = [
  { text: '主线章节', href: '/introduction.html', matches: /^(introduction\.md|read\/|organization\/|development\/|evolution\/|conclusion\.md)/ },
  { text: '专题集', href: '/topics/', matches: /^topics\// },
  { text: '资料库', href: '/lookup/', matches: /^(lookup|resources)\// }
]
</script>

<template>
  <nav class="book-links" aria-label="书籍内容">
    <a v-for="entry in sections" :key="entry.href" :href="entry.href"
       :aria-current="entry.matches.test(page.relativePath) ? 'location' : undefined"
       @click="close()">{{ entry.text }}</a>
  </nav>
  <nav class="book-links slides-link" aria-label="配套资源">
    <a href="/talks/web.html" :aria-current="page.relativePath.startsWith('talks/') ? 'location' : undefined"
       @click="close()">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
        <path d="M2 4h20M4 4v12h16V4M12 16v3m-4 2 4-2 4 2"/>
        <path d="m8 12 3-3 2 2 3-3"/>
      </svg>演示文稿
    </a>
  </nav>
</template>
