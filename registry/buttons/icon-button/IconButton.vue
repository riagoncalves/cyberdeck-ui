<script setup lang="ts">
import './icon-button.css';

const { label, type = 'button' } = defineProps<{
  /** Accessible name; icon-only buttons have no visible text. */
  label: string;
  type?: 'button' | 'submit' | 'reset';
}>();
</script>

<template>
  <!-- Slot: the icon, e.g. an inline SVG with aria-hidden="true". -->
  <button :type="type" :aria-label="label" :title="label" class="cy-icon-btn"><slot /></button>
</template>
