<script lang="ts">
  import './pagination.css';

  interface Props {
    page: number;
    totalPages: number;
    hrefFor: (page: number) => string;
    /** Pages shown either side of the current one. */
    siblings?: number;
  }

  let { page, totalPages, hrefFor, siblings = 1 }: Props = $props();

  // 1 … 4 5 [6] 7 8 … 20
  const items = $derived.by(() => {
    const pages = new Set([1, totalPages]);
    for (let p = page - siblings; p <= page + siblings; p++) {
      if (p >= 1 && p <= totalPages) pages.add(p);
    }

    const sorted = [...pages].sort((a, b) => a - b);
    return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
  });
</script>

<nav class="cy-pagination" aria-label="Pagination">
  {#if page > 1}
    <a class="cy-pagination__item" href={hrefFor(page - 1)} aria-label="Previous page">&lsaquo;</a>
  {/if}
  {#each items as item, i (item === 'gap' ? `gap-${i}` : item)}
    {#if item === 'gap'}
      <span class="cy-pagination__gap" aria-hidden="true">&hellip;</span>
    {:else}
      <a class="cy-pagination__item" href={hrefFor(item)} aria-current={item === page ? 'page' : undefined}>{item}</a>
    {/if}
  {/each}
  {#if page < totalPages}
    <a class="cy-pagination__item" href={hrefFor(page + 1)} aria-label="Next page">&rsaquo;</a>
  {/if}
</nav>
