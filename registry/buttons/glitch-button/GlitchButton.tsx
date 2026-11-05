import type { ButtonHTMLAttributes } from 'react';
import './glitch-button.css';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Plain text: the glitch layers repeat it via data-text. */
  children: string;
}

export function GlitchButton({ children, className = '', type = 'button', ...props }: Props) {
  return (
    <button type={type} data-text={children} className={`cy-btn-glitch ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
