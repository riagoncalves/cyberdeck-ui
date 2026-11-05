import { useId } from 'react';
import type { ReactNode } from 'react';
import './accordion.css';

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface Props {
  items: AccordionItem[];
  /** Only one item open at a time, using native exclusive <details>. */
  exclusive?: boolean;
  /** Index of the item that starts open. */
  defaultOpen?: number;
}

export function Accordion({ items, exclusive = false, defaultOpen }: Props) {
  const name = useId();

  return (
    <div className='cy-accordion'>
      {items.map((item, index) => (
        <details key={item.title} className='cy-accordion__item' name={exclusive ? name : undefined} open={index === defaultOpen}>
          <summary>{item.title}</summary>
          <div className='cy-accordion__panel'>{item.content}</div>
        </details>
      ))}
    </div>
  );
}
