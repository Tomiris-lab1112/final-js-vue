<script setup>
import { shallowRef } from 'vue'
import FavoritesList from '@/components/FavoritesList.vue'
import ResultsChart from '#chart'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()
const current = shallowRef(FavoritesList)
</script>

<template>
  <div class="page">
    <h1>{{ auth.user?.name }}</h1>
    <div class="tabs">
      <button type="button" :aria-pressed="current === FavoritesList" @click="current = FavoritesList">Saved events</button>
      <button type="button" :aria-pressed="current === ResultsChart" @click="current = ResultsChart">Quiz results</button>
    </div>
    <KeepAlive>
      <component :is="current" />
    </KeepAlive>
  </div>
</template>

<style scoped>
.tabs { display: flex; gap: 8px; margin-bottom: 24px; border-bottom: 1px solid var(--line); }
.tabs button { background: none; border: 0; border-bottom: 3px solid transparent; font: inherit; color: var(--muted); padding: 10px 8px; cursor: pointer; }
.tabs button[aria-pressed='true'] { color: var(--ink); font-weight: 600; border-color: var(--accent); }
</style>
