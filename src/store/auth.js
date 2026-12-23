import { defineStore } from 'pinia'
import { loginUser, registerUser } from '@/actions/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token'),
    user: JSON.parse(localStorage.getItem('user')),
  }),
  getters: {
    isAuth: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin',
  },
  actions: {
    async login(data) {
      this.saveUser(await loginUser(data))
    },
    async register(data) {
      this.saveUser(await registerUser(data))
    },
    saveUser({ token, user }) {
      this.token = token
      this.user = user
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
})
