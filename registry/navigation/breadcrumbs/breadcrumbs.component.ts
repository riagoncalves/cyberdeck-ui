import { Component, ViewEncapsulation, input } from '@angular/core';

export interface Crumb {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

@Component({
  selector: 'cy-breadcrumbs',
  template: `
    <nav class="cy-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        @for (item of items(); track item.label) {
          <li>
            @if (item.href) {
              <a [href]="item.href">{{ item.label }}</a>
            } @else {
              <span aria-current="page">{{ item.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styleUrl: './breadcrumbs.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Breadcrumbs {
  readonly items = input.required<Crumb[]>();
}
