import { computed, ref } from 'vue'

// Lecture 11, slide 7: composable = state + logic + return
export function useQuiz(questions) {
  // 1. state
  const index = ref(0)
  const answers = ref([])

  // 2. logic
  const total = computed(() => questions.value?.length || 0)
  const current = computed(() => questions.value?.[index.value])
  const picked = computed(() => answers.value[index.value])
  const finished = computed(() => total.value > 0 && index.value === total.value)
  const score = computed(() => answers.value.filter((el, i) => el === questions.value[i].answer).length)

  const choose = (option) => (answers.value[index.value] = option)
  const next = () => index.value++
  const restart = () => {
    index.value = 0
    answers.value = []
  }

  // 3. return
  return { index, total, current, picked, finished, score, choose, next, restart }
}
