import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    // App Router only, and registry snippets use plain <a> on purpose.
    rules: { '@next/next/no-html-link-for-pages': 'off' },
  },
  {
    // Registry components are copied into any React app, not just Next.js,
    // and the PNG routes are rendered by next/og, not a browser.
    files: ['registry/**', 'src/app/**/*.png/route.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts'] },
];

export default eslintConfig;
