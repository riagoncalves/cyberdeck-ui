<script setup lang="ts">
import { useId } from 'vue';
import './accordion.css';

export interface AccordionItem {
  title: string;
  /** Plain text. For rich content, use the #content slot. */
  content?: string;
}

const { items, exclusive = false, defaultOpen } = defineProps<{
  items: AccordionItem[];
  /** Only one item open at a time, using native exclusive <details>. */
  exclusive?: boolean;
  /** Index of the item that starts open. */
  defaultOpen?: number;
}>();

defineSlots<{
  /** Rich content for each item: <template #content="{ item, index }">. */
  content?: (props: { item: AccordionItem; index: number }) => unknown;
}>();

const name = useId();
</script>

<template>
  <div class="cy-accordion">
    <details
      v-for="(item, index) in items"
      :key="item.title"
      class="cy-accordion__item"
      :name="exclusive ? name : undefined"
      :open="index === defaultOpen"
    >
      <summary>{{ item.title }}</summary>
      <div class="cy-accordion__panel">
        <slot name="content" :item="item" :index="index">{{ item.content }}</slot>
      </div>
    </details>
  </div>
</template>
