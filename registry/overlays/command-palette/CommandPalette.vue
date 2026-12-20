<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, useTemplateRef, watch, watchPostEffect } from 'vue';
import './command-palette.css';

export interface Command {
  id: string;
  label: string;
  /** Shown on the right, e.g. "Navigation". */
  group?: string;
  run: () => void;
}

const { commands, placeholder = 'Type a command…' } = defineProps<{
  commands: Command[];
  placeholder?: string;
}>();

/** v-model:open. Ctrl/Cmd + K toggles it too. */
const open = defineModel<boolean>('open', { required: true });

const dialog = useTemplateRef<HTMLDialogElement>('dialog');
const listId = useId();
const query = ref('');
const active = ref(0);

const results = computed(() => {
  const needle = query.value.trim().toLowerCase();
  return commands.filter((command) => command.label.toLowerCase().includes(needle));
});
const activeIndex = computed(() => Math.min(active.value, results.value.length - 1));
const optionId = (index: number) => `${listId}-option-${index}`;

watchPostEffect(() => {
  const el = dialog.value;
  if (!el) return;
  if (open.value && !el.open) el.showModal();
  if (!open.value && el.open) el.close();
});

watch(
  [open, activeIndex],
  () => {
    if (open.value) dialog.value?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  },
  { flush: 'post' },
);

const onShortcut = (event: KeyboardEvent) => {
  if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
  event.preventDefault();
  open.value = !open.value;
};

onMounted(() => document.addEventListener('keydown', onShortcut));
onBeforeUnmount(() => document.removeEventListener('keydown', onShortcut));

const run = (command: Command) => {
  open.value = false;
  command.run();
};

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (!results.value.length) return;
    const step = event.key === 'ArrowDown' ? 1 : -1;
    active.value = (activeIndex.value + step + results.value.length) % results.value.length;
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const command = results.value[activeIndex.value];
    if (command) run(command);
  }
};

const onClose = () => {
  query.value = '';
  active.value = 0;
  open.value = false;
};
</script>

<template>
  <dialog
    ref="dialog"
    class="cy-cmdk"
    aria-label="Command palette"
    @close="onClose"
    @click="$event.target === $event.currentTarget && (open = false)"
  >
    <div class="cy-cmdk__search">
      <span class="cy-cmdk__prompt" aria-hidden="true">&gt;</span>
      <input
        v-model="query"
        class="cy-cmdk__input"
        type="text"
        role="combobox"
        aria-expanded="true"
        :aria-controls="listId"
        aria-autocomplete="list"
        :aria-activedescendant="activeIndex >= 0 ? optionId(activeIndex) : undefined"
        aria-label="Type a command"
        :placeholder="placeholder"
        autocomplete="off"
        spellcheck="false"
        @input="active = 0"
        @keydown="onKeyDown"
      />
    </div>
    <ul :id="listId" class="cy-cmdk__list" role="listbox" aria-label="Commands">
      <li
        v-for="(command, index) in results"
        :key="command.id"
        :id="optionId(index)"
        class="cy-cmdk__item"
        role="option"
        :aria-selected="index === activeIndex"
        @click="run(command)"
        @mousemove="active = index"
      >
        <span>{{ command.label }}</span>
        <small v-if="command.group">{{ command.group }}</small>
      </li>
    </ul>
    <p v-if="!results.length" class="cy-cmdk__empty">No matching commands</p>
    <footer class="cy-cmdk__footer" aria-hidden="true">
      <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
      <span><kbd>Enter</kbd> Run</span>
      <span><kbd>Esc</kbd> Close</span>
    </footer>
  </dialog>
</template>
