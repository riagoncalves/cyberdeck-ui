<script setup lang="ts">
import './loader.css';

const { label = 'Loading' } = defineProps<{ label?: string }>();
</script>

<template>
  <div class="cy-loader" role="status">
    <span class="cy-loader__bars" aria-hidden="true"><i /><i /><i /><i /><i /></span>
    <span class="cy-loader__text">{{ label }}</span>
  </div>
</template>
