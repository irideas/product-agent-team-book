<script setup>
import { inject } from 'vue'
import { useData } from 'vitepress'

const { frontmatter, theme } = useData()
const close = inject('close-screen', () => {})
</script>

<template>
  <nav class="book-links" aria-label="全书导航">
    <a v-for="entry in theme.bookLinks" :key="entry.id" :href="entry.href"
       :aria-current="frontmatter.bookArea===entry.id ? 'location' : undefined"
       :title="entry.text==='prezi' ? '阅读随书演示文稿' : undefined" @click="close()">
      <svg v-if="entry.text==='prezi'" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
        <path d="M2 4h20M4 4v12h16V4M12 16v3m-4 3 4-3 4 3M9 7v6l6-3z"/>
      </svg>
      <svg v-if="entry.id==='repository'" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="3" y="3" width="18" height="18" rx="3"/><path d="m9 8-4 4 4 4m6-8 4 4-4 4m-2-9-2 10"/>
      </svg>
      {{ entry.text }}
    </a>
  </nav>
</template>
