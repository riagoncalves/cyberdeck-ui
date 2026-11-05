import 'server-only';
import { CATEGORIES } from '@registry/index';
import { componentCount, getComponentSources, TOKENS_CSS } from './registry';
import { absoluteUrl } from './seo';
import { SITE } from './site';

// Plain-text versions of the site for AI assistants and crawlers (https://llmstxt.org).

const componentUrl = (category: string, slug: string) => absoluteUrl(`/components/${category}#${slug}`);

const fence = (lang: string, code: string) => `\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``;

const INTRO = `# ${SITE.name}

> ${SITE.tagline}

${SITE.description}

${componentCount()} components in ${CATEGORIES.length} categories. Free and open source (MIT). Made by ${SITE.author} (${SITE.authorUrl}).

How to use a component:

1. Optionally load the fonts from Google Fonts: Orbitron (display), Rajdhani (body) and Share Tech Mono (mono).
2. Add tokens.css once, globally. It defines the --cy-* CSS custom properties (colours, fonts, corner size) that every component uses.
3. Copy the component: its HTML + CSS (+ a small vanilla JS file for interactive ones), or its React .tsx file + the same CSS.

Conventions: class names start with "cy-", CSS variables with "--cy-". No dependencies and no build step. Animations respect prefers-reduced-motion, and interactive components use native elements (<dialog>, <details>, checkboxes, radios, range inputs) with keyboard support and ARIA where needed.`;

export const llmsTxt = (): string => {
  const categories = CATEGORIES.map((category) => {
    const links = category.components
      .map((component) => `- [${component.name}](${componentUrl(category.slug, component.slug)}): ${component.description}`)
      .join('\n');
    return `### ${category.name}\n\n${category.description}\n\n${links}`;
  }).join('\n\n');

  return `${INTRO}

## Docs

- [Get started](${absoluteUrl('/docs/getting-started')}): fonts, design tokens, copying a component, theming and accessibility
- [Design tokens](${absoluteUrl('/docs/getting-started#tokens')}): the --cy-* variables to override for your own theme
- [Full source](${absoluteUrl('/llms-full.txt')}): every component's HTML, CSS, JS and React source in one plain-text file

## Components

${categories}

## Optional

- [All components](${absoluteUrl('/components')}): the catalogue, by type
- [Author](${SITE.authorUrl}): ${SITE.author}
`;
};

export const llmsFullTxt = (): string => {
  const components = CATEGORIES.flatMap((category) =>
    category.components.map((component) => {
      const { html, css, js, reactFile, react } = getComponentSources(category.slug, component.slug);
      const files = [
        `#### ${component.slug}.html\n\n${fence('html', html)}`,
        `#### ${component.slug}.css\n\n${fence('css', css)}`,
        ...(js ? [`#### ${component.slug}.js\n\n${fence('js', js)}`] : []),
        `#### ${reactFile}\n\n${fence('tsx', react)}`,
      ].join('\n\n');

      return `### ${category.name} / ${component.name}

URL: ${componentUrl(category.slug, component.slug)}

${component.description}

React usage:

${fence('tsx', component.usage)}

${files}`;
    }),
  ).join('\n\n---\n\n');

  return `${INTRO}

## Design tokens (tokens.css)

Add this once, before any component.

${fence('css', TOKENS_CSS)}

## Components

${components}
`;
};
