<script lang="ts" module>
  export interface RadioOption<T extends string> {
    value: T;
    label: string;
    description?: string;
    disabled?: boolean;
  }
</script>

<script lang="ts" generics="T extends string">
  import './radio-group.css';

  interface Props {
    legend: string;
    name: string;
    options: RadioOption<T>[];
    /** Bindable: bind:value. */
    value?: T;
  }

  let { legend, name, options, value = $bindable() }: Props = $props();
</script>

<fieldset class="cy-radio-group">
  <legend>{legend}</legend>
  {#each options as option (option.value)}
    <label class="cy-radio">
      <input class="cy-radio__input" type="radio" {name} value={option.value} disabled={option.disabled} bind:group={value} />
      <span class="cy-radio__mark" aria-hidden="true"></span>
      <span class="cy-radio__label">{option.label}{#if option.description}<small>{option.description}</small>{/if}</span>
    </label>
  {/each}
</fieldset>
