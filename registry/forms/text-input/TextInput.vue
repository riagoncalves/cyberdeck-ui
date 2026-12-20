<script setup lang="ts">
import './text-input.css';

// Other attributes (placeholder, name, required…) go to the <input>, not the wrapper.
defineOptions({ inheritAttrs: false });

const { id, label, error, type = 'text' } = defineProps<{
  id: string;
  label: string;
  /** Shown under the field and announced to screen readers. */
  error?: string;
  type?: string;
}>();

const model = defineModel<string>();
</script>

<template>
  <div class="cy-field">
    <label class="cy-label" :for="id">{{ label }}</label>
    <input
      v-bind="$attrs"
      :id="id"
      v-model="model"
      :type="type"
      class="cy-input"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
    />
    <p v-if="error" :id="`${id}-error`" class="cy-field__error">{{ error }}</p>
  </div>
</template>
