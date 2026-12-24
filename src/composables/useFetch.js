import { ref, toValue, watchEffect } from 'vue'
import api, { getErrorText } from '@/services/API'

// Lecture 11, slide 10: a composable with an argument.
// The slide uses fetch(); we use our axios object so that interceptors work.
export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(true)

  watchEffect(async (onCleanup) => {
    // Lecture 14, slide 16: cancel an outdated request
    const controller = new AbortController()
    onCleanup(() => controller.abort())

    loading.value = true
    error.value = null
    try {
      const res = await api.get(toValue(url), { signal: controller.signal })
      data.value = res.data
    } catch (e) {
      if (!controller.signal.aborted) error.value = getErrorText(e)
    } finally {
      if (!controller.signal.aborted) loading.value = false
    }
  })

  return { data, error, loading }
}
