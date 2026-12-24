<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute, onContentUpdated } from 'vitepress'

const panel = ref<HTMLDialogElement>()
const image = ref<{ src: string; alt: string }>()
const width = ref(0)
const route = useRoute()
let source: HTMLImageElement | null
function controls() {
  document.querySelectorAll<HTMLImageElement>('.vp-doc img').forEach(img => {
    img.tabIndex = 0
    img.role = 'button'
    img.setAttribute('aria-label', '放大图示　' + img.alt)
    img.setAttribute('aria-haspopup', 'dialog')
  })
}
async function show(event: MouseEvent | KeyboardEvent) {
  if (event instanceof KeyboardEvent && !['Enter',' '].includes(event.key)) return
  const target = event.target
  if (!(target instanceof HTMLImageElement) || !target.closest('.vp-doc')) return
  event.preventDefault()
  source = target
  image.value = { src:target.src, alt:target.alt }
  width.value = Math.max(960, Math.min(innerWidth * .91, 1400))
  await nextTick()
  panel.value?.showModal()
}
function restore() {
  if (source?.isConnected) source.focus({preventScroll:true})
  source = null
  image.value = undefined
}
function scale(factor:number) {
  width.value = Math.min(3600, Math.max(240, Math.round(factor * width.value)))
}
watch(() => route.path, () => panel.value?.close())
onContentUpdated(controls)
onMounted(() => {
  controls()
  document.addEventListener('click', show)
  document.addEventListener('keydown', show)
})
onUnmounted(() => {
  document.removeEventListener('click', show)
  document.removeEventListener('keydown', show)
})
</script>

<template>
  <dialog class="figure-reader" ref="panel" :aria-label="image?.alt || '放大图示'" @close="restore">
    <div class="zoom">
      <button type="button" @click="scale(.8)" :disabled="width<=240">缩小</button>
      <button type="button" @click="scale(1.25)" :disabled="width>=3600">放大</button>
      <button type="button" @click="width=(panel?.clientWidth || 960)-6">适应宽度</button>
      <button type="button" autofocus @click="panel?.close()">关闭</button>
    </div>
    <img v-if="image" :src="image.src" :alt="image.alt" :style="{width:width+'px'}" />
  </dialog>
</template>
