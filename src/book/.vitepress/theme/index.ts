import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, useRouter } from 'vitepress'
import { h, nextTick, onMounted } from 'vue'
import FigureDialog from './FigureDialog.vue'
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

// VitePress 在跨页时聚焦跳转链接前的占位。跳转链接本身可由读者主动选中。
function isRoutePlaceholder(active: Element | null) {
  return active?.matches('span[tabindex="-1"]') && active.nextElementSibling?.matches('a.VPSkipLink')
}

// 清除引证后再返回，同页焦点可能留在旧标题，跨页则可能留在页首占位。
// 只从恢复处可见的正文续读，不保存或反推来路。
function resumeVisibleText(restoredLink?: HTMLAnchorElement) {
  const active = document.activeElement
  if (!active || (active !== restoredLink && !isRoutePlaceholder(active) &&
    !active.matches('main :is(h1,h2,h3,h4,h5,h6)'))) return
  const rect = active.getBoundingClientRect()
  if (rect.bottom >= 0 && rect.top < innerHeight) return
  const middle = innerHeight / 2
  for (const block of document.querySelectorAll<HTMLElement>('main :is(p,h2,h3,li)')) {
    const { top, bottom } = block.getBoundingClientRect()
    if (bottom < middle || top >= innerHeight || !block.getClientRects().length) continue
    if (!block.hasAttribute('tabindex')) {
      block.tabIndex = -1
      block.addEventListener('blur', () => block.removeAttribute('tabindex'), { once: true })
    }
    block.focus({ preventScroll: true })
    break
  }
}

function resumeCitation(router: ReturnType<typeof useRouter>) {
  let source: { origin: string, section: string, text: string, target: string } | undefined
  // 原生 go 调用 before，历史遍历只调用 after。刷新后不保留来源。
  let returning = false
  // 仅跟踪仍由本次自动返焦持有的链接。读者移开再选回，就不再接管。
  let restoredLink: HTMLAnchorElement | undefined
  router.onBeforeRouteChange = href => {
    returning = false
    source = undefined
    const link = document.activeElement
    if (!(link instanceof HTMLAnchorElement) || !link.hash || link.classList.contains('header-anchor')) return
    if (link.origin !== location.origin || link.search || link.href !== new URL(href, location.href).href) return
    const citation = citations().find(item => item.link === link)
    if (citation) source = {
      origin: location.href, section: citation.section, text: link.innerText, target: link.href
    }
  }
  // VitePress 在 window 捕获点击并调用 before，同址时只滚动。只为本次
  // 真实正文引证补上它省略的原生历史步，按路由器的格式保存来源滚动位置。
  document.addEventListener('click', event => {
    if (!event.isTrusted || !event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    const link = event.target instanceof Element && event.target.closest('a')
    if (!link || link !== document.activeElement || !source || link.href !== source.target ||
      source.origin !== source.target || !link.closest('main p, main li, main td')) return
    history.replaceState({ ...history.state, scrollPosition: window.scrollY }, '')
    history.pushState({}, '', link.href)
  })

  // 同址无法从 URL 区别去程和后退。仅在浏览器真实遍历时复用同一份来源。
  window.addEventListener('popstate', event => {
    // 地址栏直接换锚等空状态不经路由器的 after，不能遗留一次后退。
    returning = event.state !== null
    if (!returning) source = undefined
  })
  router.onAfterRouteChange = () => {
    const backNavigation = returning
    returning = false
    if (!source) {
      // 路由器在 nextTick 才恢复滚动。换页时此刻占位可能还在视口顶部。
      if (backNavigation && history.state?.scrollPosition > 0) {
        const active = document.activeElement
        nextTick(() => {
          if (window.scrollY > 0 && document.activeElement === active) resumeVisibleText(restoredLink)
        })
      }
      return
    }
    if (!backNavigation && location.href === source.target) return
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
    if (!atHeading && !atOrigin && active !== document.body && !isRoutePlaceholder(active)) return
    const matches = citations().filter(({ section, link }) =>
      section === back.section && link.href === back.target && link.innerText === back.text)
    if (matches.length !== 1) return
    const { link } = matches[0]
    link.focus({ preventScroll: true })
    if (document.activeElement === link) {
      restoredLink = link
      link.addEventListener('blur', () => { restoredLink = undefined }, { once: true })
    }
  }
}

// 原生搜索先聚焦输入再启用焦点陷阱；Esc卸载该输入后有时仅余BODY。
function resumeSearchTrigger() {
  const buttonSelector = 'button.VPNavBarSearchButton'
  const modalSelector = '.VPLocalSearchBox'
  let trigger: HTMLElement | undefined
  const visible = (node?: HTMLElement | null): node is HTMLElement => {
    if (!node?.isConnected || node === document.body || node.matches(':disabled') ||
      node.closest('[inert]') || getComputedStyle(node).visibility === 'hidden') return false
    const rect = node.getBoundingClientRect()
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight &&
      rect.right > 0 && rect.left < innerWidth
  }

  // 按钮和原生快捷键的真实使用者都可能有不同的来路。
  document.addEventListener('click', event => {
    if (!event.isTrusted || document.querySelector(modalSelector)) return
    const button = event.target instanceof Element ?
      event.target.closest<HTMLButtonElement>(buttonSelector) : null
    if (button) trigger = button
  }, { capture: true })
  window.addEventListener('keydown', event => {
    if (!event.isTrusted || event.isComposing) return
    const modal = document.querySelector(modalSelector)
    if (!modal) {
      const target = event.target instanceof HTMLElement ? event.target : undefined
      const editing = target && (target.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName))
      if ((event.key === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !editing)) {
        trigger = visible(target) ? target : undefined
      }
      return
    }
    if (event.key !== 'Escape' || event.repeat || !(event.target instanceof Node) ||
        !modal.contains(event.target)) return
    const origin = location.href
    const source = trigger
    trigger = undefined
    // 让原生Esc及Vue卸载先完成，只弥补本次确实丢失的焦点，不接管搜索结果跳转。
    nextTick(() => requestAnimationFrame(() => {
      if (location.href !== origin || document.querySelector(modalSelector) ||
        document.activeElement !== document.body) return
      const target = visible(source) ? source : document.querySelector<HTMLButtonElement>(buttonSelector)
      if (visible(target)) target.focus({ preventScroll: true })
    }))
  }, { capture: true })
}

export default {
  extends: DefaultTheme,
  Layout() {
    const { page, theme } = useData()
    const { text, link } = theme.value.lookup
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(FigureDialog),
      'sidebar-nav-after': () => {
        const bookBuild = theme.value.bookBuild
        return h('div', { class: 'book-sidebar-footer' }, [
          h('a', {
            class: 'lookup-link',
            href: link,
            'aria-current': ('/' + page.value.relativePath).startsWith(link) ? 'location' : undefined
          }, text),
          h('a', {
            class: 'build-link',
            href: '/changelog.html',
            'aria-current': page.value.relativePath === 'changelog.md' ? 'page' : undefined
          }, bookBuild ? h('time', { datetime: bookBuild.at }, bookBuild.label) : '2.0 build 未构建')
        ])
      }
    })
  },
  setup() {
    const router = useRouter()
    // 直接进入或刷新节链接时保留原生滚动。用户已操作则不抢回焦点。
    onMounted(() => {
      resumeCitation(router)
      resumeSearchTrigger()
      if (!location.hash) return
      const entry = location.href
      const pending = new AbortController()
      const cancel = () => pending.abort()
      for (const event of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'popstate', 'hashchange']) {
        window.addEventListener(event, cancel, { signal: pending.signal, capture: true })
      }
      function restore() {
        if (pending.signal.aborted) return
        cancel()
        if (location.href !== entry) return
        const heading = document.querySelector<HTMLElement>('main :is(h1,h2,h3,h4,h5,h6):target[tabindex]')
        if (!heading?.getClientRects().length ||
          (document.activeElement !== document.body && document.activeElement !== heading)) return
        // 刷新时旧宽度下的滚动值可能落在另一节。只纠正未露出的有效标题。
        const { top, bottom } = heading.getBoundingClientRect()
        if (top < parseFloat(getComputedStyle(heading).scrollMarginTop) || bottom > innerHeight) {
          heading.scrollIntoView({ block: 'start' })
        }
        heading.focus({ preventScroll: true })
      }
      if (document.readyState === 'complete') setTimeout(restore, 0)
      else window.addEventListener('pageshow', () => setTimeout(restore, 0), { once: true, signal: pending.signal })
    })
  }
}
