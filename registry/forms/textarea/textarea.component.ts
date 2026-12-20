import { Component, ViewEncapsulation, booleanAttribute, input, model } from '@angular/core';

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-textarea',
  template: `
    <div class="cy-field">
      <label class="cy-label" [for]="inputId()">{{ label() }}</label>
      <textarea
        #field
        class="cy-textarea"
        [id]="inputId()"
        [rows]="rows()"
        [attr.name]="name()"
        [attr.placeholder]="placeholder()"
        [disabled]="disabled()"
        [value]="value()"
        (input)="value.set(field.value)"
      ></textarea>
    </div>
  `,
  styleUrl: './textarea.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Textarea {
  /** The <textarea>'s id, which the label points at. */
  readonly inputId = input.required<string>();
  readonly label = input.required<string>();
  readonly rows = input(4);
  readonly name = input<string>();
  readonly placeholder = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model('');
}
