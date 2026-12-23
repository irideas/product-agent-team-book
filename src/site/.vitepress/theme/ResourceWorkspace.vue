<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import skills from '../resource-view.json'
import './resources.css'

const { page } = useData()
const groups = [...new Set(skills.map(x=>x.group))]
const desktop = ref(false)
function resize() { desktop.value=window.innerWidth>=850 }
const group = ref(''), query = ref(''), current = ref(null), source = ref(null)
const modal = ref(), heading = ref(), paper = ref(), fileMenu = ref(), topics = ref(), search = ref()
const raw = ref(false), feedback = ref(''), problem = ref(''), original = ref()
const visible = computed(()=> skills.filter(x=>
  (!group.value || x.group===group.value) &&
  query.value.trim().toLowerCase().split(/\s+/).every(q=>
    [x.title,x.id,x.label,x.scene,x.who,x.result,x.keywords].join(' ').toLowerCase().includes(q))))
const folder = f => f.path.split('/').slice(0,-1).join('/')
const folders = computed(()=>[...new Set(current.value.documents.map(folder))])
const article = computed(()=>'/'+current.value.source.replace('#','.html#'))
let trigger, listY=0, basePath
function choose(value) {
  group.value=value
  if(topics.value && !desktop.value) topics.value.open=false
}
function locate(anchor) {
  const item=skills.find(x=>anchor==='skill-'+x.id || anchor==='adopt-'+x.id ||
    anchor.startsWith(x.id+'-file-'))
  if(item) return item
  return skills.find(x=>location.pathname.endsWith('/'+x.id+'/'))
}
function setFile(doc) {
  source.value=doc
  raw.value=false
  feedback.value=''
  problem.value=''
  if(fileMenu.value && !desktop.value) fileMenu.value.open=false
  if(paper.value) paper.value.scrollTop=0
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
  modal.value?.close()
  current.value=null
  source.value=null
  nextTick(()=>{
    const back=trigger?.isConnected ? trigger : search.value
    back?.focus({preventScroll:true})
    window.scrollTo({top:listY,behavior:'instant'})
  })
}
function dismiss() {
  if(history.state?.fromCatalogue) history.back()
  else {
    // A direct link has no catalogue entry to return to.
    if(basePath!=='/resources/') { location.replace('/resources/#'+current.value.topic); return }
    const item=current.value
    choose(item.group)
    history.replaceState({},'',basePath+'#'+item.topic)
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
  const theme=skills.find(x=>x.topic===hash)
  if(theme && !trigger) choose(theme.group)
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
    <details class="resource-topics" ref="topics" :open="desktop">
      <summary>{{ group || '全部技能' }} · 选择主题</summary>
      <nav aria-label="资源主题">
        <h2>工作主题</h2>
        <button v-for="g in ['',...groups]" :key="g" :aria-pressed="group===g" @click="choose(g)">
          {{ g || '全部技能' }} <span>{{ skills.filter(x=>!g||x.group===g).length }}</span>
        </button>
      </nav>
    </details>
    <section class="shelf">
      <header><div><h1>资源</h1><p>按工作目的选择技能，先阅读原件，再按需取用。</p></div>
        <input ref="search" aria-label="搜索技能" type="search" placeholder="搜索技能、任务或 ID" v-model="query" />
      </header>
      <p v-if="!visible.length" role="status">当前主题没有匹配的技能。<button @click="choose('');query=''">查看全部</button></p>
      <template v-for="g in groups" :key="g">
        <section v-if="visible.some(x=>x.group===g)">
          <h2>{{ g }}</h2>
          <div class="skill-list">
            <article v-for="item in visible.filter(x=>x.group===g)" :key="item.id">
              <header><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true">
                <path :d="['M2 4h14v10H8l-4 4v-4H2zM18 9h4v10h-3v3l-4-3H9v-3','M5 2h10l4 4v16H5zM14 2v6h5M8 14l3 3 5-6','M8 2h8v6H8zM2 16h7v6H2zM15 16h7v6h-7zM12 8v4M5 16v-4h14v4'][groups.indexOf(g)]"/>
              </svg><span>v{{ item.version }}</span></header>
              <h3>{{ item.title }}</h3>
              <code>{{ item.id }}</code>
              <p>{{ item.scene }}</p>
              <p><strong>交付</strong>　{{ item.result }}</p>
              <button :aria-label="'查看技能 · '+item.title" aria-haspopup="dialog" @click="inspect(item,$event)">查看技能 <span aria-hidden="true">→</span></button>
            </article>
          </div>
        </section>
      </template>
    </section>
    <dialog ref="modal" aria-labelledby="skill-title" @cancel.prevent="dismiss" class="package-dialog">
      <template v-if="current">
        <header>
          <div><h2 id="skill-title" ref="heading" tabindex="-1">{{ current.title }}</h2>
            <span>{{ current.id }} · v{{ current.version }}</span></div>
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
              <a :href="article">查看书中方法 ↗</a>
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
                <p class="purpose">{{ current.who }} · {{ current.label }}<br>{{ current.result }}</p>
                <details v-if="source.metadata" class="package-meta" :key="source.id">
                  <summary>技能元数据</summary><pre>{{ source.metadata }}</pre>
                </details>
                <div class="vp-doc" v-html="source.html"></div>
              </template>
            </section>
          </div>
        </div>
        <footer>
          <div><button @click="fileLink(current.documents.find(d=>d.path==='README.md'))">采用条件与许可</button>
            <a :href="article">对应书章</a>
            <small>限自有项目内部使用、复制、修改和组合。未授予对外再分发或再许可。第三方依原许可。未证明跨宿主效果。</small>
          </div>
          <a class="get-package" download :href="'/downloads/'+current.filename" :title="'SHA-256 '+current.sha">下载 ZIP · {{ (current.size/1024).toFixed(1) }} KB</a>
        </footer>
      </template>
    </dialog>
  </main>
</template>
