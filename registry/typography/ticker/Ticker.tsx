import type { CSSProperties, ReactNode } from 'react';
import './ticker.css';

type TickerStyle = CSSProperties & { '--cy-ticker-duration': string };

interface Props {
  /** Use enough items to be wider than the ticker, or the loop shows a gap. */
  items: ReactNode[];
  label?: string;
  /** Seconds for one full loop. */
  duration?: number;
}

export function Ticker({ items, label = 'Live', duration = 30 }: Props) {
  const style: TickerStyle = { '--cy-ticker-duration': `${duration}s` };
  // The second copy makes the loop seamless and is hidden from screen readers.
  const track = (copy: boolean) => (
    <ul className='cy-ticker__track' aria-hidden={copy || undefined}>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  );

  return (
    <div className='cy-ticker' style={style}>
      <span className='cy-ticker__label'>{label}</span>
      <div className='cy-ticker__viewport'>
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
