import type { ReactNode } from 'react';
import './circuit-pattern.css';

interface Props {
  children?: ReactNode;
}

export function CircuitPattern({ children }: Props) {
  return (
    <div className='cy-circuit'>
      <span className='cy-circuit__pulse' aria-hidden='true' />
      <div className='cy-circuit__content'>{children}</div>
    </div>
  );
}
