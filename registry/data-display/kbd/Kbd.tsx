import { Fragment } from 'react';
import './kbd.css';

interface Props {
  /** One key, or several for a combination like ['Ctrl', 'K']. */
  keys: string | string[];
}

export function Kbd({ keys }: Props) {
  if (typeof keys === 'string') return <kbd className='cy-kbd'>{keys}</kbd>;

  return (
    <kbd className='cy-kbd-combo'>
      {keys.map((key, index) => (
        <Fragment key={key}>
          {index > 0 && '+'}
          <kbd className='cy-kbd'>{key}</kbd>
        </Fragment>
      ))}
    </kbd>
  );
}
