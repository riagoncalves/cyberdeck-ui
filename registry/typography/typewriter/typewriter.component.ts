import { Component, ViewEncapsulation, afterRenderEffect, input, signal } from '@angular/core';

/** Put it on any text element: <p cyTypewriter [phrases]="phrases"></p> */
@Component({
  selector: '[cyTypewriter]',
  template: `
    <span class="cy-typewriter__sr">{{ phrases().join(' ') }}</span>
    <span class="cy-typewriter__text" aria-hidden="true">{{ text() }}</span>
    <span class="cy-typewriter__caret" aria-hidden="true"></span>
  `,
  styleUrl: './typewriter.css',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'cy-typewriter' },
})
export class Typewriter {
  readonly phrases = input.required<string[]>();
  /** Milliseconds per typed character. */
  readonly typeSpeed = input(70);
  /** Milliseconds per deleted character. */
  readonly deleteSpeed = input(30);
  /** Milliseconds a finished phrase stays on screen. */
  readonly pause = input(1600);

  protected readonly text = signal('');

  constructor() {
    // Browser only; restarts whenever an input changes.
    afterRenderEffect((onCleanup) => {
      const phrases = this.phrases();
      const speeds = { type: this.typeSpeed(), delete: this.deleteSpeed(), pause: this.pause() };
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let phrase = 0;
      let length = 0;
      let deleting = false;
      let timer = 0;

      const tick = () => {
        if (reducedMotion) {
          this.text.set(phrases[0] ?? '');
          return;
        }

        const current = phrases[phrase] ?? '';
        length += deleting ? -1 : 1;
        this.text.set(current.slice(0, length));

        let delay = deleting ? speeds.delete : speeds.type;
        if (!deleting && length >= current.length) {
          deleting = true;
          delay = speeds.pause;
        } else if (deleting && length <= 0) {
          deleting = false;
          phrase = (phrase + 1) % phrases.length;
          delay = 400;
        }
        timer = window.setTimeout(tick, delay);
      };

      timer = window.setTimeout(tick, 0);
      onCleanup(() => window.clearTimeout(timer));
    });
  }
}
