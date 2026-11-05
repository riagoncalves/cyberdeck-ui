import type { ReactNode } from 'react';
import './neon-text.css';

interface Props {
  children: ReactNode;
  tone?: 'cyan' | 'pink' | 'yellow' | 'green';
  flicker?: boolean;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
  className?: string;
}

export function NeonText({ children, tone = 'cyan', flicker = false, as: Tag = 'p', className = '' }: Props) {
  const classes = [
    'cy-neon',
    tone !== 'cyan' && `cy-neon--${tone}`,
    flicker && 'cy-neon--flicker',
    className,
  ].filter(Boolean).join(' ');

  return <Tag className={classes}>{children}</Tag>;
}
