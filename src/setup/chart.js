// AFTER optimization. Lecture 14, slide 9: async component.
// The chart file is downloaded only when the Results tab is opened.
import { defineAsyncComponent } from 'vue'
import BaseSkeleton from '@/components/BaseSkeleton.vue'

export default defineAsyncComponent({
  loader: () => import('@/components/ResultsChart.vue'),
  loadingComponent: BaseSkeleton,
  delay: 200,
})
