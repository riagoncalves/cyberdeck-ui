<script lang="ts">
  import './glitch-text.css';

  interface Props {
    text: string;
    as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
    /** Glitch only on hover instead of every few seconds. */
    hoverOnly?: boolean;
    class?: string;
  }

  let { text, as = 'h1', hoverOnly = false, class: className = '' }: Props = $props();
</script>

<svelte:element this={as} data-text={text} class={['cy-glitch', hoverOnly && 'cy-glitch--hover', className]}>
  {text}
</svelte:element>
