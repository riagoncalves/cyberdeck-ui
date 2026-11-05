'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import './decrypt-text.css';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/';

const scramble = (text: string) =>
  [...text].map((c) => (c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');

interface Props {
  text: string;
  /** Milliseconds per revealed character. */
  speed?: number;
  className?: string;
}

export function DecryptText({ text, speed = 35, className = '' }: Props) {
  const [count, setCount] = useState(0);
  const [noise, setNoise] = useState('');
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const play = useCallback(() => {
    clearInterval(timer.current);
    // With reduced motion, the first tick reveals everything.
    const step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 1;

    let next = 0;
    timer.current = setInterval(() => {
      next = Math.min(text.length, next + step);
      setCount(next);
      setNoise(scramble(text.slice(next)));
      if (next >= text.length) clearInterval(timer.current);
    }, speed);
  }, [text, speed]);

  useEffect(() => {
    play();
    return () => clearInterval(timer.current);
  }, [play]);

  return (
    <p className={`cy-decrypt ${className}`.trim()} onMouseEnter={play}>
      <span className='cy-sr-only'>{text}</span>
      <span aria-hidden='true'>
        {text.slice(0, count)}
        <span className='cy-decrypt__noise'>{noise}</span>
      </span>
    </p>
  );
}
