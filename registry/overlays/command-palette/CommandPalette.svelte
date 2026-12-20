<script lang="ts" module>
  export interface Command {
    id: string;
    label: string;
    /** Shown on the right, e.g. "Navigation". */
    group?: string;
    run: () => void;
  }
</script>

<script lang="ts">
  import './command-palette.css';

  interface Props {
    /** bind:open. Ctrl/Cmd + K toggles it too. */
    open: boolean;
    commands: Command[];
    placeholder?: string;
  }

  let { open = $bindable(), commands, placeholder = 'Type a command…' }: Props = $props();

  let dialog: HTMLDialogElement;
  const listId = $props.id();
  let query = $state('');
  let active = $state(0);

  const results = $derived.by(() => {
    const needle = query.trim().toLowerCase();
    return commands.filter((command) => command.label.toLowerCase().includes(needle));
  });
  const activeIndex = $derived(Math.min(active, results.length - 1));
  const optionId = (index: number) => `${listId}-option-${index}`;

  $effect(() => {
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });

  $effect(() => {
    if (open && activeIndex >= 0) dialog.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  });

  function onShortcut(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    open = !open;
  }

  function run(command: Command) {
    open = false;
    command.run();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      active = (activeIndex + step + results.length) % results.length;
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) run(command);
    }
  }
</script>

<svelte:document onkeydown={onShortcut} />

<dialog
  bind:this={dialog}
  class="cy-cmdk"
  aria-label="Command palette"
  onclose={() => {
    query = '';
    active = 0;
    open = false;
  }}
  onclick={(event) => {
    if (event.target === event.currentTarget) open = false;
  }}
>
  <div class="cy-cmdk__search">
    <span class="cy-cmdk__prompt" aria-hidden="true">&gt;</span>
    <input
      class="cy-cmdk__input"
      type="text"
      role="combobox"
      aria-expanded="true"
      aria-controls={listId}
      aria-autocomplete="list"
      aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
      aria-label="Type a command"
      {placeholder}
      autocomplete="off"
      spellcheck="false"
      bind:value={query}
      oninput={() => (active = 0)}
      onkeydown={onKeyDown}
    />
  </div>
  <ul id={listId} class="cy-cmdk__list" role="listbox" aria-label="Commands">
    {#each results as command, index (command.id)}
      <!-- Keyboard users pick options from the input (arrows + Enter), as in any combobox. -->
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <li
        id={optionId(index)}
        class="cy-cmdk__item"
        role="option"
        aria-selected={index === activeIndex}
        onclick={() => run(command)}
        onmousemove={() => (active = index)}
      >
        <span>{command.label}</span>
        {#if command.group}<small>{command.group}</small>{/if}
      </li>
    {/each}
  </ul>
  {#if results.length === 0}<p class="cy-cmdk__empty">No matching commands</p>{/if}
  <footer class="cy-cmdk__footer" aria-hidden="true">
    <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
    <span><kbd>Enter</kbd> Run</span>
    <span><kbd>Esc</kbd> Close</span>
  </footer>
</dialog>
