<script lang="ts" module>
  export interface TimelineEntry {
    period: string;
    title: string;
    org?: string;
    meta?: string;
    description?: string;
  }
</script>

<script lang="ts">
  import './timeline.css';

  interface Props {
    /** Newest first; the first entry is highlighted as current. */
    items: TimelineEntry[];
    highlightFirst?: boolean;
  }

  let { items, highlightFirst = true }: Props = $props();
</script>

<ol class="cy-timeline">
  {#each items as item, i (`${item.title}-${item.period}`)}
    <li class={['cy-timeline__item', highlightFirst && i === 0 && 'cy-timeline__item--current']}>
      <span class="cy-timeline__marker" aria-hidden="true"></span>
      <div>
        <span class="cy-timeline__period">{item.period}</span>
        <h3 class="cy-timeline__title">{item.title} {#if item.org}<span>@ {item.org}</span>{/if}</h3>
        {#if item.meta}<p class="cy-timeline__meta">{item.meta}</p>{/if}
        {#if item.description}<p class="cy-timeline__body">{item.description}</p>{/if}
      </div>
    </li>
  {/each}
</ol>
