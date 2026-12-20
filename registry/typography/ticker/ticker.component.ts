import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-ticker',
  template: `
    <div class="cy-ticker" [style.--cy-ticker-duration]="duration() + 's'">
      <span class="cy-ticker__label">{{ label() }}</span>
      <div class="cy-ticker__viewport">
        <ul class="cy-ticker__track">
          @for (item of items(); track $index) { <li>{{ item }}</li> }
        </ul>
        <!-- A copy of the list makes the loop seamless; hidden from screen readers. -->
        <ul class="cy-ticker__track" aria-hidden="true">
          @for (item of items(); track $index) { <li>{{ item }}</li> }
        </ul>
      </div>
    </div>
  `,
  styleUrl: './ticker.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Ticker {
  /** Use enough items to be wider than the ticker, or the loop shows a gap. */
  readonly items = input.required<string[]>();
  readonly label = input('Live');
  /** Seconds for one full loop. */
  readonly duration = input(30);
}
