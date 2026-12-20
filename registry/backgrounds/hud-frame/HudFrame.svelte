<script lang="ts">
  import type { Snippet } from 'svelte';
  import './hud-frame.css';

  interface Props {
    children: Snippet;
    /** Bracket colour: any CSS colour. Defaults to cyan. */
    accent?: string;
    class?: string;
  }

  let { children, accent, class: className = '' }: Props = $props();
</script>

<div class={['cy-hud-frame', className]} style:--cy-hud={accent}>{@render children()}</div>
