import {
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  computed,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';

let nextId = 0;

export interface Command {
  id: string;
  label: string;
  /** Shown on the right, e.g. "Navigation". */
  group?: string;
  run: () => void;
}

/** [(open)]: Ctrl/Cmd + K toggles it too. */
@Component({
  selector: 'cy-command-palette',
  template: `
    <dialog
      #dialog
      class="cy-cmdk"
      aria-label="Command palette"
      (close)="onClose()"
      (click)="$event.target === $event.currentTarget && open.set(false)"
    >
      <div class="cy-cmdk__search">
        <span class="cy-cmdk__prompt" aria-hidden="true">&gt;</span>
        <input
          #search
          class="cy-cmdk__input"
          type="text"
          role="combobox"
          aria-expanded="true"
          [attr.aria-controls]="listId"
          aria-autocomplete="list"
          [attr.aria-activedescendant]="activeIndex() >= 0 ? optionId(activeIndex()) : null"
          aria-label="Type a command"
          [placeholder]="placeholder()"
          autocomplete="off"
          spellcheck="false"
          [value]="query()"
          (input)="query.set(search.value); active.set(0)"
          (keydown)="onKeyDown($event)"
        />
      </div>
      <ul [id]="listId" class="cy-cmdk__list" role="listbox" aria-label="Commands">
        @for (command of results(); track command.id; let index = $index) {
          <li
            [id]="optionId(index)"
            class="cy-cmdk__item"
            role="option"
            [attr.aria-selected]="index === activeIndex()"
            (click)="run(command)"
            (mousemove)="active.set(index)"
          >
            <span>{{ command.label }}</span>
            @if (command.group) { <small>{{ command.group }}</small> }
          </li>
        }
      </ul>
      @if (!results().length) { <p class="cy-cmdk__empty">No matching commands</p> }
      <footer class="cy-cmdk__footer" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
        <span><kbd>Enter</kbd> Run</span>
        <span><kbd>Esc</kbd> Close</span>
      </footer>
    </dialog>
  `,
  styleUrl: './command-palette.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents', '(document:keydown)': 'onShortcut($event)' },
})
export class CommandPalette {
  readonly open = model.required<boolean>();
  readonly commands = input.required<Command[]>();
  readonly placeholder = input('Type a command…');

  protected readonly listId = `cy-cmdk-${nextId++}`;
  protected readonly query = signal('');
  protected readonly active = signal(0);
  protected readonly results = computed(() => {
    const needle = this.query().trim().toLowerCase();
    return this.commands().filter((command) => command.label.toLowerCase().includes(needle));
  });
  protected readonly activeIndex = computed(() => Math.min(this.active(), this.results().length - 1));
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const el = this.dialog().nativeElement;
      if (this.open() && !el.open) el.showModal();
      if (!this.open() && el.open) el.close();
    });

    afterRenderEffect(() => {
      if (this.open() && this.activeIndex() >= 0) {
        this.dialog().nativeElement.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  protected optionId(index: number) {
    return `${this.listId}-option-${index}`;
  }

  protected onShortcut(event: KeyboardEvent) {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return;
    event.preventDefault();
    this.open.update((open) => !open);
  }

  protected run(command: Command) {
    this.open.set(false);
    command.run();
  }

  protected onKeyDown(event: KeyboardEvent) {
    const results = this.results();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      this.active.set((this.activeIndex() + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const command = results[this.activeIndex()];
      if (command) this.run(command);
    }
  }

  protected onClose() {
    this.query.set('');
    this.active.set(0);
    this.open.set(false);
  }
}
