<script lang="ts">
  import './ticker.css';

  interface Props {
    /** Use enough items to be wider than the ticker, or the loop shows a gap. */
    items: string[];
    label?: string;
    /** Seconds for one full loop. */
    duration?: number;
  }

  let { items, label = 'Live', duration = 30 }: Props = $props();
</script>

<div class="cy-ticker" style:--cy-ticker-duration="{duration}s">
  <span class="cy-ticker__label">{label}</span>
  <div class="cy-ticker__viewport">
    <ul class="cy-ticker__track">
      {#each items as item, index (index)}<li>{item}</li>{/each}
    </ul>
    <!-- A copy of the list makes the loop seamless; hidden from screen readers. -->
    <ul class="cy-ticker__track" aria-hidden="true">
      {#each items as item, index (index)}<li>{item}</li>{/each}
    </ul>
  </div>
</div>
