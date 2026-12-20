<script lang="ts">
  import type { Snippet } from 'svelte';
  import './circuit-pattern.css';

  let { children }: { children?: Snippet } = $props();
</script>

<div class="cy-circuit">
  <span class="cy-circuit__pulse" aria-hidden="true"></span>
  <div class="cy-circuit__content">{@render children?.()}</div>
</div>
