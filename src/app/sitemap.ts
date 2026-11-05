import type { MetadataRoute } from 'next';
import { getCategories } from '@/lib/registry';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/components', priority: 0.9 },
    { path: '/docs/getting-started', priority: 0.8 },
    ...getCategories().map((category) => ({ path: `/components/${category.slug}`, priority: 0.8 })),
  ];

  return pages.map(({ path, priority }) => ({ url: absoluteUrl(path), changeFrequency: 'monthly', priority }));
}
