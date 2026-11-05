import type { InputHTMLAttributes } from 'react';
import './toggle-switch.css';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  label: string;
}

export function ToggleSwitch({ label, className = '', ...props }: Props) {
  return (
    <label className={`cy-toggle ${className}`.trim()}>
      <input className='cy-toggle__input' type='checkbox' role='switch' {...props} />
      <span className='cy-toggle__track' aria-hidden='true'><span className='cy-toggle__thumb' /></span>
      <span className='cy-toggle__label'>{label}</span>
    </label>
  );
}
