# Contributing to Cyberdeck UI

Thanks for wanting to help. Bug fixes, new components, accessibility improvements and docs fixes are all welcome.

## Before you start

- **Bugs and small fixes:** open a pull request directly. If you're not sure it's a bug, open an issue first.
- **New components or bigger changes:** open an issue describing the idea before writing code, so we can agree on the API and scope. Every component ships in five formats, so it's a fair amount of work to throw away.

## Setup

You need Node.js 24 (see `.nvmrc`) and Yarn 4.

```bash
corepack enable
yarn install
yarn dev        # http://localhost:3000
```

## How the repo is organised

Every component lives in `registry/<category>/<slug>/`, in five formats that share one stylesheet:

| File | Format |
| --- | --- |
| `<slug>.html` | HTML. Also what the site's live preview renders. |
| `<slug>.css` | Styles, shared by every format |
| `<slug>.js` | Optional vanilla script for the HTML version |
| `<Name>.tsx` | React |
| `<Name>.vue` | Vue 3.5+ (`<script setup lang="ts">`) |
| `<slug>.component.ts` | Angular 20+ (standalone, signal inputs) |
| `<Name>.svelte` | Svelte 5.20+ (runes) |

`registry/index.ts` is the catalogue: each component's name, description, preview settings and a usage example per framework. `registry/tokens.css` holds the shared design tokens. The site in `src/` reads all of this at build time, so you never edit the site to add a component.

## Changing a component

A change to one format usually belongs in all of them. If you fix a bug in the React version, check whether the Vue, Angular, Svelte and HTML versions have it too, and keep their markup, class names and ARIA attributes in step. The CSS is shared, so all formats must render the same markup.

## Adding a component

1. Create `registry/<category>/<slug>/` with `<slug>.html`, `<slug>.css` and, if it needs interactivity, `<slug>.js`.
2. Add the four framework versions, each loading `./<slug>.css`:
   - **React** (`<Name>.tsx`): `import './<slug>.css'`. Start with `'use client'` if it uses hooks.
   - **Vue** (`<Name>.vue`): `import './<slug>.css'` in `<script setup lang="ts">`. Use `defineModel` for anything users should bind with `v-model`.
   - **Angular** (`<slug>.component.ts`): a standalone component with `styleUrl: './<slug>.css'` and `encapsulation: ViewEncapsulation.None`. Use signal `input()` and `model()`.
     - Composite components use an element selector (`cy-<slug>`) with `host: { style: 'display: contents' }`.
     - Thin wrappers around a native element use an attribute selector, like `button[cyNeonButton]`.
     - A static `title="…"` on the component tag stays on the host element as a real attribute. Remove it with `'[attr.title]': 'null'` in `host`, or the whole component gets a tooltip.
   - **Svelte** (`<Name>.svelte`): `import './<slug>.css'` in `<script lang="ts">`. Use `$props()`, and `$bindable()` for anything users should bind with `bind:`.
3. Add an entry to its category in `registry/index.ts`: `slug`, `name`, `description`, a `usage` example for `react`, `vue`, `angular` and `svelte`, and `previewHeight` / `previewLayout` if the default preview doesn't fit.

## Style rules

- Prefix every class with `cy-` and every custom property with `--cy-`, so nothing clashes with the styles of the site it's pasted into.
- Use the tokens (`var(--cy-cyan)`, `var(--cy-font-mono)`, `var(--cy-cut)`, …) instead of hard-coded colours and fonts.
- No runtime dependencies. A component must work after copying its files, with nothing to install besides the framework itself.
- Prefer native elements (`<dialog>`, `<details>`, checkboxes, radios, range inputs) over rebuilding them, so keyboard and screen reader support come built in.
- Turn every animation off under `prefers-reduced-motion: reduce`.
- Hide purely decorative elements with `aria-hidden="true"`.

## Before opening a pull request

Run the same checks the project relies on:

```bash
yarn typecheck  # the site and every React, Vue, Angular and Svelte component
yarn lint
yarn build
```

Then check your change in the browser with `yarn dev`, including keyboard-only use for anything interactive.

## Commits and pull requests

- Write commit messages as [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(forms): add a date input` or `fix(tabs): keep focus on the selected tab`.
- Keep each pull request to one change. Describe what it does and why, and add a screenshot or short clip for visual changes.
- Link the issue it closes, if there is one.

## License

By contributing, you agree that your contributions are licensed under the project's [MIT License](LICENSE).
