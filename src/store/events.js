import { defineStore } from 'pinia'
import { addEvent, deleteEvent, getEvents, updateEvent } from '@/actions/actions'
import { getErrorText } from '@/actions/API'

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: [],
    loading: false,
    error: null,
  }),
  getters: {
    sortedEvents: (state) => [...state.events].sort((a, b) => a.year - b.year),
  },
  actions: {
    async loadEvents() {
      if (this.events.length || this.loading) return

      this.loading = true
      this.error = null
      try {
        this.events = await getEvents()
      } catch (error) {
        this.error = getErrorText(error)
      } finally {
        this.loading = false
      }
    },
    async saveEvent(form) {
      if (form.id) {
        const updated = await updateEvent(form.id, form)
        this.events = this.events.map((el) => (el.id === updated.id ? updated : el))
      } else {
        const created = await addEvent(form)
        this.events.push(created)
      }
    },
    async removeEvent(id) {
      await deleteEvent(id)
      this.events = this.events.filter((el) => el.id !== id)
    },
  },
})
