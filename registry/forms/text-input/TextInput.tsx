import type { InputHTMLAttributes } from 'react';
import './text-input.css';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  /** Shown under the field and announced to screen readers. */
  error?: string;
}

export function TextInput({ id, label, error, className = '', type = 'text', ...props }: Props) {
  const errorId = `${id}-error`;

  return (
    <div className='cy-field'>
      <label className='cy-label' htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        className={`cy-input ${className}`.trim()}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && <p className='cy-field__error' id={errorId}>{error}</p>}
    </div>
  );
}
