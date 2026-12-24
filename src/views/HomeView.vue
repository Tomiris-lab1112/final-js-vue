<template>
  <!-- Lecture 14, slide 15: v-once, this part never changes -->
  <section v-once class="hero">
    <EpochArt epoch="independence" class="pattern" />
    <div class="inner">
      <h1>The history of Kazakhstan, from Botai to Astana</h1>
      <p>Key events, people and a quiz to test yourself.</p>
      <div class="row">
        <router-link to="/events" class="cta">Browse events</router-link>
        <router-link to="/quiz" class="cta ghost">Take the quiz</router-link>
      </div>
    </div>
  </section>

  <div class="page">
    <h2>Interactive timeline</h2>
    <p class="muted">Choose an era, then open an event.</p>
    <p v-if="error" class="panel" role="alert">{{ error }}</p>
    <BaseSkeleton v-else-if="!sortedEvents.length" />
    <TimeLine v-else :events="sortedEvents">
      <!-- Lecture 12, slide 6: get the event from the child component -->
      <template #default="{ event }">
        <p>{{ event.summary }}</p>
        <router-link :to="`/events/${event.id}`">Read more</router-link>
      </template>
    </TimeLine>

    <section v-if="items.length" class="viewed">
      <h2>Recently viewed</h2>
      <div class="row">
        <router-link v-for="el in items" :key="el.id" :to="`/events/${el.id}`">{{ el.title }}</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import BaseSkeleton from '@/components/BaseSkeleton.vue'
import EpochArt from '@/components/EpochArt.vue'
import TimeLine from '@/components/TimeLine.vue'
import { useEventsStore } from '@/store/events'
import { useViewedStore } from '@/store/viewed'

export default {
  name: 'HomeView',
  components: { BaseSkeleton, EpochArt, TimeLine },
  computed: {
    ...mapState(useEventsStore, ['sortedEvents', 'error']),
    ...mapState(useViewedStore, ['items']),
  },
  // Lecture 4, slide 5 and lecture 7, slide 8: load the data in created
  created() {
    this.loadEvents()
  },
  methods: {
    ...mapActions(useEventsStore, ['loadEvents']),
  },
}
</script>

<style scoped>
.hero { position: relative; background: var(--brand); color: #fff; overflow: hidden; }
.pattern { position: absolute; inset: 0; opacity: .55; }
.inner { position: relative; max-width: 1120px; margin: 0 auto; padding: 72px 20px; }
h1 { color: #fff; font-size: clamp(28px, 5vw, 52px); max-width: 14.5em; min-height: 2.5em; }
.inner p { font-size: 18px; margin-bottom: 24px; }
.cta { background: var(--accent); color: #14222e; font-weight: 600; text-decoration: none; padding: 12px 20px; border-radius: 8px; border: 2px solid var(--accent); }
.ghost { background: #0f3d5c; color: #fff; border-color: #fff; }
.viewed { margin-top: 40px; }
.viewed .row { gap: 8px 24px; }
/* reserve 3 lines so the page does not jump when the font loads */
@media (max-width: 460px) { h1 { min-height: 3.75em; } }
</style>
