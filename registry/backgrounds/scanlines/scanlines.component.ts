import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

/** Wrap content: <div cyScanlines>…</div>. Whole screen: <div cyScanlines screen></div>. */
@Component({
  selector: '[cyScanlines]',
  template: '<ng-content />',
  styleUrl: './scanlines.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cy-scanlines',
    '[class.cy-scanlines--screen]': 'screen()',
    '[attr.aria-hidden]': 'screen() || null',
  },
})
export class Scanlines {
  /** Cover the whole viewport instead of wrapping content. */
  readonly screen = input(false, { transform: booleanAttribute });
}
