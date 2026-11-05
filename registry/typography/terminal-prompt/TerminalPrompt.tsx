import type { ReactNode } from 'react';
import './terminal-prompt.css';

interface Props {
  children: ReactNode;
  className?: string;
}

export function TerminalPrompt({ children, className = '' }: Props) {
  return <p className={`cy-prompt ${className}`.trim()}>{children}</p>;
}
