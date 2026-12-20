<script setup lang="ts">
import './chip-list.css';

const { items, tone = 'cyan' } = defineProps<{
  items: string[];
  tone?: 'cyan' | 'pink';
}>();
</script>

<template>
  <ul v-if="items.length" :class="['cy-chips', { 'cy-chips--pink': tone === 'pink' }]">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>
