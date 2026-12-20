import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-chip-list',
  template: `
    @if (items().length) {
      <ul class="cy-chips" [class.cy-chips--pink]="tone() === 'pink'">
        @for (item of items(); track item) { <li>{{ item }}</li> }
      </ul>
    }
  `,
  styleUrl: './chip-list.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class ChipList {
  readonly items = input.required<string[]>();
  readonly tone = input<'cyan' | 'pink'>('cyan');
}
