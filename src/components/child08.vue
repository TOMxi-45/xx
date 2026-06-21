<template>
  <p>{{ theme }}</p>
  <button @click="togettheme">切换主题</button>
</template>
<script setup lang="ts">
import { inject } from 'vue'
const theme = inject('theme')
const togettheme = inject('togettheme')
</script>
