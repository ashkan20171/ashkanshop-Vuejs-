<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseCard from '../components/ui/BaseCard.vue'
import articles from '../data/articles.json'

const route = useRoute()
const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const slug = computed(() => String(route.params.slug || ''))
const article = computed(() => articles.find((a) => a.slug === slug.value) || null)
</script>

<template>
  <section class="page" v-if="article">
    <div class="container">
      <div class="top">
        <BaseButton variant="ghost" as="RouterLink" to="/blog">← {{ isFa ? 'بازگشت' : 'Back' }}</BaseButton>
      </div>

      <h1 class="h1">{{ isFa ? article.title.fa : article.title.en }}</h1>
      <div class="meta">
        <span>{{ article.date }}</span>
        <span>•</span>
        <span>{{ article.readingTime }}</span>
      </div>

      <BaseCard class="content">
        <div v-html="isFa ? article.content.fa : article.content.en" />
      </BaseCard>
    </div>
  </section>

  <section v-else class="page">
    <div class="container">
      <h1 class="h1">{{ isFa ? 'مقاله پیدا نشد' : 'Article not found' }}</h1>
      <BaseButton variant="secondary" as="RouterLink" to="/blog">{{ isFa ? 'رفتن به بلاگ' : 'Go to blog' }}</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.page{ padding: 2.2rem 0 3.2rem; }
.top{ margin-bottom: .8rem; }
.h1{ font-size: clamp(1.9rem, 3vw, 2.5rem); letter-spacing:-.04em; }
.meta{ display:flex; gap:.5rem; opacity:.75; font-weight:850; margin-top:.55rem; }
.content{ margin-top: 1.2rem; padding: 1.2rem; line-height:1.85; }
:deep(code){ padding:.12rem .35rem; border-radius:10px; border:1px solid var(--c-border); background: var(--c-surface); font-weight:900; }
</style>
