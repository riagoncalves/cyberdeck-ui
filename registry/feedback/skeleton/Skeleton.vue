<script setup lang="ts">
import './skeleton.css';

const { width, height, shape = 'line' } = defineProps<{
  /** Any CSS width, e.g. "60%" or "8rem". */
  width?: string;
  height?: string;
  /** block: a square with cut corners, for avatars and thumbnails. */
  shape?: 'line' | 'block';
}>();
</script>

<template>
  <span
    :class="['cy-skeleton', { 'cy-skeleton--block': shape === 'block' }]"
    :style="{ '--cy-skeleton-width': width, '--cy-skeleton-height': height }"
    aria-hidden="true"
  />
</template>
