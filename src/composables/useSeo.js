import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
  return el
}

function setLinkRel(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function setSeo({ title, description, image, url, type = 'website' }) {
  const t = title || document.title
  const d = description || ''
  const u = url || location.href

  // Standard
  upsertMeta('meta[name="description"]', { name: 'description', content: d })

  // OpenGraph
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: t })
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: d })
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type })
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: u })
  if (image) upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })

  // Twitter
  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' })
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: t })
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: d })
  if (image) upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })

  // Canonical
  setLinkRel('canonical', u)
}

export function useSeo(getter) {
  const route = useRoute()
  watchEffect(() => {
    const payload = typeof getter === 'function' ? getter(route) : getter
    if (payload) setSeo(payload)
  })
}
