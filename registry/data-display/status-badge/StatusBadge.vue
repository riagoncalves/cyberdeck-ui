<script setup lang="ts">
import './status-badge.css';

const { status } = defineProps<{ status: 'online' | 'away' | 'offline' | 'alert' }>();
</script>

<template>
  <!-- The slot defaults to the status name. -->
  <span :class="['cy-status', `cy-status--${status}`]"><slot>{{ status }}</slot></span>
</template>
