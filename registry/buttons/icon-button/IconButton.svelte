<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import './icon-button.css';

  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    /** Accessible name; icon-only buttons have no visible text. */
    label: string;
    /** The icon, e.g. an inline SVG with aria-hidden="true". */
    children: Snippet;
  }

  let { label, children, class: className = '', type = 'button', ...rest }: Props = $props();
</script>

<button {type} aria-label={label} title={label} class={['cy-icon-btn', className]} {...rest}>
  {@render children()}
</button>
