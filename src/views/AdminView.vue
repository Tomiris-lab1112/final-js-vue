<template>
  <div class="page">
    <div class="row head">
      <h1>Manage events</h1>
      <a-button type="primary" @click="openForm({})">
        <template #icon><PlusOutlined /></template>
        Add event
      </a-button>
    </div>
    <p v-if="store.error" class="panel" role="alert">{{ store.error }}</p>

    <a-table :columns="columns" :data-source="store.sortedEvents" :loading="store.loading" row-key="id" :pagination="{ pageSize: 8 }" :scroll="{ x: 760 }">
      <template #bodyCell="{ column, record }">
        <a-space v-if="column.key === 'actions'">
          <a-button size="small" @click="openForm(record)">Edit</a-button>
          <a-popconfirm title="Delete this event?" ok-text="Delete" cancel-text="Cancel" @confirm="handleDelete(record.id)">
            <a-button size="small" danger>Delete</a-button>
          </a-popconfirm>
        </a-space>
      </template>
    </a-table>

    <a-modal v-model:open="isOpen" :title="selected.id ? 'Edit event' : 'New event'" :footer="null" destroy-on-close>
      <EventForm :key="selected.id" :event="selected" :submitting="submitting" @save="handleSave" />
    </a-modal>
  </div>
</template>

<script>
import { Button, Modal, Popconfirm, Space, Table, message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import EventForm from '@/components/EventForm.vue'
import { getErrorText } from '@/actions/API'
import { useEventsStore } from '@/store/events'

export default {
  name: 'AdminView',
  components: {
    EventForm,
    PlusOutlined,
    AButton: Button,
    AModal: Modal,
    APopconfirm: Popconfirm,
    ASpace: Space,
    ATable: Table,
  },
  setup() {
    const store = useEventsStore()
    return { store }
  },
  data() {
    return {
      isOpen: false,
      selected: {},
      submitting: false,
      columns: [
        { title: 'Date', dataIndex: 'date', width: 230 },
        { title: 'Title', dataIndex: 'title' },
        { title: 'Actions', key: 'actions', width: 230 },
      ],
    }
  },
  created() {
    this.store.loadEvents()
  },
  methods: {
    openForm(event) {
      this.selected = event
      this.isOpen = true
    },
    async handleSave(form) {
      this.submitting = true
      try {
        await this.store.saveEvent(form)
        message.success('Saved')
        this.isOpen = false
      } catch (e) {
        message.error(getErrorText(e))
      } finally {
        this.submitting = false
      }
    },
    async handleDelete(id) {
      try {
        await this.store.removeEvent(id)
        message.success('Deleted')
      } catch (e) {
        message.error(getErrorText(e))
      }
    },
  },
}
</script>

<style scoped>
.head { justify-content: space-between; margin-bottom: 16px; }
</style>
