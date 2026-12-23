import HomeView from '../views/HomeView.vue'

export default [
  { path: '/', name: 'home', component: HomeView },
  { path: '/events', name: 'events', component: () => import('../views/EventsView.vue') },
  { path: '/events/:id(\\d+)', name: 'event', component: () => import('../views/EventView.vue') },
  {
    path: '/people',
    name: 'people',
    component: () => import('../views/PeopleView.vue'),
    children: [{ path: ':id(\\d+)', name: 'person', component: () => import('../views/PersonView.vue') }],
  },
  { path: '/quiz', name: 'quiz', component: () => import('../views/QuizView.vue') },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue'), meta: { requiresAuth: true } },
  { path: '/admin', name: 'admin', component: () => import('../views/AdminView.vue'), meta: { requiresAuth: true, role: 'admin' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
]
