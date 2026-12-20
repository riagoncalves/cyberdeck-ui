<script lang="ts">
  import './chip-list.css';

  interface Props {
    items: string[];
    tone?: 'cyan' | 'pink';
  }

  let { items, tone = 'cyan' }: Props = $props();
</script>

{#if items.length > 0}
  <ul class={['cy-chips', tone === 'pink' && 'cy-chips--pink']}>
    {#each items as item (item)}<li>{item}</li>{/each}
  </ul>
{/if}
