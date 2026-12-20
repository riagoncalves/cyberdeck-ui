/**
 * The component catalogue. Each entry's files live in registry/<category>/<slug>/:
 *   <slug>.html, <slug>.css and an optional <slug>.js (HTML),
 *   <PascalName>.tsx (React), <PascalName>.vue (Vue), <slug>.component.ts (Angular)
 *   and <PascalName>.svelte (Svelte). A few components ship more than one .vue or .svelte file.
 */

/** The frameworks every component ships for, besides plain HTML. */
export type Framework = 'react' | 'vue' | 'angular' | 'svelte';

export interface ComponentMeta {
  slug: string;
  name: string;
  description: string;
  /** Usage example per framework, shown under that framework's source. */
  usage: Record<Framework, string>;
  /** Preview iframe height in px. */
  previewHeight?: number;
  /**
   * center: side by side, centred (default).
   * stack: one per row, up to a readable width (forms, alerts, tables).
   * fill: edge to edge, for full-bleed components like backgrounds.
   * top: centred horizontally, pinned to the top, for triggers that open downwards (menus).
   */
  previewLayout?: 'center' | 'stack' | 'fill' | 'top';
}

export interface CategoryMeta {
  slug: string;
  name: string;
  description: string;
  components: ComponentMeta[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'buttons',
    name: 'Buttons',
    description: 'Cut-corner, outlined, glitching and bracketed buttons.',
    components: [
      {
        slug: 'neon-button',
        name: 'Neon Button',
        description: 'The primary action: solid yellow with clipped corners, turning cyan on hover and focus.',
        usage: {
          react: `<NeonButton onClick={jackIn}>Jack in</NeonButton>`,
          vue: `<NeonButton @click="jackIn">Jack in</NeonButton>`,
          angular: `<button cyNeonButton type="button" (click)="jackIn()">Jack in</button>`,
          svelte: `<NeonButton onclick={jackIn}>Jack in</NeonButton>`,
        },
      },
      {
        slug: 'outline-button',
        name: 'Outline Button',
        description: 'A secondary action with a neon border and glow. Comes in cyan and pink.',
        usage: {
          react: `<OutlineButton>Get in touch</OutlineButton>\n<OutlineButton tone="pink">Abort</OutlineButton>`,
          vue: `<OutlineButton>Get in touch</OutlineButton>\n<OutlineButton tone="pink">Abort</OutlineButton>`,
          angular: `<button cyOutlineButton type="button">Get in touch</button>\n<button cyOutlineButton tone="pink" type="button">Abort</button>`,
          svelte: `<OutlineButton>Get in touch</OutlineButton>\n<OutlineButton tone="pink">Abort</OutlineButton>`,
        },
      },
      {
        slug: 'glitch-button',
        name: 'Glitch Button',
        description: 'The label splits into cyan and magenta slices on hover and keyboard focus.',
        usage: {
          react: `<GlitchButton>Hack the grid</GlitchButton>`,
          vue: `<GlitchButton text="Hack the grid" />`,
          angular: `<button cyGlitchButton text="Hack the grid" type="button"></button>`,
          svelte: `<GlitchButton text="Hack the grid" />`,
        },
      },
      {
        slug: 'bracket-button',
        name: 'Bracket Button',
        description: 'A minimal terminal-style button whose brackets spread apart on hover.',
        usage: {
          react: `<BracketButton>Execute</BracketButton>`,
          vue: `<BracketButton>Execute</BracketButton>`,
          angular: `<button cyBracketButton type="button">Execute</button>`,
          svelte: `<BracketButton>Execute</BracketButton>`,
        },
      },
      {
        slug: 'icon-button',
        name: 'Icon Button',
        description: 'A square, glowing icon-only button with a required accessible label.',
        usage: {
          react: `<IconButton label="Back to top" onClick={scrollToTop}>\n  <ChevronUpIcon aria-hidden="true" />\n</IconButton>`,
          vue: `<IconButton label="Back to top" @click="scrollToTop">\n  <ChevronUpIcon aria-hidden="true" />\n</IconButton>`,
          angular: `<button cyIconButton label="Back to top" type="button" (click)="scrollToTop()">\n  <svg aria-hidden="true">…</svg>\n</button>`,
          svelte: `<IconButton label="Back to top" onclick={scrollToTop}>\n  <ChevronUpIcon aria-hidden="true" />\n</IconButton>`,
        },
      },
    ],
  },
  {
    slug: 'typography',
    name: 'Typography',
    description: 'Glitching headlines, neon signs, terminal prompts, typewriters, tickers and decrypting text.',
    components: [
      {
        slug: 'glitch-text',
        name: 'Glitch Text',
        description: 'A headline that glitches into cyan and magenta every few seconds, or only on hover.',
        usage: {
          react: `<GlitchText text="Night Shift" />\n<GlitchText text="Projects" as="h2" hoverOnly />`,
          vue: `<GlitchText text="Night Shift" />\n<GlitchText text="Projects" as="h2" hoverOnly />`,
          angular: `<h1 cyGlitchText text="Night Shift"></h1>\n<h2 cyGlitchText text="Projects" hoverOnly></h2>`,
          svelte: `<GlitchText text="Night Shift" />\n<GlitchText text="Projects" as="h2" hoverOnly />`,
        },
        previewHeight: 220,
      },
      {
        slug: 'neon-text',
        name: 'Neon Text',
        description: 'Glowing sign text in four colours, with an optional loose-wire flicker.',
        usage: {
          react: `<NeonText>Open 24/7</NeonText>\n<NeonText tone="pink" flicker>No signal</NeonText>`,
          vue: `<NeonText>Open 24/7</NeonText>\n<NeonText tone="pink" flicker>No signal</NeonText>`,
          angular: `<p cyNeonText>Open 24/7</p>\n<p cyNeonText tone="pink" flicker>No signal</p>`,
          svelte: `<NeonText>Open 24/7</NeonText>\n<NeonText tone="pink" flicker>No signal</NeonText>`,
        },
      },
      {
        slug: 'terminal-prompt',
        name: 'Terminal Prompt',
        description: 'A mono label with a prompt arrow and a blinking cursor.',
        usage: {
          react: `<TerminalPrompt>Hi, I'm</TerminalPrompt>`,
          vue: `<TerminalPrompt>Hi, I'm</TerminalPrompt>`,
          angular: `<p cyTerminalPrompt>Hi, I'm</p>`,
          svelte: `<TerminalPrompt>Hi, I'm</TerminalPrompt>`,
        },
        previewHeight: 140,
      },
      {
        slug: 'section-heading',
        name: 'Section Heading',
        description: 'Numbered section title with a glowing divider and subtitle. Glitches on hover.',
        usage: {
          react: `<SectionHeading index={1} title="Projects" subtitle="Things I've built and launched" />`,
          vue: `<SectionHeading :index="1" title="Projects" subtitle="Things I've built and launched" />`,
          angular: `<cy-section-heading [index]="1" title="Projects" subtitle="Things I've built and launched" />`,
          svelte: `<SectionHeading index={1} title="Projects" subtitle="Things I've built and launched" />`,
        },
        previewHeight: 260,
      },
      {
        slug: 'decrypt-text',
        name: 'Decrypt Text',
        description: 'Scrambled glyphs resolve into the real text on load and on hover. Screen readers get the text immediately.',
        usage: {
          react: `<DecryptText text="Access granted. Welcome back, operator." />`,
          vue: `<DecryptText text="Access granted. Welcome back, operator." />`,
          angular: `<cy-decrypt-text text="Access granted. Welcome back, operator." />`,
          svelte: `<DecryptText text="Access granted. Welcome back, operator." />`,
        },
        previewHeight: 160,
      },
      {
        slug: 'typewriter',
        name: 'Typewriter',
        description: 'Types out a list of phrases one by one, deleting and looping. Screen readers get the full text once.',
        usage: {
          react: `const phrases = ['Booting neural link…', 'Bypassing ICE…', 'Access granted.'];\n\n<Typewriter phrases={phrases} />`,
          vue: `<script setup lang="ts">\nconst phrases = ['Booting neural link…', 'Bypassing ICE…', 'Access granted.'];\n</script>\n\n<template>\n  <Typewriter :phrases="phrases" />\n</template>`,
          angular: `<!-- In the component: phrases = ['Booting neural link…', 'Bypassing ICE…', 'Access granted.']; -->\n<p cyTypewriter [phrases]="phrases"></p>`,
          svelte: `<script lang="ts">\n  const phrases = ['Booting neural link…', 'Bypassing ICE…', 'Access granted.'];\n</script>\n\n<Typewriter {phrases} />`,
        },
        previewHeight: 160,
      },
      {
        slug: 'ticker',
        name: 'Ticker',
        description: 'A scrolling news ticker with a live label. Pauses on hover and stops for reduced motion.',
        usage: {
          react: `<Ticker\n  label="Live"\n  items={['Grid sector 7 back online', 'Transit line 3 delayed 12 min', 'Market index +2.4%']}\n/>`,
          vue: `<Ticker\n  label="Live"\n  :items="['Grid sector 7 back online', 'Transit line 3 delayed 12 min', 'Market index +2.4%']"\n/>`,
          angular: `<cy-ticker\n  label="Live"\n  [items]="['Grid sector 7 back online', 'Transit line 3 delayed 12 min', 'Market index +2.4%']"\n/>`,
          svelte: `<Ticker\n  label="Live"\n  items={['Grid sector 7 back online', 'Transit line 3 delayed 12 min', 'Market index +2.4%']}\n/>`,
        },
        previewHeight: 140,
        previewLayout: 'fill',
      },
    ],
  },
  {
    slug: 'cards',
    name: 'Cards',
    description: 'HUD-framed project cards, skill tiles, stats, profiles and pricing.',
    components: [
      {
        slug: 'hud-card',
        name: 'HUD Card',
        description: 'A project card with corner brackets that grow and glow on hover, plus tech tags.',
        usage: {
          react: `<HudCard index={1} title="Ghostline" href="https://github.com/…" tags={['Rust', 'WebRTC']}>\n  An encrypted messaging relay.\n</HudCard>`,
          vue: `<HudCard :index="1" title="Ghostline" href="https://github.com/…" :tags="['Rust', 'WebRTC']">\n  An encrypted messaging relay.\n</HudCard>`,
          angular: `<cy-hud-card [index]="1" title="Ghostline" href="https://github.com/…" [tags]="['Rust', 'WebRTC']">\n  An encrypted messaging relay.\n</cy-hud-card>`,
          svelte: `<HudCard index={1} title="Ghostline" href="https://github.com/…" tags={['Rust', 'WebRTC']}>\n  An encrypted messaging relay.\n</HudCard>`,
        },
        previewHeight: 360,
      },
      {
        slug: 'skill-tile',
        name: 'Skill Tile',
        description: 'Small icon tiles with a per-tile accent colour, for skills or features.',
        usage: {
          react: `<ul className="cy-skill-grid">\n  <SkillTile label="Frontend" icon={<CodeIcon />} />\n  <SkillTile label="Databases" icon={<DbIcon />} accent="var(--cy-pink)" />\n</ul>`,
          vue: `<ul class="cy-skill-grid">\n  <SkillTile label="Frontend"><CodeIcon /></SkillTile>\n  <SkillTile label="Databases" accent="var(--cy-pink)"><DbIcon /></SkillTile>\n</ul>`,
          angular: `<ul class="cy-skill-grid">\n  <li cySkillTile label="Frontend"><svg aria-hidden="true">…</svg></li>\n  <li cySkillTile label="Databases" accent="var(--cy-pink)"><svg aria-hidden="true">…</svg></li>\n</ul>`,
          svelte: `{#snippet code()}<CodeIcon />{/snippet}\n{#snippet db()}<DbIcon />{/snippet}\n\n<ul class="cy-skill-grid">\n  <SkillTile label="Frontend" icon={code} />\n  <SkillTile label="Databases" icon={db} accent="var(--cy-pink)" />\n</ul>`,
        },
        previewHeight: 220,
      },
      {
        slug: 'stat-card',
        name: 'Stat Card',
        description: 'A big glowing number with a segmented meter and a caption.',
        usage: {
          react: `<StatCard label="Neural sync" value={72} unit="%" delta="▲ 4.2% since last boot" />`,
          vue: `<StatCard label="Neural sync" :value="72" unit="%" delta="▲ 4.2% since last boot" />`,
          angular: `<cy-stat-card label="Neural sync" [value]="72" unit="%" delta="▲ 4.2% since last boot" />`,
          svelte: `<StatCard label="Neural sync" value={72} unit="%" delta="▲ 4.2% since last boot" />`,
        },
        previewHeight: 260,
      },
      {
        slug: 'profile-card',
        name: 'Profile Card',
        description: 'A hexagonal avatar with a status dot, name, role and a row of stats.',
        usage: {
          react: `<ProfileCard\n  name="Kira Vance"\n  role="Netrunner · Level 42"\n  initials="KV"\n  status="online"\n  stats={[{ label: 'Rep', value: '9.8k' }, { label: 'Gigs', value: '142' }]}\n/>`,
          vue: `<ProfileCard\n  name="Kira Vance"\n  role="Netrunner · Level 42"\n  initials="KV"\n  status="online"\n  :stats="[{ label: 'Rep', value: '9.8k' }, { label: 'Gigs', value: '142' }]"\n/>`,
          angular: `<cy-profile-card\n  name="Kira Vance"\n  role="Netrunner · Level 42"\n  initials="KV"\n  status="online"\n  [stats]="[{ label: 'Rep', value: '9.8k' }, { label: 'Gigs', value: '142' }]"\n/>`,
          svelte: `<ProfileCard\n  name="Kira Vance"\n  role="Netrunner · Level 42"\n  initials="KV"\n  status="online"\n  stats={[{ label: 'Rep', value: '9.8k' }, { label: 'Gigs', value: '142' }]}\n/>`,
        },
        previewHeight: 280,
      },
      {
        slug: 'pricing-card',
        name: 'Pricing Card',
        description: 'A pricing tier with a feature list and call to action. The featured variant switches to yellow.',
        usage: {
          react: `<PricingCard\n  tier="Runner"\n  price="€19"\n  period="/ month"\n  description="For crews who ship every night."\n  features={['Unlimited projects', 'Encrypted uplinks', 'Priority support']}\n  cta={{ label: 'Jack in', href: '/signup' }}\n  featured\n  badge="Most popular"\n/>`,
          vue: `<PricingCard\n  tier="Runner"\n  price="€19"\n  period="/ month"\n  description="For crews who ship every night."\n  :features="['Unlimited projects', 'Encrypted uplinks', 'Priority support']"\n  :cta="{ label: 'Jack in', href: '/signup' }"\n  featured\n  badge="Most popular"\n/>`,
          angular: `<cy-pricing-card\n  tier="Runner"\n  price="€19"\n  period="/ month"\n  description="For crews who ship every night."\n  [features]="['Unlimited projects', 'Encrypted uplinks', 'Priority support']"\n  [cta]="{ label: 'Jack in', href: '/signup' }"\n  featured\n  badge="Most popular"\n/>`,
          svelte: `<PricingCard\n  tier="Runner"\n  price="€19"\n  period="/ month"\n  description="For crews who ship every night."\n  features={['Unlimited projects', 'Encrypted uplinks', 'Priority support']}\n  cta={{ label: 'Jack in', href: '/signup' }}\n  featured\n  badge="Most popular"\n/>`,
        },
        previewHeight: 520,
      },
    ],
  },
  {
    slug: 'forms',
    name: 'Forms',
    description: 'Inputs, search, selects, switches, checkboxes, radios and sliders, all keyboard-accessible.',
    components: [
      {
        slug: 'text-input',
        name: 'Text Input',
        description: 'A labelled mono input with a cyan focus glow and an error state.',
        usage: {
          react: `<TextInput id="handle" label="Handle" placeholder="operator_01" />\n<TextInput id="email" label="Email" type="email" error="Enter a valid email address." />`,
          vue: `<TextInput id="handle" v-model="handle" label="Handle" placeholder="operator_01" />\n<TextInput id="email" v-model="email" label="Email" type="email" error="Enter a valid email address." />`,
          angular: `<cy-text-input inputId="handle" label="Handle" placeholder="operator_01" [(value)]="handle" />\n<cy-text-input inputId="email" label="Email" type="email" error="Enter a valid email address." [(value)]="email" />`,
          svelte: `<TextInput id="handle" label="Handle" placeholder="operator_01" bind:value={handle} />\n<TextInput id="email" label="Email" type="email" error="Enter a valid email address." bind:value={email} />`,
        },
        previewHeight: 280,
        previewLayout: 'stack',
      },
      {
        slug: 'textarea',
        name: 'Textarea',
        description: 'The multi-line companion to the text input.',
        usage: {
          react: `<Textarea id="message" label="Message" placeholder="Transmit your message..." />`,
          vue: `<Textarea id="message" v-model="message" label="Message" placeholder="Transmit your message..." />`,
          angular: `<cy-textarea inputId="message" label="Message" placeholder="Transmit your message..." [(value)]="message" />`,
          svelte: `<Textarea id="message" label="Message" placeholder="Transmit your message..." bind:value={message} />`,
        },
        previewHeight: 240,
        previewLayout: 'stack',
      },
      {
        slug: 'search-input',
        name: 'Search Input',
        description: 'A search field with an icon and a keyboard shortcut ("/" by default) that focuses it from anywhere.',
        usage: {
          react: `<SearchInput label="Search the archive" onChange={(event) => setQuery(event.target.value)} />`,
          vue: `<SearchInput v-model="query" label="Search the archive" />`,
          angular: `<cy-search-input label="Search the archive" [(value)]="query" />`,
          svelte: `<SearchInput label="Search the archive" bind:value={query} />`,
        },
        previewHeight: 160,
        previewLayout: 'stack',
      },
      {
        slug: 'toggle-switch',
        name: 'Toggle Switch',
        description: 'An on/off switch built on a real checkbox with role="switch".',
        usage: {
          react: `<ToggleSwitch label="Stealth mode" defaultChecked />`,
          vue: `<ToggleSwitch v-model="stealth" label="Stealth mode" />`,
          angular: `<cy-toggle-switch label="Stealth mode" [(checked)]="stealth" />`,
          svelte: `<ToggleSwitch label="Stealth mode" bind:checked={stealth} />`,
        },
      },
      {
        slug: 'checkbox',
        name: 'Checkbox',
        description: 'A square magenta checkbox with an animated check mark.',
        usage: {
          react: `<Checkbox defaultChecked>Install cyberware</Checkbox>`,
          vue: `<Checkbox v-model="cyberware">Install cyberware</Checkbox>`,
          angular: `<cy-checkbox [(checked)]="cyberware">Install cyberware</cy-checkbox>`,
          svelte: `<Checkbox bind:checked={cyberware}>Install cyberware</Checkbox>`,
        },
      },
      {
        slug: 'radio-group',
        name: 'Radio Group',
        description: 'A fieldset of selectable rows with diamond markers and optional descriptions.',
        usage: {
          react: `<RadioGroup\n  legend="Choose your class"\n  name="class"\n  defaultValue="runner"\n  options={[\n    { value: 'runner', label: 'Runner', description: 'Fast, quiet, always on the move' },\n    { value: 'fixer', label: 'Fixer', description: 'Knows everyone, owes no one' },\n  ]}\n/>`,
          vue: `<RadioGroup\n  v-model="playerClass"\n  legend="Choose your class"\n  name="class"\n  :options="[\n    { value: 'runner', label: 'Runner', description: 'Fast, quiet, always on the move' },\n    { value: 'fixer', label: 'Fixer', description: 'Knows everyone, owes no one' },\n  ]"\n/>`,
          angular: `<cy-radio-group\n  legend="Choose your class"\n  name="class"\n  [options]="[\n    { value: 'runner', label: 'Runner', description: 'Fast, quiet, always on the move' },\n    { value: 'fixer', label: 'Fixer', description: 'Knows everyone, owes no one' },\n  ]"\n  [(value)]="playerClass"\n/>`,
          svelte: `<RadioGroup\n  legend="Choose your class"\n  name="class"\n  options={[\n    { value: 'runner', label: 'Runner', description: 'Fast, quiet, always on the move' },\n    { value: 'fixer', label: 'Fixer', description: 'Knows everyone, owes no one' },\n  ]}\n  bind:value={playerClass}\n/>`,
        },
        previewHeight: 340,
        previewLayout: 'stack',
      },
      {
        slug: 'range-slider',
        name: 'Range Slider',
        description: 'A native range input with a glowing filled track, a diamond thumb and a live value.',
        usage: {
          react: `<RangeSlider id="bandwidth" label="Bandwidth" defaultValue={64} onChange={setBandwidth} />`,
          vue: `<RangeSlider id="bandwidth" v-model="bandwidth" label="Bandwidth" />`,
          angular: `<cy-range-slider inputId="bandwidth" label="Bandwidth" [(value)]="bandwidth" />`,
          svelte: `<RangeSlider id="bandwidth" label="Bandwidth" bind:value={bandwidth} />`,
        },
        previewLayout: 'stack',
      },
      {
        slug: 'select',
        name: 'Select',
        description: 'A native select restyled to match the inputs, with a neon chevron.',
        usage: {
          react: `<Select\n  id="district"\n  label="District"\n  options={[{ value: 'neon-row', label: 'Neon Row' }, { value: 'skyline', label: 'Skyline' }]}\n/>`,
          vue: `<Select\n  id="district"\n  v-model="district"\n  label="District"\n  :options="[{ value: 'neon-row', label: 'Neon Row' }, { value: 'skyline', label: 'Skyline' }]"\n/>`,
          angular: `<cy-select\n  inputId="district"\n  label="District"\n  [options]="[{ value: 'neon-row', label: 'Neon Row' }, { value: 'skyline', label: 'Skyline' }]"\n  [(value)]="district"\n/>`,
          svelte: `<Select\n  id="district"\n  label="District"\n  options={[{ value: 'neon-row', label: 'Neon Row' }, { value: 'skyline', label: 'Skyline' }]}\n  bind:value={district}\n/>`,
        },
        previewLayout: 'stack',
      },
    ],
  },
  {
    slug: 'navigation',
    name: 'Navigation',
    description: 'Navbars, tabs, breadcrumbs, pagination, steppers and segmented controls.',
    components: [
      {
        slug: 'navbar',
        name: 'Navbar',
        description: 'A blurred top bar with a brand, mono links and a right-hand slot (here a language switcher).',
        usage: {
          react: `<Navbar\n  brand="Cyber"\n  brandAccent="deck"\n  links={[{ label: 'Projects', href: '/projects', current: true }, { label: 'Blog', href: '/blog' }]}\n  actions={<a href="/pt">PT</a>}\n/>`,
          vue: `<Navbar\n  brand="Cyber"\n  brandAccent="deck"\n  :links="[{ label: 'Projects', href: '/projects', current: true }, { label: 'Blog', href: '/blog' }]"\n>\n  <template #actions><a href="/pt">PT</a></template>\n</Navbar>`,
          angular: `<cy-navbar\n  brand="Cyber"\n  brandAccent="deck"\n  [links]="[{ label: 'Projects', href: '/projects', current: true }, { label: 'Blog', href: '/blog' }]"\n>\n  <a cyNavbarActions href="/pt">PT</a>\n</cy-navbar>`,
          svelte: `<Navbar\n  brand="Cyber"\n  brandAccent="deck"\n  links={[{ label: 'Projects', href: '/projects', current: true }, { label: 'Blog', href: '/blog' }]}\n>\n  {#snippet actions()}<a href="/pt">PT</a>{/snippet}\n</Navbar>`,
        },
        previewHeight: 180,
        previewLayout: 'fill',
      },
      {
        slug: 'segmented-control',
        name: 'Segmented Control',
        description: 'Radio buttons styled as a compact switcher, e.g. for language or view options.',
        usage: {
          react: `<SegmentedControl\n  label="Language"\n  name="lang"\n  defaultValue="en"\n  options={[{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }]}\n/>`,
          vue: `<SegmentedControl\n  v-model="lang"\n  label="Language"\n  name="lang"\n  :options="[{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }]"\n/>`,
          angular: `<cy-segmented-control\n  label="Language"\n  name="lang"\n  [options]="[{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }]"\n  [(value)]="lang"\n/>`,
          svelte: `<SegmentedControl\n  label="Language"\n  name="lang"\n  options={[{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }]}\n  bind:value={lang}\n/>`,
        },
      },
      {
        slug: 'tabs',
        name: 'Tabs',
        description: 'Accessible tabs with a glowing underline, arrow-key navigation and roving focus.',
        usage: {
          react: `<Tabs\n  label="System"\n  tabs={[\n    { id: 'status', label: 'Status', content: 'All systems nominal.' },\n    { id: 'logs', label: 'Logs', content: <LogList /> },\n  ]}\n/>`,
          vue: `<Tabs\n  label="System"\n  :tabs="[\n    { id: 'status', label: 'Status', content: 'All systems nominal.' },\n    { id: 'logs', label: 'Logs' },\n  ]"\n>\n  <template #logs><LogList /></template>\n</Tabs>`,
          angular: `<cy-tabs label="System">\n  <ng-template cyTab="status" label="Status">All systems nominal.</ng-template>\n  <ng-template cyTab="logs" label="Logs"><app-log-list /></ng-template>\n</cy-tabs>`,
          svelte: `{#snippet logs()}<LogList />{/snippet}\n\n<Tabs\n  label="System"\n  tabs={[\n    { id: 'status', label: 'Status', content: 'All systems nominal.' },\n    { id: 'logs', label: 'Logs', content: logs },\n  ]}\n/>`,
        },
        previewHeight: 220,
        previewLayout: 'stack',
      },
      {
        slug: 'breadcrumbs',
        name: 'Breadcrumbs',
        description: 'A mono breadcrumb trail with // separators.',
        usage: {
          react: `<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Ghost in the shell script' }]} />`,
          vue: `<Breadcrumbs :items="[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Ghost in the shell script' }]" />`,
          angular: `<cy-breadcrumbs [items]="[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Ghost in the shell script' }]" />`,
          svelte: `<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Ghost in the shell script' }]} />`,
        },
        previewHeight: 140,
      },
      {
        slug: 'pagination',
        name: 'Pagination',
        description: 'Page links with a clipped highlight on the current page and automatic gaps.',
        usage: {
          react: `<Pagination page={2} totalPages={12} hrefFor={(page) => \`/blog?page=\${page}\`} />`,
          vue: `<Pagination :page="2" :totalPages="12" :hrefFor="(page) => \`/blog?page=\${page}\`" />`,
          angular: `<!-- In the component: hrefFor = (page: number) => \`/blog?page=\${page}\`; -->\n<cy-pagination [page]="2" [totalPages]="12" [hrefFor]="hrefFor" />`,
          svelte: `<Pagination page={2} totalPages={12} hrefFor={(page) => \`/blog?page=\${page}\`} />`,
        },
        previewHeight: 140,
      },
      {
        slug: 'stepper',
        name: 'Stepper',
        description: 'Progress through a multi-step flow: completed, current and upcoming steps, with aria-current.',
        usage: {
          react: `<Stepper label="Setup progress" steps={['Identity', 'Implants', 'Loadout', 'Deploy']} current={2} />`,
          vue: `<Stepper label="Setup progress" :steps="['Identity', 'Implants', 'Loadout', 'Deploy']" :current="2" />`,
          angular: `<cy-stepper label="Setup progress" [steps]="['Identity', 'Implants', 'Loadout', 'Deploy']" [current]="2" />`,
          svelte: `<Stepper label="Setup progress" steps={['Identity', 'Implants', 'Loadout', 'Deploy']} current={2} />`,
        },
        previewHeight: 180,
        previewLayout: 'stack',
      },
    ],
  },
  {
    slug: 'feedback',
    name: 'Feedback',
    description: 'Alerts, progress, loaders, skeletons, toasts and tooltips.',
    components: [
      {
        slug: 'alert',
        name: 'Alert',
        description: 'Info, success, warning and danger messages with the right ARIA role for each.',
        usage: {
          react: `<Alert title="Uplink established">Secure channel to the grid is online.</Alert>\n<Alert tone="danger" title="Intrusion detected">ICE breached on node 7.</Alert>`,
          vue: `<Alert title="Uplink established">Secure channel to the grid is online.</Alert>\n<Alert tone="danger" title="Intrusion detected">ICE breached on node 7.</Alert>`,
          angular: `<cy-alert title="Uplink established">Secure channel to the grid is online.</cy-alert>\n<cy-alert tone="danger" title="Intrusion detected">ICE breached on node 7.</cy-alert>`,
          svelte: `<Alert title="Uplink established">Secure channel to the grid is online.</Alert>\n<Alert tone="danger" title="Intrusion detected">ICE breached on node 7.</Alert>`,
        },
        previewHeight: 380,
        previewLayout: 'stack',
      },
      {
        slug: 'progress-bar',
        name: 'Progress Bar',
        description: 'A segmented, glowing progress bar, plus an indeterminate scanning variant.',
        usage: {
          react: `<ProgressBar label="Flashing firmware" value={68} />\n<ProgressBar label="Scanning subnet" />`,
          vue: `<ProgressBar label="Flashing firmware" :value="68" />\n<ProgressBar label="Scanning subnet" />`,
          angular: `<cy-progress-bar label="Flashing firmware" [value]="68" />\n<cy-progress-bar label="Scanning subnet" />`,
          svelte: `<ProgressBar label="Flashing firmware" value={68} />\n<ProgressBar label="Scanning subnet" />`,
        },
        previewHeight: 220,
        previewLayout: 'stack',
      },
      {
        slug: 'loader',
        name: 'Loader',
        description: 'An equaliser-style loader with animated dots.',
        usage: {
          react: `<Loader label="Booting" />`,
          vue: `<Loader label="Booting" />`,
          angular: `<cy-loader label="Booting" />`,
          svelte: `<Loader label="Booting" />`,
        },
        previewHeight: 140,
      },
      {
        slug: 'skeleton',
        name: 'Skeleton',
        description: 'Placeholder lines and blocks with a scanning shimmer while content loads.',
        usage: {
          react: `<SkeletonGroup label="Loading profile">\n  <Skeleton shape="block" />\n  <Skeleton width="55%" height="1rem" />\n  <Skeleton width="35%" />\n  <Skeleton />\n  <Skeleton width="70%" />\n</SkeletonGroup>`,
          vue: `<SkeletonGroup label="Loading profile">\n  <Skeleton shape="block" />\n  <Skeleton width="55%" height="1rem" />\n  <Skeleton width="35%" />\n  <Skeleton />\n  <Skeleton width="70%" />\n</SkeletonGroup>`,
          angular: `<cy-skeleton-group label="Loading profile">\n  <cy-skeleton shape="block" />\n  <cy-skeleton width="55%" height="1rem" />\n  <cy-skeleton width="35%" />\n  <cy-skeleton />\n  <cy-skeleton width="70%" />\n</cy-skeleton-group>`,
          svelte: `<SkeletonGroup label="Loading profile">\n  <Skeleton shape="block" />\n  <Skeleton width="55%" height="1rem" />\n  <Skeleton width="35%" />\n  <Skeleton />\n  <Skeleton width="70%" />\n</SkeletonGroup>`,
        },
        previewHeight: 240,
      },
      {
        slug: 'toast',
        name: 'Toast',
        description: 'Slide-in notifications that dismiss themselves. React: a provider and a useToast() hook. Vue and Svelte: a toast() function. Angular: a ToastService.',
        usage: {
          react: `// Once, near the root:\n<ToastProvider>{children}</ToastProvider>\n\n// Anywhere inside:\nconst toast = useToast();\ntoast('Data shard uploaded to node 7');`,
          vue: `<script setup lang="ts">\nimport Toast, { toast } from './Toast.vue';\n</script>\n\n<template>\n  <!-- Render <Toast /> once, near the root -->\n  <Toast />\n  <NeonButton @click="toast('Data shard uploaded to node 7')">Upload shard</NeonButton>\n</template>`,
          angular: `<!-- Once, in the root component's template: -->\n<cy-toast-region />\n\n<!-- Anywhere, with protected toast = inject(ToastService); -->\n<button cyNeonButton type="button" (click)="toast.show('Data shard uploaded to node 7')">Upload shard</button>`,
          svelte: `<script lang="ts">\n  import Toast, { toast } from './Toast.svelte';\n</script>\n\n<!-- Render <Toast /> once, near the root -->\n<Toast />\n<NeonButton onclick={() => toast('Data shard uploaded to node 7')}>Upload shard</NeonButton>`,
        },
        previewHeight: 260,
      },
      {
        slug: 'tooltip',
        name: 'Tooltip',
        description: 'A CSS-only tooltip that also opens on keyboard focus, linked with aria-describedby.',
        usage: {
          react: `<Tooltip label="Encryption" content="AES-256 · keys rotated hourly" />`,
          vue: `<Tooltip label="Encryption" content="AES-256 · keys rotated hourly" />`,
          angular: `<cy-tooltip label="Encryption" content="AES-256 · keys rotated hourly" />`,
          svelte: `<Tooltip label="Encryption" content="AES-256 · keys rotated hourly" />`,
        },
        previewHeight: 180,
      },
    ],
  },
  {
    slug: 'data-display',
    name: 'Data Display',
    description: 'Chips, timelines, terminals, tables, gauges, avatars, accordions and keyboard keys.',
    components: [
      {
        slug: 'chip-list',
        name: 'Chip List',
        description: 'Small mono tags for technologies or categories, in cyan or pink.',
        usage: {
          react: `<ChipList items={['Ruby on Rails', 'React', 'TypeScript']} />\n<ChipList items={['netrunning']} tone="pink" />`,
          vue: `<ChipList :items="['Ruby on Rails', 'React', 'TypeScript']" />\n<ChipList :items="['netrunning']" tone="pink" />`,
          angular: `<cy-chip-list [items]="['Ruby on Rails', 'React', 'TypeScript']" />\n<cy-chip-list [items]="['netrunning']" tone="pink" />`,
          svelte: `<ChipList items={['Ruby on Rails', 'React', 'TypeScript']} />\n<ChipList items={['netrunning']} tone="pink" />`,
        },
      },
      {
        slug: 'timeline',
        name: 'Timeline',
        description: 'A vertical timeline with diamond markers. The current entry pulses.',
        usage: {
          react: `<Timeline\n  items={[\n    { period: '2025 — Present', title: 'Senior Engineer', org: 'Neotek Systems', meta: 'Remote' },\n    { period: '2021 — 2025', title: 'Software Engineer', org: 'Halcyon Labs' },\n  ]}\n/>`,
          vue: `<Timeline\n  :items="[\n    { period: '2025 — Present', title: 'Senior Engineer', org: 'Neotek Systems', meta: 'Remote' },\n    { period: '2021 — 2025', title: 'Software Engineer', org: 'Halcyon Labs' },\n  ]"\n/>`,
          angular: `<cy-timeline\n  [items]="[\n    { period: '2025 — Present', title: 'Senior Engineer', org: 'Neotek Systems', meta: 'Remote' },\n    { period: '2021 — 2025', title: 'Software Engineer', org: 'Halcyon Labs' },\n  ]"\n/>`,
          svelte: `<Timeline\n  items={[\n    { period: '2025 — Present', title: 'Senior Engineer', org: 'Neotek Systems', meta: 'Remote' },\n    { period: '2021 — 2025', title: 'Software Engineer', org: 'Halcyon Labs' },\n  ]}\n/>`,
        },
        previewHeight: 340,
        previewLayout: 'stack',
      },
      {
        slug: 'terminal-window',
        name: 'Terminal Window',
        description: 'A fake terminal for commands and output, with coloured status lines and a blinking cursor.',
        usage: {
          react: `<TerminalWindow\n  lines={[\n    { kind: 'command', text: 'ping grid.local' },\n    { kind: 'ok', text: '64 bytes from 10.0.0.1: time=0.42 ms' },\n  ]}\n/>`,
          vue: `<TerminalWindow\n  :lines="[\n    { kind: 'command', text: 'ping grid.local' },\n    { kind: 'ok', text: '64 bytes from 10.0.0.1: time=0.42 ms' },\n  ]"\n/>`,
          angular: `<cy-terminal-window\n  [lines]="[\n    { kind: 'command', text: 'ping grid.local' },\n    { kind: 'ok', text: '64 bytes from 10.0.0.1: time=0.42 ms' },\n  ]"\n/>`,
          svelte: `<TerminalWindow\n  lines={[\n    { kind: 'command', text: 'ping grid.local' },\n    { kind: 'ok', text: '64 bytes from 10.0.0.1: time=0.42 ms' },\n  ]}\n/>`,
        },
        previewHeight: 300,
        previewLayout: 'stack',
      },
      {
        slug: 'data-table',
        name: 'Data Table',
        description: 'A typed, generic table with a caption, numeric columns and custom cell renderers.',
        usage: {
          react: `<DataTable\n  caption="Active runners"\n  rows={runners}\n  rowKey={(r) => r.handle}\n  columns={[\n    { key: 'handle', header: 'Handle' },\n    { key: 'ping', header: 'Ping', numeric: true, render: (r) => \`\${r.ping} ms\` },\n  ]}\n/>`,
          vue: `<DataTable\n  caption="Active runners"\n  :rows="runners"\n  :rowKey="(r) => r.handle"\n  :columns="[\n    { key: 'handle', header: 'Handle' },\n    { key: 'ping', header: 'Ping', numeric: true },\n  ]"\n>\n  <template #ping="{ row }">{{ row.ping }} ms</template>\n</DataTable>`,
          angular: `<!--\n  In the component:\n  rowKey = (r: Runner) => r.handle;\n  columns: Column<Runner>[] = [\n    { key: 'handle', header: 'Handle' },\n    { key: 'ping', header: 'Ping', numeric: true, render: (r) => \`\${r.ping} ms\` },\n  ];\n-->\n<cy-data-table caption="Active runners" [rows]="runners" [rowKey]="rowKey" [columns]="columns" />`,
          svelte: `<DataTable\n  caption="Active runners"\n  rows={runners}\n  rowKey={(r) => r.handle}\n  columns={[\n    { key: 'handle', header: 'Handle' },\n    { key: 'ping', header: 'Ping', numeric: true, render: (r) => \`\${r.ping} ms\` },\n  ]}\n/>`,
        },
        previewHeight: 300,
        previewLayout: 'stack',
      },
      {
        slug: 'status-badge',
        name: 'Status Badge',
        description: 'Online, away, offline and alert badges with a glowing (pulsing) dot.',
        usage: {
          react: `<StatusBadge status="online" />\n<StatusBadge status="alert">Breach</StatusBadge>`,
          vue: `<StatusBadge status="online" />\n<StatusBadge status="alert">Breach</StatusBadge>`,
          angular: `<cy-status-badge status="online" />\n<cy-status-badge status="alert">Breach</cy-status-badge>`,
          svelte: `<StatusBadge status="online" />\n<StatusBadge status="alert">Breach</StatusBadge>`,
        },
        previewHeight: 140,
      },
      {
        slug: 'radial-gauge',
        name: 'Radial Gauge',
        description: 'A circular meter with a tick ring and a glowing arc, in four colours. Uses role="meter".',
        usage: {
          react: `<RadialGauge label="Neural sync" value={72} />\n<RadialGauge label="Core heat" value={38} tone="pink" />`,
          vue: `<RadialGauge label="Neural sync" :value="72" />\n<RadialGauge label="Core heat" :value="38" tone="pink" />`,
          angular: `<cy-radial-gauge label="Neural sync" [value]="72" />\n<cy-radial-gauge label="Core heat" [value]="38" tone="pink" />`,
          svelte: `<RadialGauge label="Neural sync" value={72} />\n<RadialGauge label="Core heat" value={38} tone="pink" />`,
        },
        previewHeight: 260,
      },
      {
        slug: 'avatar',
        name: 'Avatar',
        description: 'A hexagonal avatar with a gradient ring, initials or a photo, a status dot and a stacked group.',
        usage: {
          react: `<Avatar name="Vex Kade" status="online" size="lg" />\n<Avatar name="Juno Ash" src="/juno.jpg" />`,
          vue: `<Avatar name="Vex Kade" status="online" size="lg" />\n<Avatar name="Juno Ash" src="/juno.jpg" />`,
          angular: `<cy-avatar name="Vex Kade" status="online" size="lg" />\n<cy-avatar name="Juno Ash" src="/juno.jpg" />`,
          svelte: `<Avatar name="Vex Kade" status="online" size="lg" />\n<Avatar name="Juno Ash" src="/juno.jpg" />`,
        },
        previewHeight: 180,
      },
      {
        slug: 'accordion',
        name: 'Accordion',
        description: 'Numbered collapsible sections on native <details>, optionally one open at a time.',
        usage: {
          react: `<Accordion\n  exclusive\n  defaultOpen={0}\n  items={[\n    { title: 'What is a cyberdeck?', content: <p>A portable rig for jacking into the net.</p> },\n    { title: 'Do I need to install anything?', content: <p>No. Copy and paste.</p> },\n  ]}\n/>`,
          vue: `<Accordion\n  exclusive\n  :defaultOpen="0"\n  :items="[\n    { title: 'What is a cyberdeck?', content: 'A portable rig for jacking into the net.' },\n    { title: 'Do I need to install anything?', content: 'No. Copy and paste.' },\n  ]"\n/>`,
          angular: `<cy-accordion exclusive [defaultOpen]="0">\n  <ng-template cyAccordionItem="What is a cyberdeck?"><p>A portable rig for jacking into the net.</p></ng-template>\n  <ng-template cyAccordionItem="Do I need to install anything?"><p>No. Copy and paste.</p></ng-template>\n</cy-accordion>`,
          svelte: `<Accordion\n  exclusive\n  defaultOpen={0}\n  items={[\n    { title: 'What is a cyberdeck?', content: 'A portable rig for jacking into the net.' },\n    { title: 'Do I need to install anything?', content: 'No. Copy and paste.' },\n  ]}\n/>`,
        },
        previewHeight: 320,
        previewLayout: 'stack',
      },
      {
        slug: 'kbd',
        name: 'Keyboard Key',
        description: 'Glowing keycaps for shortcuts, single keys or combinations, using nested <kbd>.',
        usage: {
          react: `<Kbd keys="Esc" />\n<Kbd keys={['Ctrl', 'K']} />`,
          vue: `<Kbd keys="Esc" />\n<Kbd :keys="['Ctrl', 'K']" />`,
          angular: `<cy-kbd keys="Esc" />\n<cy-kbd [keys]="['Ctrl', 'K']" />`,
          svelte: `<Kbd keys="Esc" />\n<Kbd keys={['Ctrl', 'K']} />`,
        },
        previewHeight: 180,
        previewLayout: 'stack',
      },
    ],
  },
  {
    slug: 'overlays',
    name: 'Overlays',
    description: 'Modals, drawers, dropdown menus and a command palette, built on native elements.',
    components: [
      {
        slug: 'modal',
        name: 'Modal',
        description: 'A HUD-framed dialog using native <dialog>: focus trapping, Escape to close and a blurred backdrop for free.',
        usage: {
          react: `const [open, setOpen] = useState(false);\n\n<Modal\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Confirm upload"\n  actions={<NeonButton onClick={upload}>Upload</NeonButton>}\n>\n  Push this shard to the public net?\n</Modal>`,
          vue: `<script setup lang="ts">\nconst open = ref(false);\n</script>\n\n<template>\n  <Modal v-model:open="open" title="Confirm upload">\n    Push this shard to the public net?\n    <template #actions><NeonButton @click="upload">Upload</NeonButton></template>\n  </Modal>\n</template>`,
          angular: `<!-- In the component: open = signal(false); -->\n<cy-modal [(open)]="open" title="Confirm upload">\n  Push this shard to the public net?\n  <button cyNeonButton cyModalActions type="button" (click)="upload()">Upload</button>\n</cy-modal>`,
          svelte: `<script lang="ts">\n  let open = $state(false);\n</script>\n\n<Modal bind:open title="Confirm upload">\n  Push this shard to the public net?\n  {#snippet actions()}<NeonButton onclick={upload}>Upload</NeonButton>{/snippet}\n</Modal>`,
        },
        previewHeight: 360,
      },
      {
        slug: 'drawer',
        name: 'Drawer',
        description: 'A side panel on native <dialog> that slides in from the right or left, with a pinned footer.',
        usage: {
          react: `<Drawer\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Loadout"\n  footer={<NeonButton onClick={equip}>Equip</NeonButton>}\n>\n  <LoadoutList />\n</Drawer>`,
          vue: `<Drawer v-model:open="open" title="Loadout">\n  <LoadoutList />\n  <template #footer><NeonButton @click="equip">Equip</NeonButton></template>\n</Drawer>`,
          angular: `<cy-drawer [(open)]="open" title="Loadout">\n  <app-loadout-list />\n  <button cyNeonButton cyDrawerFooter type="button" (click)="equip()">Equip</button>\n</cy-drawer>`,
          svelte: `<Drawer bind:open title="Loadout">\n  <LoadoutList />\n  {#snippet footer()}<NeonButton onclick={equip}>Equip</NeonButton>{/snippet}\n</Drawer>`,
        },
        previewHeight: 420,
      },
      {
        slug: 'dropdown-menu',
        name: 'Dropdown Menu',
        description: 'A menu button following the ARIA menu pattern: arrow keys, Home/End, Escape and click outside.',
        usage: {
          react: `<DropdownMenu\n  label="Actions"\n  items={[\n    { label: 'Scan network', shortcut: 'Ctrl S', onSelect: scan },\n    'separator',\n    { label: 'Wipe drive', danger: true, onSelect: wipe },\n  ]}\n/>`,
          vue: `<DropdownMenu\n  label="Actions"\n  :items="[\n    { label: 'Scan network', shortcut: 'Ctrl S', onSelect: scan },\n    'separator',\n    { label: 'Wipe drive', danger: true, onSelect: wipe },\n  ]"\n/>`,
          angular: `<!--\n  In the component:\n  items: MenuEntry[] = [\n      { label: 'Scan network', shortcut: 'Ctrl S', onSelect: () => this.scan() },\n      'separator',\n      { label: 'Wipe drive', danger: true, onSelect: () => this.wipe() },\n    ];\n-->\n<cy-dropdown-menu label="Actions" [items]="items" />`,
          svelte: `<DropdownMenu\n  label="Actions"\n  items={[\n    { label: 'Scan network', shortcut: 'Ctrl S', onSelect: scan },\n    'separator',\n    { label: 'Wipe drive', danger: true, onSelect: wipe },\n  ]}\n/>`,
        },
        previewHeight: 320,
        previewLayout: 'top',
      },
      {
        slug: 'command-palette',
        name: 'Command Palette',
        description: 'Ctrl/Cmd + K to open, type to filter, arrows and Enter to run. A combobox with a listbox inside a <dialog>.',
        usage: {
          react: `const [open, setOpen] = useState(false);\n\n<CommandPalette\n  open={open}\n  onOpenChange={setOpen}\n  commands={[\n    { id: 'scan', label: 'Scan network', group: 'System', run: scan },\n    { id: 'logout', label: 'Disconnect', group: 'Session', run: logout },\n  ]}\n/>`,
          vue: `<script setup lang="ts">\nconst open = ref(false);\n</script>\n\n<template>\n  <CommandPalette\n    v-model:open="open"\n    :commands="[\n      { id: 'scan', label: 'Scan network', group: 'System', run: scan },\n      { id: 'logout', label: 'Disconnect', group: 'Session', run: logout },\n    ]"\n  />\n</template>`,
          angular: `<!--\n  In the component:\n  open = signal(false);\n  commands: Command[] = [\n      { id: 'scan', label: 'Scan network', group: 'System', run: () => this.scan() },\n      { id: 'logout', label: 'Disconnect', group: 'Session', run: () => this.logout() },\n    ];\n-->\n<cy-command-palette [(open)]="open" [commands]="commands" />`,
          svelte: `<script lang="ts">\n  let open = $state(false);\n</script>\n\n<CommandPalette\n  bind:open\n  commands={[\n    { id: 'scan', label: 'Scan network', group: 'System', run: scan },\n    { id: 'logout', label: 'Disconnect', group: 'Session', run: logout },\n  ]}\n/>`,
        },
        previewHeight: 460,
      },
    ],
  },
  {
    slug: 'backgrounds',
    name: 'Backgrounds & Effects',
    description: 'Perspective grids, circuit boards, scanlines, digital rain, dividers and HUD frames.',
    components: [
      {
        slug: 'cyber-grid',
        name: 'Cyber Grid',
        description: 'An animated perspective floor with a glowing horizon, for hero sections.',
        usage: {
          react: `<CyberGrid>\n  <h2>Welcome to the grid</h2>\n</CyberGrid>`,
          vue: `<CyberGrid>\n  <h2>Welcome to the grid</h2>\n</CyberGrid>`,
          angular: `<cy-cyber-grid>\n  <h2>Welcome to the grid</h2>\n</cy-cyber-grid>`,
          svelte: `<CyberGrid>\n  <h2>Welcome to the grid</h2>\n</CyberGrid>`,
        },
        previewHeight: 360,
        previewLayout: 'fill',
      },
      {
        slug: 'circuit-pattern',
        name: 'Circuit Pattern',
        description: 'A seamless circuit-board background with a pulse of current sweeping across. CSS only.',
        usage: {
          react: `<CircuitPattern>\n  <h2>Signal routing</h2>\n  <p>Content sits on top of the board.</p>\n</CircuitPattern>`,
          vue: `<CircuitPattern>\n  <h2>Signal routing</h2>\n  <p>Content sits on top of the board.</p>\n</CircuitPattern>`,
          angular: `<cy-circuit-pattern>\n  <h2>Signal routing</h2>\n  <p>Content sits on top of the board.</p>\n</cy-circuit-pattern>`,
          svelte: `<CircuitPattern>\n  <h2>Signal routing</h2>\n  <p>Content sits on top of the board.</p>\n</CircuitPattern>`,
        },
        previewHeight: 320,
        previewLayout: 'fill',
      },
      {
        slug: 'scanlines',
        name: 'Scanlines',
        description: 'A CRT scanline overlay for a single element or the whole screen.',
        usage: {
          react: `<Scanlines>\n  <YourContent />\n</Scanlines>\n\n// Whole page:\n<Scanlines screen />`,
          vue: `<Scanlines>\n  <YourContent />\n</Scanlines>\n\n<!-- Whole page: -->\n<Scanlines screen />`,
          angular: `<div cyScanlines>\n  <app-your-content />\n</div>\n\n<!-- Whole page: -->\n<div cyScanlines screen></div>`,
          svelte: `<Scanlines>\n  <YourContent />\n</Scanlines>\n\n<!-- Whole page: -->\n<Scanlines screen />`,
        },
        previewHeight: 240,
      },
      {
        slug: 'digital-rain',
        name: 'Digital Rain',
        description: 'Falling glyph columns on a canvas. Pauses off-screen and respects reduced motion.',
        usage: {
          react: `<DigitalRain>Decoding the stream</DigitalRain>`,
          vue: `<DigitalRain>Decoding the stream</DigitalRain>`,
          angular: `<cy-digital-rain>Decoding the stream</cy-digital-rain>`,
          svelte: `<DigitalRain>Decoding the stream</DigitalRain>`,
        },
        previewHeight: 320,
        previewLayout: 'fill',
      },
      {
        slug: 'glow-divider',
        name: 'Glow Divider',
        description: 'A fading neon rule with a diamond or a label in the middle.',
        usage: {
          react: `<GlowDivider />\n<GlowDivider label="End of transmission" />`,
          vue: `<GlowDivider />\n<GlowDivider label="End of transmission" />`,
          angular: `<cy-glow-divider />\n<cy-glow-divider label="End of transmission" />`,
          svelte: `<GlowDivider />\n<GlowDivider label="End of transmission" />`,
        },
        previewLayout: 'stack',
      },
      {
        slug: 'hud-frame',
        name: 'HUD Frame',
        description: 'Corner brackets for any container, in any colour.',
        usage: {
          react: `<HudFrame accent="var(--cy-pink)">\n  <p>Anything goes in here.</p>\n</HudFrame>`,
          vue: `<HudFrame accent="var(--cy-pink)">\n  <p>Anything goes in here.</p>\n</HudFrame>`,
          angular: `<div cyHudFrame accent="var(--cy-pink)">\n  <p>Anything goes in here.</p>\n</div>`,
          svelte: `<HudFrame accent="var(--cy-pink)">\n  <p>Anything goes in here.</p>\n</HudFrame>`,
        },
        previewHeight: 260,
        previewLayout: 'stack',
      },
    ],
  },
];
