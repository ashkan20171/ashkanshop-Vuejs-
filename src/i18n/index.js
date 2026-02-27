import { createI18n } from 'vue-i18n'
import messages from './messages.json'

const LS_KEY = 'ashkan.locale'

export function getInitialLocale() {
  const saved = localStorage.getItem(LS_KEY)
  if (saved && (saved === 'fa' || saved === 'en')) return saved
  return 'fa'
}

export function setHtmlLangDir(locale) {
  const isFa = locale === 'fa'
  document.documentElement.setAttribute('lang', isFa ? 'fa' : 'en')
  document.documentElement.setAttribute('dir', isFa ? 'rtl' : 'ltr')
}

export function createAppI18n() {
  const locale = getInitialLocale()
  setHtmlLangDir(locale)

  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages
  })
}

export function persistLocale(locale) {
  localStorage.setItem(LS_KEY, locale)
  setHtmlLangDir(locale)
}
