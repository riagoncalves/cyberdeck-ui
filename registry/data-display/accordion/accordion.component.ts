import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Directive,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  contentChildren,
  inject,
  input,
} from '@angular/core';

let nextId = 0;

/** One section: <ng-template cyAccordionItem="What is a cyberdeck?">…content…</ng-template> */
@Directive({ selector: 'ng-template[cyAccordionItem]' })
export class AccordionItem {
  readonly title = input.required<string>({ alias: 'cyAccordionItem' });
  readonly template = inject(TemplateRef);
}

@Component({
  selector: 'cy-accordion',
  imports: [NgTemplateOutlet],
  template: `
    <div class="cy-accordion">
      @for (item of items(); track $index; let index = $index) {
        <details class="cy-accordion__item" [attr.name]="exclusive() ? name : null" [open]="index === defaultOpen()">
          <summary>{{ item.title() }}</summary>
          <div class="cy-accordion__panel"><ng-container [ngTemplateOutlet]="item.template" /></div>
        </details>
      }
    </div>
  `,
  styleUrl: './accordion.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class Accordion {
  /** Only one item open at a time, using native exclusive <details>. */
  readonly exclusive = input(false, { transform: booleanAttribute });
  /** Index of the item that starts open. */
  readonly defaultOpen = input<number>();

  protected readonly items = contentChildren(AccordionItem);
  protected readonly name = `cy-accordion-${nextId++}`;
}
