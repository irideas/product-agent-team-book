import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, useRouter } from 'vitepress'
import { h, onMounted } from 'vue'
import './reading.css'

// 只认本次同标签跳转中的原引证。链接文字和目的相同时再用所在节区分。
function citations() {
  let section = ''
  const result: { link: HTMLAnchorElement, section: string }[] = []
  for (const node of document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6,a)')) {
    if (node instanceof HTMLAnchorElement) result.push({ link: node, section })
    else section = node.id
  }
  return result
}

function resumeCitation(router: ReturnType<typeof useRouter>) {
  let source: { origin: string, section: string, text: string, target: string } | undefined
  // 原生 go 调用 before，历史遍历只调用 after。刷新后不保留来源。
  router.onBeforeRouteChange = href => {
    source = undefined
    const link = document.activeElement
    if (!(link instanceof HTMLAnchorElement) || !link.hash || link.href === location.href || link.classList.contains('header-anchor')) return
    if (link.origin !== location.origin || link.search || link.href !== new URL(href, location.href).href) return
    const citation = citations().find(item => item.link === link)
    if (citation) source = {
      origin: location.href, section: citation.section, text: link.innerText, target: link.href
    }
  }
  router.onAfterRouteChange = () => {
    if (!source || location.href === source.target) return
    const back = source
    source = undefined
    if (location.href !== back.origin) return
    const active = document.activeElement
    // 同页查证时框架恢复滚动，但焦点可留在刚查过的标题。只接回这一次，
    // 不抢走读者已移到其他链接、菜单或控件上的焦点。
    const target = new URL(back.target)
    const atHeading = target.pathname === location.pathname &&
      active?.matches('main :is(h2,h3)') && target.hash === '#' + active.id
    const atOrigin = target.pathname === location.pathname &&
      active?.matches('main :is(h2,h3)') && location.hash === '#' + active.id
    if (!atHeading && !atOrigin && active !== document.body && !active?.nextElementSibling?.matches('a.VPSkipLink')) return
    const matches = citations().filter(({ section, link }) =>
      section === back.section && link.href === back.target && link.innerText === back.text)
    if (matches.length !== 1) return
    const { link } = matches[0]
    link.focus({ preventScroll: true })
  }
}

export default {
  extends: DefaultTheme,
  Layout() {
    const { page, theme } = useData()
    const { text, link } = theme.value.lookup
    return h(DefaultTheme.Layout, null, {
      'sidebar-nav-after': () => h('a', {
        class: 'lookup-link',
        href: link,
        'aria-current': ('/' + page.value.relativePath).startsWith(link) ? 'location' : undefined
      }, text)
    })
  },
  setup() {
    const router = useRouter()
    // 直接进入或刷新节链接时保留原生滚动。用户已操作则不抢回焦点。
    onMounted(() => {
      resumeCitation(router)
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
