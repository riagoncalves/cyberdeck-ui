<script setup lang="ts">
import './neon-text.css';

const { tone = 'cyan', flicker = false, as = 'p' } = defineProps<{
  tone?: 'cyan' | 'pink' | 'yellow' | 'green';
  flicker?: boolean;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
}>();
</script>

<template>
  <component :is="as" :class="['cy-neon', tone !== 'cyan' && `cy-neon--${tone}`, { 'cy-neon--flicker': flicker }]">
    <slot />
  </component>
</template>
