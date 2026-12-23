<template>
  <div class="page">
    <h1>Events</h1>
    <div class="row filters">
      <SearchInput v-model="search" class="search" />
      <a-select v-model:value="epoch" :options="options" aria-label="Era" class="select" />
    </div>

    <p v-if="store.error" class="panel" role="alert">{{ store.error }}</p>
    <BaseSkeleton v-else-if="store.loading" />
    <a-empty v-else-if="!filteredEvents.length" description="Nothing found. Change the search or the era." />
    <template v-else>
      <div class="grid">
        <EventCard
          v-for="el in pageEvents"
          :key="el.id"
          v-memo="[el, isFavorite(el.id), profile.savingId === el.id]"
          :event="el"
          :favorite="isFavorite(el.id)"
          :saving="profile.savingId === el.id"
          @toggle-favorite="handleFavorite"
        />
      </div>
      <a-pagination v-model:current="page" :total="filteredEvents.length" :page-size="pageSize" hide-on-single-page class="pages" />
    </template>
  </div>
</template>

<script>
import { debounce } from 'lodash-es'
import { Empty, Pagination, Select, message } from 'ant-design-vue'
import BaseSkeleton from '@/components/BaseSkeleton.vue'
import EventCard from '@/components/EventCard.vue'
import SearchInput from '@/components/SearchInput.vue'
import { epochs } from '@/assets/epochs'
import { getErrorText } from '@/actions/API'
import { useAuthStore } from '@/store/auth'
import { useEventsStore } from '@/store/events'
import { useProfileStore } from '@/store/profile'

export default {
  name: 'EventsView',
  components: { BaseSkeleton, EventCard, SearchInput, AEmpty: Empty, APagination: Pagination, ASelect: Select },
  setup() {
    const store = useEventsStore()
    const profile = useProfileStore()
    const auth = useAuthStore()
    return { store, profile, auth }
  },
  data() {
    return {
      search: '',
      query: '',
      epoch: this.$route.query.epoch || 'all',
      page: 1,
      pageSize: 9,
      options: [{ value: 'all', label: 'All eras' }, ...epochs.map((el) => ({ value: el.key, label: el.name }))],
    }
  },
  computed: {
    filteredEvents() {
      const query = this.query.trim().toLowerCase()
      return this.store.sortedEvents
        .filter((el) => this.epoch === 'all' || el.epoch === this.epoch)
        .filter((el) => `${el.title} ${el.summary} ${el.place} ${el.date}`.toLowerCase().includes(query))
    },
    pageEvents() {
      const start = (this.page - 1) * this.pageSize
      return this.filteredEvents.slice(start, start + this.pageSize)
    },
  },
  watch: {
    search(newValue) {
      this.updateQuery(newValue)
    },
    query() {
      this.page = 1
    },
    epoch() {
      this.page = 1
    },
  },
  created() {
    this.store.loadEvents()
    this.updateQuery = debounce((value) => {
      this.query = value
    }, 250)
  },
  unmounted() {
    this.updateQuery.cancel()
  },
  methods: {
    isFavorite(id) {
      return this.profile.favorites.includes(id)
    },
    async handleFavorite(id) {
      if (!this.auth.isAuth) {
        this.$router.push('/login')
        return
      }
      try {
        await this.profile.toggleFavorite(id)
      } catch (e) {
        message.error(getErrorText(e))
      }
    },
  },
}
</script>

<style scoped>
.filters { margin-bottom: 24px; }
.search { flex: 1 1 260px; }
.select { flex: 0 1 260px; }
.pages { margin-top: 28px; text-align: center; }
</style>
