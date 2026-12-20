import { Component, ViewEncapsulation, input } from '@angular/core';

/** The projected text defaults to the status name. */
@Component({
  selector: 'cy-status-badge',
  template: '<ng-content>{{ status() }}</ng-content>',
  styleUrl: './status-badge.css',
  encapsulation: ViewEncapsulation.None,
  host: { '[class]': "'cy-status cy-status--' + status()" },
})
export class StatusBadge {
  readonly status = input.required<'online' | 'away' | 'offline' | 'alert'>();
}
