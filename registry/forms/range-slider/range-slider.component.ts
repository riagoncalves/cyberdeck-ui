import { Component, ViewEncapsulation, computed, input, model } from '@angular/core';

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-range-slider',
  template: `
    <div class="cy-range" [style.--cy-fill]="fill()">
      <div class="cy-range__head">
        <label [for]="inputId()">{{ label() }}</label>
        <output [attr.for]="inputId()">{{ current() }}</output>
      </div>
      <input
        #range
        class="cy-range__input"
        type="range"
        [id]="inputId()"
        [min]="min()"
        [max]="max()"
        [value]="current()"
        (input)="value.set(range.valueAsNumber)"
      />
    </div>
  `,
  styleUrl: './range-slider.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class RangeSlider {
  /** The <input>'s id, which the label points at. */
  readonly inputId = input.required<string>();
  readonly label = input.required<string>();
  readonly min = input(0);
  readonly max = input(100);
  readonly value = model<number>();

  protected readonly current = computed(() => this.value() ?? this.min());
  protected readonly fill = computed(() => `${((this.current() - this.min()) / (this.max() - this.min())) * 100}%`);
}
