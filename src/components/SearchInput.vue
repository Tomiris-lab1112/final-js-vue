<template>
  <a-input :value="modelValue" allow-clear placeholder="Title, place or year" aria-label="Search events" @update:value="$emit('update:modelValue', $event)">
    <template #prefix><SearchOutlined /></template>
  </a-input>
</template>

<script>
import { Input } from 'ant-design-vue'
import { SearchOutlined } from '@ant-design/icons-vue'

export default {
  name: 'SearchInput',
  components: { AInput: Input, SearchOutlined },
  props: {
    modelValue: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
}
</script>
