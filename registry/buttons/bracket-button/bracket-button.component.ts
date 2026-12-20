import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'button[cyBracketButton]',
  template: '<ng-content />',
  styleUrl: './bracket-button.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-btn-bracket' },
})
export class BracketButton {}
