<script lang="ts">
  import './kbd.css';

  interface Props {
    /** One key, or several for a combination like ['Ctrl', 'K']. */
    keys: string | string[];
  }

  let { keys }: Props = $props();
</script>

{#if typeof keys === 'string'}
  <kbd class="cy-kbd">{keys}</kbd>
{:else}
  <kbd class="cy-kbd-combo">{#each keys as key, index (key)}{#if index > 0}+{/if}<kbd class="cy-kbd">{key}</kbd>{/each}</kbd>
{/if}
