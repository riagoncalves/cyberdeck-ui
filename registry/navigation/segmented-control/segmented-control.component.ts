import { Component, ViewEncapsulation, input, model } from '@angular/core';

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-segmented-control',
  template: `
    <fieldset class="cy-segmented">
      <legend class="cy-sr-only">{{ label() }}</legend>
      @for (option of options(); track option.value) {
        <label>
          <input type="radio" [name]="name()" [value]="option.value" [checked]="value() === option.value" (change)="value.set(option.value)" />
          <span>{{ option.label }}</span>
        </label>
      }
    </fieldset>
  `,
  styleUrl: './segmented-control.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class SegmentedControl {
  /** Accessible name for the group. */
  readonly label = input.required<string>();
  readonly name = input.required<string>();
  readonly options = input.required<{ value: string; label: string }[]>();
  readonly value = model<string>();
}
