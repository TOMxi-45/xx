<!-- 遍历水果数组 ['苹果','香蕉','橙子','葡萄']，展示序号 + 水果名。 -->
<!-- <template>
  <p v-for="(value, index) in list" :key="index">{{ index }}:{{ value }}</p>
</template>
<script setup lang="ts">
const list = ['苹果', '香蕉', '橙子', '葡萄']
</script> -->
<!-- 遍历用户对象 {name:"张三",age:20,gender:"男"}，展示键和值。 -->
<!-- <<template>
  <p v-for="(value, key) in list" :key="key">{{ key }}:{{ value }}</p>
</template>
<script setup lang="ts">
const list = { name: '张三', age: 20, gender: '男' }
</script> -->
<!-- <数组：[{id:1,name:"小明",isShow:true},{id:2,name:"小红",isShow:false},{id:3,name:"小刚",isShow:true}]> -->
<!-- <template>
  <ul v-for="(value, key) in list" :key="value.id">
    <li v-if="value.isShow == true">{{ key + 1 }}:{{ value.name }}</li>
  </ul>
  <button @click="change">切换显示</button>
</template>
<script setup lang="ts">
import { ref } from 'vue'

const list = ref([
  { id: 1, name: '小明', isShow: true },
  { id: 2, name: '小红', isShow: false },
  { id: 3, name: '小刚', isShow: true },
])
const change = () => {
  list.value.forEach((item) => {
    item.isShow = !item.isShow
  })
}
</script> -->
<template>
  <div @click="perentClick" class="perent">
    <button @click.stop="sonClick">我是儿子（最内层）</button>
  </div>
  <a href="https://www.bilibili.com/" @click.prevent="asd">哔哩哔哩</a>
</template>
<script setup lang="ts">
const perentClick = () => {
  alert('我是父亲')
}
const sonClick = () => {
  alert('我是儿子')
}
const asd = () => {
  alert('你点击了链接')
}
</script>
