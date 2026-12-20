import Link from 'next/link';
import { CategoryGrid } from '@/components/CategoryGrid';
import { JsonLd } from '@/components/JsonLd';
import { componentCount, getCategories } from '@/lib/registry';
import { libraryJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

export default function Home() {
  const categories = getCategories();

  return (
    <main id='main'>
      <JsonLd data={libraryJsonLd(componentCount())} />
      <div className='site-hero'>
        <section className='cy-grid-scene'>
          <div className='cy-grid-scene__glow' aria-hidden='true' />
          <div className='cy-grid-scene__horizon' aria-hidden='true' />
          <div className='cy-grid-scene__floor' aria-hidden='true' />
          <div className='cy-grid-scene__content site-hero__content'>
            <p className='cy-prompt'>Copy. Paste. Jack in</p>
            <h1 className='cy-glitch' data-text={SITE.name}>{SITE.name}</h1>
            <p className='site-hero__tagline'>{SITE.tagline}</p>
            <ul className='cy-chips site-stats' aria-label='Library at a glance'>
              <li>{componentCount()} components</li>
              <li>{categories.length} categories</li>
              <li>HTML, React, Vue, Angular, Svelte</li>
              <li>No dependencies</li>
            </ul>
            <div className='site-hero__actions'>
              <Link className='cy-btn-neon' href='/components'>Browse components</Link>
              <Link className='cy-btn-outline' href='/docs/getting-started'>Get started</Link>
            </div>
          </div>
        </section>
      </div>

      <section className='site-section' aria-labelledby='categories-title'>
        <span className='site-eyebrow'>{'// Catalogue'}</span>
        <h2 id='categories-title'>Components by type</h2>
        <p className='site-hero__tagline'>
          Buttons, forms, navigation, feedback, overlays and effects. Every component comes as plain HTML/CSS and as
          typed React, Vue, Angular and Svelte components, with no dependencies.
        </p>
        <CategoryGrid categories={categories} />
      </section>
    </main>
  );
}
