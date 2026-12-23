<template>
  <header>
    <div class="inner">
      <router-link to="/" class="logo">QAZ HISTORY</router-link>

      <a-menu theme="dark" mode="horizontal" :selected-keys="[currentKey]" disabled-overflow class="menu">
        <a-menu-item key="/events"><router-link to="/events">Events</router-link></a-menu-item>
        <a-menu-item key="/people"><router-link to="/people">People</router-link></a-menu-item>
        <a-menu-item key="/quiz"><router-link to="/quiz">Quiz</router-link></a-menu-item>
        <a-menu-item v-if="auth.isAdmin" key="/admin"><router-link to="/admin">Manage</router-link></a-menu-item>
      </a-menu>

      <button type="button" @click="toggleTheme">{{ isDark ? 'Light theme' : 'Dark theme' }}</button>
      <template v-if="auth.isAuth">
        <router-link to="/profile">{{ auth.user.name }}</router-link>
        <button type="button" @click="logoutUser">Log out</button>
      </template>
      <router-link v-else to="/login">Log in</router-link>
    </div>
  </header>
</template>

<script>
import { Menu } from 'ant-design-vue'
import { useAuthStore } from '@/store/auth'

export default {
  name: 'AppHeader',
  components: {
    AMenu: Menu,
    AMenuItem: Menu.Item,
  },
  inject: ['isDark', 'toggleTheme'],
  setup() {
    const auth = useAuthStore()
    return { auth }
  },
  computed: {
    currentKey() {
      return '/' + this.$route.path.split('/')[1]
    },
  },
  methods: {
    logoutUser() {
      this.auth.logout()
      this.$router.push('/')
    },
  },
}
</script>

<style scoped>
header { background: var(--brand); }
.inner { max-width: 1120px; margin: 0 auto; padding: 6px 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 0 6px; }
.menu { flex: 1 1 280px; background: transparent; line-height: 44px; border: 0; }
.inner > a, button { color: #e4eef5; background: none; border: 0; font: inherit; font-size: 15px; text-decoration: none; padding: 8px 10px; border-radius: 8px; cursor: pointer; }
.inner > a:hover, button:hover { background: rgb(255 255 255 / 12%); }
.inner > .logo { font-family: var(--display); font-weight: 600; color: #fff; padding-left: 0; }
.inner > .logo:hover { background: none; }
</style>
