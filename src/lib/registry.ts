import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { createHighlighter, type Highlighter } from 'shiki';
import { CATEGORIES, type CategoryMeta, type ComponentMeta } from '@registry/index';
import { SITE } from './site';

const REGISTRY_DIR = path.join(process.cwd(), 'registry');

export type Lang = 'html' | 'css' | 'javascript' | 'tsx' | 'bash';

export interface SourceFile {
  name: string;
  lang: Lang;
  code: string;
  /** Pre-rendered Shiki HTML. */
  highlighted: string;
}

export interface LoadedComponent extends ComponentMeta {
  category: string;
  /** HTML version: markup, styles and (optional) script. */
  htmlFiles: SourceFile[];
  /** React version: the component and its stylesheet. */
  reactFiles: SourceFile[];
  usage: string;
  usageHighlighted: string;
  /** Full document rendered in the preview iframe. */
  previewDoc: string;
}

let highlighter: Promise<Highlighter> | undefined;

const getHighlighter = () => {
  highlighter ??= createHighlighter({
    themes: ['synthwave-84'],
    langs: ['html', 'css', 'javascript', 'tsx', 'bash'],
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

const pascalFileIn = (dir: string) => {
  const file = fs.readdirSync(dir).find((name) => name.endsWith('.tsx'));
  if (!file) throw new Error(`No React component in ${dir}`);
  return file;
};

export interface ComponentSources {
  html: string;
  css: string;
  js?: string;
  reactFile: string;
  react: string;
}

/** The raw files of one component, as stored in the registry. */
export const getComponentSources = (category: string, slug: string): ComponentSources => {
  const dir = path.join(REGISTRY_DIR, category, slug);
  const reactFile = pascalFileIn(dir);

  return {
    html: read(category, slug, `${slug}.html`),
    css: read(category, slug, `${slug}.css`),
    js: fs.existsSync(path.join(dir, `${slug}.js`)) ? read(category, slug, `${slug}.js`) : undefined,
    reactFile,
    react: read(category, slug, reactFile),
  };
};

const loadComponent = async (category: string, meta: ComponentMeta): Promise<LoadedComponent> => {
  const { html, css, js, reactFile, react } = getComponentSources(category, meta.slug);
  const cssFile = await toFile(`${meta.slug}.css`, 'css', css);

  return {
    ...meta,
    category,
    htmlFiles: [
      await toFile(`${meta.slug}.html`, 'html', html),
      cssFile,
      ...(js ? [await toFile(`${meta.slug}.js`, 'javascript', js)] : []),
    ],
    reactFiles: [await toFile(reactFile, 'tsx', react), cssFile],
    usageHighlighted: await highlight(meta.usage, 'tsx'),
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
