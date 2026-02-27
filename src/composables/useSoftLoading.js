import { onBeforeUnmount, ref, watch } from 'vue'

/**
 * Small UX trick: shows a short skeleton/loading state when dependencies change.
 */
export function useSoftLoading(deps, ms = 320){
  const loading = ref(true)
  let t = null

  const kick = () => {
    loading.value = true
    if (t) clearTimeout(t)
    t = setTimeout(()=>{ loading.value = false }, ms)
  }

  // start
  kick()
  watch(deps, kick, { deep: true })

  onBeforeUnmount(()=>{ if (t) clearTimeout(t) })
  return { loading, kick }
}
