<script setup lang="ts">
import './glitch-button.css';

const { text, type = 'button' } = defineProps<{
  /** The label: the glitch layers repeat it via data-text. */
  text: string;
  type?: 'button' | 'submit' | 'reset';
}>();
</script>

<template>
  <button :type="type" :data-text="text" class="cy-btn-glitch">{{ text }}</button>
</template>
