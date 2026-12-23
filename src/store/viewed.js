import { defineStore } from 'pinia'

export const useViewedStore = defineStore('viewed', {
  state: () => ({ items: [] }),
  actions: {
    add({ id, title }) {
      const others = this.items.filter((el) => el.id !== id)
      this.items = [{ id, title }, ...others].slice(0, 4)
    },
  },
  persist: true,
})
