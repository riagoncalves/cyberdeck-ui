<script setup lang="ts">
import './bracket-button.css';

const { type = 'button' } = defineProps<{ type?: 'button' | 'submit' | 'reset' }>();
</script>

<template>
  <button :type="type" class="cy-btn-bracket"><slot /></button>
</template>
