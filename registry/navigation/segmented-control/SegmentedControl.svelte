<script lang="ts">
  import './segmented-control.css';

  interface Props {
    /** Accessible name for the group. */
    label: string;
    name: string;
    options: { value: string; label: string }[];
    /** Bindable: bind:value. */
    value?: string;
  }

  let { label, name, options, value = $bindable() }: Props = $props();
</script>

<fieldset class="cy-segmented">
  <legend class="cy-sr-only">{label}</legend>
  {#each options as option (option.value)}
    <label>
      <input type="radio" {name} value={option.value} bind:group={value} />
      <span>{option.label}</span>
    </label>
  {/each}
</fieldset>
