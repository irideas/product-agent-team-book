<script setup>
import {defineAsyncComponent} from 'vue'
const ResourceWorkspace = defineAsyncComponent(() => import('./ResourceWorkspace.vue'))
import PresentationNav from './PresentationNav.vue'
import BookChannels from './BookChannels.vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData } from 'vitepress'
import { onMounted, ref, watch, nextTick, onUnmounted } from 'vue'

const { Layout } = DefaultTheme
const { page, frontmatter } = useData()
const collapsed = ref(false)
const mounted = ref(false)
// VitePress remounts the chapter on Back. Reopen only the disclosure
// from which the reader followed a result, without changing history URLs.
const returnLinks = '.vp-doc details a[href*="#aws-"], .responsibility-map a'
const cardOrigins = new Map()
let returningTo
function rememberCard(event) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  // The router changes the history entry in its window-level click listener.
  const a = event.target.closest?.(returnLinks)
  if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname) return
  const key = window.navigation?.currentEntry?.key || location.href + ':' + window.scrollY
  // A single card can be used by several practices. Keep this occurrence.
  const slot = [...document.querySelectorAll(returnLinks)].indexOf(a)
  cardOrigins.set(key, { slot, href: a.href })
  if (cardOrigins.size > 64) cardOrigins.delete(cardOrigins.keys().next().value)
}
function rememberReturn(event) {
  const key = window.navigation?.currentEntry?.key || location.href + ':' + event.state?.scrollPosition
  returningTo = cardOrigins.get(key)
}
function restoreCard() {
  oldBookmark()
  if (!returningTo) return
  const {slot, href} = returningTo
  const link = document.querySelectorAll(returnLinks)[slot]
  returningTo = undefined
  if (link?.href !== href) return
  const disclosure = link.closest('details')
  if (disclosure) disclosure.open = true
  requestAnimationFrame(() => {
    if (!link.isConnected) return
    link.focus({ preventScroll: true })
    link.scrollIntoView({ block: 'center', inline: 'center' })
  })
}
// The local search dialog can accept a query before the lazy index arrives.
// Do not announce “no results” until VitePress has actually answered.
let searchDelay
function searchProgress({ target }) {
  if (target.id !== 'localsearch-input') return
  clearTimeout(searchDelay)
  const list = target.closest('.VPLocalSearchBox')?.querySelector('ul.results')
  if (!list) return
  list.parentElement.querySelector('.book-search-wait')?.remove()
  if (!target.value.trim()) return
  searchDelay = setTimeout(() => {
    if (!list.isConnected || list.childElementCount || !target.value.trim()) return
    const note = document.createElement('div')
    note.className = 'book-search-wait'
    note.setAttribute('role', 'status')
    list.after(note)
    note.textContent = '正在查找全书内容… 若长时间没有响应，请检查网络并刷新页面。'
    const observer = new MutationObserver(() => {
      note.remove()
      observer.disconnect()
    })
    observer.observe(list, { childList: true })
  }, 650)
}

function oldBookmark() {
  if (!location.hash) return
  const link = document.getElementById(location.hash.slice(1))

  if (link?.hasAttribute('data-relocated')) {
    if (page.value.relativePath === 'topics/roles.md') location.replace('/lookup/roles.html' + location.hash)
    if (page.value.relativePath === 'development/practices.md') location.replace('/lookup/practices.html' + location.hash)
    if (link.id === 'models-guide') location.replace('#references-guide')
  }
  if (link?.matches('h3[id^="aws-p"]')) {
    const results = link.nextElementSibling?.nextElementSibling
    if (results?.matches('details.practice-results')) results.open = true
  }
  if (link?.matches('details.result-card, details[id^="aws-p"]')) link.open = true
  if (page.value.relativePath === 'index.md' && link?.matches('a.book-legacy')) location.replace(link.href)
}
onMounted(() => {
  mounted.value = true
  document.addEventListener('input', searchProgress)
  oldBookmark()
  window.addEventListener('hashchange',oldBookmark)
  window.addEventListener('popstate',rememberReturn)
})
onUnmounted(() => {
  window.removeEventListener('hashchange',oldBookmark)
  document.removeEventListener('input', searchProgress)
  clearTimeout(searchDelay)
  window.removeEventListener('popstate',rememberReturn)
})
watch(() => page.value.relativePath, () => {
  preview.value?.close()
  collapsed.value = false
  nextTick(restoreCard)
})

const preview = ref(null)
const canvas = ref(null)
const diagram = ref(null)
const width = ref(0)
let opener
async function enlarge(event) {
  const trigger = event.target.closest?.('.book-diagram .figure-open, .book-diagram img')
  if (!trigger || !preview.value?.showModal) return
  const group = trigger.closest('.book-diagram')
  const img = group.querySelector('img')
  // For a tall figure the button below it may be outside the viewport.
  opener = trigger
  if (trigger === img) img.tabIndex = -1
  opener.focus({ preventScroll: true })
  diagram.value = { src: img.currentSrc || img.src, alt: img.alt }
  width.value = Math.max(1080, Math.ceil(img.clientWidth * 1.5))
  await nextTick()
  preview.value.showModal()
  canvas.value.scrollTo(0, 0)
}
function scale(factor) {
  width.value = Math.max(240, Math.min(3600, Math.round((width.value || canvas.value.clientWidth) * factor)))
}
function restore() {
  if (opener?.isConnected) opener.focus({ preventScroll: true })
  opener = null
  diagram.value = null
}

function closeOutline(event) {
  const panel = event.currentTarget
  if (panel.open) {
    panel.open = false
    panel.querySelector('summary').focus()
  }
}
</script>

<template>
  <div class="book-shell" @pointerdown.capture="rememberCard" @keydown.enter.capture="rememberCard" @click="enlarge" :class="{ 'book-focused': collapsed, 'book-mounted': mounted }">
    <Layout>
      <template #nav-bar-content-before>
        <button v-if="!page.isNotFound && frontmatter.sidebar !== false" type="button" class="book-toggle"
                aria-controls="VPSidebarNav" :aria-expanded="!collapsed"
                @click="collapsed = !collapsed">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none"
               stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <rect x="1.5" y="2.5" width="17" height="15" rx="2"/>
            <path d="M7 3v14m6-10-3 3 3 3"/>
          </svg>
          {{ collapsed ? '展开目录' : '收起目录' }}
        </button>
        <BookChannels />
      </template>
      <template #nav-screen-content-before><BookChannels /></template>
      <template #doc-before>
        <PresentationNav v-if="frontmatter.bookArea === 'presentation-channel'" :key="page.relativePath" />
        <ResourceWorkspace v-if="mounted && frontmatter.bookArea === 'resources-channel'" />
        <nav v-if="frontmatter.parents?.length" aria-label="页面位置" class="book-path">
          <ol>
            <li v-for="p in frontmatter.parents" :key="p.link"><a :href="p.link">{{ p.text }}</a></li>
          </ol>
        </nav>
        <details v-if="page.headers.length && frontmatter.outline !== false"
                 :key="page.relativePath" class="chapter-jump" @keydown.esc="closeOutline">
          <summary>{{ frontmatter.outline?.label || '本章导航' }}<span aria-hidden="true">{{ page.headers.length }} 节</span></summary>
          <nav :aria-label="frontmatter.outline?.label || '本章导航'">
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
    <dialog ref="preview" class="figure-dialog" :aria-label="diagram?.alt || '放大图示'" @close="restore">
      <div class="figure-tools">
        <button type="button" @click="scale(.8)" :disabled="width === 240">缩小</button>
        <button type="button" @click="scale(1.25)" :disabled="width === 3600">放大</button>
        <button type="button" @click="width = 0">适应宽度</button>
        <button type="button" autofocus @click="preview.close()">关闭</button>
      </div>
      <div ref="canvas" class="figure-canvas" tabindex="0" role="region" aria-label="图示，可用方向键滚动">
        <img v-if="diagram" :src="diagram.src" :alt="diagram.alt" :style="{width: width ? width + 'px' : '100%'}" />
      </div>
    </dialog>
  </div>
</template>
