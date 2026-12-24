<!-- Lecture 11, slide 8: using a composable in script setup -->
<script setup>
import BaseSkeleton from '@/components/BaseSkeleton.vue'
import { useFetch } from '@/composables/useFetch'

const { data: people, loading, error } = useFetch('/people')
</script>

<template>
  <div class="page">
    <h1>People</h1>
    <BaseSkeleton v-if="loading" />
    <p v-else-if="error" class="panel" role="alert">{{ error }}</p>
    <div v-else class="columns">
      <nav aria-label="People">
        <router-link v-for="person in people" :key="person.id" :to="`/people/${person.id}`">
          <strong>{{ person.name }}</strong>
          <span class="muted">{{ person.years }}</span>
        </router-link>
      </nav>
      <!-- Lecture 5, slide 19: the nested route /people/:id is shown here -->
      <router-view v-slot="{ Component }">
        <component :is="Component" v-if="Component" :people="people" />
        <p v-else class="muted">Choose a person from the list.</p>
      </router-view>
    </div>
  </div>
</template>

<style scoped>
.columns { display: grid; grid-template-columns: 320px 1fr; gap: 28px; align-items: start; }
nav { display: grid; gap: 4px; }
nav a { display: flex; justify-content: space-between; gap: 12px; padding: 10px 14px; border-radius: 8px; border-left: 5px solid var(--line); color: var(--ink); text-decoration: none; }
nav a:hover { background: var(--card); }
nav a.router-link-active { background: var(--card); border-color: var(--accent); }
@media (max-width: 760px) { .columns { grid-template-columns: 1fr; } }
</style>
