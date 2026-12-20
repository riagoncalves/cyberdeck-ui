<script setup lang="ts">
import './glow-divider.css';

const { label } = defineProps<{ label?: string }>();
</script>

<template>
  <div class="cy-divider" role="separator">
    <span />
    <b v-if="label">{{ label }}</b>
    <i v-else />
    <span />
  </div>
</template>
