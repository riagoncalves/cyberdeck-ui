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

export function PricingCard({ tier, price, period, description, features, cta, featured = false, badge }: Props) {
  return (
    <article className={`cy-pricing ${featured ? 'cy-pricing--featured' : ''}`.trim()}>
      {badge && <span className='cy-pricing__badge'>{badge}</span>}
      <h3 className='cy-pricing__tier'>{tier}</h3>
      <p className='cy-pricing__price'>
        <span className='cy-pricing__amount'>{price}</span>
        {period && <span className='cy-pricing__period'>{period}</span>}
      </p>
      <p className='cy-pricing__desc'>{description}</p>
      <ul className='cy-pricing__features'>
        {features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <a className='cy-pricing__cta' href={cta.href}>{cta.label}</a>
    </article>
  );
}
