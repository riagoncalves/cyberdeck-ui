import { Component, ViewEncapsulation, input } from '@angular/core';

/** Project the icon, e.g. an inline SVG with aria-hidden="true". */
@Component({
  selector: 'button[cyIconButton]',
  template: '<ng-content />',
  styleUrl: './icon-button.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-icon-btn', '[attr.aria-label]': 'label()', '[attr.title]': 'label()' },
})
export class IconButton {
  /** Accessible name; icon-only buttons have no visible text. */
  readonly label = input.required<string>();
}
