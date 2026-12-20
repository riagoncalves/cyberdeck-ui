<script setup lang="ts">
import { ref, useId } from 'vue';
import './tabs.css';

export interface Tab {
  id: string;
  label: string;
  /** Plain text. For rich content, use a slot named after the tab's id. */
  content?: string;
}

const { label, tabs, defaultTab } = defineProps<{
  /** Accessible name for the tab list. */
  label: string;
  tabs: Tab[];
  defaultTab?: string;
}>();

const selected = ref(defaultTab ?? tabs[0]?.id);
// Indexed by tab: a v-for template ref array isn't guaranteed to follow the tabs' order.
const buttons: (HTMLButtonElement | null)[] = [];
const baseId = useId();

const select = (index: number) => {
  const next = (index + tabs.length) % tabs.length;
  selected.value = tabs[next].id;
  buttons[next]?.focus();
};

const onKeyDown = (event: KeyboardEvent, index: number) => {
  const moves: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
  if (!(event.key in moves)) return;
  event.preventDefault();
  select(moves[event.key]);
};
</script>

<template>
  <div class="cy-tabs">
    <div class="cy-tabs__list" role="tablist" :aria-label="label">
      <button
        v-for="(tab, i) in tabs"
        :key="tab.id"
        :ref="(el) => (buttons[i] = el as HTMLButtonElement | null)"
        class="cy-tabs__tab"
        role="tab"
        :id="`${baseId}-tab-${tab.id}`"
        :aria-controls="`${baseId}-panel-${tab.id}`"
        :aria-selected="selected === tab.id"
        :tabindex="selected === tab.id ? 0 : -1"
        @click="select(i)"
        @keydown="onKeyDown($event, i)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div
      v-for="tab in tabs"
      :key="tab.id"
      class="cy-tabs__panel"
      role="tabpanel"
      :id="`${baseId}-panel-${tab.id}`"
      :aria-labelledby="`${baseId}-tab-${tab.id}`"
      :hidden="selected !== tab.id"
    >
      <slot :name="tab.id">{{ tab.content }}</slot>
    </div>
  </div>
</template>
