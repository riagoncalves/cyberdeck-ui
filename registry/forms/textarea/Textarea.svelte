<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import './textarea.css';

  interface Props extends HTMLTextareaAttributes {
    id: string;
    label: string;
  }

  let { id, label, class: className = '', rows = 4, value = $bindable(), ...rest }: Props = $props();
</script>

<div class="cy-field">
  <label class="cy-label" for={id}>{label}</label>
  <textarea {id} {rows} class={['cy-textarea', className]} bind:value {...rest}></textarea>
</div>
