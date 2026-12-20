<script setup lang="ts">
import './glitch-text.css';

const { text, as = 'h1', hoverOnly = false } = defineProps<{
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Glitch only on hover instead of every few seconds. */
  hoverOnly?: boolean;
}>();
</script>

<template>
  <component :is="as" :data-text="text" :class="['cy-glitch', { 'cy-glitch--hover': hoverOnly }]">{{ text }}</component>
</template>
