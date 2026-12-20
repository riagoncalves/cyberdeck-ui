<script setup lang="ts">
import './segmented-control.css';

const { label, name, options } = defineProps<{
  /** Accessible name for the group. */
  label: string;
  name: string;
  options: { value: string; label: string }[];
}>();

const model = defineModel<string>();
</script>

<template>
  <fieldset class="cy-segmented">
    <legend class="cy-sr-only">{{ label }}</legend>
    <label v-for="option in options" :key="option.value">
      <input v-model="model" type="radio" :name="name" :value="option.value" />
      <span>{{ option.label }}</span>
    </label>
  </fieldset>
</template>
