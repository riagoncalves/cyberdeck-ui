import { Component, ViewEncapsulation, input } from '@angular/core';

type Tone = 'info' | 'success' | 'warning' | 'danger';

const DEFAULT_TAGS: Record<Tone, string> = {
  info: 'SYS',
  success: 'OK',
  warning: 'WARN',
  danger: 'ERR',
};

/** Project the body text, if any. */
@Component({
  selector: 'cy-alert',
  template: `
    <!-- Errors interrupt screen readers; everything else is announced politely. -->
    <div class="cy-alert" [class]="tone() === 'info' ? '' : 'cy-alert--' + tone()" [attr.role]="tone() === 'danger' ? 'alert' : 'status'">
      <span class="cy-alert__tag">{{ tag() ?? defaultTags[tone()] }}</span>
      <div>
        <p class="cy-alert__title">{{ title() }}</p>
        <p class="cy-alert__body"><ng-content /></p>
      </div>
    </div>
  `,
  styleUrl: './alert.css',
  encapsulation: ViewEncapsulation.None,
  // A static title="…" stays on the host as an attribute: drop it, or the whole component gets a tooltip.
  host: { style: 'display: contents', '[attr.title]': 'null' },
})
export class Alert {
  readonly title = input.required<string>();
  readonly tone = input<Tone>('info');
  /** Short label in the badge, e.g. "SYS" or "ERR". */
  readonly tag = input<string>();

  protected readonly defaultTags = DEFAULT_TAGS;
}
