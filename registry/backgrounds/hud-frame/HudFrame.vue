<script setup lang="ts">
import './hud-frame.css';

const { accent } = defineProps<{
  /** Bracket colour: any CSS colour. Defaults to cyan. */
  accent?: string;
}>();
</script>

<template>
  <div class="cy-hud-frame" :style="accent ? { '--cy-hud': accent } : undefined"><slot /></div>
</template>
