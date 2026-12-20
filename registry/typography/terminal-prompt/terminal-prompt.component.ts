import { Component, ViewEncapsulation } from '@angular/core';

/** <p cyTerminalPrompt>Hi, I'm</p> */
@Component({
  selector: '[cyTerminalPrompt]',
  template: '<ng-content />',
  styleUrl: './terminal-prompt.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-prompt' },
})
export class TerminalPrompt {}
