<script setup lang="ts">
import './navbar.css';

export interface NavLink {
  label: string;
  href: string;
  current?: boolean;
}

const { brand, brandAccent, brandHref = '/', links } = defineProps<{
  brand: string;
  /** Shown after the brand, highlighted in pink. */
  brandAccent?: string;
  brandHref?: string;
  links: NavLink[];
}>();

defineSlots<{
  /** Right-hand slot, e.g. a language switcher. */
  actions?: () => unknown;
}>();
</script>

<template>
  <header class="cy-navbar">
    <a class="cy-navbar__brand" :href="brandHref">{{ brand }}<span v-if="brandAccent">{{ brandAccent }}</span></a>
    <nav aria-label="Main">
      <ul class="cy-navbar__links">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" :aria-current="link.current ? 'page' : undefined">{{ link.label }}</a>
        </li>
      </ul>
    </nav>
    <div v-if="$slots.actions" class="cy-navbar__lang"><slot name="actions" /></div>
  </header>
</template>
