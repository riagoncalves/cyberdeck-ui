<script lang="ts">
  import './range-slider.css';

  interface Props {
    id: string;
    label: string;
    min?: number;
    max?: number;
    /** Bindable: bind:value. */
    value?: number;
  }

  let { id, label, min = 0, max = 100, value = $bindable() }: Props = $props();

  const current = $derived(value ?? min);
  const fill = $derived(`${((current - min) / (max - min)) * 100}%`);
</script>

<div class="cy-range" style:--cy-fill={fill}>
  <div class="cy-range__head">
    <label for={id}>{label}</label>
    <output for={id}>{current}</output>
  </div>
  <input
    {id}
    class="cy-range__input"
    type="range"
    {min}
    {max}
    value={current}
    oninput={(event) => (value = Number(event.currentTarget.value))}
  />
</div>
