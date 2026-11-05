import type { ReactNode } from 'react';
import './alert.css';

type Tone = 'info' | 'success' | 'warning' | 'danger';

interface Props {
  title: string;
  children?: ReactNode;
  tone?: Tone;
  /** Short label in the badge, e.g. "SYS" or "ERR". */
  tag?: string;
}

const DEFAULT_TAGS: Record<Tone, string> = {
  info: 'SYS',
  success: 'OK',
  warning: 'WARN',
  danger: 'ERR',
};

export function Alert({ title, children, tone = 'info', tag = DEFAULT_TAGS[tone] }: Props) {
  // Errors interrupt screen readers; everything else is announced politely.
  const role = tone === 'danger' ? 'alert' : 'status';

  return (
    <div className={`cy-alert ${tone === 'info' ? '' : `cy-alert--${tone}`}`.trim()} role={role}>
      <span className='cy-alert__tag'>{tag}</span>
      <div>
        <p className='cy-alert__title'>{title}</p>
        {children && <p className='cy-alert__body'>{children}</p>}
      </div>
    </div>
  );
}
