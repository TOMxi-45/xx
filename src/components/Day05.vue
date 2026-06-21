<!-- 第一题:定义一个学生数组，包含 id、姓名、分数，用 v-for 渲染到页面 -->
<template>
  <p v-for="item in list" :key="item.id">姓名：{{ item.name }} —— 分数：{{ item.grade }}</p>
</template>
<script setup lang="ts">
const list = [
  { name: 'tom', id: 14, grade: 94 },
  { name: 'jerry', id: 15, grade: 85 },
  { name: 'lucy', id: 16, grade: 78 },
]
</script>
<!-- 第二题：遍历一个个人信息对象，展示所有键值对 -->
<!-- <template>
  <p v-for="(v, key) in list" :key="key">{{ key }}:{{ v }}</p>
</template>
<script setup lang="ts">
const list = {
  name: 'tom',
  age: 18,
  major: '前端开发',
}
</script> -->
<!-- 第三题：用 <template> 标签实现：分数大于 60 的才渲染 -->
<!-- <template>
  <template v-for="item in list" :key="item.id">
    <p v-if="item.grade >= 60">
      {{ item.name }}
    </p>
  </template>
</template>
<script setup lang="ts">
const list = [
  { id: 1, name: '张三', grade: 59 },
  { id: 2, name: '李四', grade: 60 },
  { id: 3, name: '王五', grade: 61 },
]
</script> -->
