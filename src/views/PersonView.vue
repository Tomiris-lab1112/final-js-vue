<template>
  <BaseCard v-if="person">
    <h2>{{ person.name }}</h2>
    <p class="muted">{{ person.role }}, {{ person.years }}</p>
    <p>{{ person.about }}</p>
  </BaseCard>
  <p v-else class="panel">This person is not in the list.</p>
</template>

<script>
export default {
  name: 'PersonView',
  props: {
    people: { type: Array, required: true },
  },
  computed: {
    person() {
      return this.people.find((el) => el.id === Number(this.$route.params.id))
    },
  },
}
</script>
