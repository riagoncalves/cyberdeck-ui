<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import './toggle-switch.css';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'role'> {
    label: string;
  }

  let { label, class: className = '', checked = $bindable(false), ...rest }: Props = $props();
</script>

<label class={['cy-toggle', className]}>
  <input class="cy-toggle__input" type="checkbox" role="switch" bind:checked {...rest} />
  <span class="cy-toggle__track" aria-hidden="true"><span class="cy-toggle__thumb"></span></span>
  <span class="cy-toggle__label">{label}</span>
</label>
