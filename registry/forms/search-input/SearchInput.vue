<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId, useTemplateRef } from 'vue';
import './search-input.css';

// Other attributes and listeners go to the <input>, not the wrapper.
defineOptions({ inheritAttrs: false });

const { label, shortcut = '/', id, placeholder } = defineProps<{
  /** Accessible label, also used as the placeholder by default. */
  label: string;
  /** Key that focuses the input from anywhere on the page. Pass null to turn it off. */
  shortcut?: string | null;
  id?: string;
  placeholder?: string;
}>();

const model = defineModel<string>();
const generatedId = useId();
const input = useTemplateRef<HTMLInputElement>('input');

const onShortcut = (event: KeyboardEvent) => {
  const target = event.target;
  const typing =
    target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
  if (!shortcut || event.key !== shortcut || typing || event.metaKey || event.ctrlKey || event.altKey) return;

  event.preventDefault();
  input.value?.focus();
};

onMounted(() => document.addEventListener('keydown', onShortcut));
onBeforeUnmount(() => document.removeEventListener('keydown', onShortcut));
</script>

<template>
  <div class="cy-search" role="search">
    <label class="cy-search__label" :for="id ?? generatedId">{{ label }}</label>
    <div class="cy-search__field">
      <svg class="cy-search__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
      <input
        ref="input"
        v-bind="$attrs"
        :id="id ?? generatedId"
        v-model="model"
        class="cy-search__input"
        type="search"
        :placeholder="placeholder ?? label"
        autocomplete="off"
        @keydown.esc="input?.blur()"
      />
      <kbd v-if="shortcut" class="cy-search__kbd" aria-hidden="true">{{ shortcut }}</kbd>
    </div>
  </div>
</template>
