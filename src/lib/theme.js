import { reactive, computed, watch } from 'vue';

const STORAGE_KEY = 'site_theme';
const state = reactive({
  theme: (() => {
    const saved = (typeof window !== 'undefined') ? window.localStorage.getItem(STORAGE_KEY) : null;
    return (saved === 'dark' || saved === 'light') ? saved : 'dark';
  })(),
});

export function useTheme() {
  const setTheme = (t) => {
    if (t !== 'dark' && t !== 'light') return;
    state.theme = t;
  };

  const toggleTheme = () => setTheme(state.theme === 'dark' ? 'light' : 'dark');

  watch(() => state.theme, (v) => {
    try { window.localStorage.setItem(STORAGE_KEY, v); } catch {}
    document.documentElement.dataset.theme = v;
  }, { immediate: true });

  return { theme: computed(() => state.theme), setTheme, toggleTheme };
}
