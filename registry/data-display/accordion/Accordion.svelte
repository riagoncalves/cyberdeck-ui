<script lang="ts" module>
  import type { Snippet } from 'svelte';

  export interface AccordionItem {
    title: string;
    /** Plain text, or a snippet for rich content. */
    content: string | Snippet;
  }
</script>

<script lang="ts">
  import './accordion.css';

  interface Props {
    items: AccordionItem[];
    /** Only one item open at a time, using native exclusive <details>. */
    exclusive?: boolean;
    /** Index of the item that starts open. */
    defaultOpen?: number;
  }

  let { items, exclusive = false, defaultOpen }: Props = $props();

  const name = $props.id();
</script>

<div class="cy-accordion">
  {#each items as item, index (item.title)}
    <details class="cy-accordion__item" name={exclusive ? name : undefined} open={index === defaultOpen}>
      <summary>{item.title}</summary>
      <div class="cy-accordion__panel">
        {#if typeof item.content === 'string'}{item.content}{:else}{@render item.content()}{/if}
      </div>
    </details>
  {/each}
</div>
