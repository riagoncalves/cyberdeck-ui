# Cyberdeck UI

Copy-paste cyberpunk UI components for the web. Every component comes in two formats:

- **HTML + CSS** (plus a small vanilla JS file where it needs interactivity): works on any site or framework.
- **React (TSX) + CSS**: typed components, ready for Next.js, Vite or any React app.

No package to install and no dependencies: add the shared design tokens once, then copy what you need.

## Components

56 components in 9 categories.

| Category | Components |
| --- | --- |
| Buttons | Neon Button, Outline Button, Glitch Button, Bracket Button, Icon Button |
| Typography | Glitch Text, Neon Text, Terminal Prompt, Section Heading, Decrypt Text, Typewriter, Ticker |
| Cards | HUD Card, Skill Tile, Stat Card, Profile Card, Pricing Card |
| Forms | Text Input, Textarea, Search Input, Toggle Switch, Checkbox, Radio Group, Range Slider, Select |
| Navigation | Navbar, Segmented Control, Tabs, Breadcrumbs, Pagination, Stepper |
| Feedback | Alert, Progress Bar, Loader, Skeleton, Toast, Tooltip |
| Data Display | Chip List, Timeline, Terminal Window, Data Table, Status Badge, Radial Gauge, Avatar, Accordion, Keyboard Key |
| Overlays | Modal, Drawer, Dropdown Menu, Command Palette |
| Backgrounds & Effects | Cyber Grid, Circuit Pattern, Scanlines, Digital Rain, Glow Divider, HUD Frame |

All animations respect `prefers-reduced-motion`, and interactive components are built on native elements (`<dialog>`, `<details>`, checkboxes, radios, range inputs) with keyboard support.

## Development

Requires Node.js 24 (see `.nvmrc`) and Yarn 4 (`corepack enable`).

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build      # static site in out/
yarn start      # serve out/ locally
yarn lint
yarn typecheck  # also type-checks every React component in the registry
```

## How it works

```
registry/                  The components: the single source of truth
  tokens.css               Shared design tokens (colours, fonts, corner size)
  index.ts                 Typed catalogue: categories, names, descriptions, usage
  <category>/<slug>/
    <slug>.html            HTML version
    <slug>.css             Styles (shared by both versions)
    <slug>.js              Optional vanilla script
    <Name>.tsx             React version
src/
  app/                     Pages: home, /components, /components/[category], /docs/getting-started
  components/              Site UI: showcase, sidebar, copy button…
  lib/registry.ts          Reads the registry at build time, highlights code (Shiki), builds previews
  lib/seo.ts               Page metadata (canonical, Open Graph, Twitter) and JSON-LD structured data
  lib/llms.ts              Builds /llms.txt and /llms-full.txt for AI assistants
```

At build time, each component's files are read from `registry/`, highlighted with Shiki and turned into a preview document. Previews render in a sandboxed iframe from exactly the HTML, CSS and JS you copy, so what you see is what you get. The site itself uses the library's components.

## Adding a component

1. Create `registry/<category>/<slug>/` with `<slug>.html`, `<slug>.css`, an optional `<slug>.js` and a `<Name>.tsx` that imports `./<slug>.css`.
2. Prefix every class with `cy-` and use the tokens (`var(--cy-cyan)`, `var(--cy-font-mono)`, …) instead of hard-coded values.
3. Add an entry to the category in `registry/index.ts`: name, description, a React usage example and, if needed, `previewHeight` and `previewLayout`.
4. Run `yarn typecheck && yarn lint && yarn build`.

## SEO and AI discoverability

- `sitemap.xml`, `robots.txt` (search engines and AI crawlers explicitly allowed) and a web app manifest.
- Canonical URLs, Open Graph and Twitter cards on every page, with a generated social image (`/og.png`).
- JSON-LD: `WebSite`, `SoftwareSourceCode`, `CollectionPage` + `ItemList` per category, `TechArticle` and breadcrumbs.
- [`/llms.txt`](https://llmstxt.org) (an overview with links to every component) and `/llms-full.txt` (the tokens and every component's full source), both generated from the registry.
- Favicon in `src/app/icon.svg`; the Apple touch icon and social image are rendered at build time with `next/og`.

## Deployment

Static export, ready for Netlify: `netlify.toml` sets the build command (`yarn build`), the publish directory (`out`) and Node 24.

Analytics use [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/), which is cookieless. Set `NEXT_PUBLIC_CF_BEACON_TOKEN` in the Netlify environment variables to turn it on. Builds without it, such as local ones, don't load the beacon.

## License

MIT
