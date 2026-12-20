import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

/** Put it on any text element: <p cyNeonText tone="pink" flicker>No signal</p> */
@Component({
  selector: '[cyNeonText]',
  template: '<ng-content />',
  styleUrl: './neon-text.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cy-neon',
    '[class.cy-neon--pink]': "tone() === 'pink'",
    '[class.cy-neon--yellow]': "tone() === 'yellow'",
    '[class.cy-neon--green]': "tone() === 'green'",
    '[class.cy-neon--flicker]': 'flicker()',
  },
})
export class NeonText {
  readonly tone = input<'cyan' | 'pink' | 'yellow' | 'green'>('cyan');
  readonly flicker = input(false, { transform: booleanAttribute });
}
