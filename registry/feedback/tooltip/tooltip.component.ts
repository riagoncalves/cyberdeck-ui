import { Component, ViewEncapsulation, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'cy-tooltip',
  template: `
    <span class="cy-tooltip">
      <button type="button" class="cy-tooltip__trigger" [attr.aria-describedby]="id">{{ label() }}</button>
      <span class="cy-tooltip__bubble" role="tooltip" [id]="id">{{ content() }}</span>
    </span>
  `,
  styleUrl: './tooltip.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Tooltip {
  /** The trigger's text. */
  readonly label = input.required<string>();
  /** What the tooltip says. */
  readonly content = input.required<string>();

  protected readonly id = `cy-tooltip-${nextId++}`;
}
