<template>
  <div>
    <h2>Day11 学习组件</h2>
    <!-- <input v-model="inputValue" v-focus placeholder="自动焦点" /><br /> -->
    <input v-model="inputValue" v-focus="isShow" placeholder="请输入内容" /><br />
    {{ inputValue }}<button @click="isShow = !isShow">切换自动焦点</button><br />
    <div v-loading="loading">内容区域</div>
    <button @click="loading = !loading">切换 loading</button>
    <div v-click-outside="close">下拉框内容</div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const loading = ref(false)
function close() {
  console.log('点到外面了')
}
loading.value = true // 显示 loading
loading.value = false // 关闭 loading
const inputValue = ref('')
const isShow = ref(true)
</script>
<style>
.v-loading-mask {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.spinner {
  font-size: 24px;
}
</style>
