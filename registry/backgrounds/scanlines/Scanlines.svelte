<script lang="ts">
  import type { Snippet } from 'svelte';
  import './scanlines.css';

  interface Props {
    children?: Snippet;
    /** Cover the whole viewport instead of wrapping children. */
    screen?: boolean;
    class?: string;
  }

  let { children, screen = false, class: className = '' }: Props = $props();
</script>

{#if screen}
  <div class="cy-scanlines cy-scanlines--screen" aria-hidden="true"></div>
{:else}
  <div class={['cy-scanlines', className]}>{@render children?.()}</div>
{/if}
