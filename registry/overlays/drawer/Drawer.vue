<script setup lang="ts">
import { useId, useTemplateRef, watchPostEffect } from 'vue';
import './drawer.css';

const { title, side = 'right' } = defineProps<{
  title: string;
  side?: 'right' | 'left';
}>();

/** v-model:open. Escape, the close button and a backdrop click set it to false. */
const open = defineModel<boolean>('open', { required: true });

defineSlots<{
  default: () => unknown;
  /** Pinned to the bottom of the drawer. */
  footer?: () => unknown;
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
    :class="['cy-drawer', { 'cy-drawer--left': side === 'left' }]"
    :aria-labelledby="titleId"
    @close="open = false"
    @click="$event.target === $event.currentTarget && (open = false)"
  >
    <div class="cy-drawer__inner">
      <header class="cy-drawer__header">
        <h2 :id="titleId">{{ title }}</h2>
        <button type="button" class="cy-drawer__close" aria-label="Close" @click="open = false">✕</button>
      </header>
      <div class="cy-drawer__body"><slot /></div>
      <footer v-if="$slots.footer" class="cy-drawer__footer"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>
