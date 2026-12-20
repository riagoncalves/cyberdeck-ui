<script setup lang="ts">
import './cyber-grid.css';
</script>

<template>
  <section class="cy-grid-scene">
    <div class="cy-grid-scene__glow" aria-hidden="true" />
    <div class="cy-grid-scene__horizon" aria-hidden="true" />
    <div class="cy-grid-scene__floor" aria-hidden="true" />
    <div class="cy-grid-scene__content"><slot /></div>
  </section>
</template>
