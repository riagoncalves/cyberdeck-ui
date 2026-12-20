import { Component, ViewEncapsulation, computed, input } from '@angular/core';

@Component({
  selector: 'cy-avatar',
  template: `
    <span class="cy-avatar__frame">
      @if (src()) {
        <img [src]="src()" alt="" />
      } @else {
        <span class="cy-avatar__initials">{{ initials() }}</span>
      }
    </span>
  `,
  styleUrl: './avatar.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'cy-avatar',
    '[class.cy-avatar--sm]': "size() === 'sm'",
    '[class.cy-avatar--lg]': "size() === 'lg'",
    '[attr.data-status]': 'status()',
    role: 'img',
    '[attr.aria-label]': "status() ? name() + ', ' + status() : name()",
  },
})
export class Avatar {
  readonly name = input.required<string>();
  /** Photo URL. Without one, the initials are shown. */
  readonly src = input<string>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly status = input<'online' | 'away' | 'busy' | 'offline'>();

  protected readonly initials = computed(() =>
    this.name()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase(),
  );
}
