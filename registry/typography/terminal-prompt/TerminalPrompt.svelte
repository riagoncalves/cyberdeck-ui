<script lang="ts">
  import type { Snippet } from 'svelte';
  import './terminal-prompt.css';

  let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<p class={['cy-prompt', className]}>{@render children()}</p>
