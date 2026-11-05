import type { ReactNode } from 'react';
import './cyber-grid.css';

export function CyberGrid({ children }: { children?: ReactNode }) {
  return (
    <section className='cy-grid-scene'>
      <div className='cy-grid-scene__glow' aria-hidden='true' />
      <div className='cy-grid-scene__horizon' aria-hidden='true' />
      <div className='cy-grid-scene__floor' aria-hidden='true' />
      <div className='cy-grid-scene__content'>{children}</div>
    </section>
  );
}
