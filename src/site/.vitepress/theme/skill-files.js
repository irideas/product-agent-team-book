// Files are rendered in full in the static and offline editions.
export function bindFiles() {
  const root = document.querySelector('.vp-doc .skill-browser')
  if (!root) return
  const toolbar = root.querySelector('.skill-tools')
  const files = [...root.querySelectorAll('.skill-file')]
  const links = [...root.querySelectorAll('.skill-tree a')]
  let current
  let raw = false
  function show(file) {
    current = file
    files.forEach(node => { node.hidden = node !== current })
    links.forEach(a => a.setAttribute('aria-current', String(a.hash === '#' + current.id)))
    toolbar.querySelector('strong').textContent = current.dataset.filename
    current.querySelector('.skill-preview').hidden = raw
    current.querySelector('pre.skill-original').hidden = !raw
    toolbar.querySelectorAll('[data-raw]').forEach(b =>
      b.setAttribute('aria-pressed', String((b.dataset.raw === 'yes') === raw)))
    toolbar.querySelector('output').textContent = ''
  }
  function follow() {
    const target = document.getElementById(location.hash.slice(1))
    const file = target?.closest('.skill-file')
    if (file && root.contains(file)) {
      raw = false
      show(file)
      if (file !== target) target.scrollIntoView()
      else toolbar.scrollIntoView({block: 'start'})
    } else if (!current) show(files[0])
  }
  function select(event) {
    const a = event.target.closest('a[href^="#"]')
    if (!a || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(a.hash.slice(1))
    if (!target?.matches('.skill-file')) return
    event.preventDefault()
    event.stopPropagation()
    history.replaceState(history.state, '', a.hash)
    raw = false
    show(target)
    toolbar.scrollIntoView({block:'start'})
  }
  async function action(event) {
    const button = event.target.closest('button')
    if (!button) return
    if (button.hasAttribute('data-raw')) {
      raw = button.dataset.raw === 'yes'
      show(current)
      return
    }
    const file = current
    const code = file.querySelector('pre.skill-original code')
    try {
      await navigator.clipboard.writeText(code.textContent)
      if (current === file) toolbar.querySelector('output').textContent = '已复制原文'
    } catch {
      if (current !== file) return
      raw = true
      show(file)
      window.getSelection()?.selectAllChildren(code)
      toolbar.querySelector('output').textContent = '已选中原文，请手动复制'
    }
  }
  files.forEach(file => {
    const details = file.querySelector('details.skill-plain')
    details.replaceWith(details.querySelector('pre'))
  })
  toolbar.hidden = false
  root.classList.add('is-ready')
  follow()
  toolbar.addEventListener('click', action)
  root.addEventListener('click', select)
  window.addEventListener('hashchange', follow)
  return () => {
    window.removeEventListener('hashchange', follow)
    toolbar.removeEventListener('click', action)
    root.removeEventListener('click', select)
  }
}
