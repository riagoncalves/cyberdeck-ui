import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

type LineKind = 'command' | 'output' | 'ok' | 'warn' | 'error';

export interface TerminalLine {
  kind: LineKind;
  text: string;
}

const CLASS_FOR: Partial<Record<LineKind, string>> = {
  ok: 'cy-terminal__ok',
  warn: 'cy-terminal__warn',
  error: 'cy-terminal__error',
};

@Component({
  selector: 'cy-terminal-window',
  template: `
    <div class="cy-terminal">
      <div class="cy-terminal__bar">
        <span class="cy-terminal__dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="cy-terminal__title">{{ title() }}</span>
      </div>
      <!-- Whitespace inside <pre> is shown, so the lines below stay unbroken. -->
      <pre class="cy-terminal__body"><code>@for (line of lines(); track $index) {@if (line.kind === 'command') {<span class="cy-terminal__prompt">$ </span>}<span [class]="classFor[line.kind] ?? ''">{{ line.text }}</span>{{ '\\n' }}}@if (cursor()) {<span class="cy-terminal__prompt">$ </span><span class="cy-terminal__cursor"></span>}</code></pre>
    </div>
  `,
  styleUrl: './terminal-window.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class TerminalWindow {
  readonly title = input('root@deck:~');
  readonly lines = input.required<TerminalLine[]>();
  /** Show a blinking cursor on a final empty prompt. */
  readonly cursor = input(true, { transform: booleanAttribute });

  protected readonly classFor = CLASS_FOR;
}
