<template>
  <a-empty v-if="!results.length" description="You have not taken the quiz yet" />
  <div v-for="el in results" v-else :key="el.at" class="result">
    <span class="muted">{{ formatDate(el.at) }}</span>
    <a-progress :percent="(el.score / el.total) * 100" :format="() => `${el.score} of ${el.total}`" status="normal" />
  </div>
</template>

<script>
import { mapState } from 'pinia'
import { Empty, Progress } from 'ant-design-vue'
import { useProfileStore } from '@/store/profile'

export default {
  name: 'ResultsChart',
  components: { AEmpty: Empty, AProgress: Progress },
  computed: {
    ...mapState(useProfileStore, ['results']),
  },
  methods: {
    formatDate(value) {
      return new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
    },
  },
}
</script>

<style scoped>
.result { display: grid; grid-template-columns: 190px 1fr; gap: 16px; align-items: center; padding: 6px 60px 6px 0; }
@media (max-width: 600px) { .result { grid-template-columns: 1fr; gap: 0; } }
</style>
