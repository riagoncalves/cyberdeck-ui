<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import './bracket-button.css';

  let { children, class: className = '', type = 'button', ...rest }: HTMLButtonAttributes = $props();
</script>

<button {type} class={['cy-btn-bracket', className]} {...rest}>{@render children?.()}</button>
