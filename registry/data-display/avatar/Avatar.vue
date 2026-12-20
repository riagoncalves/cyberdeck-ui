<script setup lang="ts">
import { computed } from 'vue';
import './avatar.css';

const { name, src, size = 'md', status } = defineProps<{
  name: string;
  /** Photo URL. Without one, the initials are shown. */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'away' | 'busy' | 'offline';
}>();

const initials = computed(() =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase(),
);
</script>

<template>
  <span
    :class="['cy-avatar', size !== 'md' && `cy-avatar--${size}`]"
    :data-status="status"
    role="img"
    :aria-label="status ? `${name}, ${status}` : name"
  >
    <span class="cy-avatar__frame">
      <img v-if="src" :src="src" alt="" />
      <span v-else class="cy-avatar__initials">{{ initials }}</span>
    </span>
  </span>
</template>
