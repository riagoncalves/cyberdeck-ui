import type { ReactNode } from 'react';
import './scanlines.css';

interface Props {
  children?: ReactNode;
  /** Cover the whole viewport instead of wrapping children. */
  screen?: boolean;
  className?: string;
}

export function Scanlines({ children, screen = false, className = '' }: Props) {
  if (screen) {
    return <div className='cy-scanlines cy-scanlines--screen' aria-hidden='true' />;
  }

  return <div className={`cy-scanlines ${className}`.trim()}>{children}</div>;
}
