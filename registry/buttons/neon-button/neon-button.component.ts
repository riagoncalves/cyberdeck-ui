import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'button[cyNeonButton]',
  template: '<ng-content />',
  styleUrl: './neon-button.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-btn-neon' },
})
export class NeonButton {}
