import { Component, ViewEncapsulation, afterRenderEffect, input, signal } from '@angular/core';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/';

const scramble = (text: string) =>
  [...text].map((c) => (c === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('');

@Component({
  selector: 'cy-decrypt-text',
  template: `
    <p class="cy-decrypt" (mouseenter)="play()">
      <span class="cy-sr-only">{{ text() }}</span>
      <span aria-hidden="true">{{ text().slice(0, count()) }}<span class="cy-decrypt__noise">{{ noise() }}</span></span>
    </p>
  `,
  styleUrl: './decrypt-text.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class DecryptText {
  readonly text = input.required<string>();
  /** Milliseconds per revealed character. */
  readonly speed = input(35);

  protected readonly count = signal(0);
  protected readonly noise = signal('');
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    // Browser only; replays whenever text or speed change.
    afterRenderEffect((onCleanup) => {
      this.play();
      onCleanup(() => clearInterval(this.timer));
    });
  }

  protected play() {
    clearInterval(this.timer);
    const text = this.text();
    // With reduced motion, the first tick reveals everything.
    const step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 1;

    let next = 0;
    this.timer = setInterval(() => {
      next = Math.min(text.length, next + step);
      this.count.set(next);
      this.noise.set(scramble(text.slice(next)));
      if (next >= text.length) clearInterval(this.timer);
    }, this.speed());
  }
}
