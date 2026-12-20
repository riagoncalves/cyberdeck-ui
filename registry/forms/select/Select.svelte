<script lang="ts">
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import './select.css';

  interface Props extends HTMLSelectAttributes {
    id: string;
    label: string;
    options: { value: string; label: string }[];
  }

  let { id, label, options, value = $bindable(), ...rest }: Props = $props();
</script>

<div class="cy-field">
  <label class="cy-label" for={id}>{label}</label>
  <div class="cy-select">
    <select {id} bind:value {...rest}>
      {#each options as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
  </div>
</div>
