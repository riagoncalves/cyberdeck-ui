import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'button[cyGlitchButton]',
  template: '{{ text() }}',
  styleUrl: './glitch-button.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-btn-glitch', '[attr.data-text]': 'text()' },
})
export class GlitchButton {
  /** The label: the glitch layers repeat it via data-text. */
  readonly text = input.required<string>();
}
