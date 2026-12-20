<script lang="ts">
  import './progress-bar.css';

  interface Props {
    label: string;
    /** Omit for an indeterminate (unknown duration) bar. */
    value?: number;
    max?: number;
  }

  let { label, value, max = 100 }: Props = $props();

  const labelId = $props.id();
  const indeterminate = $derived(value === undefined);
  const percent = $derived(value === undefined ? 0 : Math.round(Math.min(100, Math.max(0, (value / max) * 100))));
</script>

<div class="cy-progress">
  <div class="cy-progress__head">
    <span id={labelId}>{label}</span>
    {#if !indeterminate}<span>{percent}%</span>{/if}
  </div>
  <div
    class={['cy-progress__track', indeterminate && 'cy-progress__track--indeterminate']}
    role="progressbar"
    aria-labelledby={labelId}
    aria-valuemin={indeterminate ? undefined : 0}
    aria-valuemax={indeterminate ? undefined : max}
    aria-valuenow={value}
    style:--cy-progress={percent}
  >
    <span></span>
  </div>
</div>
