import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './icon-button.css';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name; icon-only buttons have no visible text. */
  label: string;
  /** The icon, e.g. an inline SVG with aria-hidden="true". */
  children: ReactNode;
}

export function IconButton({ label, children, className = '', type = 'button', ...props }: Props) {
  return (
    <button type={type} aria-label={label} title={label} className={`cy-icon-btn ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
