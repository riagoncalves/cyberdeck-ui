import {
  Component,
  Directive,
  ElementRef,
  ViewEncapsulation,
  contentChild,
  afterRenderEffect,
  input,
  model,
  viewChild,
} from '@angular/core';

let nextId = 0;

/** Marks the footer, pinned to the bottom: <div cyDrawerFooter>…</div>. */
@Directive({ selector: '[cyDrawerFooter]' })
export class DrawerFooter {}

/** [(open)]: Escape, the close button and a backdrop click set it to false. */
@Component({
  selector: 'cy-drawer',
  template: `
    <dialog
      #dialog
      class="cy-drawer"
      [class.cy-drawer--left]="side() === 'left'"
      [attr.aria-labelledby]="titleId"
      (close)="open.set(false)"
      (click)="$event.target === $event.currentTarget && open.set(false)"
    >
      <div class="cy-drawer__inner">
        <header class="cy-drawer__header">
          <h2 [id]="titleId">{{ title() }}</h2>
          <button type="button" class="cy-drawer__close" aria-label="Close" (click)="open.set(false)">✕</button>
        </header>
        <div class="cy-drawer__body"><ng-content /></div>
        @if (footer()) {
          <footer class="cy-drawer__footer"><ng-content select="[cyDrawerFooter]" /></footer>
        }
      </div>
    </dialog>
  `,
  styleUrl: './drawer.css',
  encapsulation: ViewEncapsulation.None,
  // A static title="…" stays on the host as an attribute: drop it, or the whole component gets a tooltip.
  host: { style: 'display: contents', '[attr.title]': 'null' },
})
export class Drawer {
  readonly open = model.required<boolean>();
  readonly title = input.required<string>();
  readonly side = input<'right' | 'left'>('right');

  protected readonly titleId = `cy-drawer-${nextId++}`;
  protected readonly footer = contentChild(DrawerFooter);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const el = this.dialog().nativeElement;
      if (this.open() && !el.open) el.showModal();
      if (!this.open() && el.open) el.close();
    });
  }
}
