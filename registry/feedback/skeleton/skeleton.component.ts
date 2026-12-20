import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-skeleton',
  template: '',
  styleUrl: './skeleton.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cy-skeleton',
    '[class.cy-skeleton--block]': "shape() === 'block'",
    '[style.--cy-skeleton-width]': 'width()',
    '[style.--cy-skeleton-height]': 'height()',
    'aria-hidden': 'true',
  },
})
export class Skeleton {
  /** Any CSS width, e.g. "60%" or "8rem". */
  readonly width = input<string>();
  readonly height = input<string>();
  /** block: a square with cut corners, for avatars and thumbnails. */
  readonly shape = input<'line' | 'block'>('line');
}

@Component({
  selector: 'cy-skeleton-group',
  template: '<ng-content />',
  styleUrl: './skeleton.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-skeleton-group', role: 'status', '[attr.aria-label]': 'label()' },
})
export class SkeletonGroup {
  /** Announced to screen readers while loading. */
  readonly label = input.required<string>();
}
