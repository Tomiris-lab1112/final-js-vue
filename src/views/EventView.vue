<template>
  <div class="page">
    <p><router-link to="/events">← All events</router-link></p>
    <BaseSkeleton v-if="loading" />
    <p v-else-if="error" class="panel" role="alert">{{ error }}</p>
    <BaseCard v-else class="card">
      <template #header>
        <div class="art"><EpochArt :epoch="event.epoch" /></div>
      </template>
      <h1>{{ event.title }}</h1>
      <p class="muted">{{ event.date }}<span v-if="event.place">, {{ event.place }}</span></p>
      <p class="lead">{{ event.summary }}</p>
      <p class="text">{{ event.text }}</p>
      <router-link :to="`/events?epoch=${event.epoch}`">More events of this era</router-link>
    </BaseCard>
  </div>
</template>

<script>
import { useRoute } from 'vue-router'
import BaseSkeleton from '@/components/BaseSkeleton.vue'
import EpochArt from '@/components/EpochArt.vue'
import { useFetch } from '@/composables/useFetch'
import { useViewedStore } from '@/store/viewed'

export default {
  name: 'EventView',
  components: { BaseSkeleton, EpochArt },
  setup() {
    const route = useRoute()
    const id = route.params.id
    const { data: event, loading, error } = useFetch(`/events/${id}`)
    return { event, loading, error }
  },
  watch: {
    event(newValue) {
      useViewedStore().add(newValue)
    },
  },
}
</script>

<style scoped>
.card { max-width: 760px; }
.art { height: 130px; }
.lead { font-size: 19px; font-weight: 600; }
.text { white-space: pre-line; }
</style>
