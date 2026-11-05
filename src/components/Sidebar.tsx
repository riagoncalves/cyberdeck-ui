'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

export interface SidebarCategory {
  slug: string;
  name: string;
  components: { slug: string; name: string; description: string }[];
}

export function Sidebar({ categories }: { categories: SidebarCategory[] }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!term) return categories;

    return categories
      .map((category) => ({
        ...category,
        components: category.components.filter((component) =>
          [component.name, component.description, category.name].some((text) => text.toLowerCase().includes(term))
        ),
      }))
      .filter((category) => category.components.length > 0);
  }, [categories, term]);

  return (
    <aside className={`site-sidebar ${term ? 'site-sidebar--searching' : ''}`.trim()} aria-label='Components'>
      <input
        className='site-sidebar__search'
        type='search'
        placeholder='Search components…'
        aria-label='Search components'
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className='site-sidebar__groups'>
        {filtered.length === 0 && <p className='site-sidebar__empty'>No matches for “{query}”.</p>}
        {filtered.map((category) => (
          <nav key={category.slug} className='site-sidebar__group' aria-label={category.name}>
            <Link className='site-sidebar__heading' href={`/components/${category.slug}`}>{category.name}</Link>
            <ul>
              {category.components.map((component) => (
                <li key={component.slug}>
                  <Link href={`/components/${category.slug}#${component.slug}`}>{component.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </aside>
  );
}
