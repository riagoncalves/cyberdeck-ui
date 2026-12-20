<script lang="ts">
  import type { Snippet } from 'svelte';
  import './status-badge.css';

  interface Props {
    status: 'online' | 'away' | 'offline' | 'alert';
    /** Defaults to the status name. */
    children?: Snippet;
  }

  let { status, children }: Props = $props();
</script>

<span class="cy-status cy-status--{status}">{#if children}{@render children()}{:else}{status}{/if}</span>
