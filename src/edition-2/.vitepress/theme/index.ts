import FigureReader from './FigureReader.vue'
import { h, nextTick, onMounted, onUnmounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useRoute, onContentUpdated } from 'vitepress'
import identity from '../../build.json'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'layout-bottom': () => h(FigureReader),
    'doc-after': () => h('footer', { class: 'edition-build' }, [
      h('a', { href: '/2.0/changes.html#' + identity.anchor }, identity.label)
    ])
  }),
  setup() {
    const route = useRoute()
    let pending = 0
    function localArchive() {
      // Both editions are served by the same host, including on a staging server.
      document.querySelectorAll<HTMLAnchorElement>('a[href="https://product-agent-team.irideas.pro/?edition=1.0"]')
        .forEach(a => { a.href = '/?edition=1.0' })
    }
    function followOutline() {
      const caption = document.querySelector<HTMLElement>('.VPLocalNavOutlineDropdown .menu-text')
      if (caption && window.innerWidth < 1280) {
        const items = [...document.querySelectorAll<HTMLElement>('.vp-doc :is(h2,h3)')]
        const current = items.reverse().find(h => h.getBoundingClientRect().top <= 145)
        if (current) caption.dataset.context = current.innerText.replace(/[\u200b#]/g,'').trim()
        else delete caption.dataset.context
      }
      clearTimeout(pending)
      pending = window.setTimeout(async () => {
        await nextTick()
        const link = document.querySelector<HTMLElement>('.VPDocAsideOutline .outline-link.active')
        const panel = link?.closest<HTMLElement>('.content')
        if (!link || !panel || panel.matches(':hover, :focus-within')) return
        const rect = link.getBoundingClientRect(), area = panel.getBoundingClientRect()
        if (rect.top < area.top || rect.bottom > area.bottom)
          panel.scrollTop += rect.top - area.top - area.height / 3
      }, 180)
    }
    onContentUpdated(() => { localArchive(); followOutline() })
    onMounted(() => {
      localArchive()
      window.addEventListener('scroll', followOutline, { passive: true })
      if (route.path) followOutline()
    })
    onUnmounted(() => {
      window.removeEventListener('scroll', followOutline)
      clearTimeout(pending)
    })
  }
}
