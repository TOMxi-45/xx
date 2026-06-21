<template>
  <div>
    <p>{{ num }}</p>
    <button @click="add">+</button>
  </div>
  <div>
    <input v-model="text" />
    <p>{{ text }}</p>
  </div>
  <div>
    <p v-if="isShow">你好</p>
    <p v-else>再见</p>
    <p v-show="isShow">你好</p>
    <button @click="change">改变文字</button>
  </div>
  <div>
    <ul>
      <li v-for="user in users" :key="user.id">{{ user.name }} - {{ user.age }}</li>
    </ul>
    <p v-for="item in list" :key="item">{{ item }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const num = ref(0)
// 补上缺失的text变量
const text = ref('')
const isShow = ref(true)
const list = [1, 2, 3, 4, 5]
const users = [
  { id: 1, name: '张三', age: 18 },
  { id: 2, name: '李四', age: 20 },
  { id: 3, name: '王五', age: 22 },
]
const add = () => {
  num.value++
}
const change = () => {
  isShow.value = !isShow.value
}
</script>

<style></style>
