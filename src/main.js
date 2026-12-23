import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import '@fontsource/golos-text/400.css'
import '@fontsource/golos-text/600.css'
import '@fontsource/unbounded/600.css'
import 'ant-design-vue/dist/reset.css'
import './assets/styles.css'
import App from './App.vue'
import router from './router'
import './actions/interceptors'
import BaseCard from './components/BaseCard.vue'
import { setupAntd } from '#antd'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

app.use(router)
setupAntd(app)

app.component('BaseCard', BaseCard)

app.mount('#app')
