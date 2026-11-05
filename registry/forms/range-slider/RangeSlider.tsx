'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import './range-slider.css';

type RangeStyle = CSSProperties & { '--cy-fill': string };

interface Props {
  id: string;
  label: string;
  min?: number;
  max?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export function RangeSlider({ id, label, min = 0, max = 100, defaultValue = min, onChange }: Props) {
  const [value, setValue] = useState(defaultValue);
  const style: RangeStyle = { '--cy-fill': `${((value - min) / (max - min)) * 100}%` };

  return (
    <div className='cy-range' style={style}>
      <div className='cy-range__head'>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{value}</output>
      </div>
      <input
        id={id}
        className='cy-range__input'
        type='range'
        min={min}
        max={max}
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          setValue(next);
          onChange?.(next);
        }}
      />
    </div>
  );
}
