import { onContentUpdated, getScrollOffset } from 'vitepress'
import { nextTick, onUnmounted, watch } from 'vue'

// VitePress supplies both outlines, fragment links and desktop scroll tracking.
// Its tracker stops below 1280 even if the reader hides the book sidebar.
export function useChapterOutline(collapsed) {
  // Reflow above a deep link can span several screens. Preserve the first
  // block at the reading line only on an explicit toggle, not route changes.
  async function toggleSidebar() {
    const edge = getScrollOffset()
    const block = window.scrollY > 0 && Array.from(document.querySelectorAll('.vp-doc > div > *'))
      .find(el => el.getBoundingClientRect().bottom > edge)
    const before = block && block.getBoundingClientRect().top
    collapsed.value = !collapsed.value
    await nextTick()
    if (block?.isConnected) window.scrollBy(0, block.getBoundingClientRect().top - before)
  }

  let observer, rail, local, frame
  const link = '.outline-link'
  function showCurrent(list, current, resize = false) {
    if (!list) return
    const previous = list.querySelector('[aria-current]')
    if (previous === current && !resize) return
    previous?.removeAttribute('aria-current')
    if (!current) {
      list.scrollTop = 0
      return
    }
    current.setAttribute('aria-current', 'location')
    // Only move the list, never the document or the keyboard focus.
    const row = current.getBoundingClientRect()
    const box = list.getBoundingClientRect()
    if (row.top < box.top || row.bottom > box.bottom) {
      list.scrollTop += row.top - box.top - (box.height - row.height) / 2
    }
  }

  function locate(list) {
    const links = list.querySelectorAll(link)
    if (window.scrollY < 1) return null
    if (window.scrollY + innerHeight >= document.body.offsetHeight - 1) return links[links.length - 1]
    const edge = getScrollOffset() + 4
    return Array.from(links).reverse().find(a => {
      const h = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      return h?.offsetParent && h.getBoundingClientRect().top <= edge
    })
  }

  function refresh() {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      if (rail?.offsetWidth) showCurrent(rail, locate(rail), true)
      if (local && !local.offsetWidth) local.querySelector('button.open')?.click()
      const menu = local?.querySelector('.items')
      if (menu?.offsetWidth) showCurrent(menu, locate(menu), true)
    })
  }
  function trackCompact() {
    if (collapsed.value && !matchMedia('(min-width: 1280px)').matches && rail?.offsetWidth) {
      showCurrent(rail, locate(rail))
    }
  }
  function syncMenu() {
    const button = local.querySelector('button')
    if (!button) return
    button.setAttribute('aria-expanded', String(button.classList.contains('open')))
    if (button.classList.contains('open')) refresh()
  }
  function leaveMenu(e) {
    if (e.relatedTarget && !local.contains(e.relatedTarget)) local.querySelector('button.open')?.click()
  }
  function escape(e) {
    if (e.key === 'Escape') local.querySelector('button.open')?.focus({preventScroll: true})
  }
  function clear() {
    observer?.disconnect()
    local?.removeEventListener('keydown', escape)
    local?.removeEventListener('focusout', leaveMenu)
    window.removeEventListener('resize', refresh)
    window.removeEventListener('scroll', trackCompact)
    cancelAnimationFrame(frame)
  }
  onContentUpdated(async () => {
    await nextTick()
    clear()
    rail = document.querySelector('.VPDocAsideOutline .root')
    local = document.querySelector('.VPLocalNav:not(.empty) .VPLocalNavOutlineDropdown')
    if (!rail && !local) return
    observer = new MutationObserver(() => {
      if (rail?.offsetWidth && matchMedia('(min-width: 1280px)').matches) {
        showCurrent(rail, rail.querySelector('.active'))
      }
      if (local) syncMenu()
    })
    if (rail) observer.observe(rail, { subtree: true, attributes: true, attributeFilter: ['class'] })
    if (local) {
      local.addEventListener('keydown', escape)
      local.addEventListener('focusout', leaveMenu)
      observer.observe(local, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true })
      syncMenu()
    }
    window.addEventListener('resize', refresh)
    window.addEventListener('scroll', trackCompact, { passive: true })
    refresh()
  })
  watch(collapsed, refresh)
  onUnmounted(clear)
  return toggleSidebar
}
