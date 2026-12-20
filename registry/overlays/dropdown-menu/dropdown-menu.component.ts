import {
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

let nextId = 0;

export interface MenuAction {
  label: string;
  onSelect: () => void;
  shortcut?: string;
  danger?: boolean;
}

/** An action, or 'separator' for a divider. */
export type MenuEntry = MenuAction | 'separator';

@Component({
  selector: 'cy-dropdown-menu',
  template: `
    <div class="cy-menu">
      <button
        #trigger
        type="button"
        class="cy-menu__trigger"
        aria-haspopup="menu"
        [id]="triggerId"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="menuId"
        (click)="open() ? close() : openAt(0)"
        (keydown)="onTriggerKeyDown($event)"
      >
        {{ label() }} <span class="cy-menu__caret" aria-hidden="true">▾</span>
      </button>
      <ul [id]="menuId" role="menu" [attr.aria-labelledby]="triggerId" class="cy-menu__list" [hidden]="!open()" (keydown)="onMenuKeyDown($event)">
        @for (item of items(); track $index) {
          @if (item === 'separator') {
            <li role="separator" class="cy-menu__separator"></li>
          } @else {
            <li role="none">
              <button
                type="button"
                role="menuitem"
                tabindex="-1"
                class="cy-menu__item"
                [class.cy-menu__item--danger]="item.danger"
                (click)="select(item)"
              >
                {{ item.label }}
                @if (item.shortcut) { <kbd>{{ item.shortcut }}</kbd> }
              </button>
            </li>
          }
        }
      </ul>
    </div>
  `,
  styleUrl: './dropdown-menu.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents', '(document:pointerdown)': 'onPointerDown($event)' },
})
export class DropdownMenu {
  readonly label = input.required<string>();
  readonly items = input.required<MenuEntry[]>();

  protected readonly open = signal(false);
  protected readonly menuId = `cy-menu-${nextId++}`;
  protected readonly triggerId = `${this.menuId}-trigger`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  /** Item to focus when the menu opens: 0 for the first, -1 for the last. */
  private focusOnOpen = 0;

  constructor() {
    afterRenderEffect(() => {
      if (this.open()) this.menuItems().at(this.focusOnOpen)?.focus();
    });
  }

  private menuItems() {
    return [...this.host.nativeElement.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
  }

  protected onPointerDown(event: PointerEvent) {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  protected openAt(index: number) {
    this.focusOnOpen = index;
    this.open.set(true);
  }

  protected close(returnFocus = true) {
    this.open.set(false);
    if (returnFocus) this.trigger().nativeElement.focus();
  }

  protected select(item: MenuAction) {
    this.close();
    item.onSelect();
  }

  protected onTriggerKeyDown(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    this.openAt(event.key === 'ArrowDown' ? 0 : -1);
  }

  protected onMenuKeyDown(event: KeyboardEvent) {
    const els = this.menuItems();
    const current = els.indexOf(document.activeElement as HTMLButtonElement);
    const moves: Record<string, number> = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: els.length - 1 };
    const target = moves[event.key];

    if (target !== undefined) {
      event.preventDefault();
      els[(target + els.length) % els.length]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'Tab') {
      this.close(false);
    }
  }
}
