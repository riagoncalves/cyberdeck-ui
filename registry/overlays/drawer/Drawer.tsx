'use client';

import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import './drawer.css';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'right' | 'left';
  children: ReactNode;
  /** Pinned to the bottom of the drawer. */
  footer?: ReactNode;
}

export function Drawer({ open, onClose, title, side = 'right', children, footer }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={`cy-drawer ${side === 'left' ? 'cy-drawer--left' : ''}`.trim()}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className='cy-drawer__inner'>
        <header className='cy-drawer__header'>
          <h2 id={titleId}>{title}</h2>
          <button type='button' className='cy-drawer__close' aria-label='Close' onClick={onClose}>✕</button>
        </header>
        <div className='cy-drawer__body'>{children}</div>
        {footer && <footer className='cy-drawer__footer'>{footer}</footer>}
      </div>
    </dialog>
  );
}
