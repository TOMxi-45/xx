<template>
  <div>
    <ul v-if="isShow">
      <li v-for="item in list" :key="item">{{ item }}</li>
    </ul>
    <button @click="change">{{ isShow ? '隐藏文字' : '显示文字' }}</button>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const list = ['Vue', 'React', 'Angular']
const isShow = ref(true)
const change = () => {
  isShow.value = !isShow.value
}
</script>
