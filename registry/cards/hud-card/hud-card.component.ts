import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-hud-card',
  template: `
    <article class="cy-hud-card">
      <header class="cy-hud-card__header">
        <span class="cy-hud-card__index">{{ indexLabel() }}</span>
        @if (href()) {
          <a class="cy-hud-card__link" [href]="href()" [attr.aria-label]="linkLabel()">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><path d="M15 3h6v6" /><path d="M10 14 21 3" />
            </svg>
          </a>
        }
      </header>
      <h3 class="cy-hud-card__title">{{ title() }}</h3>
      <p class="cy-hud-card__body"><ng-content /></p>
      @if (tags().length) {
        <ul class="cy-hud-card__tags">
          @for (tag of tags(); track tag) { <li>{{ tag }}</li> }
        </ul>
      }
    </article>
  `,
  styleUrl: './hud-card.css',
  encapsulation: ViewEncapsulation.None,
  // A static title="…" stays on the host as an attribute: drop it, or the whole component gets a tooltip.
  host: { style: 'display: contents', '[attr.title]': 'null' },
})
export class HudCard {
  readonly title = input.required<string>();
  /** Shown top-left as "[ 01 ]". */
  readonly index = input<number>();
  readonly tags = input<string[]>([]);
  readonly href = input<string>();
  readonly linkLabel = input('Open');

  protected readonly indexLabel = computed(() => {
    const index = this.index();
    return index === undefined ? '' : `[ ${String(index).padStart(2, '0')} ]`;
  });
}
