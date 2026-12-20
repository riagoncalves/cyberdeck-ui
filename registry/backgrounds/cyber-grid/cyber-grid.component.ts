import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'cy-cyber-grid',
  template: `
    <section class="cy-grid-scene">
      <div class="cy-grid-scene__glow" aria-hidden="true"></div>
      <div class="cy-grid-scene__horizon" aria-hidden="true"></div>
      <div class="cy-grid-scene__floor" aria-hidden="true"></div>
      <div class="cy-grid-scene__content"><ng-content /></div>
    </section>
  `,
  styleUrl: './cyber-grid.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class CyberGrid {}
