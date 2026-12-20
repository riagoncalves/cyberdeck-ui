<script lang="ts">
  import './pricing-card.css';

  interface Props {
    tier: string;
    /** Pre-formatted, e.g. "€19". */
    price: string;
    period?: string;
    description: string;
    features: string[];
    cta: { label: string; href: string };
    /** Highlights the card in yellow. */
    featured?: boolean;
    badge?: string;
  }

  let { tier, price, period, description, features, cta, featured = false, badge }: Props = $props();
</script>

<article class={['cy-pricing', featured && 'cy-pricing--featured']}>
  {#if badge}<span class="cy-pricing__badge">{badge}</span>{/if}
  <h3 class="cy-pricing__tier">{tier}</h3>
  <p class="cy-pricing__price">
    <span class="cy-pricing__amount">{price}</span>
    {#if period}<span class="cy-pricing__period">{period}</span>{/if}
  </p>
  <p class="cy-pricing__desc">{description}</p>
  <ul class="cy-pricing__features">
    {#each features as feature (feature)}<li>{feature}</li>{/each}
  </ul>
  <a class="cy-pricing__cta" href={cta.href}>{cta.label}</a>
</article>
