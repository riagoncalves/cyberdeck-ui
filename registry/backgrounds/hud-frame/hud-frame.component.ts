import { Component, ViewEncapsulation, input } from '@angular/core';

/** Put it on any container: <div cyHudFrame accent="var(--cy-pink)">…</div> */
@Component({
  selector: '[cyHudFrame]',
  template: '<ng-content />',
  styleUrl: './hud-frame.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-hud-frame', '[style.--cy-hud]': 'accent()' },
})
export class HudFrame {
  /** Bracket colour: any CSS colour. Defaults to cyan. */
  readonly accent = input<string>();
}
