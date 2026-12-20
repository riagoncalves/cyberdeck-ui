<script lang="ts">
  import type { Snippet } from 'svelte';
  import './modal.css';

  interface Props {
    /** bind:open. Escape, the close button and a backdrop click set it to false. */
    open: boolean;
    title: string;
    children: Snippet;
    /** Buttons for the footer. */
    actions?: Snippet;
  }

  let { open = $bindable(), title, children, actions }: Props = $props();

  const titleId = $props.id();
  let dialog: HTMLDialogElement;

  $effect(() => {
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  class="cy-modal"
  aria-labelledby={titleId}
  onclose={() => (open = false)}
  onclick={(event) => {
    if (event.target === event.currentTarget) open = false;
  }}
>
  <div class="cy-modal__inner">
    <header class="cy-modal__header">
      <h2 id={titleId}>{title}</h2>
      <button type="button" class="cy-modal__close" aria-label="Close" onclick={() => (open = false)}>✕</button>
    </header>
    <div class="cy-modal__body">{@render children()}</div>
    {#if actions}<footer class="cy-modal__actions">{@render actions()}</footer>{/if}
  </div>
</dialog>
