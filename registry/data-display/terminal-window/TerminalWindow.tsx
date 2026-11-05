import { Fragment } from 'react';
import './terminal-window.css';

type LineKind = 'command' | 'output' | 'ok' | 'warn' | 'error';

interface Line {
  kind: LineKind;
  text: string;
}

interface Props {
  title?: string;
  lines: Line[];
  /** Show a blinking cursor on a final empty prompt. */
  cursor?: boolean;
}

const CLASS_FOR: Partial<Record<LineKind, string>> = {
  ok: 'cy-terminal__ok',
  warn: 'cy-terminal__warn',
  error: 'cy-terminal__error',
};

export function TerminalWindow({ title = 'root@deck:~', lines, cursor = true }: Props) {
  return (
    <div className='cy-terminal'>
      <div className='cy-terminal__bar'>
        <span className='cy-terminal__dots' aria-hidden='true'><i /><i /><i /></span>
        <span className='cy-terminal__title'>{title}</span>
      </div>
      <pre className='cy-terminal__body'>
        <code>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {line.kind === 'command' && <span className='cy-terminal__prompt'>$ </span>}
              <span className={CLASS_FOR[line.kind]}>{line.text}</span>
              {'\n'}
            </Fragment>
          ))}
          {cursor && (
            <>
              <span className='cy-terminal__prompt'>$ </span>
              <span className='cy-terminal__cursor' />
            </>
          )}
        </code>
      </pre>
    </div>
  );
}
