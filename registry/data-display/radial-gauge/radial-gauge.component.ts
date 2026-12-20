import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-radial-gauge',
  template: `
    <div
      class="cy-gauge"
      [class]="tone() === 'cyan' ? '' : 'cy-gauge--' + tone()"
      role="meter"
      [attr.aria-label]="label()"
      aria-valuemin="0"
      [attr.aria-valuemax]="max()"
      [attr.aria-valuenow]="value()"
      [style.--cy-gauge]="percent()"
    >
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="cy-gauge__ticks" cx="60" cy="60" r="56" />
        <circle class="cy-gauge__track" cx="60" cy="60" r="46" />
        <circle class="cy-gauge__value" cx="60" cy="60" r="46" />
      </svg>
      <div class="cy-gauge__readout" aria-hidden="true">
        <strong>{{ value() }}@if (unit()) {<small>{{ unit() }}</small>}</strong>
        <span>{{ label() }}</span>
      </div>
    </div>
  `,
  styleUrl: './radial-gauge.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class RadialGauge {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly max = input(100);
  /** Shown after the value. Pass an empty string for none. */
  readonly unit = input('%');
  readonly tone = input<'cyan' | 'pink' | 'yellow' | 'green'>('cyan');

  protected readonly percent = computed(() => Math.min(100, Math.max(0, (this.value() / this.max()) * 100)));
}
