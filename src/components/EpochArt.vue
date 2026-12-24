<!-- The qoshqar muiz (ram's horn) ornament. SVG instead of a photo: lecture 14, slide 11 -->
<template>
  <svg viewBox="0 0 320 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern :id="patternId" width="80" height="96" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round">
          <path d="M40 84V44C40 22 14 18 11 36c-2 13 15 17 17 6" />
          <path d="M40 44c0-22 26-26 29-8 2 13-15 17-17 6" />
        </g>
        <path d="M40 8l7 8-7 8-7-8zM0 72l8 9-8 9-8-9zM80 72l8 9-8 9-8-9z" fill="#fff" />
      </pattern>
    </defs>
    <rect width="320" height="96" :fill="color" />
    <rect width="320" height="96" :fill="`url(#${patternId})`" opacity=".28" />
  </svg>
</template>

<script>
import { epochs } from '@/assets/epochs'

export default {
  name: 'EpochArt',
  props: {
    epoch: { type: String, required: true },
  },
  computed: {
    color() {
      return epochs.find((el) => el.key === this.epoch)?.color || '#0f3d5c'
    },
    patternId() {
      return 'ornament-' + this.$.uid
    },
  },
}
</script>

<style scoped>
svg { display: block; width: 100%; height: 100%; }
</style>
