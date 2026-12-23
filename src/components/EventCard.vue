<template>
  <BaseCard>
    <template #header>
      <div class="art"><EpochArt :epoch="event.epoch" /></div>
    </template>

    <span class="muted">{{ event.date }}</span>
    <h3><router-link :to="`/events/${event.id}`">{{ event.title }}</router-link></h3>
    <p>{{ event.summary }}</p>

    <template #footer>
      <button type="button" :disabled="saving" @click="handleClick">{{ saving ? 'Saving…' : favorite ? '★ Saved' : '☆ Save' }}</button>
    </template>
  </BaseCard>
</template>

<script>
import EpochArt from './EpochArt.vue'

export default {
  name: 'EventCard',
  components: { EpochArt },
  props: {
    event: { type: Object, required: true },
    favorite: { type: Boolean, default: false },
    saving: { type: Boolean, default: false },
  },
  emits: ['toggle-favorite'],
  methods: {
    handleClick() {
      this.$emit('toggle-favorite', this.event.id)
    },
  },
}
</script>

<style scoped>
.art { height: 72px; }
h3 { margin: 4px 0 8px; }
h3 a { color: inherit; text-decoration: none; }
h3 a:hover { text-decoration: underline; }
p { margin: 0; }
button { background: none; border: 0; color: var(--link); font: inherit; font-size: 15px; padding: 6px 0; cursor: pointer; }
</style>
