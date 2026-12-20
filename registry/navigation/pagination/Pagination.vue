<script setup lang="ts">
import { computed } from 'vue';
import './pagination.css';

const { page, totalPages, hrefFor, siblings = 1 } = defineProps<{
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  /** Pages shown either side of the current one. */
  siblings?: number;
}>();

// 1 … 4 5 [6] 7 8 … 20
const items = computed(() => {
  const pages = new Set([1, totalPages]);
  for (let p = page - siblings; p <= page + siblings; p++) {
    if (p >= 1 && p <= totalPages) pages.add(p);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
});
</script>

<template>
  <nav class="cy-pagination" aria-label="Pagination">
    <a v-if="page > 1" class="cy-pagination__item" :href="hrefFor(page - 1)" aria-label="Previous page">&lsaquo;</a>
    <template v-for="(item, i) in items" :key="item === 'gap' ? `gap-${i}` : item">
      <span v-if="item === 'gap'" class="cy-pagination__gap" aria-hidden="true">&hellip;</span>
      <a v-else class="cy-pagination__item" :href="hrefFor(item)" :aria-current="item === page ? 'page' : undefined">{{ item }}</a>
    </template>
    <a v-if="page < totalPages" class="cy-pagination__item" :href="hrefFor(page + 1)" aria-label="Next page">&rsaquo;</a>
  </nav>
</template>
