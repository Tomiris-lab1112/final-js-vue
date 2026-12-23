<template>
  <a-config-provider :theme="antTheme">
    <a-layout class="layout">
      <AppHeader />
      <a-layout-content><router-view /></a-layout-content>
      <a-layout-footer class="footer">QAZ HISTORY · JS Framework Vue course project, KBTU, 2026</a-layout-footer>
    </a-layout>
  </a-config-provider>
</template>

<script>
import { computed } from 'vue'
import { mapState, mapActions } from 'pinia'
import { ConfigProvider, Layout, theme } from 'ant-design-vue'
import AppHeader from './components/AppHeader.vue'
import { useAuthStore } from './store/auth'
import { useProfileStore } from './store/profile'

export default {
  name: 'App',
  components: {
    AppHeader,
    AConfigProvider: ConfigProvider,
    ALayout: Layout,
    ALayoutContent: Layout.Content,
    ALayoutFooter: Layout.Footer,
  },
  provide() {
    return {
      isDark: computed(() => this.isDark),
      toggleTheme: this.toggleTheme,
    }
  },
  data() {
    return {
      isDark: localStorage.getItem('theme') === 'dark',
    }
  },
  computed: {
    ...mapState(useAuthStore, ['isAuth']),
    antTheme() {
      return {
        algorithm: this.isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: { colorPrimary: '#0f6ea8', borderRadius: 8, fontSize: 15, fontFamily: "'Golos Text', 'Segoe UI', sans-serif" },
      }
    },
  },
  watch: {
    isDark: {
      immediate: true,
      handler(value) {
        const name = value ? 'dark' : 'light'
        document.documentElement.dataset.theme = name
        localStorage.setItem('theme', name)
      },
    },
    isAuth: {
      immediate: true,
      handler(value) {
        if (value) this.loadProfile()
        else this.clear()
      },
    },
  },
  methods: {
    ...mapActions(useProfileStore, ['loadProfile', 'clear']),
    toggleTheme() {
      this.isDark = !this.isDark
    },
  },
}
</script>

<style scoped>
.layout { min-height: 100vh; background: var(--bg); }
.footer { background: var(--bg); border-top: 1px solid var(--line); color: var(--muted); text-align: center; }
</style>
