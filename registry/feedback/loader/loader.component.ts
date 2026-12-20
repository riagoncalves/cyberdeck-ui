import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cy-loader',
  template: `
    <div class="cy-loader" role="status">
      <span class="cy-loader__bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <span class="cy-loader__text">{{ label() }}</span>
    </div>
  `,
  styleUrl: './loader.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Loader {
  readonly label = input('Loading');
}
