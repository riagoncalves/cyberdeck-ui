import { Component, ViewEncapsulation, input, model, viewChild, type ElementRef } from '@angular/core';

let nextId = 0;

/** Two-way bind with [(value)], or use it as a Signal Forms control. */
@Component({
  selector: 'cy-search-input',
  template: `
    <div class="cy-search" role="search">
      <label class="cy-search__label" [for]="inputId()">{{ label() }}</label>
      <div class="cy-search__field">
        <svg class="cy-search__icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          #field
          class="cy-search__input"
          type="search"
          autocomplete="off"
          [id]="inputId()"
          [attr.placeholder]="placeholder() ?? label()"
          [value]="value()"
          (input)="value.set(field.value)"
          (keydown.escape)="field.blur()"
        />
        @if (shortcut()) {
          <kbd class="cy-search__kbd" aria-hidden="true">{{ shortcut() }}</kbd>
        }
      </div>
    </div>
  `,
  styleUrl: './search-input.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents', '(document:keydown)': 'onShortcut($event)' },
})
export class SearchInput {
  /** Accessible label, also used as the placeholder by default. */
  readonly label = input.required<string>();
  /** Key that focuses the input from anywhere on the page. Pass null to turn it off. */
  readonly shortcut = input<string | null>('/');
  readonly inputId = input(`cy-search-${nextId++}`);
  readonly placeholder = input<string>();
  readonly value = model('');

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  protected onShortcut(event: KeyboardEvent) {
    const target = event.target;
    const typing =
      target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (!this.shortcut() || event.key !== this.shortcut() || typing || event.metaKey || event.ctrlKey || event.altKey) return;

    event.preventDefault();
    this.field().nativeElement.focus();
  }
}
