<script lang="ts">
  import type { Snippet } from 'svelte';
  import './drawer.css';

  interface Props {
    /** bind:open. Escape, the close button and a backdrop click set it to false. */
    open: boolean;
    title: string;
    side?: 'right' | 'left';
    children: Snippet;
    /** Pinned to the bottom of the drawer. */
    footer?: Snippet;
  }

  let { open = $bindable(), title, side = 'right', children, footer }: Props = $props();

  const titleId = $props.id();
  let dialog: HTMLDialogElement;

  $effect(() => {
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  class={['cy-drawer', side === 'left' && 'cy-drawer--left']}
  aria-labelledby={titleId}
  onclose={() => (open = false)}
  onclick={(event) => {
    if (event.target === event.currentTarget) open = false;
  }}
>
  <div class="cy-drawer__inner">
    <header class="cy-drawer__header">
      <h2 id={titleId}>{title}</h2>
      <button type="button" class="cy-drawer__close" aria-label="Close" onclick={() => (open = false)}>✕</button>
    </header>
    <div class="cy-drawer__body">{@render children()}</div>
    {#if footer}<footer class="cy-drawer__footer">{@render footer()}</footer>{/if}
  </div>
</dialog>
