<template>
  <div class="card">
    <hearder>
      <slot name="header"></slot>
    </hearder>
    <main>
      <slot></slot>
    </main>
    <ul>
      <li v-for="item in list" :key="item.id">
        <slot name="item" :item="item"></slot>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  list: { id: number; name: string }[]
}>()
</script>
