import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ComponentShowcase } from '@/components/ComponentShowcase';
import { DocsLayout } from '@/components/DocsLayout';
import { JsonLd } from '@/components/JsonLd';
import { getCategories, getCategory, loadCategoryComponents } from '@/lib/registry';
import { breadcrumbJsonLd, collectionJsonLd, pageMetadata } from '@/lib/seo';
import type { CategoryMeta } from '@registry/index';

const titleOf = (category: CategoryMeta) => `${category.name} components`;
const descriptionOf = (category: CategoryMeta) =>
  `${category.description} ${category.components.length} cyberpunk components (${category.components
    .map((component) => component.name)
    .join(', ')}), copy-paste as HTML/CSS, React, Vue, Angular or Svelte.`;

export const dynamicParams = false;

interface Props {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};

  return pageMetadata({ title: titleOf(category), description: descriptionOf(category), path: `/components/${category.slug}` });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const categories = getCategories();
  const index = categories.findIndex((category) => category.slug === slug);
  if (index === -1) notFound();

  const category = categories[index];
  const components = await loadCategoryComponents(category);
  const previous = categories[index - 1];
  const next = categories[index + 1];
  const path = `/components/${category.slug}`;

  return (
    <DocsLayout>
      <JsonLd
        data={[
          collectionJsonLd({
            name: titleOf(category),
            description: descriptionOf(category),
            path,
            items: category.components.map((component) => ({
              name: component.name,
              description: component.description,
              path: `${path}#${component.slug}`,
            })),
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Components', path: '/components' },
            { name: category.name, path },
          ]),
        ]}
      />
      <div className='site-docs__intro'>
        <span className='site-eyebrow'>{`// ${String(index + 1).padStart(2, '0')} · Components`}</span>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </div>

      {components.map((component) => (
        <section key={component.slug} id={component.slug} className='site-component' aria-labelledby={`${component.slug}-title`}>
          <div className='site-component__head'>
            <h2 id={`${component.slug}-title`}><a href={`#${component.slug}`}>{component.name}</a></h2>
          </div>
          <p className='site-component__desc'>{component.description}</p>
          <ComponentShowcase component={component} />
        </section>
      ))}

      <nav className='site-pager' aria-label='Categories'>
        {previous && <Link href={`/components/${previous.slug}`}><span>Previous</span>{previous.name}</Link>}
        {next && <Link href={`/components/${next.slug}`}><span>Next</span>{next.name}</Link>}
      </nav>
    </DocsLayout>
  );
}
