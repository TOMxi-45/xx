<!-- 商品数组：[{name:"苹果",price:10,num:2},{name:"香蕉",price:5,num:3}] -->
<!-- <template>
  <div>
    <p v-for="(value, key) in list" :key="key">{{ value.name }}</p>
  </div>
  <p>sum:{{ sum }}</p>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
const list = ref([
  { name: '苹果', price: 10, num: 2 },
  { name: '香蕉', price: 5, num: 3 },
])
const sum = computed(
  () => list.value[0].price * list.value[0].num + list.value[1].price * list.value[1].num,
)
</script> -->
<!-- 输入框绑定 msg，当输入内容长度 >5 时，弹出提示 “文字过长”。 -->
<!-- <template>
  <input type="text" v-model="msg" />
  <button @click="msg = ''">清空输入框</button>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'
const msg = ref('')
watch(msg, (newval) => {
  if (newval.length > 5) {
    alert('文字过长')
  }
})
</script> -->
<!-- 点击按钮切换盒子红色背景（active类）。 -->
<!-- <template>
  // eslint-disable-next-line vue/no-parsing-error
  <div :class="{ active: isActive }" class="box">背景</div>
  <button @click="isActive = !isActive">切换背景颜色</button>
</template>
<script setup lang="ts">
import { ref } from 'vue'
const isActive = ref(false)
</script>
<style>
.box {
  width: 200px;
  height: 200px;
  background-color: gray;
}
.active {
  background-color: red;
}
</style> -->
<!-- 用户列表 -->
<template>
  <div v-for="(value, key) in users" :key="key">
    <p>{{ value.name }}</p>
  </div>
  <p>年龄大于18岁的用户有{{ num }}个</p>
</template>
<script setup lang="ts">
import { ref, computed, watch } from 'vue'
const users = ref([
  { name: '张三', age: 18, gender: '男' },
  { name: '李四', age: 25, gender: '女' },
  { name: '王五', age: 16, gender: '男' },
])
const num = computed(() => users.value.filter((item) => item.age >= 18).length)
// alert(
//   '年龄大于18岁的用户叫' +
//     users.value
//       .filter((item) => item.age >= 18)
//       .map((item) => item.name)
//       .join('、') +
//     '。',
// )
watch(num, (newval) => {
  alert(`年龄大于18岁的用户有${newval}个`)
})
</script>
