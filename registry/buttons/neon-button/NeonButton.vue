<script setup lang="ts">
import './neon-button.css';

const { type = 'button' } = defineProps<{ type?: 'button' | 'submit' | 'reset' }>();
</script>

<template>
  <button :type="type" class="cy-btn-neon"><slot /></button>
</template>
