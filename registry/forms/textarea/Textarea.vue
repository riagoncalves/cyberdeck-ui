<script setup lang="ts">
import './textarea.css';

// Other attributes (placeholder, name, maxlength…) go to the <textarea>, not the wrapper.
defineOptions({ inheritAttrs: false });

const { id, label, rows = 4 } = defineProps<{
  id: string;
  label: string;
  rows?: number;
}>();

const model = defineModel<string>();
</script>

<template>
  <div class="cy-field">
    <label class="cy-label" :for="id">{{ label }}</label>
    <textarea v-bind="$attrs" :id="id" v-model="model" :rows="rows" class="cy-textarea" />
  </div>
</template>
