import { Component, ViewEncapsulation, booleanAttribute, input, model } from '@angular/core';

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-select',
  template: `
    <div class="cy-field">
      <label class="cy-label" [for]="inputId()">{{ label() }}</label>
      <div class="cy-select">
        <select #field [id]="inputId()" [attr.name]="name()" [disabled]="disabled()" (change)="value.set(field.value)">
          @for (option of options(); track option.value) {
            <option [value]="option.value" [selected]="option.value === value()">{{ option.label }}</option>
          }
        </select>
      </div>
    </div>
  `,
  styleUrl: './select.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Select {
  /** The <select>'s id, which the label points at. */
  readonly inputId = input.required<string>();
  readonly label = input.required<string>();
  readonly options = input.required<{ value: string; label: string }[]>();
  readonly name = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model('');
}
