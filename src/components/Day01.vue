<template>
  <div>
    <p>{{ text }}</p>
    <button @click="change">改变文字</button>
  </div>
</template>
<script setup lang="ts">
defineOptions({ name: 'Day01View' })
import { ref } from 'vue'
const text = ref('欢迎学习 Vue 3 ')
const change = () => {
  text.value = '坚持一个月学会vue'
}
</script>
