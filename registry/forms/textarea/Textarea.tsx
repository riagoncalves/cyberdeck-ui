import type { TextareaHTMLAttributes } from 'react';
import './textarea.css';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
}

export function Textarea({ id, label, className = '', rows = 4, ...props }: Props) {
  return (
    <div className='cy-field'>
      <label className='cy-label' htmlFor={id}>{label}</label>
      <textarea id={id} rows={rows} className={`cy-textarea ${className}`.trim()} {...props} />
    </div>
  );
}
