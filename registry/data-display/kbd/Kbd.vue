<script setup lang="ts">
import './kbd.css';

const { keys } = defineProps<{
  /** One key, or several for a combination like ['Ctrl', 'K']. */
  keys: string | string[];
}>();
</script>

<template>
  <kbd v-if="typeof keys === 'string'" class="cy-kbd">{{ keys }}</kbd>
  <kbd v-else class="cy-kbd-combo">
    <template v-for="(key, index) in keys" :key="key"><template v-if="index > 0">+</template><kbd class="cy-kbd">{{ key }}</kbd></template>
  </kbd>
</template>
