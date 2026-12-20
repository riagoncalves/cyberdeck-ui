<script setup lang="ts">
import { useId, useTemplateRef, watchPostEffect } from 'vue';
import './modal.css';

const { title } = defineProps<{ title: string }>();

/** v-model:open. Escape, the close button and a backdrop click set it to false. */
const open = defineModel<boolean>('open', { required: true });

defineSlots<{
  default: () => unknown;
  /** Buttons for the footer. */
  actions?: () => unknown;
}>();

const dialog = useTemplateRef<HTMLDialogElement>('dialog');
const titleId = useId();

watchPostEffect(() => {
  const el = dialog.value;
  if (!el) return;
  if (open.value && !el.open) el.showModal();
  if (!open.value && el.open) el.close();
});
</script>

<template>
  <dialog
    ref="dialog"
    class="cy-modal"
    :aria-labelledby="titleId"
    @close="open = false"
    @click="$event.target === $event.currentTarget && (open = false)"
  >
    <div class="cy-modal__inner">
      <header class="cy-modal__header">
        <h2 :id="titleId">{{ title }}</h2>
        <button type="button" class="cy-modal__close" aria-label="Close" @click="open = false">✕</button>
      </header>
      <div class="cy-modal__body"><slot /></div>
      <footer v-if="$slots.actions" class="cy-modal__actions"><slot name="actions" /></footer>
    </div>
  </dialog>
</template>
