import 'server-only';
import { CATEGORIES, type Framework } from '@registry/index';
import { componentCount, FRAMEWORKS, getComponentSources, TOKENS_CSS } from './registry';
import { absoluteUrl } from './seo';
import { SITE } from './site';

// Plain-text versions of the site for AI assistants and crawlers (https://llmstxt.org).

const componentUrl = (category: string, slug: string) => absoluteUrl(`/components/${category}#${slug}`);

const fence = (lang: string, code: string) => `\`\`\`${lang}\n${code.trimEnd()}\n\`\`\``;

const FRAMEWORK_INFO: Record<Framework, { name: string; fence: string; usageFence: string }> = {
  react: { name: 'React', fence: 'tsx', usageFence: 'tsx' },
  vue: { name: 'Vue', fence: 'vue', usageFence: 'vue' },
  angular: { name: 'Angular', fence: 'ts', usageFence: 'html' },
  svelte: { name: 'Svelte', fence: 'svelte', usageFence: 'svelte' },
};

const INTRO = `# ${SITE.name}

> ${SITE.tagline}

${SITE.description}

${componentCount()} components in ${CATEGORIES.length} categories. Free and open source (MIT). Made by ${SITE.author} (${SITE.authorUrl}).

How to use a component:

1. Optionally load the fonts from Google Fonts: Orbitron (display), Rajdhani (body) and Share Tech Mono (mono).
2. Add tokens.css once, globally. It defines the --cy-* CSS custom properties (colours, fonts, corner size) that every component uses.
3. Copy the component in one of five formats, each with the same CSS file:
   - HTML + CSS (+ a small vanilla JS file for interactive ones)
   - React: a typed .tsx component
   - Vue: a <script setup lang="ts"> single-file component (Vue 3.5+), with v-model where it fits
   - Angular: a standalone component with signal inputs (<slug>.component.ts, Angular 20+), with [(value)]/[(checked)]/[(open)] two-way binding where it fits
   - Svelte: a runes component (Svelte 5.20+), with bind: where it fits

Conventions: class names start with "cy-", CSS variables with "--cy-". No runtime dependencies besides the framework itself. Animations respect prefers-reduced-motion, and interactive components use native elements (<dialog>, <details>, checkboxes, radios, range inputs) with keyboard support and ARIA where needed.`;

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
- [Full source](${absoluteUrl('/llms-full.txt')}): every component's HTML, CSS, JS, React, Vue, Angular and Svelte source in one plain-text file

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
      const { html, css, js, frameworks } = getComponentSources(category.slug, component.slug);
      const files = [
        `#### ${component.slug}.html\n\n${fence('html', html)}`,
        `#### ${component.slug}.css\n\n${fence('css', css)}`,
        ...(js ? [`#### ${component.slug}.js\n\n${fence('js', js)}`] : []),
        ...FRAMEWORKS.flatMap((framework) =>
          frameworks[framework].map((file) => `#### ${file.name}\n\n${fence(FRAMEWORK_INFO[framework].fence, file.code)}`),
        ),
      ].join('\n\n');

      const usages = FRAMEWORKS.map((framework) => {
        const info = FRAMEWORK_INFO[framework];
        return `${info.name} usage:\n\n${fence(info.usageFence, component.usage[framework])}`;
      }).join('\n\n');

      return `### ${category.name} / ${component.name}

URL: ${componentUrl(category.slug, component.slug)}

${component.description}

${usages}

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
