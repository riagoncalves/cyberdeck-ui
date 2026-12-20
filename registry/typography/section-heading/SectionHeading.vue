<script setup lang="ts">
import './section-heading.css';

const { title, subtitle, index, as = 'h2' } = defineProps<{
  title: string;
  subtitle?: string;
  /** Shown above the title as "// 01". */
  index?: number;
  as?: 'h1' | 'h2' | 'h3';
}>();
</script>

<template>
  <div class="cy-section-heading">
    <span v-if="index !== undefined" class="cy-section-heading__index">// {{ String(index).padStart(2, '0') }}</span>
    <component :is="as" class="cy-section-heading__title" :data-text="title">{{ title }}</component>
    <div class="cy-section-heading__divider" aria-hidden="true"><span /><i /><span /></div>
    <p v-if="subtitle" class="cy-section-heading__subtitle">{{ subtitle }}</p>
  </div>
</template>
