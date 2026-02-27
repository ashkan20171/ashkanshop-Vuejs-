<template>
  <div class="wrap">
    <button class="main" type="button" @click="openZoom" :aria-label="t('product.zoom')">
      <img v-if="mainUrl" class="img" :src="mainUrl" :alt="alt" loading="lazy" />
      <div v-else class="ph" :style="fallbackStyle"></div>
      <span class="hint">{{ t('product.clickToZoom') }}</span>
    </button>

    <div class="thumbs" v-if="images.length > 1">
      <button
        v-for="(im, idx) in images"
        :key="idx"
        class="th"
        type="button"
        :data-on="idx === active"
        @click="active = idx"
        :aria-label="t('product.imageN', { n: idx+1 })"
      >
        <img v-if="urlOf(im)" class="thimg" :src="urlOf(im)" :alt="alt" loading="lazy" />
        <div v-else class="thph" :style="gradientStyle(im)"></div>
      </button>
    </div>

    <Teleport to="body">
      <div v-if="zoomOpen" class="overlay" @click.self="zoomOpen=false" role="dialog" aria-modal="true">
        <div class="zoom">
          <button class="x" type="button" @click="zoomOpen=false" aria-label="Close">×</button>
          <img v-if="mainUrl" class="zimg" :src="mainUrl" :alt="alt" />
          <div v-else class="zph" :style="fallbackStyle"></div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { gradientStyle } from '../utils/gradients'
import { resolveAsset } from '../utils/imageMap'

const props = defineProps({
  images: { type: Array, default: () => [] },
  alt: { type: String, default: '' }
})

const { t } = useI18n()

const active = ref(0)
const zoomOpen = ref(false)

const normalized = computed(() => {
  const arr = Array.isArray(props.images) ? props.images.filter(Boolean) : []
  // If only one image exists, duplicate it to make the gallery feel alive (thumbs hidden).
  return arr.length ? arr : [null]
})

const images = computed(() => normalized.value.length > 6 ? normalized.value.slice(0,6) : normalized.value)

const mainToken = computed(() => images.value[Math.min(active.value, images.value.length-1)] || images.value[0])
const mainUrl = computed(() => urlOf(mainToken.value))
const fallbackStyle = computed(() => gradientStyle(mainToken.value))

function urlOf(token){
  const u = resolveAsset(token)
  return u || ''
}
function openZoom(){
  zoomOpen.value = true
}
</script>

<style scoped>
.wrap{ display:flex; flex-direction:column; gap: 10px; }
.main{ position:relative; height: 420px; border-radius: 26px; border:1px solid var(--c-border); background: transparent; padding:0; overflow:hidden; cursor: zoom-in; }
.img{ width:100%; height:100%; object-fit: cover; display:block; }
.ph{ width:100%; height:100%; }
.hint{ position:absolute; inset:auto 12px 12px 12px; display:inline-flex; justify-content:center; padding: 10px 12px; border-radius: 14px; background: rgba(0,0,0,.35); color: #fff; font-size: 12px; backdrop-filter: blur(10px); }

.thumbs{ display:flex; gap: 10px; flex-wrap:wrap; }
.th{ width: 72px; height: 72px; border-radius: 16px; border:1px solid var(--c-border); background: transparent; overflow:hidden; padding:0; cursor:pointer; }
.th[data-on="true"]{ outline: 2px solid var(--c-accent); outline-offset: 2px; }
.thimg{ width:100%; height:100%; object-fit: cover; display:block; }
.thph{ width:100%; height:100%; }
.overlay{ position:fixed; inset:0; background: rgba(0,0,0,.62); display:grid; place-items:center; z-index: 60; padding: 16px; }
.zoom{ width:min(960px, 95vw); height:min(720px, 90vh); border-radius: 22px; background: var(--c-surface); border:1px solid var(--c-border); overflow:hidden; position:relative; display:grid; place-items:center; }
.zimg{ width:100%; height:100%; object-fit: contain; background: #000; }
.zph{ width:100%; height:100%; }
.x{ position:absolute; top:10px; right:10px; width: 42px; height: 42px; border-radius: 14px; border:1px solid var(--c-border); background: rgba(255,255,255,.85); cursor:pointer; font-size: 26px; line-height: 1; }
:root[data-theme="dark"] .x{ background: rgba(0,0,0,.35); color:#fff; }
@media (max-width: 860px){
  .main{ height: 320px; border-radius: 22px; }
}
</style>
