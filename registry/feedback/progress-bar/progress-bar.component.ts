import { Component, ViewEncapsulation, computed, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'cy-progress-bar',
  template: `
    <div class="cy-progress">
      <div class="cy-progress__head">
        <span [id]="labelId">{{ label() }}</span>
        @if (!indeterminate()) { <span>{{ percent() }}%</span> }
      </div>
      <div
        class="cy-progress__track"
        [class.cy-progress__track--indeterminate]="indeterminate()"
        role="progressbar"
        [attr.aria-labelledby]="labelId"
        [attr.aria-valuemin]="indeterminate() ? null : 0"
        [attr.aria-valuemax]="indeterminate() ? null : max()"
        [attr.aria-valuenow]="value() ?? null"
        [style.--cy-progress]="percent()"
      >
        <span></span>
      </div>
    </div>
  `,
  styleUrl: './progress-bar.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class ProgressBar {
  readonly label = input.required<string>();
  /** Omit for an indeterminate (unknown duration) bar. */
  readonly value = input<number>();
  readonly max = input(100);

  protected readonly labelId = `cy-progress-${nextId++}`;
  protected readonly indeterminate = computed(() => this.value() === undefined);
  protected readonly percent = computed(() => {
    const value = this.value();
    return value === undefined ? 0 : Math.round(Math.min(100, Math.max(0, (value / this.max()) * 100)));
  });
}
