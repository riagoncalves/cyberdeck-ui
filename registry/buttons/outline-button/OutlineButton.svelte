<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import './outline-button.css';

  interface Props extends HTMLButtonAttributes {
    tone?: 'cyan' | 'pink';
  }

  let { tone = 'cyan', children, class: className = '', type = 'button', ...rest }: Props = $props();
</script>

<button {type} class={['cy-btn-outline', tone === 'pink' && 'cy-btn-outline--pink', className]} {...rest}>
  {@render children?.()}
</button>
