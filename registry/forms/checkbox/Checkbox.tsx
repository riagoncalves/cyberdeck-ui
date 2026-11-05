import type { InputHTMLAttributes, ReactNode } from 'react';
import './checkbox.css';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  children: ReactNode;
}

export function Checkbox({ children, className = '', ...props }: Props) {
  return (
    <label className={`cy-check ${className}`.trim()}>
      <input className='cy-check__input' type='checkbox' {...props} />
      <span className='cy-check__box' aria-hidden='true' />
      {children}
    </label>
  );
}
