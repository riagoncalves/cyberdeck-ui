<script setup lang="ts">
import './timeline.css';

export interface TimelineEntry {
  period: string;
  title: string;
  org?: string;
  meta?: string;
  description?: string;
}

const { items, highlightFirst = true } = defineProps<{
  /** Newest first; the first entry is highlighted as current. */
  items: TimelineEntry[];
  highlightFirst?: boolean;
}>();
</script>

<template>
  <ol class="cy-timeline">
    <li
      v-for="(item, i) in items"
      :key="`${item.title}-${item.period}`"
      :class="['cy-timeline__item', { 'cy-timeline__item--current': highlightFirst && i === 0 }]"
    >
      <span class="cy-timeline__marker" aria-hidden="true" />
      <div>
        <span class="cy-timeline__period">{{ item.period }}</span>
        <h3 class="cy-timeline__title">{{ item.title }} <span v-if="item.org">@ {{ item.org }}</span></h3>
        <p v-if="item.meta" class="cy-timeline__meta">{{ item.meta }}</p>
        <p v-if="item.description" class="cy-timeline__body">{{ item.description }}</p>
      </div>
    </li>
  </ol>
</template>
