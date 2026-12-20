<script lang="ts">
  import './stat-card.css';

  interface Props {
    label: string;
    value: number;
    max?: number;
    unit?: string;
    /** Small caption under the meter, e.g. "▲ 4.2% since last boot". */
    delta?: string;
  }

  let { label, value, max = 100, unit, delta }: Props = $props();

  const percent = $derived(Math.min(100, Math.max(0, (value / max) * 100)));
</script>

<div class="cy-stat" style:--cy-stat={percent}>
  <span class="cy-stat__label">{label}</span>
  <span class="cy-stat__value">{value}{#if unit}<small>{unit}</small>{/if}</span>
  <div class="cy-stat__meter" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <span></span>
  </div>
  {#if delta}<span class="cy-stat__delta">{delta}</span>{/if}
</div>
