import { defineStore } from 'pinia'
import { addResult, getMe, saveFavorites } from '@/actions/actions'
import { getErrorText } from '@/actions/API'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    favorites: [],
    results: [],
    loading: false,
    error: null,
    savingId: null,
    savingResult: false,
  }),
  actions: {
    async loadProfile() {
      this.loading = true
      this.error = null
      try {
        const data = await getMe()
        this.favorites = data.favorites
        this.results = data.results
      } catch (error) {
        this.error = getErrorText(error)
      } finally {
        this.loading = false
      }
    },
    async toggleFavorite(id) {
      if (this.savingId !== null) return
      this.savingId = id
      try {
        const list = this.favorites.includes(id)
          ? this.favorites.filter((el) => el !== id)
          : [...this.favorites, id]
        this.favorites = await saveFavorites(list)
      } finally {
        this.savingId = null
      }
    },
    async saveResult(result) {
      this.savingResult = true
      try {
        this.results = await addResult(result)
      } finally {
        this.savingResult = false
      }
    },
    clear() {
      this.favorites = []
      this.results = []
      this.error = null
    },
  },
})
