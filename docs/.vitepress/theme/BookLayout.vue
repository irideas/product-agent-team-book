<script setup>
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData } from 'vitepress'
import { onMounted, ref } from 'vue'

const { Layout } = DefaultTheme
const { page, frontmatter } = useData()
const collapsed = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })

function closeOutline(event) {
  const panel = event.currentTarget
  if (panel.open) {
    panel.open = false
    panel.querySelector('summary').focus()
  }
}
</script>

<template>
  <div class="book-shell" :class="{ 'book-focused': collapsed, 'book-mounted': mounted }">
    <Layout>
      <template #nav-bar-content-before>
        <button v-if="!page.isNotFound" type="button" class="book-toggle"
                aria-controls="VPSidebarNav" :aria-expanded="!collapsed"
                @click="collapsed = !collapsed">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none"
               stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <rect x="1.5" y="2.5" width="17" height="15" rx="2"/>
            <path d="M7 3v14m6-10-3 3 3 3"/>
          </svg>
          {{ collapsed ? '展开目录' : '收起目录' }}
        </button>
      </template>
      <template #doc-before>
        <details v-if="page.headers.length && frontmatter.outline !== false"
                 :key="page.relativePath" class="chapter-jump" @keydown.esc="closeOutline">
          <summary>本章导航<span aria-hidden="true">{{ page.headers.length }} 节</span></summary>
          <nav aria-label="本章导航">
            <ul>
              <li v-for="section in page.headers" :key="section.link">
                <a :href="section.link">{{ section.title }}</a>
                <ul v-if="section.children.length && frontmatter.outline?.level !== 2">
                  <li v-for="child in section.children" :key="child.link">
                    <a :href="child.link">{{ child.title }}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </details>
      </template>
    </Layout>
  </div>
</template>
