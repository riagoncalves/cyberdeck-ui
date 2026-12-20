import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
  computed,
  contentChildren,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';

let nextId = 0;

/** One tab: <ng-template cyTab="logs" label="Logs">…panel content…</ng-template> */
@Directive({ selector: 'ng-template[cyTab]' })
export class Tab {
  readonly id = input.required<string>({ alias: 'cyTab' });
  readonly label = input.required<string>();
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'cy-tabs',
  imports: [NgTemplateOutlet],
  template: `
    <div class="cy-tabs">
      <div class="cy-tabs__list" role="tablist" [attr.aria-label]="label()">
        @for (tab of tabs(); track tab.id(); let i = $index) {
          <button
            #button
            class="cy-tabs__tab"
            role="tab"
            [id]="baseId + '-tab-' + tab.id()"
            [attr.aria-controls]="baseId + '-panel-' + tab.id()"
            [attr.aria-selected]="current() === tab.id()"
            [tabIndex]="current() === tab.id() ? 0 : -1"
            (click)="select(i)"
            (keydown)="onKeyDown($event, i)"
          >
            {{ tab.label() }}
          </button>
        }
      </div>
      @for (tab of tabs(); track tab.id()) {
        <div
          class="cy-tabs__panel"
          role="tabpanel"
          [id]="baseId + '-panel-' + tab.id()"
          [attr.aria-labelledby]="baseId + '-tab-' + tab.id()"
          [hidden]="current() !== tab.id()"
        >
          <ng-container [ngTemplateOutlet]="tab.template" />
        </div>
      }
    </div>
  `,
  styleUrl: './tabs.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Tabs {
  /** Accessible name for the tab list. */
  readonly label = input.required<string>();
  readonly defaultTab = input<string>();

  protected readonly tabs = contentChildren(Tab);
  protected readonly baseId = `cy-tabs-${nextId++}`;
  private readonly selected = signal<string | undefined>(undefined);
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('button');
  protected readonly current = computed(() => this.selected() ?? this.defaultTab() ?? this.tabs()[0]?.id());

  protected select(index: number) {
    const tabs = this.tabs();
    const next = (index + tabs.length) % tabs.length;
    this.selected.set(tabs[next].id());
    this.buttons()[next]?.nativeElement.focus();
  }

  protected onKeyDown(event: KeyboardEvent, index: number) {
    const moves: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: this.tabs().length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    this.select(moves[event.key]);
  }
}
