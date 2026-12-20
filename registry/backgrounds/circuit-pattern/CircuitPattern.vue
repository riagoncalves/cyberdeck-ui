<script setup lang="ts">
import './circuit-pattern.css';
</script>

<template>
  <div class="cy-circuit">
    <span class="cy-circuit__pulse" aria-hidden="true" />
    <div class="cy-circuit__content"><slot /></div>
  </div>
</template>
