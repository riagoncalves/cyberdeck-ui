import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'cy-circuit-pattern',
  template: `
    <div class="cy-circuit">
      <span class="cy-circuit__pulse" aria-hidden="true"></span>
      <div class="cy-circuit__content"><ng-content /></div>
    </div>
  `,
  styleUrl: './circuit-pattern.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class CircuitPattern {}
