<script lang="ts" module>
  import type { Snippet } from 'svelte';

  export interface Tab {
    id: string;
    label: string;
    /** Plain text, or a snippet for rich content. */
    content: string | Snippet;
  }
</script>

<script lang="ts">
  import './tabs.css';

  interface Props {
    /** Accessible name for the tab list. */
    label: string;
    tabs: Tab[];
    defaultTab?: string;
  }

  let { label, tabs, defaultTab }: Props = $props();

  const baseId = $props.id();
  // Starts on defaultTab (or the first tab); later changes to the prop don't move the selection.
  let selected = $state<string | undefined>(undefined);
  const current = $derived(selected ?? defaultTab ?? tabs[0]?.id);
  const buttons: HTMLButtonElement[] = [];

  function select(index: number) {
    const next = (index + tabs.length) % tabs.length;
    selected = tabs[next].id;
    buttons[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent, index: number) {
    const moves: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key]);
  }
</script>

<div class="cy-tabs">
  <div class="cy-tabs__list" role="tablist" aria-label={label}>
    {#each tabs as tab, i (tab.id)}
      <button
        bind:this={buttons[i]}
        class="cy-tabs__tab"
        role="tab"
        id="{baseId}-tab-{tab.id}"
        aria-controls="{baseId}-panel-{tab.id}"
        aria-selected={current === tab.id}
        tabindex={current === tab.id ? 0 : -1}
        onclick={() => select(i)}
        onkeydown={(event) => onKeyDown(event, i)}
      >
        {tab.label}
      </button>
    {/each}
  </div>
  {#each tabs as tab (tab.id)}
    <div
      class="cy-tabs__panel"
      role="tabpanel"
      id="{baseId}-panel-{tab.id}"
      aria-labelledby="{baseId}-tab-{tab.id}"
      hidden={current !== tab.id}
    >
      {#if typeof tab.content === 'string'}{tab.content}{:else}{@render tab.content()}{/if}
    </div>
  {/each}
</div>
