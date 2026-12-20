<script setup lang="ts">
import './profile-card.css';

type Status = 'online' | 'away' | 'offline';

const STATUS_LABELS: Record<Status, string> = {
  online: 'Online',
  away: 'Away',
  offline: 'Offline',
};

const { name, role, initials, status = 'offline', stats = [] } = defineProps<{
  name: string;
  role: string;
  initials: string;
  status?: Status;
  stats?: { label: string; value: string }[];
}>();
</script>

<template>
  <article class="cy-profile">
    <div class="cy-profile__avatar">
      <span class="cy-profile__initials" aria-hidden="true">{{ initials }}</span>
      <span :class="['cy-profile__status', `cy-profile__status--${status}`]">
        <span class="cy-sr-only">{{ STATUS_LABELS[status] }}</span>
      </span>
    </div>
    <div class="cy-profile__info">
      <h3 class="cy-profile__name">{{ name }}</h3>
      <p class="cy-profile__role">{{ role }}</p>
    </div>
    <dl v-if="stats.length" class="cy-profile__stats">
      <div v-for="stat in stats" :key="stat.label">
        <dt>{{ stat.label }}</dt>
        <dd>{{ stat.value }}</dd>
      </div>
    </dl>
  </article>
</template>
