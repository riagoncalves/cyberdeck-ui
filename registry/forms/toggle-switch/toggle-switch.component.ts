import { Component, ViewEncapsulation, booleanAttribute, input, model } from '@angular/core';

/** Two-way bind with [(checked)], or use it as a Signal Forms checkbox control. */
@Component({
  selector: 'cy-toggle-switch',
  template: `
    <label class="cy-toggle">
      <input
        #box
        class="cy-toggle__input"
        type="checkbox"
        role="switch"
        [attr.name]="name()"
        [disabled]="disabled()"
        [checked]="checked()"
        (change)="checked.set(box.checked)"
      />
      <span class="cy-toggle__track" aria-hidden="true"><span class="cy-toggle__thumb"></span></span>
      <span class="cy-toggle__label">{{ label() }}</span>
    </label>
  `,
  styleUrl: './toggle-switch.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class ToggleSwitch {
  readonly label = input.required<string>();
  readonly name = input<string>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = model(false);
}
