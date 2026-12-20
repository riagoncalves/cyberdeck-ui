import { Component, ViewEncapsulation, input } from '@angular/core';

type Status = 'online' | 'away' | 'offline';

const STATUS_LABELS: Record<Status, string> = {
  online: 'Online',
  away: 'Away',
  offline: 'Offline',
};

@Component({
  selector: 'cy-profile-card',
  template: `
    <article class="cy-profile">
      <div class="cy-profile__avatar">
        <span class="cy-profile__initials" aria-hidden="true">{{ initials() }}</span>
        <span class="cy-profile__status" [class]="'cy-profile__status--' + status()">
          <span class="cy-sr-only">{{ statusLabels[status()] }}</span>
        </span>
      </div>
      <div class="cy-profile__info">
        <h3 class="cy-profile__name">{{ name() }}</h3>
        <p class="cy-profile__role">{{ role() }}</p>
      </div>
      @if (stats().length) {
        <dl class="cy-profile__stats">
          @for (stat of stats(); track stat.label) {
            <div>
              <dt>{{ stat.label }}</dt>
              <dd>{{ stat.value }}</dd>
            </div>
          }
        </dl>
      }
    </article>
  `,
  styleUrl: './profile-card.css',
  encapsulation: ViewEncapsulation.None,
  // A static role="…" stays on the host as an attribute: drop it, it isn't an ARIA role.
  host: { style: 'display: contents', '[attr.role]': 'null' },
})
export class ProfileCard {
  readonly name = input.required<string>();
  readonly role = input.required<string>();
  readonly initials = input.required<string>();
  readonly status = input<Status>('offline');
  readonly stats = input<{ label: string; value: string }[]>([]);

  protected readonly statusLabels = STATUS_LABELS;
}
