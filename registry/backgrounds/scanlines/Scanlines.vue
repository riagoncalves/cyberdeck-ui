<script setup lang="ts">
import './scanlines.css';

const { screen = false } = defineProps<{
  /** Cover the whole viewport instead of wrapping the slot. */
  screen?: boolean;
}>();
</script>

<template>
  <div v-if="screen" class="cy-scanlines cy-scanlines--screen" aria-hidden="true" />
  <div v-else class="cy-scanlines"><slot /></div>
</template>
