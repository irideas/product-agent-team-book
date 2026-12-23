<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import skills from '../resource-view.json'
import './resources.css'

const { page } = useData()
const desktop = ref(false)
function resize() { desktop.value=window.innerWidth>=850 }
const current = ref(null), source = ref(null)
const modal = ref(), heading = ref(), paper = ref(), fileMenu = ref(), shelf = ref()
const info = ref(false), raw = ref(false), feedback = ref(''), problem = ref(''), original = ref()
const folder = f => f.path.split('/').slice(0,-1).join('/')
const folders = computed(()=>[...new Set(current.value.documents.map(folder))])
const article = computed(()=>'/'+current.value.source.replace('#','.html#'))
let trigger, listY=0, basePath
function locate(anchor) {
  const item=skills.find(x=>anchor==='skill-'+x.id || anchor==='adopt-'+x.id ||
    anchor.startsWith(x.id+'-file-'))
  if(item) return item
  return skills.find(x=>location.pathname.endsWith('/'+x.id+'/'))
}
const downloadStatus = ref('')
const checking = ref(false)
let request
function stopDownload() {
  request?.abort()
  request = undefined
  checking.value = false
  downloadStatus.value = ''
}
async function download() {
  if (checking.value) return
  const item = current.value
  if (!window.crypto?.subtle) {
    downloadStatus.value = '浏览器无法核对文件，请通过 HTTPS 打开本站后重试。'
    return
  }
  const token = new AbortController()
  request = token
  checking.value = true
  downloadStatus.value = '正在取得并核对文件…'
  const timeout = setTimeout(() => token.abort(), 30000)
  try {
    const result = await fetch('/downloads/' + item.filename, {
      cache: 'no-store', signal: token.signal, redirect: 'error'
    })
    if (!result.ok) {
      if (request === token) downloadStatus.value = '下载请求未成功（HTTP ' + result.status + '）。请重试或刷新详情。'
      return
    }
    const bytes = await result.arrayBuffer()
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    if (request !== token) return
    const actual = Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('')
    if (actual !== item.sha) {
      downloadStatus.value = '取得的文件与本页内容不一致，已停止下载。请刷新页面，确认内容后再下载。'
      return
    }
    // Hand the browser exactly the bytes compared above. Never fetch the stable URL twice.
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' }))
    const link = document.createElement('a')
    link.href = url
    link.download = item.filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    downloadStatus.value = '文件与本页一致，已发起下载。'
  } catch {
    if (request === token) downloadStatus.value = token.signal.aborted
      ? '取件超时，请稍后重试。' : '未能取得或核对文件，下载未开始。请检查网络后重试。'
  } finally {
    clearTimeout(timeout)
    if (request === token) {
      request = undefined
      checking.value = false
    }
  }
}

function setFile(doc) {
  info.value=false
  source.value=doc
  raw.value=false
  feedback.value=''
  problem.value=''
  if(fileMenu.value && !desktop.value) fileMenu.value.open=false
  if(paper.value) paper.value.scrollTo(0,0)
}
function fileLink(doc) {
  setFile(doc)
  history.replaceState(history.state,'','#'+doc.id)
  nextTick(()=>paper.value.focus({preventScroll:true}))
}
function readLink(e) {
  const a=e.target.closest('a')
  if(!a || !a.getAttribute('href')?.startsWith('#')) return
  const doc=current.value.documents.find(d=>'#'+d.id===a.hash)
  if(doc) { e.preventDefault(); e.stopPropagation(); fileLink(doc) }
}
async function open(item, anchor='') {
  stopDownload()
  info.value=false
  current.value=item
  const doc=item.documents.find(d=>anchor===d.id || anchor.startsWith(d.id+'-'))
  setFile(doc || item.documents[0])
  if(anchor.includes('-file-') && !doc) problem.value='未找到指定文件，当前显示 SKILL.md。可在包内重新选取。'
  await nextTick()
  if (!modal.value?.open) modal.value?.showModal()
  heading.value?.focus({preventScroll:true})
}
function inspect(item,event) {
  trigger=event.currentTarget
  listY=scrollY
  history.pushState({fromCatalogue:true},'','#skill-'+item.id)
  open(item)
}
function restore() {
  stopDownload()
  modal.value?.close()
  current.value=null
  source.value=null
  nextTick(()=>{
    const back=trigger?.isConnected ? trigger : shelf.value
    back?.focus({preventScroll:true})
    window.scrollTo({top:listY,behavior:'instant'})
  })
}
function dismiss() {
  stopDownload()
  if(history.state?.fromCatalogue) history.back()
  else {
    // A direct link has no catalogue entry to return to.
    if(basePath!=='/resources/') { location.replace('/resources/'); return }
    history.replaceState({},'',basePath)
    restore()
  }
}
function follow(e) {
  if(location.pathname!==basePath) return
  const hash=location.hash.slice(1)
  const item=locate(hash)
  if(e?.type==='popstate' && (current.value || e.state?.fromCatalogue)) e.stopImmediatePropagation()
  if(item) { open(item,hash); return }
  if(current.value) restore()
}
function enter() {
  basePath=location.pathname
  follow()
}
onMounted(()=>{
  resize()
  window.addEventListener('resize',resize)
  enter()
  window.addEventListener('popstate',follow,true)
  window.addEventListener('hashchange',follow)
})
watch(()=>page.value.relativePath,enter,{flush:'post'})
onUnmounted(()=>{
  stopDownload()
  window.removeEventListener('resize',resize)
  window.removeEventListener('popstate',follow,true)
  window.removeEventListener('hashchange',follow)
})
async function copy() {
  const doc=source.value
  try {
    await navigator.clipboard.writeText(doc.raw)
    if(source.value===doc) feedback.value='已复制完整原文'
  } catch {
    if(source.value!==doc) return
    raw.value=true
    await nextTick()
    window.getSelection()?.selectAllChildren(original.value)
    feedback.value='已选中原文，请手动复制'
  }
}
</script>

<template>
  <main class="resource-hub" aria-label="资源">
    <section class="shelf">
      <h1 ref="shelf" tabindex="-1">资源</h1>
      <p class="shelf-intro">两个用于 ChatGPT Dots 的协作技能。日常交流可以直接选用第一项，承担产品委托时再看第二项。两者都能独立使用。</p>
      <div class="skill-list">
        <article v-for="item in skills" :key="item.id">
          <header>
            <svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
              <path v-if="item.id==='dots-collaboration-improvement'" d="M2 4h14v10H8l-4 4v-4H2zM19 9h3v10h-3v3l-4-3H9v-2M6 8h6M6 11h4"/>
              <path v-else d="M4 3h16v18H4zM8 7h8M8 11h5M8 15l2.5 2.5L16 12"/>
            </svg>
            <span>发布日期 <time :datetime="item.published">{{ item.published }}</time></span>
          </header>
          <h2>{{ item.title }}</h2>
          <p>{{ item.scene }}</p>
          <p>{{ item.result }}</p>
          <p class="boundary">{{ item.limit }}</p>
          <button :aria-label="'查看技能 · '+item.title" aria-haspopup="dialog" @click="inspect(item,$event)">查看技能 <span aria-hidden="true">→</span></button>
        </article>
      </div>
    </section>
    <dialog ref="modal" aria-labelledby="skill-title" @cancel.prevent="dismiss" class="package-dialog">
      <template v-if="current">
        <header>
          <div><h2 id="skill-title" ref="heading" tabindex="-1">{{ current.title }}</h2>
            <span>{{ current.id }} <time :datetime="current.published">发布日期 {{ current.published }}</time></span></div>
          <button class="exit" @click="dismiss" aria-label="关闭技能详情">关闭 ×</button>
        </header>
        <div class="package-body">
          <details ref="fileMenu" class="files" :open="desktop">
            <summary>选择文件 · {{ source.path }}</summary>
            <nav aria-label="包内文件">
              <h3>包内文件</h3>
              <template v-for="dir in folders" :key="dir">
                <component :is="dir ? 'details' : 'div'" open>
                  <summary v-if="dir">{{ dir }}/</summary>
                  <button v-for="doc in current.documents.filter(x=>folder(x)===dir)" :key="doc.path"
                    :aria-current="source.path===doc.path ? 'true':undefined" :title="doc.path" @click="fileLink(doc)">
                    {{ doc.path.split('/').pop() }}
                  </button>
                </component>
              </template>
              <a :href="article">查看书中方法 →</a>
            </nav>
          </details>
          <div class="file-view">
            <div class="view-tools">
              <strong>{{ source.path }}</strong>
              <button :aria-pressed="!raw" @click="raw=false">阅读</button>
              <button :aria-pressed="raw" @click="raw=true">源码</button>
              <button @click="copy">复制原文</button>
            </div>
            <output aria-live="polite">{{ problem || feedback }}</output>
            <section class="paper" ref="paper" tabindex="0" aria-label="文件内容" @click="readLink">
              <pre v-if="raw" ref="original">{{ source.raw }}</pre>
              <template v-else>
                <details v-if="source.metadata" class="package-meta" :key="source.id">
                  <summary>技能元数据</summary><pre>{{ source.metadata }}</pre>
                </details>
                <div class="vp-doc" v-html="source.html"></div>
              </template>
            </section>
          </div>
        </div>
        <footer>
          <div><button :aria-expanded="info" @click="info=!info">来源与许可</button>
            <small v-if="info">{{ current.basis }} 读者可在自己的项目内部使用、复制、修改和组合随书原创资料。未授予对外再分发或再许可，第三方资料依原许可。本站不安装技能，未验证宿主运行效果。</small>
          </div>
          <div class="package-action">
            <button class="get-package" type="button" :aria-disabled="checking" :title="'SHA-256 '+current.sha" @click="download">下载 ZIP · {{ (current.size/1024).toFixed(1) }} KB</button>
            <output aria-live="polite">{{ downloadStatus }}</output>
          </div>
        </footer>
      </template>
    </dialog>
  </main>
</template>
