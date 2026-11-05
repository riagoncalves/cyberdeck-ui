'use client';

import { useId } from 'react';
import type { CSSProperties } from 'react';
import './progress-bar.css';

type ProgressStyle = CSSProperties & { '--cy-progress': number };

interface Props {
  label: string;
  /** Omit for an indeterminate (unknown duration) bar. */
  value?: number;
  max?: number;
}

export function ProgressBar({ label, value, max = 100 }: Props) {
  const labelId = useId();
  const indeterminate = value === undefined;
  const percent = indeterminate ? 0 : Math.round(Math.min(100, Math.max(0, (value / max) * 100)));
  const style: ProgressStyle = { '--cy-progress': percent };

  return (
    <div className='cy-progress'>
      <div className='cy-progress__head'>
        <span id={labelId}>{label}</span>
        {!indeterminate && <span>{percent}%</span>}
      </div>
      <div
        className={`cy-progress__track ${indeterminate ? 'cy-progress__track--indeterminate' : ''}`.trim()}
        role='progressbar'
        aria-labelledby={labelId}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : max}
        aria-valuenow={indeterminate ? undefined : value}
        style={style}
      >
        <span />
      </div>
    </div>
  );
}
