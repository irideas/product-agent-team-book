import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, useRouter } from 'vitepress'
import { h, nextTick, onMounted } from 'vue'
import FigureDialog from './FigureDialog.vue'
import './reading.css'
import { citationAddress, installCitationHistory } from './citation-history.mjs'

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

type CitationOccurrence = {
  version: string, page: string, origin: string, target: string,
  section: string, ordinal: number, inventory: string[]
}

function resumeCitation(router: ReturnType<typeof useRouter>, data: ReturnType<typeof useData>) {
  const cleanUrls = data.site.value.cleanUrls === true
  const address = (href: string) => citationAddress(href, location.href, cleanUrls)
  const build = () => {
    const v = data.theme.value.bookBuild?.at
    return typeof v === 'string' && v ? v : null
  }
  // The build gate, not this code, selects the real complete accepted source.
  // A build identity here separates document occurrences; it grants nothing.
  function routeMatches(href: string) {
    if (!build() || address(location.href) !== href) return false
    try {
      const url = new URL(href), p = data.page.value
      const routeURL = new URL(router.route.path, location.origin)
      if (!p.relativePath || p.isNotFound || router.route.data.relativePath !== p.relativePath ||
          routeURL.origin !== url.origin || router.route.query !== url.search ||
          router.route.hash !== decodeURIComponent(url.hash)) return false
      const pageURL = new URL('/' + p.relativePath.replace(/\.md$/, ''), location.origin)
      return new URL(address(pageURL.href) || 'about:blank').pathname === url.pathname &&
        new URL(address(routeURL.href) || 'about:blank').pathname === url.pathname
    } catch { return false }
  }
  const eligible = (link: HTMLAnchorElement) =>
    link.hash && !link.search && link.origin === location.origin &&
    !link.classList.contains('header-anchor') && !link.hasAttribute('target') &&
    !link.hasAttribute('download') && !link.closest('.vp-raw') &&
    !!link.closest('main p, main li, main td') && !!address(link.href)
  const sectionLinks = (section: string) => citations().filter(item =>
    item.section === section && eligible(item.link)
  ).map(item => item.link)
  const inventory = (links: HTMLAnchorElement[]) =>
    links.map(link => JSON.stringify([link.innerText,address(link.href)]))
  function heading(hash: string) {
    try {
      const id=decodeURIComponent(hash.slice(1))
      if(!id) return null
      const hits=Array.from(document.querySelectorAll<HTMLElement>('main :is(h1,h2,h3,h4,h5,h6)')).filter(node=>node.id===id)
      return hits.length===1 ? hits[0] : null
    } catch { return null }
  }
  let restoredLink: HTMLAnchorElement | undefined
  let automatic = false
  const neutral = (active: Element | null) => active===document.body ||
    isRoutePlaceholder(active) || active===heading(location.hash)
  const api = installCitationHistory({
    router, history, location, navigation: (window as Window & {navigation?: unknown}).navigation,
    cleanUrls, makeId: () => crypto.randomUUID(),
    readVersion: build, routeMatches,
    confirmDestination: (_source: CitationOccurrence, href: string) => !!heading(new URL(href).hash),
    readScroll: () => window.scrollY,
    schedule: (action: () => void) => nextTick(() => requestAnimationFrame(() => requestAnimationFrame(action))),
    restoreSource: (source: CitationOccurrence) => {
      if (source.page!==data.page.value.relativePath || source.version!==build()) return false
      const links=sectionLinks(source.section)
      if (JSON.stringify(inventory(links))!==JSON.stringify(source.inventory)) return false
      const link=links[source.ordinal]
      if (!link || address(link.href)!==source.target || !link.isConnected || !link.getClientRects().length ||
          link.closest('[inert]')) return false
      const active=document.activeElement
      const target=new URL(source.target)
      const nativeHeading=target.pathname===location.pathname && active===heading(target.hash)
      if(active!==link&&!neutral(active)&&!nativeHeading) return false
      const rect=link.getBoundingClientRect()
      automatic=true
      try {
        if(rect.top<0||rect.bottom>innerHeight)link.scrollIntoView({block:'nearest',inline:'nearest'})
        link.focus({preventScroll:true})
        if(document.activeElement!==link)return false
        restoredLink=link
        link.addEventListener('blur',()=>{if(restoredLink===link)restoredLink=undefined},{once:true})
        return true
      } finally { automatic=false }
    },
    fallback: () => {
      if(!(history.state?.scrollPosition>0))return
      automatic=true
      try {resumeVisibleText(restoredLink)} finally{automatic=false}
    }
  })
  // The actual router captures the click on window first and enters go/before
  // synchronously; document capture sees the trusted prevented activation
  // before the awaited native history write. No other hook claims a citation.
  document.addEventListener('click', event => {
    if (!event.isTrusted || !event.defaultPrevented || event.button!==0 ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    const link=event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a') : null
    if (!(link instanceof HTMLAnchorElement)||!eligible(link)) return
    const found=citations().find(item=>item.link===link)
    const v=build(), origin=address(location.href), target=address(link.href)
    if(!found?.section||!v||!origin||!target||!heading('#'+encodeURIComponent(found.section)))return
    const links=sectionLinks(found.section), ordinal=links.indexOf(link)
    if(ordinal<0)return
    api.activate({version:v,page:data.page.value.relativePath,origin,target,
      section:found.section,ordinal,inventory:inventory(links)})
  }, {capture:true})
  // A capture observer runs before the locked router's async popstate path.
  window.addEventListener('popstate',api.onPopState,{capture:true})
  window.addEventListener('hashchange',api.onHashChange,{capture:true})
  for(const event of ['pointerdown','keydown','wheel','touchstart']) {
    window.addEventListener(event,()=>api.observeUserActivity(),{capture:true})
  }
  document.addEventListener('focusin',event=>{
    const node=event.target instanceof Element?event.target:null
    if(!automatic&&!neutral(node))api.observeUserActivity()
  },{capture:true})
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
    const data = useData()
    // 直接进入或刷新节链接时保留原生滚动。用户已操作则不抢回焦点。
    onMounted(() => {
      resumeCitation(router, data)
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
