import { Component, ViewEncapsulation, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'cy-pricing-card',
  template: `
    <article class="cy-pricing" [class.cy-pricing--featured]="featured()">
      @if (badge()) { <span class="cy-pricing__badge">{{ badge() }}</span> }
      <h3 class="cy-pricing__tier">{{ tier() }}</h3>
      <p class="cy-pricing__price">
        <span class="cy-pricing__amount">{{ price() }}</span>
        @if (period()) { <span class="cy-pricing__period">{{ period() }}</span> }
      </p>
      <p class="cy-pricing__desc">{{ description() }}</p>
      <ul class="cy-pricing__features">
        @for (feature of features(); track feature) { <li>{{ feature }}</li> }
      </ul>
      <a class="cy-pricing__cta" [href]="cta().href">{{ cta().label }}</a>
    </article>
  `,
  styleUrl: './pricing-card.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class PricingCard {
  readonly tier = input.required<string>();
  /** Pre-formatted, e.g. "€19". */
  readonly price = input.required<string>();
  readonly period = input<string>();
  readonly description = input.required<string>();
  readonly features = input.required<string[]>();
  readonly cta = input.required<{ label: string; href: string }>();
  /** Highlights the card in yellow. */
  readonly featured = input(false, { transform: booleanAttribute });
  readonly badge = input<string>();
}
