import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

/** Put it on any heading or text element: <h1 cyGlitchText text="Night Shift"></h1> */
@Component({
  selector: '[cyGlitchText]',
  template: '{{ text() }}',
  styleUrl: './glitch-text.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-glitch', '[class.cy-glitch--hover]': 'hoverOnly()', '[attr.data-text]': 'text()' },
})
export class GlitchText {
  readonly text = input.required<string>();
  /** Glitch only on hover instead of every few seconds. */
  readonly hoverOnly = input(false, { transform: booleanAttribute });
}
