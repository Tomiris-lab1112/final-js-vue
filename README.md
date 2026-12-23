# QAZ HISTORY: Interactive Historical Timeline

A web application about the history of Kazakhstan: an interactive timeline, events, key people and a quiz.

**Frontend:** Vue 3, Vite, Vue Router, Pinia, Axios, Ant Design Vue
**Backend:** Node.js, Express, JWT, data in a JSON file

## Getting started

Node.js 20.19 or newer is required (check with `node -v`).

```bash
npm install
npm run dev
```

Open http://localhost:5173

| Account | Username | Password | Can do |
|---|---|---|---|
| Administrator | admin | admin123 | Add, edit and delete events |
| Student | student | student123 | Save events and quiz results |

To restore the initial data, stop the server, delete `server/db.json` and start again.

## Team

| Member | Area of responsibility |
|---|---|
| Tomiris | Architecture, routing, authentication, API layer, server |
| Shuga | Events: search, filters, favorites, admin panel, Pinia stores |
| Aziza | Timeline, people, quiz, visual design, historical content |

## Course topics in the code

| Lecture | Topic | File |
|---|---|---|
| 2 | `v-if`, `v-for`, `v-model`, `v-bind`, `v-on` | `views/QuizView.vue`, `views/EventsView.vue` |
| 3 | Props (type, required, default) and `$emit` | `components/EventCard.vue` |
| 3 | Global component | `BaseCard` in `main.js` |
| 3 | Deep copy of an object | `components/EventForm.vue` |
| 4 | `created`, `unmounted`, `computed`, `watch`, `methods` | `views/EventsView.vue` |
| 4 | Named slots | `components/BaseCard.vue` |
| 5 | Routes, dynamic `:id`, nested routes | `router/routes.js` |
| 5, 13 | `beforeEach`, `requiresAuth`, roles | `router/index.js` |
| 6, 7 | `axios.create`, request functions, CRUD | `actions/API.js`, `actions/events.js`, `actions/profile.js`, `actions/auth.js` |
| 7 | Form, loading, `try / catch / finally` | `views/LoginView.vue` |
| 9 | `a-layout`, `a-menu`, `a-form`, `a-button`, icons | `App.vue`, `components/AppHeader.vue`, `components/EventForm.vue` |
| 10 | Pinia: state, getters, actions | `store/events.js` |
| 10 | `persist: true` | `store/viewed.js` |
| 11 | Composables | `composables/useFetch.js`, `composables/useQuiz.js` |
| 12 | Scoped slot | `components/TimeLine.vue` |
| 12 | `<component :is>`, KeepAlive, `shallowRef` | `views/ProfileView.vue` |
| 12 | `v-model` on our own component | `components/SearchInput.vue` |
| 12 | Provide / inject | `App.vue`, `components/AppHeader.vue` |
| 13 | Auth store, JWT, interceptors | `store/auth.js`, `actions/interceptors.js`, `server/index.js` |
| 14 | Lazy routes, async component, tree shaking | `router/routes.js`, `setup/chart.js`, `setup/antd.js` |
| 14 | `v-memo`, `v-once` | `views/EventsView.vue`, `views/HomeView.vue` |

## Optimization

| Problem | Solution | File |
|---|---|---|
| All pages in one file | Lazy-loaded routes | `src/router/routes.js` |
| The whole Ant Design Vue library in the bundle | Import only what we use, tree shaking | `src/setup/antd.js` |
| The chart is needed only in the profile | `defineAsyncComponent` | `src/setup/chart.js` |
| Files are sent uncompressed | gzip and browser cache | `server/index.js` |
| Search would filter on every key press | `debounce` and `computed` | `src/views/EventsView.vue` |
| Extra card re-renders | `v-memo` | `src/views/EventsView.vue` |
| Repeated requests for the list | Cached in Pinia | `src/store/events.js` |
| Outdated requests | `AbortController` | `src/composables/useFetch.js` |

### How to measure

```bash
npm run build:before
npm run build
```

Then, in two terminals:

```bash
npm run start:before   # http://localhost:3002  without optimization
npm start              # http://localhost:3001  with optimization
```

Open each address in an incognito window → DevTools → Lighthouse → Mobile → Performance.
Run it 3–5 times and take the median. The builds also create `stats-before.html` and `stats.html`, maps of the bundle.

The "before" version is the same code without the first four items of the table, so Lighthouse shows the effect of these four.

### Results

Home page, Lighthouse 13, Mobile, median of 5 runs on our laptop.
Results on another computer will differ.

| Metric | Before | After |
|---|---|---|
| Performance score | 47 | 93 |
| First Contentful Paint | 9.9 s | 2.0 s |
| Largest Contentful Paint | 9.9 s | 2.0 s |
| Total Blocking Time | 400 ms | 250 ms |
| Cumulative Layout Shift | 0.02 | 0.02 |
| Page size | 1671 KiB | 217 KiB |
| Main JS file | 1638 KB | 479 KB |

### What we could improve next

- Preload the heading font.
- Replace `a-menu` in the header with plain links to reduce Total Blocking Time.
- Server-side rendering (Nuxt) for a faster first screen and better SEO.

## Known limitations

- The token is stored in localStorage, which is simple but readable by scripts (XSS risk). An httpOnly cookie is safer.
- There is no refresh token: users log in again after 8 hours.
- Data is stored in a JSON file. A real product needs a database such as PostgreSQL.
- Quiz answers are sent to the browser, so they are visible in DevTools.
