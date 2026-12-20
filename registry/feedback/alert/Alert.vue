<script setup lang="ts">
import { computed } from 'vue';
import './alert.css';

type Tone = 'info' | 'success' | 'warning' | 'danger';

const DEFAULT_TAGS: Record<Tone, string> = {
  info: 'SYS',
  success: 'OK',
  warning: 'WARN',
  danger: 'ERR',
};

const { title, tone = 'info', tag } = defineProps<{
  title: string;
  tone?: Tone;
  /** Short label in the badge, e.g. "SYS" or "ERR". */
  tag?: string;
}>();

// Errors interrupt screen readers; everything else is announced politely.
const role = computed(() => (tone === 'danger' ? 'alert' : 'status'));
</script>

<template>
  <div :class="['cy-alert', tone !== 'info' && `cy-alert--${tone}`]" :role="role">
    <span class="cy-alert__tag">{{ tag ?? DEFAULT_TAGS[tone] }}</span>
    <div>
      <p class="cy-alert__title">{{ title }}</p>
      <p v-if="$slots.default" class="cy-alert__body"><slot /></p>
    </div>
  </div>
</template>
