<script setup lang="ts">
import './ticker.css';

const { items, label = 'Live', duration = 30 } = defineProps<{
  /** Use enough items to be wider than the ticker, or the loop shows a gap. */
  items: string[];
  label?: string;
  /** Seconds for one full loop. */
  duration?: number;
}>();
</script>

<template>
  <div class="cy-ticker" :style="{ '--cy-ticker-duration': `${duration}s` }">
    <span class="cy-ticker__label">{{ label }}</span>
    <div class="cy-ticker__viewport">
      <ul class="cy-ticker__track">
        <li v-for="(item, index) in items" :key="index">{{ item }}</li>
      </ul>
      <!-- A copy of the list makes the loop seamless; hidden from screen readers. -->
      <ul class="cy-ticker__track" aria-hidden="true">
        <li v-for="(item, index) in items" :key="index">{{ item }}</li>
      </ul>
    </div>
  </div>
</template>
