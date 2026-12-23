import api from './API'
import router from '@/router'
import { useAuthStore } from '@/store/auth'

api.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.token) config.headers.Authorization = `Bearer ${auth.token}`
  return config
})

api.interceptors.response.use(null, (error) => {
  if (error.response?.status === 401) {
    useAuthStore().logout()
    router.push('/login')
  }
  return Promise.reject(error)
})
