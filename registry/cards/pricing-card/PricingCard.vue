<script setup lang="ts">
import './pricing-card.css';

const { tier, price, period, description, features, cta, featured = false, badge } = defineProps<{
  tier: string;
  /** Pre-formatted, e.g. "€19". */
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  /** Highlights the card in yellow. */
  featured?: boolean;
  badge?: string;
}>();
</script>

<template>
  <article :class="['cy-pricing', { 'cy-pricing--featured': featured }]">
    <span v-if="badge" class="cy-pricing__badge">{{ badge }}</span>
    <h3 class="cy-pricing__tier">{{ tier }}</h3>
    <p class="cy-pricing__price">
      <span class="cy-pricing__amount">{{ price }}</span>
      <span v-if="period" class="cy-pricing__period">{{ period }}</span>
    </p>
    <p class="cy-pricing__desc">{{ description }}</p>
    <ul class="cy-pricing__features">
      <li v-for="feature in features" :key="feature">{{ feature }}</li>
    </ul>
    <a class="cy-pricing__cta" :href="cta.href">{{ cta.label }}</a>
  </article>
</template>
