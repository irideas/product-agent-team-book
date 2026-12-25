import DefaultTheme from 'vitepress/theme-without-fonts'
import { onMounted } from 'vue'
import './reading.css'

export default {
  extends: DefaultTheme,
  setup() {
    // 直接进入或刷新节链接时保留原生滚动。用户已操作则不抢回焦点。
    onMounted(() => {
      if (!location.hash) return
      const entry = location.href
      const pending = new AbortController()
      const cancel = () => pending.abort()
      for (const event of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'focusin', 'popstate', 'hashchange']) {
        window.addEventListener(event, cancel, { signal: pending.signal, capture: true })
      }
      function restore() {
        if (pending.signal.aborted) return
        cancel()
        if (location.href !== entry || document.activeElement !== document.body) return
        const heading = document.querySelector<HTMLElement>('main :is(h1,h2,h3,h4,h5,h6):target[tabindex]')
        if (heading?.getClientRects().length) heading.focus({ preventScroll: true })
      }
      if (document.readyState === 'complete') setTimeout(restore, 0)
      else window.addEventListener('pageshow', () => setTimeout(restore, 0), { once: true, signal: pending.signal })
    })
  }
}
