import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { persistLocale } from '../i18n/index'

export function useLocale() {
  const { locale } = useI18n()
  const isFa = computed(() => locale.value === 'fa')

  function toggle() {
    locale.value = locale.value === 'fa' ? 'en' : 'fa'
    persistLocale(locale.value)
  }

  return { locale, isFa, toggle }
}
