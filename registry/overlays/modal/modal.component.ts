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

/** Marks the footer buttons: <div cyModalActions>…</div>. */
@Directive({ selector: '[cyModalActions]' })
export class ModalActions {}

/** [(open)]: Escape, the close button and a backdrop click set it to false. */
@Component({
  selector: 'cy-modal',
  template: `
    <dialog
      #dialog
      class="cy-modal"
      [attr.aria-labelledby]="titleId"
      (close)="open.set(false)"
      (click)="$event.target === $event.currentTarget && open.set(false)"
    >
      <div class="cy-modal__inner">
        <header class="cy-modal__header">
          <h2 [id]="titleId">{{ title() }}</h2>
          <button type="button" class="cy-modal__close" aria-label="Close" (click)="open.set(false)">✕</button>
        </header>
        <div class="cy-modal__body"><ng-content /></div>
        @if (actions()) {
          <footer class="cy-modal__actions"><ng-content select="[cyModalActions]" /></footer>
        }
      </div>
    </dialog>
  `,
  styleUrl: './modal.css',
  encapsulation: ViewEncapsulation.None,
  // A static title="…" stays on the host as an attribute: drop it, or the whole component gets a tooltip.
  host: { style: 'display: contents', '[attr.title]': 'null' },
})
export class Modal {
  readonly open = model.required<boolean>();
  readonly title = input.required<string>();

  protected readonly titleId = `cy-modal-${nextId++}`;
  protected readonly actions = contentChild(ModalActions);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const el = this.dialog().nativeElement;
      if (this.open() && !el.open) el.showModal();
      if (!this.open() && el.open) el.close();
    });
  }
}
