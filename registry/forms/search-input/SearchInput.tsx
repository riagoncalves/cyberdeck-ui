'use client';

import { useEffect, useId, useRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import './search-input.css';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Accessible label, also used as the placeholder by default. */
  label: string;
  /** Key that focuses the input from anywhere on the page. Pass null to turn it off. */
  shortcut?: string | null;
}

export function SearchInput({ label, shortcut = '/', id, placeholder = label, onKeyDown, ...props }: Props) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;

    const onShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if (event.key !== shortcut || typing || event.metaKey || event.ctrlKey || event.altKey) return;

      event.preventDefault();
      input.current?.focus();
    };

    document.addEventListener('keydown', onShortcut);
    return () => document.removeEventListener('keydown', onShortcut);
  }, [shortcut]);

  return (
    <div className='cy-search' role='search'>
      <label className='cy-search__label' htmlFor={inputId}>{label}</label>
      <div className='cy-search__field'>
        <svg className='cy-search__icon' viewBox='0 0 24 24' aria-hidden='true'>
          <circle cx='11' cy='11' r='7' />
          <path d='m20 20-4-4' />
        </svg>
        <input
          ref={input}
          id={inputId}
          className='cy-search__input'
          type='search'
          placeholder={placeholder}
          autoComplete='off'
          onKeyDown={(event) => {
            if (event.key === 'Escape') event.currentTarget.blur();
            onKeyDown?.(event);
          }}
          {...props}
        />
        {shortcut && <kbd className='cy-search__kbd' aria-hidden='true'>{shortcut}</kbd>}
      </div>
    </div>
  );
}
