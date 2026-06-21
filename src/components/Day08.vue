<template><child /></template>
<script setup lang="ts">
import { ref, provide } from 'vue'
import child from '../components/child08.vue'
const theme = ref('light')
const togettheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
provide('theme', theme)
provide('togettheme', togettheme)
</script>
