<!-- Lecture 4, slide 18 and lecture 12, slide 5: named slots -->
<template>
  <article>
    <header v-if="$slots.header"><slot name="header"></slot></header>
    <div class="body"><slot></slot></div>
    <footer v-if="$slots.footer"><slot name="footer"></slot></footer>
  </article>
</template>

<script>
export default {
  name: 'BaseCard',
}
</script>

<style scoped>
article { background: var(--card); border: 1px solid var(--line); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
.body { flex: 1; padding: 18px 20px; }
footer { padding: 0 20px 14px; }
</style>
