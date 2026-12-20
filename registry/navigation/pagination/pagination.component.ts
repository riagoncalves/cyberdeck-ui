import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-pagination',
  template: `
    <nav class="cy-pagination" aria-label="Pagination">
      @if (page() > 1) {
        <a class="cy-pagination__item" [href]="hrefFor()(page() - 1)" aria-label="Previous page">&lsaquo;</a>
      }
      @for (item of items(); track $index) {
        @if (item === 'gap') {
          <span class="cy-pagination__gap" aria-hidden="true">&hellip;</span>
        } @else {
          <a class="cy-pagination__item" [href]="hrefFor()(item)" [attr.aria-current]="item === page() ? 'page' : null">{{ item }}</a>
        }
      }
      @if (page() < totalPages()) {
        <a class="cy-pagination__item" [href]="hrefFor()(page() + 1)" aria-label="Next page">&rsaquo;</a>
      }
    </nav>
  `,
  styleUrl: './pagination.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Pagination {
  readonly page = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly hrefFor = input.required<(page: number) => string>();
  /** Pages shown either side of the current one. */
  readonly siblings = input(1);

  // 1 … 4 5 [6] 7 8 … 20
  protected readonly items = computed(() => {
    const page = this.page();
    const total = this.totalPages();
    const pages = new Set([1, total]);
    for (let p = page - this.siblings(); p <= page + this.siblings(); p++) {
      if (p >= 1 && p <= total) pages.add(p);
    }

    const sorted = [...pages].sort((a, b) => a - b);
    return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
  });
}
