<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import './glitch-button.css';

  interface Props extends Omit<HTMLButtonAttributes, 'children'> {
    /** The label: the glitch layers repeat it via data-text. */
    text: string;
  }

  let { text, class: className = '', type = 'button', ...rest }: Props = $props();
</script>

<button {type} data-text={text} class={['cy-btn-glitch', className]} {...rest}>{text}</button>
