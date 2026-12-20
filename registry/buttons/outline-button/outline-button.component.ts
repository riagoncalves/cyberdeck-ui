import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'button[cyOutlineButton]',
  template: '<ng-content />',
  styleUrl: './outline-button.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-btn-outline', '[class.cy-btn-outline--pink]': "tone() === 'pink'" },
})
export class OutlineButton {
  readonly tone = input<'cyan' | 'pink'>('cyan');
}
