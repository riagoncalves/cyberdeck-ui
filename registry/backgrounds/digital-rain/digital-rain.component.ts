import { Component, DestroyRef, ElementRef, ViewEncapsulation, afterNextRender, inject, viewChild } from '@angular/core';

const GLYPHS = 'アカサタナハマヤラワ0123456789ABCDEF<>/#$%';
const SIZE = 16;

/** Project overlay content, e.g. a heading. */
@Component({
  selector: 'cy-digital-rain',
  template: `
    <div class="cy-rain">
      <canvas #canvas class="cy-rain__canvas" aria-hidden="true"></canvas>
      <p class="cy-rain__label"><ng-content /></p>
    </div>
  `,
  styleUrl: './digital-rain.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class DigitalRain {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Browser only.
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let drops: number[] = [];
      let frame = 0;
      let last = 0;
      let visible = true;

      const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        drops = Array.from({ length: Math.ceil(canvas.width / SIZE) }, () => Math.random() * -50);
      };

      const draw = () => {
        ctx.fillStyle = 'rgba(7, 5, 13, 0.12)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = `${SIZE}px monospace`;
        drops.forEach((y, i) => {
          ctx.fillStyle = Math.random() > 0.97 ? '#ff2a6d' : i % 3 ? '#05ffa1' : '#00f0ff';
          ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], i * SIZE, y * SIZE);
          drops[i] = y * SIZE > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
        });
      };

      const loop = (time: number) => {
        if (visible && time - last > 50) {
          draw();
          last = time;
        }
        frame = requestAnimationFrame(loop);
      };

      const resizeObserver = new ResizeObserver(resize);
      const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      resizeObserver.observe(canvas);
      visibilityObserver.observe(canvas);
      resize();

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (let i = 0; i < 40; i++) draw();
      } else {
        frame = requestAnimationFrame(loop);
      }

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
      });
    });
  }
}
