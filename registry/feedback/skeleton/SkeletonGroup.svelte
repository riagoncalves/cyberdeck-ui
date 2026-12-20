<script lang="ts">
  import type { Snippet } from 'svelte';
  import './skeleton.css';

  interface Props {
    /** Announced to screen readers while loading. */
    label: string;
    children: Snippet;
  }

  let { label, children }: Props = $props();
</script>

<div class="cy-skeleton-group" role="status" aria-label={label}>{@render children()}</div>
