<script lang="ts">
  import type { Snippet } from 'svelte';
  import './hud-card.css';

  interface Props {
    title: string;
    children: Snippet;
    /** Shown top-left as "[ 01 ]". */
    index?: number;
    tags?: string[];
    href?: string;
    linkLabel?: string;
  }

  let { title, children, index, tags = [], href, linkLabel = 'Open' }: Props = $props();
</script>

<article class="cy-hud-card">
  <header class="cy-hud-card__header">
    <span class="cy-hud-card__index">{index !== undefined ? `[ ${String(index).padStart(2, '0')} ]` : ''}</span>
    {#if href}
      <a class="cy-hud-card__link" {href} aria-label={linkLabel}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6" /><path d="M10 14 21 3" />
        </svg>
      </a>
    {/if}
  </header>
  <h3 class="cy-hud-card__title">{title}</h3>
  <p class="cy-hud-card__body">{@render children()}</p>
  {#if tags.length > 0}
    <ul class="cy-hud-card__tags">
      {#each tags as tag (tag)}<li>{tag}</li>{/each}
    </ul>
  {/if}
</article>
