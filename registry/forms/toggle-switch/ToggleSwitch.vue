<script setup lang="ts">
import './toggle-switch.css';

// Other attributes (name, disabled…) go to the <input>, not the label.
defineOptions({ inheritAttrs: false });

const { label } = defineProps<{ label: string }>();

const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="cy-toggle">
    <input v-bind="$attrs" v-model="checked" class="cy-toggle__input" type="checkbox" role="switch" />
    <span class="cy-toggle__track" aria-hidden="true"><span class="cy-toggle__thumb" /></span>
    <span class="cy-toggle__label">{{ label }}</span>
  </label>
</template>
