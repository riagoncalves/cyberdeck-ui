<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import './search-input.css';

  interface Props extends Omit<HTMLInputAttributes, 'type'> {
    /** Accessible label, also used as the placeholder by default. */
    label: string;
    /** Key that focuses the input from anywhere on the page. Pass null to turn it off. */
    shortcut?: string | null;
  }

  const uid = $props.id();
  let {
    label,
    shortcut = '/',
    id = uid,
    placeholder = label,
    value = $bindable(),
    onkeydown,
    ...rest
  }: Props = $props();

  let input: HTMLInputElement | undefined = $state();

  function onShortcut(event: KeyboardEvent) {
    const target = event.target;
    const typing =
      target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (!shortcut || event.key !== shortcut || typing || event.metaKey || event.ctrlKey || event.altKey) return;

    event.preventDefault();
    input?.focus();
  }
</script>

<svelte:document onkeydown={onShortcut} />

<div class="cy-search" role="search">
  <label class="cy-search__label" for={id}>{label}</label>
  <div class="cy-search__field">
    <svg class="cy-search__icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
    <input
      bind:this={input}
      {id}
      class="cy-search__input"
      type="search"
      {placeholder}
      autocomplete="off"
      bind:value
      onkeydown={(event) => {
        if (event.key === 'Escape') event.currentTarget.blur();
        onkeydown?.(event);
      }}
      {...rest}
    />
    {#if shortcut}<kbd class="cy-search__kbd" aria-hidden="true">{shortcut}</kbd>{/if}
  </div>
</div>
