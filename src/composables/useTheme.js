import { ref } from 'vue'

const LS_KEY = 'ashkan.theme'

function apply(theme) {
  document.documentElement.dataset.theme = theme
}

export function useTheme() {
  const initial = localStorage.getItem(LS_KEY) || 'dark'
  const theme = ref(initial === 'light' ? 'light' : 'dark')
  apply(theme.value)

  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem(LS_KEY, theme.value)
    apply(theme.value)
  }

  return { theme, toggle }
}
