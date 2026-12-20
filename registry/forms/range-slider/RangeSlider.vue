<script setup lang="ts">
import { computed } from 'vue';
import './range-slider.css';

const { id, label, min = 0, max = 100 } = defineProps<{
  id: string;
  label: string;
  min?: number;
  max?: number;
}>();

const model = defineModel<number>();
const value = computed(() => model.value ?? min);
const fill = computed(() => `${((value.value - min) / (max - min)) * 100}%`);
</script>

<template>
  <div class="cy-range" :style="{ '--cy-fill': fill }">
    <div class="cy-range__head">
      <label :for="id">{{ label }}</label>
      <output :for="id">{{ value }}</output>
    </div>
    <input
      :id="id"
      class="cy-range__input"
      type="range"
      :min="min"
      :max="max"
      :value="value"
      @input="model = Number(($event.target as HTMLInputElement).value)"
    />
  </div>
</template>
