import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocsLayout } from '@/components/DocsLayout';
import { JsonLd } from '@/components/JsonLd';
import { TOKENS_CSS } from '@/lib/registry';
import { articleJsonLd, breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';

const TITLE = 'Get started';
const DESCRIPTION =
  'How to use Cyberdeck UI: load the fonts, add the design tokens once, then copy any cyberpunk component as HTML/CSS or React. Theming, accessibility and license.';
const PATH = '/docs/getting-started';

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const FONTS_HTML = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${SITE.fontsHref}">
`;

const HTML_USAGE = `<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="neon-button.css">

<button class="cy-btn-neon" type="button">Jack in</button>

<!-- Only some components have a script, e.g. tabs.js -->
<script src="tabs.js" defer></script>
`;

const REACT_USAGE = `// app/layout.tsx (Next.js App Router), or your entry file
import './tokens.css';

// Anywhere
import { NeonButton } from '@/components/cyberdeck/NeonButton';

export default function Page() {
  return <NeonButton>Jack in</NeonButton>;
}
`;

const THEME_OVERRIDE = `:root {
  --cy-cyan: #3df5ff;   /* every cyan accent follows */
  --cy-cut: 10px;       /* smaller clipped corners */
}

/* Most components also expose a local accent */
.my-card { --cy-hud: var(--cy-yellow); }
.my-button { --cy-btn: 185 103 255; } /* RGB channels for rgb(... / alpha) */
`;

export default function GettingStarted() {
  return (
    <DocsLayout>
      <JsonLd
        data={[
          articleJsonLd({ name: TITLE, description: DESCRIPTION, path: PATH }),
          breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: TITLE, path: PATH }]),
        ]}
      />
      <div className='site-docs__intro'>
        <span className='site-eyebrow'>{'// 00 · Docs'}</span>
        <h1>Get started</h1>
        <p>
          {SITE.name} isn&apos;t a package you install. Add the design tokens once, then copy the components you
          want into your project and make them yours.
        </p>
      </div>

      <div className='site-prose'>
        <h2>1. Load the fonts</h2>
        <p>
          The components use Orbitron for headings, Rajdhani for body text and Share Tech Mono for labels. They fall
          back to system fonts, but they&apos;re designed around these three. Add this to your <code>&lt;head&gt;</code>,
          or load them with your framework&apos;s font tooling (for example <code>next/font</code>).
        </p>
        <CodeBlock code={FONTS_HTML} lang='html' title='index.html' />

        <h2 id='tokens'>2. Add the design tokens</h2>
        <p>
          Every component reads its colours, fonts and corner size from these CSS variables. Save the file and load
          it once, globally, before any component styles.
        </p>
        <CodeBlock code={TOKENS_CSS} lang='css' title='tokens.css' />

        <h2>3. Copy a component</h2>
        <p>
          Open any <Link href='/components'>component</Link>, switch from <strong>Preview</strong> to{' '}
          <strong>Code</strong>, and pick a format:
        </p>
        <ul>
          <li>
            <strong>HTML</strong>: the markup, a CSS file and, for interactive components, a small dependency-free
            script. Works in any site, static page or framework.
          </li>
          <li>
            <strong>React</strong>: a typed <code>.tsx</code> component plus the same CSS file, which the component
            imports. Components that use hooks start with <code>&apos;use client&apos;</code>, so they drop straight
            into the Next.js App Router.
          </li>
        </ul>
        <CodeBlock code={HTML_USAGE} lang='html' title='HTML' />
        <CodeBlock code={REACT_USAGE} lang='tsx' title='React' />
        <p>
          With the Next.js Pages Router, global CSS can only be imported in <code>_app</code>: import the component
          stylesheets there instead of inside the components.
        </p>

        <h2>4. Make it yours</h2>
        <p>
          Override any token to re-theme everything at once. All class names start with <code>cy-</code>, so they
          won&apos;t clash with your own styles.
        </p>
        <CodeBlock code={THEME_OVERRIDE} lang='css' title='your-styles.css' />

        <h2>Accessibility and motion</h2>
        <ul>
          <li>Every glitch, flicker, scan and rain animation turns off for visitors who prefer reduced motion.</li>
          <li>
            Interactive components use native elements where possible (<code>&lt;dialog&gt;</code>, checkboxes,
            radios, range inputs), so keyboard and screen reader support comes built in.
          </li>
          <li>Tabs follow the WAI-ARIA tabs pattern, with arrow-key navigation.</li>
          <li>Decorative layers are hidden from assistive technology with <code>aria-hidden</code>.</li>
        </ul>

        <h2>License</h2>
        <p>
          MIT. Use the components in personal and commercial projects, no attribution required.
        </p>
      </div>
    </DocsLayout>
  );
}
