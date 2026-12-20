<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import './checkbox.css';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'children'> {
    children: Snippet;
  }

  let { children, class: className = '', checked = $bindable(false), ...rest }: Props = $props();
</script>

<label class={['cy-check', className]}>
  <input class="cy-check__input" type="checkbox" bind:checked {...rest} />
  <span class="cy-check__box" aria-hidden="true"></span>
  {@render children()}
</label>
