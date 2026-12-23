<template>
  <a-form :model="form" :rules="rules" layout="vertical" @finish="$emit('save', form)">
    <a-form-item label="Title" name="title"><a-input v-model:value="form.title" /></a-form-item>
    <a-form-item label="Era" name="epoch"><a-select v-model:value="form.epoch" :options="options" /></a-form-item>
    <a-form-item label="Year for sorting (use a minus for BC)" name="year"><a-input-number v-model:value="form.year" :precision="0" style="width: 100%" /></a-form-item>
    <a-form-item label="Date shown to readers" name="date"><a-input v-model:value="form.date" /></a-form-item>
    <a-form-item label="Place" name="place"><a-input v-model:value="form.place" /></a-form-item>
    <a-form-item label="Summary" name="summary"><a-input v-model:value="form.summary" /></a-form-item>
    <a-form-item label="Full text" name="text"><a-textarea v-model:value="form.text" :rows="5" /></a-form-item>
    <a-button type="primary" html-type="submit" :loading="submitting">Save</a-button>
  </a-form>
</template>

<script>
import { Button, Form, Input, InputNumber, Select } from 'ant-design-vue'
import { epochs } from '@/assets/epochs'

export default {
  name: 'EventForm',
  components: {
    AButton: Button,
    AForm: Form,
    AFormItem: Form.Item,
    AInput: Input,
    ATextarea: Input.TextArea,
    AInputNumber: InputNumber,
    ASelect: Select,
  },
  props: {
    event: { type: Object, required: true },
    submitting: { type: Boolean, default: false },
  },
  emits: ['save'],
  data() {
    return {
      form: JSON.parse(JSON.stringify(this.event)),
      options: epochs.map((el) => ({ value: el.key, label: el.name })),
      rules: {
        title: [{ required: true, message: 'Enter a title' }],
        epoch: [{ required: true, message: 'Choose an era' }],
        year: [{ required: true, message: 'Enter a year' }],
        date: [{ required: true, message: 'Enter a date' }],
        summary: [{ required: true, message: 'Enter a summary' }],
      },
    }
  },
}
</script>
