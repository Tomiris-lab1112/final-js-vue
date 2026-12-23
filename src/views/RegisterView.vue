<template>
  <div class="page">
    <section class="panel box">
      <h1>Sign up</h1>
      <AuthForm with-name :submitting="submitting" :error="error" @send="handleSend">Sign up</AuthForm>
      <p class="switch"><router-link :to="{ path: '/login', query: $route.query }">I already have an account</router-link></p>
    </section>
  </div>
</template>

<script>
import { mapActions } from 'pinia'
import AuthForm from '@/components/AuthForm.vue'
import { getErrorText } from '@/actions/API'
import { useAuthStore } from '@/store/auth'

export default {
  name: 'RegisterView',
  components: { AuthForm },
  data() {
    return {
      submitting: false,
      error: null,
    }
  },
  methods: {
    ...mapActions(useAuthStore, ['register']),
    async handleSend(form) {
      this.submitting = true
      this.error = null
      try {
        await this.register(form)
        this.$router.push(this.$route.query.redirect || '/profile')
      } catch (e) {
        this.error = getErrorText(e)
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>

<style scoped>
.box { max-width: 420px; margin: 0 auto; }
.switch { margin: 16px 0 0; text-align: center; }
</style>
