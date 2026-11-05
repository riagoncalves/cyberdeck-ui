import type { ReactNode } from 'react';
import { getCategories } from '@/lib/registry';
import { Sidebar, type SidebarCategory } from './Sidebar';

// Only what the sidebar needs, so the client bundle doesn't carry usage snippets.
const sidebarCategories = (): SidebarCategory[] =>
  getCategories().map((category) => ({
    slug: category.slug,
    name: category.name,
    components: category.components.map(({ slug, name, description }) => ({ slug, name, description })),
  }));

export function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className='site-docs'>
      <Sidebar categories={sidebarCategories()} />
      <main id='main' className='site-docs__main'>{children}</main>
    </div>
  );
}
