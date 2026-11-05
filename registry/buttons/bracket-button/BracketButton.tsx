import type { ButtonHTMLAttributes } from 'react';
import './bracket-button.css';

export function BracketButton({ className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`cy-btn-bracket ${className}`.trim()} {...props} />;
}
