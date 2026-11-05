'use client';

import { useEffect, useState } from 'react';

interface Props {
  text: string;
  /** What's being copied, for screen readers: "Copy neon-button.css". */
  label?: string;
}

export function CopyButton({ text, label = 'Copy code' }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timeout);
  }, [copied]);

  return (
    <button
      type='button'
      className='site-copy'
      data-copied={copied}
      aria-label={label}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }}
    >
      {copied ? 'Copied' : 'Copy'}
      <span className='cy-sr-only' aria-live='polite'>{copied ? 'Copied to clipboard' : ''}</span>
    </button>
  );
}
