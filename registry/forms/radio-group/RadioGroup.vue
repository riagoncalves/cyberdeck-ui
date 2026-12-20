<script setup lang="ts" generic="T extends string">
import './radio-group.css';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

const { legend, name, options } = defineProps<{
  legend: string;
  name: string;
  options: RadioOption<T>[];
}>();

const model = defineModel<T>();
</script>

<template>
  <fieldset class="cy-radio-group">
    <legend>{{ legend }}</legend>
    <label v-for="option in options" :key="option.value" class="cy-radio">
      <input v-model="model" class="cy-radio__input" type="radio" :name="name" :value="option.value" :disabled="option.disabled" />
      <span class="cy-radio__mark" aria-hidden="true" />
      <span class="cy-radio__label">{{ option.label }}<small v-if="option.description">{{ option.description }}</small></span>
    </label>
  </fieldset>
</template>
