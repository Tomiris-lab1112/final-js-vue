<!-- Lecture 14, slide 16: a skeleton while the data is loading -->
<template>
  <div class="panel"><a-skeleton active :paragraph="{ rows: 4 }" /></div>
</template>

<script>
import { Skeleton } from 'ant-design-vue'

export default {
  name: 'BaseSkeleton',
  components: { ASkeleton: Skeleton },
}
</script>
