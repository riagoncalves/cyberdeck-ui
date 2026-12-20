import { Component, Injectable, ViewEncapsulation, inject, signal } from '@angular/core';

interface Toast {
  id: number;
  message: string;
}

/** Inject anywhere and call show('Data shard uploaded'). */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  private nextId = 0;

  show(message: string, duration = 4000) {
    const id = this.nextId++;
    this.toasts.update((toasts) => [...toasts, { id, message }]);
    setTimeout(() => this.dismiss(id), duration);
  }

  dismiss(id: number) {
    this.toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }
}

/** Render <cy-toast-region /> once, in your root component. */
@Component({
  selector: 'cy-toast-region',
  template: `
    <div class="cy-toast-region" aria-live="polite">
      @for (toast of service.toasts(); track toast.id) {
        <div class="cy-toast">
          <span class="cy-toast__tag">[OK]</span>
          <span>{{ toast.message }}</span>
          <button type="button" class="cy-toast__close" aria-label="Dismiss" (click)="service.dismiss(toast.id)">✕</button>
        </div>
      }
    </div>
  `,
  styleUrl: './toast.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class ToastRegion {
  protected readonly service = inject(ToastService);
}
