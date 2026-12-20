import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-stat-card',
  template: `
    <div class="cy-stat" [style.--cy-stat]="percent()">
      <span class="cy-stat__label">{{ label() }}</span>
      <span class="cy-stat__value">{{ value() }}@if (unit()) {<small>{{ unit() }}</small>}</span>
      <div class="cy-stat__meter" role="meter" [attr.aria-label]="label()" aria-valuemin="0" [attr.aria-valuemax]="max()" [attr.aria-valuenow]="value()">
        <span></span>
      </div>
      @if (delta()) { <span class="cy-stat__delta">{{ delta() }}</span> }
    </div>
  `,
  styleUrl: './stat-card.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly max = input(100);
  readonly unit = input<string>();
  /** Small caption under the meter, e.g. "▲ 4.2% since last boot". */
  readonly delta = input<string>();

  protected readonly percent = computed(() => Math.min(100, Math.max(0, (this.value() / this.max()) * 100)));
}
