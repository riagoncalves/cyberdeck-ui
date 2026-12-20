<script setup lang="ts">
import { computed, useId } from 'vue';
import './progress-bar.css';

const { label, value, max = 100 } = defineProps<{
  label: string;
  /** Omit for an indeterminate (unknown duration) bar. */
  value?: number;
  max?: number;
}>();

const labelId = useId();
const indeterminate = computed(() => value === undefined);
const percent = computed(() =>
  value === undefined ? 0 : Math.round(Math.min(100, Math.max(0, (value / max) * 100))),
);
</script>

<template>
  <div class="cy-progress">
    <div class="cy-progress__head">
      <span :id="labelId">{{ label }}</span>
      <span v-if="!indeterminate">{{ percent }}%</span>
    </div>
    <div
      :class="['cy-progress__track', { 'cy-progress__track--indeterminate': indeterminate }]"
      role="progressbar"
      :aria-labelledby="labelId"
      :aria-valuemin="indeterminate ? undefined : 0"
      :aria-valuemax="indeterminate ? undefined : max"
      :aria-valuenow="value"
      :style="{ '--cy-progress': percent }"
    >
      <span />
    </div>
  </div>
</template>
