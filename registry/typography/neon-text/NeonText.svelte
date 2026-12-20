<script lang="ts">
  import type { Snippet } from 'svelte';
  import './neon-text.css';

  interface Props {
    children: Snippet;
    tone?: 'cyan' | 'pink' | 'yellow' | 'green';
    flicker?: boolean;
    as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
    class?: string;
  }

  let { children, tone = 'cyan', flicker = false, as = 'p', class: className = '' }: Props = $props();
</script>

<svelte:element
  this={as}
  class={['cy-neon', tone !== 'cyan' && `cy-neon--${tone}`, flicker && 'cy-neon--flicker', className]}
>
  {@render children()}
</svelte:element>
