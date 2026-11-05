import type { ButtonHTMLAttributes } from 'react';
import './outline-button.css';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'cyan' | 'pink';
}

export function OutlineButton({ tone = 'cyan', className = '', type = 'button', ...props }: Props) {
  const toneClass = tone === 'pink' ? 'cy-btn-outline--pink' : '';

  return <button type={type} className={`cy-btn-outline ${toneClass} ${className}`.trim()} {...props} />;
}
