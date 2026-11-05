import type { ButtonHTMLAttributes } from 'react';
import './neon-button.css';

export function NeonButton({ className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={`cy-btn-neon ${className}`.trim()} {...props} />;
}
