<script setup lang="ts">
import { computed } from 'vue';
import './radial-gauge.css';

const { label, value, max = 100, unit = '%', tone = 'cyan' } = defineProps<{
  label: string;
  value: number;
  max?: number;
  /** Shown after the value. Pass an empty string for none. */
  unit?: string;
  tone?: 'cyan' | 'pink' | 'yellow' | 'green';
}>();

const percent = computed(() => Math.min(100, Math.max(0, (value / max) * 100)));
</script>

<template>
  <div
    :class="['cy-gauge', tone !== 'cyan' && `cy-gauge--${tone}`]"
    role="meter"
    :aria-label="label"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="value"
    :style="{ '--cy-gauge': percent }"
  >
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="cy-gauge__ticks" cx="60" cy="60" r="56" />
      <circle class="cy-gauge__track" cx="60" cy="60" r="46" />
      <circle class="cy-gauge__value" cx="60" cy="60" r="46" />
    </svg>
    <div class="cy-gauge__readout" aria-hidden="true">
      <strong>{{ value }}<small v-if="unit">{{ unit }}</small></strong>
      <span>{{ label }}</span>
    </div>
  </div>
</template>
