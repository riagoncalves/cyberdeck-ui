<script setup lang="ts">
import { onBeforeUnmount, ref, useId, useTemplateRef, watch } from 'vue';
import './dropdown-menu.css';

export interface MenuAction {
  label: string;
  onSelect: () => void;
  shortcut?: string;
  danger?: boolean;
}

/** An action, or 'separator' for a divider. */
export type MenuEntry = MenuAction | 'separator';

const { label, items } = defineProps<{
  label: string;
  items: MenuEntry[];
}>();

const open = ref(false);
const root = useTemplateRef<HTMLDivElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
/** Item to focus when the menu opens: 0 for the first, -1 for the last. */
let focusOnOpen = 0;
const menuId = useId();
const triggerId = useId();

const menuItems = () => [...(root.value?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];

const onPointerDown = (event: PointerEvent) => {
  if (!root.value?.contains(event.target as Node)) open.value = false;
};

watch(
  open,
  (isOpen) => {
    if (!isOpen) return document.removeEventListener('pointerdown', onPointerDown);
    menuItems().at(focusOnOpen)?.focus();
    document.addEventListener('pointerdown', onPointerDown);
  },
  { flush: 'post' },
);
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown));

const openAt = (index: number) => {
  focusOnOpen = index;
  open.value = true;
};

const close = (returnFocus = true) => {
  open.value = false;
  if (returnFocus) trigger.value?.focus();
};

const onTriggerKeyDown = (event: KeyboardEvent) => {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  openAt(event.key === 'ArrowDown' ? 0 : -1);
};

const onMenuKeyDown = (event: KeyboardEvent) => {
  const els = menuItems();
  const current = els.indexOf(document.activeElement as HTMLButtonElement);
  const moves: Record<string, number> = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: els.length - 1 };
  const target = moves[event.key];

  if (target !== undefined) {
    event.preventDefault();
    els[(target + els.length) % els.length]?.focus();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    close();
  } else if (event.key === 'Tab') {
    close(false);
  }
};

const select = (item: MenuAction) => {
  close();
  item.onSelect();
};
</script>

<template>
  <div ref="root" class="cy-menu">
    <button
      ref="trigger"
      :id="triggerId"
      type="button"
      class="cy-menu__trigger"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="open ? close() : openAt(0)"
      @keydown="onTriggerKeyDown"
    >
      {{ label }} <span class="cy-menu__caret" aria-hidden="true">▾</span>
    </button>
    <ul :id="menuId" role="menu" :aria-labelledby="triggerId" class="cy-menu__list" :hidden="!open" @keydown="onMenuKeyDown">
      <template v-for="(item, index) in items" :key="index">
        <li v-if="item === 'separator'" role="separator" class="cy-menu__separator" />
        <li v-else role="none">
          <button
            type="button"
            role="menuitem"
            tabindex="-1"
            :class="['cy-menu__item', { 'cy-menu__item--danger': item.danger }]"
            @click="select(item)"
          >
            {{ item.label }}
            <kbd v-if="item.shortcut">{{ item.shortcut }}</kbd>
          </button>
        </li>
      </template>
    </ul>
  </div>
</template>
