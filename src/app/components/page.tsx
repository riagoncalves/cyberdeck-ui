import type { Metadata } from 'next';
import { CategoryGrid } from '@/components/CategoryGrid';
import { DocsLayout } from '@/components/DocsLayout';
import { JsonLd } from '@/components/JsonLd';
import { componentCount, getCategories } from '@/lib/registry';
import { breadcrumbJsonLd, collectionJsonLd, pageMetadata } from '@/lib/seo';

const TITLE = 'Components';
const DESCRIPTION = `Browse ${componentCount()} cyberpunk UI components by type: buttons, typography, cards, forms, navigation, feedback, data display, overlays and backgrounds. Copy-paste HTML/CSS, React, Vue, Angular or Svelte.`;
const PATH = '/components';

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

export default function ComponentsIndex() {
  const categories = getCategories();

  return (
    <DocsLayout>
      <JsonLd
        data={[
          collectionJsonLd({
            name: TITLE,
            description: DESCRIPTION,
            path: PATH,
            items: categories.map((category) => ({
              name: category.name,
              description: category.description,
              path: `/components/${category.slug}`,
            })),
          }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: TITLE, path: PATH }]),
        ]}
      />
      <div className='site-docs__intro'>
        <span className='site-eyebrow'>{'// Catalogue'}</span>
        <h1>Components</h1>
        <p>{componentCount()} components in {categories.length} categories. Pick a type to see live previews and copy the code.</p>
      </div>
      <CategoryGrid categories={categories} />
    </DocsLayout>
  );
}
