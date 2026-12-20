import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-stepper',
  template: `
    <nav [attr.aria-label]="label()">
      <ol class="cy-stepper">
        @for (step of steps(); track step; let index = $index) {
          <li
            class="cy-stepper__step"
            [attr.data-state]="index < current() ? 'complete' : index === current() ? 'current' : null"
            [attr.aria-current]="index === current() ? 'step' : null"
          >
            <span class="cy-stepper__marker" aria-hidden="true"></span>
            <span class="cy-stepper__label">{{ step }}@if (index < current()) {<span class="cy-stepper__sr"> (completed)</span>}</span>
          </li>
        }
      </ol>
    </nav>
  `,
  styleUrl: './stepper.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Stepper {
  readonly steps = input.required<string[]>();
  /** Zero-based index of the current step. Earlier steps show as completed. */
  readonly current = input.required<number>();
  readonly label = input('Progress');
}
