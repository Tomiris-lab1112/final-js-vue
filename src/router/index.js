import { createRouter, createWebHistory } from 'vue-router'
import routes from '#routes'
import { useAuthStore } from '@/store/auth'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!auth.isAuth) {
      next({ path: '/login', query: { redirect: to.fullPath } })
    } else if (to.meta.role && to.meta.role !== auth.user.role) {
      next('/')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
