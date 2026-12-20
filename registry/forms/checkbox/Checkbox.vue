<script setup lang="ts">
import './checkbox.css';

// Other attributes (name, value, disabled…) go to the <input>, not the label.
defineOptions({ inheritAttrs: false });

const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="cy-check">
    <input v-bind="$attrs" v-model="checked" class="cy-check__input" type="checkbox" />
    <span class="cy-check__box" aria-hidden="true" />
    <slot />
  </label>
</template>
