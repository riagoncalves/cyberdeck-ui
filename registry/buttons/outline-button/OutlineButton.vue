<script setup lang="ts">
import './outline-button.css';

const { type = 'button', tone = 'cyan' } = defineProps<{
  type?: 'button' | 'submit' | 'reset';
  tone?: 'cyan' | 'pink';
}>();
</script>

<template>
  <button :type="type" :class="['cy-btn-outline', { 'cy-btn-outline--pink': tone === 'pink' }]"><slot /></button>
</template>
