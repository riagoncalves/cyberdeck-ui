import type { ReactNode } from 'react';
import './radio-group.css';

export interface RadioOption<T extends string> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

interface Props<T extends string> {
  legend: string;
  name: string;
  options: RadioOption<T>[];
  /** Controlled value. Leave undefined and use defaultValue for an uncontrolled group. */
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
}

export function RadioGroup<T extends string>({ legend, name, options, value, defaultValue, onChange }: Props<T>) {
  const controlled = value !== undefined;

  return (
    <fieldset className='cy-radio-group'>
      <legend>{legend}</legend>
      {options.map((option) => (
        <label key={option.value} className='cy-radio'>
          <input
            className='cy-radio__input'
            type='radio'
            name={name}
            value={option.value}
            checked={controlled ? value === option.value : undefined}
            defaultChecked={controlled ? undefined : defaultValue === option.value}
            disabled={option.disabled}
            onChange={() => onChange?.(option.value)}
          />
          <span className='cy-radio__mark' aria-hidden='true' />
          <span className='cy-radio__label'>
            {option.label}
            {option.description && <small>{option.description}</small>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
