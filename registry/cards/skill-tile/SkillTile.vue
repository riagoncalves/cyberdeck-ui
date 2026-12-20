<script setup lang="ts">
import './skill-tile.css';

/** Render inside <ul class="cy-skill-grid">. The default slot is the icon, e.g. an inline SVG with aria-hidden="true". */
const { label, accent } = defineProps<{
  label: string;
  /** Any CSS colour; defaults to cyan. */
  accent?: string;
}>();
</script>

<template>
  <li class="cy-skill-tile" :style="accent ? { '--cy-hud': accent } : undefined">
    <slot />
    <span>{{ label }}</span>
  </li>
</template>
