<!-- <template>
  <div>
    <p v-for="(item, index) in list" :key="index">{{ index }}:{{ item.name }}</p>
  </div>
</template>
<script setup lang="ts">
const list = [{ name: 'Vue学习' }, { name: '前端开发' }, { name: 'Cesium地图' }]
</script> -->
<!-- 渲染 -->
<!-- <template>
  <div>
    <p v-for="(v, key) in info" :key="key">{{ key }}:{{ v }}</p>
  </div>
</template>
<script setup lang="ts">
const info = {
  name: 'Vue学习',
  type: '前端开发',
  topic: 'Cesium地图',
}
</script> -->
<template>
  <div>
    <input v-model="texta" placeholder="输入你的待办事项" />
    <button @click="addTodo">添加</button>
    <ul>
      <li v-for="(item, index) in textlist" :key="index">
        {{ item }}
        <!-- 删除按钮放在每一项后面，传 index -->
        <button @click="deleteTodo(index)">删除</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const texta = ref('')
const textlist = ref<string[]>([]) // 加了TS类型，更规范（这一步没注意）

const addTodo = () => {
  // 判空
  if (!texta.value) {
    alert('请输入内容') // 给用户提示
    return
  }
  // 添加
  textlist.value.push(texta.value)
  // 清空
  texta.value = ''
}

const deleteTodo = (index: number) => {
  // Vue 数组正确删除方式
  textlist.value.splice(index, 1)
}
</script>
