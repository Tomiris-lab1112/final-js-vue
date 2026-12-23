<template>
  <p v-if="profileError || eventsError" class="panel" role="alert">{{ profileError || eventsError }}</p>
  <BaseSkeleton v-else-if="profileLoading || eventsLoading" />
  <a-empty v-else-if="!favoriteEvents.length" description="Save events on the Events page" />
  <div v-else class="grid">
    <EventCard v-for="el in favoriteEvents" :key="el.id" :event="el" favorite :saving="savingId === el.id" @toggle-favorite="handleFavorite" />
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { Empty, message } from 'ant-design-vue'
import BaseSkeleton from './BaseSkeleton.vue'
import { getErrorText } from '@/actions/API'
import EventCard from './EventCard.vue'
import { useEventsStore } from '@/store/events'
import { useProfileStore } from '@/store/profile'

export default {
  name: 'FavoritesList',
  components: { BaseSkeleton, EventCard, AEmpty: Empty },
  computed: {
    ...mapState(useEventsStore, { sortedEvents: 'sortedEvents', eventsLoading: 'loading', eventsError: 'error' }),
    ...mapState(useProfileStore, { favorites: 'favorites', savingId: 'savingId', profileLoading: 'loading', profileError: 'error' }),
    favoriteEvents() {
      return this.sortedEvents.filter((el) => this.favorites.includes(el.id))
    },
  },
  created() {
    this.loadEvents()
  },
  methods: {
    ...mapActions(useEventsStore, ['loadEvents']),
    ...mapActions(useProfileStore, ['toggleFavorite']),
    async handleFavorite(id) {
      try {
        await this.toggleFavorite(id)
      } catch (e) {
        message.error(getErrorText(e))
      }
    },
  },
}
</script>
