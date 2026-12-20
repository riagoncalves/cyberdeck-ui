<script setup lang="ts">
import { useId } from 'vue';
import './tooltip.css';

const { label, content } = defineProps<{
  /** The trigger's text. */
  label: string;
  /** What the tooltip says. */
  content: string;
}>();

const id = useId();
</script>

<template>
  <span class="cy-tooltip">
    <button type="button" class="cy-tooltip__trigger" :aria-describedby="id">{{ label }}</button>
    <span :id="id" class="cy-tooltip__bubble" role="tooltip">{{ content }}</span>
  </span>
</template>
