import Link from 'next/link';
import type { CategoryMeta } from '@registry/index';

export function CategoryGrid({ categories }: { categories: CategoryMeta[] }) {
  return (
    <ul className='site-category-grid'>
      {categories.map((category) => (
        <li key={category.slug}>
          <Link className='site-category-card cy-hud-frame' href={`/components/${category.slug}`}>
            <span className='site-category-card__count'>
              {category.components.length} component{category.components.length === 1 ? '' : 's'}
            </span>
            <h3>{category.name}</h3>
            <p>{category.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
