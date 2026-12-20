import { Component, ViewEncapsulation, input, model } from '@angular/core';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-radio-group',
  template: `
    <fieldset class="cy-radio-group">
      <legend>{{ legend() }}</legend>
      @for (option of options(); track option.value) {
        <label class="cy-radio">
          <input
            class="cy-radio__input"
            type="radio"
            [name]="name()"
            [value]="option.value"
            [disabled]="!!option.disabled"
            [checked]="value() === option.value"
            (change)="value.set(option.value)"
          />
          <span class="cy-radio__mark" aria-hidden="true"></span>
          <span class="cy-radio__label">{{ option.label }}@if (option.description) {<small>{{ option.description }}</small>}</span>
        </label>
      }
    </fieldset>
  `,
  styleUrl: './radio-group.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class RadioGroup<T extends string> {
  readonly legend = input.required<string>();
  readonly name = input.required<string>();
  readonly options = input.required<RadioOption<T>[]>();
  readonly value = model<T>();
}
