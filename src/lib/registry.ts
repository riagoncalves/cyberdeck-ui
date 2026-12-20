import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { createHighlighter, type Highlighter } from 'shiki';
import { CATEGORIES, type CategoryMeta, type ComponentMeta, type Framework } from '@registry/index';
import { SITE } from './site';

const REGISTRY_DIR = path.join(process.cwd(), 'registry');

export type Lang = 'html' | 'css' | 'javascript' | 'tsx' | 'bash' | 'vue' | 'svelte' | 'angular-ts' | 'angular-html';

/** Every way a component can be copied: plain HTML, or one of the frameworks. */
export type Format = 'html' | Framework;

/** Language of each framework's usage example. */
const USAGE_LANG: Record<Framework, Lang> = {
  react: 'tsx',
  vue: 'vue',
  angular: 'angular-html',
  svelte: 'svelte',
};

export interface SourceFile {
  name: string;
  lang: Lang;
  code: string;
  /** Pre-rendered Shiki HTML. */
  highlighted: string;
}

export interface FormatCode {
  /** HTML: markup, styles and (optional) script. Frameworks: the component file(s) and the stylesheet. */
  files: SourceFile[];
  /** Usage example: frameworks only. */
  usage?: { code: string; highlighted: string };
}

export interface LoadedComponent extends ComponentMeta {
  category: string;
  formats: Record<Format, FormatCode>;
  /** Full document rendered in the preview iframe. */
  previewDoc: string;
}

let highlighter: Promise<Highlighter> | undefined;

const getHighlighter = () => {
  highlighter ??= createHighlighter({
    themes: ['synthwave-84'],
    langs: ['html', 'css', 'javascript', 'tsx', 'bash', 'vue', 'svelte', 'angular-ts', 'angular-html'],
  });
  return highlighter;
};

export const highlight = async (code: string, lang: Lang): Promise<string> =>
  (await getHighlighter()).codeToHtml(code, { lang, theme: 'synthwave-84' });

const read = (...segments: string[]) => fs.readFileSync(path.join(REGISTRY_DIR, ...segments), 'utf8').trimEnd() + '\n';

export const TOKENS_CSS = read('tokens.css');

const toFile = async (name: string, lang: Lang, code: string): Promise<SourceFile> => ({
  name,
  lang,
  code,
  highlighted: await highlight(code, lang),
});

// The preview canvas only: page background and how the snippet is laid out. Not part of any copied code.
const PREVIEW_LAYOUTS: Record<NonNullable<ComponentMeta['previewLayout']>, string> = {
  center: 'display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1.5rem;padding:2rem;',
  stack: 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5rem;padding:2rem;',
  fill: 'display:flex;flex-direction:column;justify-content:center;padding:0;',
  top: 'display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:1.5rem;padding:2rem;',
};

// Demo links point at '#', which in a srcdoc iframe resolves to the parent page and loads it inside the preview.
const PREVIEW_SCRIPT = `document.addEventListener('click',(e)=>{if(e.target.closest('a[href]'))e.preventDefault();});
document.addEventListener('submit',(e)=>e.preventDefault());`;

const previewDocument = (meta: ComponentMeta, html: string, css: string, js?: string) => {
  const layout = PREVIEW_LAYOUTS[meta.previewLayout ?? 'center'];
  const stackWidth = meta.previewLayout === 'stack' ? 'body>*{width:min(100%,32rem);}' : '';
  const fillWidth = meta.previewLayout === 'fill' ? 'body>*{width:100%;}' : '';

  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${SITE.fontsHref}">
<style>${TOKENS_CSS}
*,*::before,*::after{box-sizing:border-box}
html,body{min-height:100%}
body{margin:0;min-height:100vh;${layout}background:radial-gradient(circle at 50% 0%,rgba(185,103,255,.12),transparent 60%),var(--cy-bg);color:var(--cy-text);font-family:var(--cy-font-body);}
${stackWidth}${fillWidth}</style>
<style>${css}</style><script>${PREVIEW_SCRIPT}</script></head><body>
${html}
${js ? `<script>${js}</script>` : ''}
</body></html>`;
};

/** How each framework's component files are named, and highlighted. */
const FRAMEWORK_FILES: Record<Framework, { test: (name: string) => boolean; lang: Lang }> = {
  react: { test: (name) => name.endsWith('.tsx'), lang: 'tsx' },
  vue: { test: (name) => name.endsWith('.vue'), lang: 'vue' },
  angular: { test: (name) => name.endsWith('.component.ts'), lang: 'angular-ts' },
  svelte: { test: (name) => name.endsWith('.svelte'), lang: 'svelte' },
};

export const FRAMEWORKS = Object.keys(FRAMEWORK_FILES) as Framework[];

export interface RawFile {
  name: string;
  code: string;
}

export interface ComponentSources {
  html: string;
  css: string;
  js?: string;
  /** Each framework's component file(s), e.g. Skeleton.vue and SkeletonGroup.vue. */
  frameworks: Record<Framework, RawFile[]>;
}

/** The raw files of one component, as stored in the registry. */
export const getComponentSources = (category: string, slug: string): ComponentSources => {
  const dir = path.join(REGISTRY_DIR, category, slug);
  const names = fs.readdirSync(dir).sort();

  const frameworkFiles = (framework: Framework): RawFile[] => {
    const files = names.filter(FRAMEWORK_FILES[framework].test).map((name) => ({ name, code: read(category, slug, name) }));
    if (!files.length) throw new Error(`No ${framework} component in ${dir}`);
    return files;
  };

  return {
    html: read(category, slug, `${slug}.html`),
    css: read(category, slug, `${slug}.css`),
    js: names.includes(`${slug}.js`) ? read(category, slug, `${slug}.js`) : undefined,
    frameworks: Object.fromEntries(FRAMEWORKS.map((framework) => [framework, frameworkFiles(framework)])) as Record<
      Framework,
      RawFile[]
    >,
  };
};

const loadComponent = async (category: string, meta: ComponentMeta): Promise<LoadedComponent> => {
  const { html, css, js, frameworks } = getComponentSources(category, meta.slug);
  // One object for every format, so the page serialises the highlighted CSS once.
  const cssFile = await toFile(`${meta.slug}.css`, 'css', css);

  const loadFramework = async (framework: Framework): Promise<FormatCode> => ({
    files: [
      ...(await Promise.all(frameworks[framework].map((file) => toFile(file.name, FRAMEWORK_FILES[framework].lang, file.code)))),
      cssFile,
    ],
    usage: { code: meta.usage[framework], highlighted: await highlight(meta.usage[framework], USAGE_LANG[framework]) },
  });

  const [react, vue, angular, svelte] = await Promise.all(FRAMEWORKS.map(loadFramework));

  return {
    ...meta,
    category,
    formats: {
      html: {
        files: [
          await toFile(`${meta.slug}.html`, 'html', html),
          cssFile,
          ...(js ? [await toFile(`${meta.slug}.js`, 'javascript', js)] : []),
        ],
      },
      react,
      vue,
      angular,
      svelte,
    },
    previewDoc: previewDocument(meta, html, css, js),
  };
};

export const getCategories = (): CategoryMeta[] => CATEGORIES;

export const getCategory = (slug: string): CategoryMeta | undefined =>
  CATEGORIES.find((category) => category.slug === slug);

export const loadCategoryComponents = (category: CategoryMeta): Promise<LoadedComponent[]> =>
  Promise.all(category.components.map((meta) => loadComponent(category.slug, meta)));

export const componentCount = (): number =>
  CATEGORIES.reduce((total, category) => total + category.components.length, 0);
