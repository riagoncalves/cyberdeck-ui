import type { CSSProperties, ReactNode } from 'react';
import './hud-frame.css';

type FrameStyle = CSSProperties & { '--cy-hud'?: string };

interface Props {
  children: ReactNode;
  /** Bracket colour: any CSS colour. Defaults to cyan. */
  accent?: string;
  className?: string;
}

export function HudFrame({ children, accent, className = '' }: Props) {
  const style: FrameStyle = accent ? { '--cy-hud': accent } : {};

  return (
    <div className={`cy-hud-frame ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
