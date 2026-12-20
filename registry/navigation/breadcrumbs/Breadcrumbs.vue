<script setup lang="ts">
import './breadcrumbs.css';

export interface Crumb {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

const { items } = defineProps<{ items: Crumb[] }>();
</script>

<template>
  <nav class="cy-breadcrumbs" aria-label="Breadcrumb">
    <ol>
      <li v-for="item in items" :key="item.label">
        <a v-if="item.href" :href="item.href">{{ item.label }}</a>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
