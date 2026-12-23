import HomeView from '../views/HomeView.vue'
import EventsView from '../views/EventsView.vue'
import EventView from '../views/EventView.vue'
import PeopleView from '../views/PeopleView.vue'
import PersonView from '../views/PersonView.vue'
import QuizView from '../views/QuizView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ProfileView from '../views/ProfileView.vue'
import AdminView from '../views/AdminView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export default [
  { path: '/', name: 'home', component: HomeView },
  { path: '/events', name: 'events', component: EventsView },
  { path: '/events/:id(\\d+)', name: 'event', component: EventView },
  {
    path: '/people',
    name: 'people',
    component: PeopleView,
    children: [{ path: ':id(\\d+)', name: 'person', component: PersonView }],
  },
  { path: '/quiz', name: 'quiz', component: QuizView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
  { path: '/admin', name: 'admin', component: AdminView, meta: { requiresAuth: true, role: 'admin' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]
