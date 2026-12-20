import { Component, ViewEncapsulation, booleanAttribute, input, model } from '@angular/core';

/** Project the label. Two-way bind with [(checked)], or use it as a Signal Forms checkbox control. */
@Component({
  selector: 'cy-checkbox',
  template: `
    <label class="cy-check">
      <input
        #box
        class="cy-check__input"
        type="checkbox"
        [attr.name]="name()"
        [disabled]="disabled()"
        [checked]="checked()"
        (change)="checked.set(box.checked)"
      />
      <span class="cy-check__box" aria-hidden="true"></span>
      <ng-content />
    </label>
  `,
  styleUrl: './checkbox.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Checkbox {
  readonly name = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = model(false);
}
