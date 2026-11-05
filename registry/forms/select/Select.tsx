import type { SelectHTMLAttributes } from 'react';
import './select.css';

interface Option {
  value: string;
  label: string;
}

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  options: Option[];
}

export function Select({ id, label, options, ...props }: Props) {
  return (
    <div className='cy-field'>
      <label className='cy-label' htmlFor={id}>{label}</label>
      <div className='cy-select'>
        <select id={id} {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
