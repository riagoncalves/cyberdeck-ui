<script setup lang="ts">
import './select.css';

// Other attributes (name, disabled, required…) go to the <select>, not the wrapper.
defineOptions({ inheritAttrs: false });

const { id, label, options } = defineProps<{
  id: string;
  label: string;
  options: { value: string; label: string }[];
}>();

const model = defineModel<string>();
</script>

<template>
  <div class="cy-field">
    <label class="cy-label" :for="id">{{ label }}</label>
    <div class="cy-select">
      <select v-bind="$attrs" :id="id" v-model="model">
        <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
      </select>
    </div>
  </div>
</template>
