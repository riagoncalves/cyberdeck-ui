<script lang="ts">
  import type { Snippet } from 'svelte';
  import './cyber-grid.css';

  let { children }: { children?: Snippet } = $props();
</script>

<section class="cy-grid-scene">
  <div class="cy-grid-scene__glow" aria-hidden="true"></div>
  <div class="cy-grid-scene__horizon" aria-hidden="true"></div>
  <div class="cy-grid-scene__floor" aria-hidden="true"></div>
  <div class="cy-grid-scene__content">{@render children?.()}</div>
</section>
