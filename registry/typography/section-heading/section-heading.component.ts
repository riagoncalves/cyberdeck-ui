import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-section-heading',
  template: `
    <div class="cy-section-heading">
      @if (indexLabel(); as label) {
        <span class="cy-section-heading__index">{{ label }}</span>
      }
      @switch (tag()) {
        @case ('h1') { <h1 class="cy-section-heading__title" [attr.data-text]="title()">{{ title() }}</h1> }
        @case ('h3') { <h3 class="cy-section-heading__title" [attr.data-text]="title()">{{ title() }}</h3> }
        @default { <h2 class="cy-section-heading__title" [attr.data-text]="title()">{{ title() }}</h2> }
      }
      <div class="cy-section-heading__divider" aria-hidden="true"><span></span><i></i><span></span></div>
      @if (subtitle()) {
        <p class="cy-section-heading__subtitle">{{ subtitle() }}</p>
      }
    </div>
  `,
  styleUrl: './section-heading.css',
  encapsulation: ViewEncapsulation.None,
  // A static title="…" stays on the host as an attribute: drop it, or the whole component gets a tooltip.
  host: { style: 'display: contents', '[attr.title]': 'null' },
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Shown above the title as "// 01". */
  readonly index = input<number>();
  readonly tag = input<'h1' | 'h2' | 'h3'>('h2', { alias: 'as' });

  protected readonly indexLabel = computed(() => {
    const index = this.index();
    return index === undefined ? '' : `// ${String(index).padStart(2, '0')}`;
  });
}
