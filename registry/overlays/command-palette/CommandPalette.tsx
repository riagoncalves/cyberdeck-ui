'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import './command-palette.css';

export interface Command {
  id: string;
  label: string;
  /** Shown on the right, e.g. "Navigation". */
  group?: string;
  run: () => void;
}

interface Props {
  open: boolean;
  /** Also called by the Ctrl/Cmd + K shortcut. */
  onOpenChange: (open: boolean) => void;
  commands: Command[];
  placeholder?: string;
}

export function CommandPalette({ open, onOpenChange, commands, placeholder = 'Type a command…' }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const needle = query.trim().toLowerCase();
  const results = commands.filter((command) => command.label.toLowerCase().includes(needle));
  const activeIndex = Math.min(active, results.length - 1);
  const optionId = (index: number) => `${listId}-option-${index}`;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    const onShortcut = (event: globalThis.KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      onOpenChange(!open);
    };
    document.addEventListener('keydown', onShortcut);
    return () => document.removeEventListener('keydown', onShortcut);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const run = (command: Command) => {
    onOpenChange(false);
    command.run();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((activeIndex + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) run(command);
    }
  };

  return (
    <dialog
      ref={dialog}
      className='cy-cmdk'
      aria-label='Command palette'
      onClose={() => {
        setQuery('');
        setActive(0);
        onOpenChange(false);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className='cy-cmdk__search'>
        <span className='cy-cmdk__prompt' aria-hidden='true'>&gt;</span>
        <input
          className='cy-cmdk__input'
          type='text'
          role='combobox'
          aria-expanded='true'
          aria-controls={listId}
          aria-autocomplete='list'
          aria-activedescendant={activeIndex >= 0 ? optionId(activeIndex) : undefined}
          aria-label='Type a command'
          placeholder={placeholder}
          autoComplete='off'
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      <ul id={listId} className='cy-cmdk__list' role='listbox' aria-label='Commands'>
        {results.map((command, index) => (
          <li
            key={command.id}
            id={optionId(index)}
            className='cy-cmdk__item'
            role='option'
            aria-selected={index === activeIndex}
            onClick={() => run(command)}
            onMouseMove={() => setActive(index)}
          >
            <span>{command.label}</span>
            {command.group && <small>{command.group}</small>}
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className='cy-cmdk__empty'>No matching commands</p>}
      <footer className='cy-cmdk__footer' aria-hidden='true'>
        <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span><kbd>Enter</kbd> Run</span>
        <span><kbd>Esc</kbd> Close</span>
      </footer>
    </dialog>
  );
}
