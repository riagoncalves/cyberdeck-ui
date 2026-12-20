<script lang="ts" module>
  export interface MenuAction {
    label: string;
    onSelect: () => void;
    shortcut?: string;
    danger?: boolean;
  }

  /** An action, or 'separator' for a divider. */
  export type MenuEntry = MenuAction | 'separator';
</script>

<script lang="ts">
  import './dropdown-menu.css';

  interface Props {
    label: string;
    items: MenuEntry[];
  }

  let { label, items }: Props = $props();

  let open = $state(false);
  let root: HTMLDivElement;
  let trigger: HTMLButtonElement;
  /** Item to focus when the menu opens: 0 for the first, -1 for the last. */
  let focusOnOpen = 0;
  const menuId = $props.id();
  const triggerId = `${menuId}-trigger`;

  const menuItems = () => [...root.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];

  $effect(() => {
    if (!open) return;
    menuItems().at(focusOnOpen)?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!root.contains(event.target as Node)) open = false;
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  });

  function openAt(index: number) {
    focusOnOpen = index;
    open = true;
  }

  function close(returnFocus = true) {
    open = false;
    if (returnFocus) trigger.focus();
  }

  function onTriggerKeyDown(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openAt(event.key === 'ArrowDown' ? 0 : -1);
  }

  function onMenuKeyDown(event: KeyboardEvent) {
    const els = menuItems();
    const current = els.indexOf(document.activeElement as HTMLButtonElement);
    const moves: Record<string, number> = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: els.length - 1 };
    const target = moves[event.key];

    if (target !== undefined) {
      event.preventDefault();
      els[(target + els.length) % els.length]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      close(false);
    }
  }
</script>

<div class="cy-menu" bind:this={root}>
  <button
    bind:this={trigger}
    id={triggerId}
    type="button"
    class="cy-menu__trigger"
    aria-haspopup="menu"
    aria-expanded={open}
    aria-controls={menuId}
    onclick={() => (open ? close() : openAt(0))}
    onkeydown={onTriggerKeyDown}
  >
    {label} <span class="cy-menu__caret" aria-hidden="true">▾</span>
  </button>
  <ul id={menuId} role="menu" aria-labelledby={triggerId} class="cy-menu__list" hidden={!open} onkeydown={onMenuKeyDown}>
    {#each items as item, index (index)}
      {#if item === 'separator'}
        <li role="separator" class="cy-menu__separator"></li>
      {:else}
        <li role="none">
          <button
            type="button"
            role="menuitem"
            tabindex="-1"
            class={['cy-menu__item', item.danger && 'cy-menu__item--danger']}
            onclick={() => {
              close();
              item.onSelect();
            }}
          >
            {item.label}
            {#if item.shortcut}<kbd>{item.shortcut}</kbd>{/if}
          </button>
        </li>
      {/if}
    {/each}
  </ul>
</div>
