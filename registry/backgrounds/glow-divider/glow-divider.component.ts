import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-glow-divider',
  template: `
    <div class="cy-divider" role="separator">
      <span></span>
      @if (label()) { <b>{{ label() }}</b> } @else { <i></i> }
      <span></span>
    </div>
  `,
  styleUrl: './glow-divider.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class GlowDivider {
  readonly label = input<string>();
}
