import { Component, ViewEncapsulation, booleanAttribute, input, model } from '@angular/core';

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-text-input',
  template: `
    <div class="cy-field">
      <label class="cy-label" [for]="inputId()">{{ label() }}</label>
      <input
        #field
        class="cy-input"
        [id]="inputId()"
        [type]="type()"
        [attr.name]="name()"
        [attr.placeholder]="placeholder()"
        [attr.autocomplete]="autocomplete()"
        [disabled]="disabled()"
        [value]="value()"
        [attr.aria-invalid]="error() ? true : null"
        [attr.aria-describedby]="error() ? inputId() + '-error' : null"
        (input)="value.set(field.value)"
      />
      @if (error()) {
        <p class="cy-field__error" [id]="inputId() + '-error'">{{ error() }}</p>
      }
    </div>
  `,
  styleUrl: './text-input.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class TextInput {
  /** The <input>'s id, which the label points at. */
  readonly inputId = input.required<string>();
  readonly label = input.required<string>();
  /** Shown under the field and announced to screen readers. */
  readonly error = input<string>();
  readonly type = input('text');
  readonly name = input<string>();
  readonly placeholder = input<string>();
  readonly autocomplete = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model('');
}
