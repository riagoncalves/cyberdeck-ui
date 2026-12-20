import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

export interface TimelineEntry {
  period: string;
  title: string;
  org?: string;
  meta?: string;
  description?: string;
}

@Component({
  selector: 'cy-timeline',
  template: `
    <ol class="cy-timeline">
      @for (item of items(); track item.title + '-' + item.period; let i = $index) {
        <li class="cy-timeline__item" [class.cy-timeline__item--current]="highlightFirst() && i === 0">
          <span class="cy-timeline__marker" aria-hidden="true"></span>
          <div>
            <span class="cy-timeline__period">{{ item.period }}</span>
            <h3 class="cy-timeline__title">{{ item.title }} @if (item.org) {<span>&#64; {{ item.org }}</span>}</h3>
            @if (item.meta) { <p class="cy-timeline__meta">{{ item.meta }}</p> }
            @if (item.description) { <p class="cy-timeline__body">{{ item.description }}</p> }
          </div>
        </li>
      }
    </ol>
  `,
  styleUrl: './timeline.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Timeline {
  /** Newest first; the first entry is highlighted as current. */
  readonly items = input.required<TimelineEntry[]>();
  readonly highlightFirst = input(true, { transform: booleanAttribute });
}
