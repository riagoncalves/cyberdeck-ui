<script setup lang="ts">
import { computed } from 'vue';
import './stat-card.css';

const { label, value, max = 100, unit, delta } = defineProps<{
  label: string;
  value: number;
  max?: number;
  unit?: string;
  /** Small caption under the meter, e.g. "▲ 4.2% since last boot". */
  delta?: string;
}>();

const percent = computed(() => Math.min(100, Math.max(0, (value / max) * 100)));
</script>

<template>
  <div class="cy-stat" :style="{ '--cy-stat': percent }">
    <span class="cy-stat__label">{{ label }}</span>
    <span class="cy-stat__value">{{ value }}<small v-if="unit">{{ unit }}</small></span>
    <div class="cy-stat__meter" role="meter" :aria-label="label" aria-valuemin="0" :aria-valuemax="max" :aria-valuenow="value">
      <span />
    </div>
    <span v-if="delta" class="cy-stat__delta">{{ delta }}</span>
  </div>
</template>
