<template>
  <!-- Interactive filter: choose one era or show all of them -->
  <div class="eras" role="group" aria-label="Choose an era">
    <button type="button" :aria-pressed="activeEra === 'all'" @click="activeEra = 'all'">All eras</button>
    <button
      v-for="epoch in epochs"
      :key="epoch.key"
      type="button"
      :aria-pressed="activeEra === epoch.key"
      :style="{ '--era': epoch.color }"
      @click="activeEra = epoch.key"
    >
      {{ epoch.name }}
    </button>
  </div>

  <ol class="line">
    <li v-for="group in visibleGroups" :key="group.key" :style="{ borderColor: group.color }">
      <div>
        <h3>{{ group.name }}</h3>
        <span class="muted">{{ group.range }}</span>
      </div>
      <ul>
        <li v-for="el in group.items" :key="el.id">
          <button type="button" class="event" :aria-expanded="openId === el.id" @click="toggleEvent(el.id)">
            <span class="muted">{{ el.date }}</span>
            <strong>{{ el.title }}</strong>
            <span class="sign" aria-hidden="true">{{ openId === el.id ? '−' : '+' }}</span>
          </button>
          <!-- Lecture 12, slide 6: scoped slot. The data is here, the parent decides how to show it. -->
          <div v-if="openId === el.id" class="details"><slot :event="el"></slot></div>
        </li>
      </ul>
    </li>
  </ol>
</template>

<script>
import { epochs } from '@/assets/epochs'

export default {
  name: 'TimeLine',
  props: {
    events: { type: Array, required: true },
  },
  data() {
    return {
      epochs,
      activeEra: 'all',
      openId: null, // id of the opened event
    }
  },
  computed: {
    // Find the events of each era
    groups() {
      return epochs.map((epoch) => ({
        ...epoch,
        items: this.events.filter((el) => el.epoch === epoch.key),
      }))
    },
    visibleGroups() {
      if (this.activeEra === 'all') return this.groups
      return this.groups.filter((el) => el.key === this.activeEra)
    },
  },
  methods: {
    toggleEvent(id) {
      this.openId = this.openId === id ? null : id
    },
  },
}
</script>

<style scoped>
ol, ul { list-style: none; margin: 0; padding: 0; }
h3 { margin: 0; }
button { font: inherit; color: var(--ink); cursor: pointer; }
.eras { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.eras button { --era: var(--brand); background: var(--card); border: 2px solid var(--line); border-radius: 8px; padding: 6px 14px; }
.eras button:hover { border-color: var(--era); }
.eras button[aria-pressed='true'] { background: var(--era); border-color: var(--era); color: #fff; }
.line > li { display: grid; grid-template-columns: 220px 1fr; gap: 28px; border-left: 10px solid; padding: 20px 0 20px 24px; position: relative; }
.line > li::before { content: ''; position: absolute; left: -14px; top: 26px; width: 18px; height: 18px; background: var(--accent); transform: rotate(45deg); }
.event { width: 100%; display: grid; grid-template-columns: 210px 1fr 20px; gap: 4px 16px; text-align: left; background: none; border: 0; border-radius: 8px; padding: 8px 12px; }
.event:hover, .event[aria-expanded='true'] { background: var(--card); }
.sign { font-size: 20px; line-height: 1.2; color: var(--link); }
.details { background: var(--card); border-radius: 0 0 8px 8px; padding: 4px 12px 14px 238px; }
@media (max-width: 700px) {
  .line > li { grid-template-columns: 1fr; gap: 10px; }
  .event { grid-template-columns: 1fr 20px; padding-left: 0; }
  .event .muted { grid-column: 1 / -1; }
  .details { padding-left: 0; background: none; }
}
</style>
