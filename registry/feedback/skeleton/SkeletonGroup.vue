<script setup lang="ts">
import './skeleton.css';

const { label } = defineProps<{
  /** Announced to screen readers while loading. */
  label: string;
}>();
</script>

<template>
  <div class="cy-skeleton-group" role="status" :aria-label="label"><slot /></div>
</template>
