import type { CSSProperties } from 'react';
import './radial-gauge.css';

type GaugeStyle = CSSProperties & { '--cy-gauge': number };

interface Props {
  label: string;
  value: number;
  max?: number;
  /** Shown after the value. Pass an empty string for none. */
  unit?: string;
  tone?: 'cyan' | 'pink' | 'yellow' | 'green';
}

export function RadialGauge({ label, value, max = 100, unit = '%', tone = 'cyan' }: Props) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  const style: GaugeStyle = { '--cy-gauge': percent };

  return (
    <div
      className={`cy-gauge ${tone === 'cyan' ? '' : `cy-gauge--${tone}`}`.trim()}
      role='meter'
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      style={style}
    >
      <svg viewBox='0 0 120 120' aria-hidden='true'>
        <circle className='cy-gauge__ticks' cx='60' cy='60' r='56' />
        <circle className='cy-gauge__track' cx='60' cy='60' r='46' />
        <circle className='cy-gauge__value' cx='60' cy='60' r='46' />
      </svg>
      <div className='cy-gauge__readout' aria-hidden='true'>
        <strong>
          {value}
          {unit && <small>{unit}</small>}
        </strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
