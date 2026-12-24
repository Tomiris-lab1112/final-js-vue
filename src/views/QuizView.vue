<template>
  <div class="page narrow">
    <h1>Quiz</h1>
    <BaseSkeleton v-if="loading" />
    <p v-else-if="error" class="panel" role="alert">{{ error }}</p>

    <section v-else-if="finished" class="panel">
      <h2>Your score: {{ score }} of {{ total }}</h2>
      <p v-if="auth.isAuth">The result is saved in your <router-link to="/profile">profile</router-link>.</p>
      <p v-else><router-link to="/login">Log in</router-link> to save your results.</p>
      <a-button type="primary" @click="restart">Try again</a-button>
    </section>

    <section v-else class="panel">
      <p class="muted">Question {{ index + 1 }} of {{ total }}</p>
      <h2>{{ current.q }}</h2>
      <div class="options">
        <button v-for="(option, idx) in current.options" :key="option" type="button" :class="getClass(idx)" :disabled="isAnswered" @click="choose(idx)">
          {{ option }}
        </button>
      </div>
      <div v-if="isAnswered" role="status">
        <p><strong>{{ picked === current.answer ? 'Correct.' : 'Wrong.' }}</strong> {{ current.why }}</p>
        <a-button type="primary" @click="next">{{ index + 1 === total ? 'Show result' : 'Next' }}</a-button>
      </div>
    </section>
  </div>
</template>

<script>
import { Button, message } from 'ant-design-vue'
import BaseSkeleton from '@/components/BaseSkeleton.vue'
import { useFetch } from '@/composables/useFetch'
import { useQuiz } from '@/composables/useQuiz'
import { getErrorText } from '@/services/API'
import { useAuthStore } from '@/store/auth'
import { useProfileStore } from '@/store/profile'

export default {
  name: 'QuizView',
  components: { BaseSkeleton, AButton: Button },
  // Lecture 11: two composables, loading and quiz logic
  setup() {
    const auth = useAuthStore()
    const profile = useProfileStore()
    const { data: questions, loading, error } = useFetch('/quiz')
    return { auth, profile, loading, error, ...useQuiz(questions) }
  },
  computed: {
    isAnswered() {
      return this.picked !== undefined
    },
  },
  watch: {
    // The quiz is over: send the result to the server
    async finished(newValue) {
      if (!newValue || !this.auth.isAuth) return
      try {
        await this.profile.saveResult({ score: this.score, total: this.total })
      } catch (e) {
        message.error(getErrorText(e))
      }
    },
  },
  methods: {
    getClass(idx) {
      if (!this.isAnswered) return ''
      if (idx === this.current.answer) return 'right'
      return idx === this.picked ? 'wrong' : ''
    },
  },
}
</script>

<style scoped>
.narrow { max-width: 760px; }
h2 { margin-top: 12px; }
.options { display: grid; gap: 10px; margin: 16px 0; }
.options button { text-align: left; font: inherit; color: var(--ink); background: var(--bg); border: 2px solid var(--line); border-radius: 8px; padding: 12px 16px; cursor: pointer; }
.options button:hover:enabled { border-color: var(--link); }
.options button:disabled { cursor: default; }
.options .right { border-color: #2b8a3e; box-shadow: inset 6px 0 0 #2b8a3e; }
.options .wrong { border-color: #c92a2a; box-shadow: inset 6px 0 0 #c92a2a; }
</style>
