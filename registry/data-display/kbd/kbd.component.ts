import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-kbd',
  template: `
    @if (combo(); as combo) {
      <kbd class="cy-kbd-combo">@for (key of combo; track key; let index = $index) {@if (index > 0) {+}<kbd class="cy-kbd">{{ key }}</kbd>}</kbd>
    } @else {
      <kbd class="cy-kbd">{{ keys() }}</kbd>
    }
  `,
  styleUrl: './kbd.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Kbd {
  /** One key, or several for a combination like ['Ctrl', 'K']. */
  readonly keys = input.required<string | string[]>();

  protected readonly combo = computed(() => {
    const keys = this.keys();
    return Array.isArray(keys) ? keys : null;
  });
}
