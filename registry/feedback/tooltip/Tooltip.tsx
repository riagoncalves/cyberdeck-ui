'use client';

import { useId } from 'react';
import './tooltip.css';

interface Props {
  /** The trigger's text. */
  label: string;
  /** What the tooltip says. */
  content: string;
}

export function Tooltip({ label, content }: Props) {
  const id = useId();

  return (
    <span className='cy-tooltip'>
      <button type='button' className='cy-tooltip__trigger' aria-describedby={id}>{label}</button>
      <span className='cy-tooltip__bubble' role='tooltip' id={id}>{content}</span>
    </span>
  );
}
