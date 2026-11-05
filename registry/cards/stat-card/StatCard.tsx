import type { CSSProperties } from 'react';
import './stat-card.css';

type StatStyle = CSSProperties & { '--cy-stat': number };

interface Props {
  label: string;
  value: number;
  max?: number;
  unit?: string;
  /** Small caption under the meter, e.g. "▲ 4.2% since last boot". */
  delta?: string;
}

export function StatCard({ label, value, max = 100, unit, delta }: Props) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  const style: StatStyle = { '--cy-stat': percent };

  return (
    <div className='cy-stat' style={style}>
      <span className='cy-stat__label'>{label}</span>
      <span className='cy-stat__value'>
        {value}
        {unit && <small>{unit}</small>}
      </span>
      <div className='cy-stat__meter' role='meter' aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
        <span />
      </div>
      {delta && <span className='cy-stat__delta'>{delta}</span>}
    </div>
  );
}
