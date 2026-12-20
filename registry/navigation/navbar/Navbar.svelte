<script lang="ts" module>
  export interface NavLink {
    label: string;
    href: string;
    current?: boolean;
  }
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import './navbar.css';

  interface Props {
    brand: string;
    /** Shown after the brand, highlighted in pink. */
    brandAccent?: string;
    brandHref?: string;
    links: NavLink[];
    /** Right-hand slot, e.g. a language switcher. */
    actions?: Snippet;
  }

  let { brand, brandAccent, brandHref = '/', links, actions }: Props = $props();
</script>

<header class="cy-navbar">
  <a class="cy-navbar__brand" href={brandHref}>{brand}{#if brandAccent}<span>{brandAccent}</span>{/if}</a>
  <nav aria-label="Main">
    <ul class="cy-navbar__links">
      {#each links as link (link.href)}
        <li><a href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</a></li>
      {/each}
    </ul>
  </nav>
  {#if actions}<div class="cy-navbar__lang">{@render actions()}</div>{/if}
</header>
