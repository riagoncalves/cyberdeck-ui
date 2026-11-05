'use client';

import { useEffect, useState } from 'react';
import './typewriter.css';

interface Props {
  /** Define the array outside the component (or memoize it) so the animation doesn't restart on every render. */
  phrases: string[];
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Milliseconds per deleted character. */
  deleteSpeed?: number;
  /** Milliseconds a finished phrase stays on screen. */
  pause?: number;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
}

export function Typewriter({ phrases, typeSpeed = 70, deleteSpeed = 30, pause = 1600, as: Tag = 'p' }: Props) {
  const [text, setText] = useState('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phrase = 0;
    let length = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      if (reducedMotion) {
        setText(phrases[0] ?? '');
        return;
      }

      const current = phrases[phrase] ?? '';
      length += deleting ? -1 : 1;
      setText(current.slice(0, length));

      let delay = deleting ? deleteSpeed : typeSpeed;
      if (!deleting && length >= current.length) {
        deleting = true;
        delay = pause;
      } else if (deleting && length <= 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 400;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [phrases, typeSpeed, deleteSpeed, pause]);

  return (
    <Tag className='cy-typewriter'>
      <span className='cy-typewriter__sr'>{phrases.join(' ')}</span>
      <span className='cy-typewriter__text' aria-hidden='true'>{text}</span>
      <span className='cy-typewriter__caret' aria-hidden='true' />
    </Tag>
  );
}
