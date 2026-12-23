<template>
  <a-alert v-if="error" type="error" :message="error" show-icon class="alert" />
  <a-form :model="form" :rules="rules" layout="vertical" @finish="$emit('send', form)">
    <a-form-item v-if="withName" label="Name" name="name"><a-input v-model:value="form.name" autocomplete="name" /></a-form-item>
    <a-form-item label="Username" name="login"><a-input v-model:value="form.login" autocomplete="username" /></a-form-item>
    <a-form-item label="Password" name="password">
      <a-input-password v-model:value="form.password" :autocomplete="withName ? 'new-password' : 'current-password'" />
    </a-form-item>
    <a-button type="primary" html-type="submit" block :loading="submitting"><slot></slot></a-button>
  </a-form>
</template>

<script>
import { Alert, Button, Form, Input } from 'ant-design-vue'

export default {
  name: 'AuthForm',
  components: {
    AAlert: Alert,
    AButton: Button,
    AForm: Form,
    AFormItem: Form.Item,
    AInput: Input,
    AInputPassword: Input.Password,
  },
  props: {
    withName: { type: Boolean, default: false },
    submitting: { type: Boolean, default: false },
    error: { type: String, default: null },
  },
  emits: ['send'],
  data() {
    return {
      form: { name: '', login: '', password: '' },
      rules: {
        name: [{ required: true, message: 'Enter your name' }],
        login: [{ required: true, message: 'Enter your username' }, { min: 3, message: 'At least 3 characters' }],
        password: [{ required: true, message: 'Enter your password' }, { min: 6, message: 'At least 6 characters' }],
      },
    }
  },
}
</script>

<style scoped>
.alert { margin-bottom: 16px; }
</style>
