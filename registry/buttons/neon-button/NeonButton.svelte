<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import './neon-button.css';

  let { children, class: className = '', type = 'button', ...rest }: HTMLButtonAttributes = $props();
</script>

<button {type} class={['cy-btn-neon', className]} {...rest}>{@render children?.()}</button>
