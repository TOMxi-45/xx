<template>
  <div>
    <Card>
      <template #header>
        <h2>这是卡片的标题</h2>
      </template>
      <p>这是卡片的内容</p>
      <template #item="{ item }">
        <span>{{ item.name }}</span>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import Card from './Card.vue'
import { ref } from 'vue'
const list = ref([
  { id: 1, name: '张三' },
  { id: 2, name: '李四' },
  { id: 3, name: '王五' },
])
</script>
