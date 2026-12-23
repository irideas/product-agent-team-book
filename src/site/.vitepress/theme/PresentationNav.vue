<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import sections from '../sections.json'

const expanded = ref(false)
const current = ref(0)
const list = ref(null)
const toggle = ref(null)
let frame = 0
let headings = []

function reveal() {
  const menu = list.value
  const item = menu?.querySelector('[aria-current]')
  if (!item || !menu.clientHeight) return
  const delta = item.getBoundingClientRect().top - menu.getBoundingClientRect().top
  if (delta < 0) menu.scrollTop += delta
  if (delta + item.offsetHeight > menu.clientHeight) menu.scrollTop += delta + item.offsetHeight - menu.clientHeight
}
function locate() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const line = Math.max(170, window.innerHeight * 0.25)
    let index = 0
    for (const [i, el] of headings.entries()) {
      if (el && el.getBoundingClientRect().top <= line) index = i
    }
    if (current.value !== index) {
      current.value = index
      nextTick(reveal)
    }
  })
}
function close() {
  if (expanded.value) {
    expanded.value = false
    toggle.value.focus({preventScroll:true})
  }
}
onMounted(() => {
  headings = sections.map(s => document.getElementById(s.id))
  window.addEventListener('scroll', locate, {passive:true})
  window.addEventListener('resize', locate)
  locate()
})
onUnmounted(() => {
  window.removeEventListener('scroll', locate)
  window.removeEventListener('resize', locate)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <nav class="presentation-index" aria-label="演示文稿主题" @keydown.esc="close">
    <div>按主题定位</div>
    <button ref="toggle" type="button" aria-controls="presentation-topics" :aria-expanded="expanded"
            @click="expanded = !expanded; nextTick(reveal)">
      目录 · {{ sections[current].title }} <span aria-hidden="true">{{ expanded ? '收起' : '展开' }}</span>
    </button>
    <ol ref="list" id="presentation-topics" :class="{ expanded }">
      <li v-for="(section, i) in sections" :key="section.id">
        <a :href="'#'+section.id" :aria-current="current === i ? 'location' : undefined" @click="close">
          <span>{{ section.title }}</span><small>{{ section.start }}–{{ section.end }}</small>
        </a>
      </li>
    </ol>
  </nav>
</template>

<style>
.presentation-index {
  position: fixed;
  right: max(1.5rem, (100vw - 90rem) / 2);
  top: calc(var(--vp-nav-height) + 1.75rem);
  width: 15rem;
  font-size: .875rem;
  line-height: 1.45;
  z-index: 10;
  background: var(--vp-c-bg);
}
.presentation-index > div { padding: 0 .65rem .6rem; font-weight: 600; }
.presentation-index button { display: none; }
.presentation-index ol {
  max-height: calc(100dvh - var(--vp-nav-height) - 6rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 0;
  list-style: none;
}
.presentation-index a, .presentation-index button {
  justify-content: space-between;
  align-items: baseline;
  gap: .45rem;
  width: 100%;
  text-align: left;
  padding: .51rem .65rem;
  border-radius: .35rem;
}
.presentation-index a { display: flex; color: var(--vp-c-text-2); }
.presentation-index small { white-space: nowrap; font-variant-numeric: tabular-nums; }
.presentation-index a:hover, .presentation-index a[aria-current] {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.presentation-index a[aria-current] { font-weight: 650; }
.book-shell .presentation-page .VPDoc .container > .content { max-width: 74rem; }
@media (min-width: 1180px) {
  .book-shell .presentation-page .VPDoc {
    padding-inline: max(2rem, (100vw - 90rem) / 2) max(18rem, (100vw - 90rem) / 2 + 16.5rem);
  }
}
@media (max-width: 1179px) {
  .presentation-index {
    position: sticky;
    top: var(--vp-nav-height);
    width: 100%;
    box-shadow: 0 1px 0 var(--vp-c-divider);
  }
  .presentation-index button { display: flex; padding-block: .75rem; font-weight: 600; }
  .presentation-index button span { color: var(--vp-c-brand-1); }
  .presentation-index > div, .presentation-index ol:not(.expanded) { display: none; }
  .presentation-index ol {
    position: absolute;
    width: 100%;
    background: var(--vp-c-bg);
    box-shadow: var(--vp-shadow-2);
  }
  .presentation-index a { padding-block: .75rem; }
}
@media (max-width: 959px) {
  /* Align with the theme's sticky local bar once the top navigation scrolls away. */
  .presentation-index { top: 48px; }
}

@media print { .presentation-index { display: none; } }
</style>
