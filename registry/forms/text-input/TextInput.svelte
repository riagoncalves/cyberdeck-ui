<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import './text-input.css';

  interface Props extends HTMLInputAttributes {
    id: string;
    label: string;
    /** Shown under the field and announced to screen readers. */
    error?: string;
  }

  let { id, label, error, class: className = '', type = 'text', value = $bindable(), ...rest }: Props = $props();
</script>

<div class="cy-field">
  <label class="cy-label" for={id}>{label}</label>
  <input
    {id}
    {type}
    class={['cy-input', className]}
    aria-invalid={error ? true : undefined}
    aria-describedby={error ? `${id}-error` : undefined}
    bind:value
    {...rest}
  />
  {#if error}<p class="cy-field__error" id="{id}-error">{error}</p>{/if}
</div>
