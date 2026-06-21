<template>
  <div>
    <h2>Day10 学习组件</h2>
    <input v-model="Value1" placeholder="请输入第一个值" />
    <input v-model="Value2" placeholder="请输入第二个值" />
    <input v-model="Value3" placeholder="请输入第三个值" />
    <button @click="addlist">数据上传</button>
    <button @click="cData">清除数据</button>
    <p>{{ list }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted, onUnmounted, onUpdated } from 'vue'

const list = ref<any[]>([])
let timer: ReturnType<typeof setInterval>
const count = ref(0)
const Value1 = ref('')
const Value2 = ref('')
const Value3 = ref('')
const addlist = () => {
  list.value.push(Value1.value, Value2.value, Value3.value)
}
const cData = () => {
  list.value = []
}
onMounted(() => {
  // 1. 请求数据
  fetchData()

  // 2. 定时器
  timer = setInterval(() => {
    console.log('polling...')
  }, 1000)
})
onUpdated(() => {
  count.value++
  console.log('第', count.value, '次更新')
})
onUnmounted(() => {
  // 清理定时器（非常重要）
  clearInterval(timer)
})

const fetchData = async () => {
  // 模拟请求
  list.value = await Promise.resolve([1, 2, 3])
}
</script>
