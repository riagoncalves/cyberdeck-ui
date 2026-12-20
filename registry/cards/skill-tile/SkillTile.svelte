<script lang="ts">
  import type { Snippet } from 'svelte';
  import './skill-tile.css';

  /** Render inside <ul class="cy-skill-grid">. */
  interface Props {
    label: string;
    /** Icon, e.g. an inline SVG with aria-hidden="true". */
    icon: Snippet;
    /** Any CSS colour; defaults to cyan. */
    accent?: string;
  }

  let { label, icon, accent }: Props = $props();
</script>

<li class="cy-skill-tile" style:--cy-hud={accent}>
  {@render icon()}
  <span>{label}</span>
</li>
