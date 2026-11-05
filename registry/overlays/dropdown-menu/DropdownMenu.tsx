'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import './dropdown-menu.css';

export interface MenuAction {
  label: string;
  onSelect: () => void;
  shortcut?: string;
  danger?: boolean;
}

/** An action, or 'separator' for a divider. */
export type MenuEntry = MenuAction | 'separator';

interface Props {
  label: string;
  items: MenuEntry[];
}

export function DropdownMenu({ label, items }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  /** Item to focus when the menu opens: 0 for the first, -1 for the last. */
  const focusOnOpen = useRef(0);
  const menuId = useId();
  const triggerId = useId();

  const menuItems = () => [...(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];

  useEffect(() => {
    if (!open) return;
    const els = [...(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];
    els.at(focusOnOpen.current)?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openAt = (index: number) => {
    focusOnOpen.current = index;
    setOpen(true);
  };

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) trigger.current?.focus();
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openAt(event.key === 'ArrowDown' ? 0 : -1);
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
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
  };

  return (
    <div className='cy-menu' ref={root}>
      <button
        ref={trigger}
        id={triggerId}
        type='button'
        className='cy-menu__trigger'
        aria-haspopup='menu'
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? close() : openAt(0))}
        onKeyDown={onTriggerKeyDown}
      >
        {label} <span className='cy-menu__caret' aria-hidden='true'>▾</span>
      </button>
      <ul id={menuId} role='menu' aria-labelledby={triggerId} className='cy-menu__list' hidden={!open} onKeyDown={onMenuKeyDown}>
        {items.map((item, index) =>
          item === 'separator' ? (
            <li key={index} role='separator' className='cy-menu__separator' />
          ) : (
            <li key={index} role='none'>
              <button
                type='button'
                role='menuitem'
                tabIndex={-1}
                className={`cy-menu__item ${item.danger ? 'cy-menu__item--danger' : ''}`.trim()}
                onClick={() => {
                  close();
                  item.onSelect();
                }}
              >
                {item.label}
                {item.shortcut && <kbd>{item.shortcut}</kbd>}
              </button>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
