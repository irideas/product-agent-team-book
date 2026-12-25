<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const dialog = ref<HTMLDialogElement>()
const canvas = ref<HTMLElement>()
const image = shallowRef<HTMLImageElement>()
const width = ref(0)
let opener: HTMLButtonElement | undefined

async function open(event: MouseEvent) {
  if (!(event.target instanceof Element)) return
  const button = event.target.closest<HTMLButtonElement>('main button.figure-open')
  const original = button?.querySelector('img')
  if (!button || !original || !dialog.value || dialog.value.open) return
  opener = button
  image.value = original
  width.value = Math.max(1080, Math.ceil(original.clientWidth * 1.5))
  await nextTick()
  dialog.value?.showModal()
  canvas.value?.scrollTo(0, 0)
}

function scale(factor: number) {
  const current = width.value || canvas.value!.clientWidth
  width.value = Math.min(3600, Math.max(240, Math.round(current * factor)))
}

function restore() {
  // close 异步送达，快速重开时不能清掉当前图示及来源。
  if (dialog.value?.open) return
  if (opener?.isConnected) opener.focus({ preventScroll: true })
  opener = undefined
  image.value = undefined
}

onMounted(() => document.addEventListener('click', open))
onUnmounted(() => document.removeEventListener('click', open))
watch(() => route.path, () => dialog.value?.close())
</script>

<template>
  <dialog ref="dialog" class="figure-dialog" aria-label="放大图示" @close="restore">
    <div class="figure-tools">
      <button type="button" :disabled="width === 240" @click="scale(.8)">缩小</button>
      <button type="button" :disabled="width === 3600" @click="scale(1.25)">放大</button>
      <button type="button" @click="width = 0">适应宽度</button>
      <button type="button" autofocus @click="dialog?.close()">关闭</button>
    </div>
    <div ref="canvas" class="figure-canvas" tabindex="0" role="region" aria-label="图示，可用方向键滚动">
      <img v-if="image" :src="image.currentSrc || image.src" :alt="image.alt"
        :style="{ width: width ? width + 'px' : '100%' }" />
    </div>
  </dialog>
</template>

<style>
.figure-open {
  display: block;
  width: 100%;
  cursor: zoom-in;
}
.figure-open img { margin-inline: auto; }
.figure-dialog {
  position: fixed;
  margin: auto;
  width: 96vw;
  height: 94dvh;
  max-width: 96vw;
  max-height: 94dvh;
  padding: 0;
  border: 0;
  background: white;
  color: var(--vp-c-text-1);
}
.figure-dialog[open] { display: flex; flex-direction: column; }
.figure-dialog::backdrop { background: rgb(20 30 40 / 60%); }
html:has(.figure-dialog[open]) { overflow: hidden; }
.figure-tools {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: .35rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.figure-tools button { padding: .5rem .75rem; color: var(--vp-c-brand-1); }
.figure-tools button:disabled { opacity: .5; }
.figure-canvas { flex: 1; overflow: auto; overscroll-behavior: contain; }
.figure-canvas:focus-visible { outline-offset: -3px; }
.figure-canvas img { max-width: none; height: auto; margin-inline: auto; }
</style>
