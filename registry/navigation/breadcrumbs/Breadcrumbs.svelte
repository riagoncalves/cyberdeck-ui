<script lang="ts" module>
  export interface Crumb {
    label: string;
    /** Omit for the current page. */
    href?: string;
  }
</script>

<script lang="ts">
  import './breadcrumbs.css';

  let { items }: { items: Crumb[] } = $props();
</script>

<nav class="cy-breadcrumbs" aria-label="Breadcrumb">
  <ol>
    {#each items as item (item.label)}
      <li>
        {#if item.href}<a href={item.href}>{item.label}</a>{:else}<span aria-current="page">{item.label}</span>{/if}
      </li>
    {/each}
  </ol>
</nav>
