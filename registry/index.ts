/**
 * The component catalogue. Each entry's files live in registry/<category>/<slug>/:
 *   <slug>.html, <slug>.css, optional <slug>.js, and one <PascalName>.tsx.
 */

export interface ComponentMeta {
  slug: string;
  name: string;
  description: string;
  /** React usage example shown under the React source. */
  usage: string;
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
        usage: `<NeonButton onClick={jackIn}>Jack in</NeonButton>`,
      },
      {
        slug: 'outline-button',
        name: 'Outline Button',
        description: 'A secondary action with a neon border and glow. Comes in cyan and pink.',
        usage: `<OutlineButton>Get in touch</OutlineButton>\n<OutlineButton tone="pink">Abort</OutlineButton>`,
      },
      {
        slug: 'glitch-button',
        name: 'Glitch Button',
        description: 'The label splits into cyan and magenta slices on hover and keyboard focus.',
        usage: `<GlitchButton>Hack the grid</GlitchButton>`,
      },
      {
        slug: 'bracket-button',
        name: 'Bracket Button',
        description: 'A minimal terminal-style button whose brackets spread apart on hover.',
        usage: `<BracketButton>Execute</BracketButton>`,
      },
      {
        slug: 'icon-button',
        name: 'Icon Button',
        description: 'A square, glowing icon-only button with a required accessible label.',
        usage: `<IconButton label="Back to top" onClick={scrollToTop}>\n  <ChevronUpIcon aria-hidden="true" />\n</IconButton>`,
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
        usage: `<GlitchText text="Night Shift" />\n<GlitchText text="Projects" as="h2" hoverOnly />`,
        previewHeight: 220,
      },
      {
        slug: 'neon-text',
        name: 'Neon Text',
        description: 'Glowing sign text in four colours, with an optional loose-wire flicker.',
        usage: `<NeonText>Open 24/7</NeonText>\n<NeonText tone="pink" flicker>No signal</NeonText>`,
      },
      {
        slug: 'terminal-prompt',
        name: 'Terminal Prompt',
        description: 'A mono label with a prompt arrow and a blinking cursor.',
        usage: `<TerminalPrompt>Hi, I'm</TerminalPrompt>`,
        previewHeight: 140,
      },
      {
        slug: 'section-heading',
        name: 'Section Heading',
        description: 'Numbered section title with a glowing divider and subtitle. Glitches on hover.',
        usage: `<SectionHeading index={1} title="Projects" subtitle="Things I've built and launched" />`,
        previewHeight: 260,
      },
      {
        slug: 'decrypt-text',
        name: 'Decrypt Text',
        description: 'Scrambled glyphs resolve into the real text on load and on hover. Screen readers get the text immediately.',
        usage: `<DecryptText text="Access granted. Welcome back, operator." />`,
        previewHeight: 160,
      },
      {
        slug: 'typewriter',
        name: 'Typewriter',
        description: 'Types out a list of phrases one by one, deleting and looping. Screen readers get the full text once.',
        usage: `const phrases = ['Booting neural link…', 'Bypassing ICE…', 'Access granted.'];\n\n<Typewriter phrases={phrases} />`,
        previewHeight: 160,
      },
      {
        slug: 'ticker',
        name: 'Ticker',
        description: 'A scrolling news ticker with a live label. Pauses on hover and stops for reduced motion.',
        usage: `<Ticker\n  label="Live"\n  items={['Grid sector 7 back online', 'Transit line 3 delayed 12 min', 'Market index +2.4%']}\n/>`,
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
        usage: `<HudCard index={1} title="Ghostline" href="https://github.com/…" tags={['Rust', 'WebRTC']}>\n  An encrypted messaging relay.\n</HudCard>`,
        previewHeight: 360,
      },
      {
        slug: 'skill-tile',
        name: 'Skill Tile',
        description: 'Small icon tiles with a per-tile accent colour, for skills or features.',
        usage: `<ul className="cy-skill-grid">\n  <SkillTile label="Frontend" icon={<CodeIcon />} />\n  <SkillTile label="Databases" icon={<DbIcon />} accent="var(--cy-pink)" />\n</ul>`,
        previewHeight: 220,
      },
      {
        slug: 'stat-card',
        name: 'Stat Card',
        description: 'A big glowing number with a segmented meter and a caption.',
        usage: `<StatCard label="Neural sync" value={72} unit="%" delta="▲ 4.2% since last boot" />`,
        previewHeight: 260,
      },
      {
        slug: 'profile-card',
        name: 'Profile Card',
        description: 'A hexagonal avatar with a status dot, name, role and a row of stats.',
        usage: `<ProfileCard\n  name="Kira Vance"\n  role="Netrunner · Level 42"\n  initials="KV"\n  status="online"\n  stats={[{ label: 'Rep', value: '9.8k' }, { label: 'Gigs', value: '142' }]}\n/>`,
        previewHeight: 280,
      },
      {
        slug: 'pricing-card',
        name: 'Pricing Card',
        description: 'A pricing tier with a feature list and call to action. The featured variant switches to yellow.',
        usage: `<PricingCard\n  tier="Runner"\n  price="€19"\n  period="/ month"\n  description="For crews who ship every night."\n  features={['Unlimited projects', 'Encrypted uplinks', 'Priority support']}\n  cta={{ label: 'Jack in', href: '/signup' }}\n  featured\n  badge="Most popular"\n/>`,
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
        usage: `<TextInput id="handle" label="Handle" placeholder="operator_01" />\n<TextInput id="email" label="Email" type="email" error="Enter a valid email address." />`,
        previewHeight: 280,
        previewLayout: 'stack',
      },
      {
        slug: 'textarea',
        name: 'Textarea',
        description: 'The multi-line companion to the text input.',
        usage: `<Textarea id="message" label="Message" placeholder="Transmit your message..." />`,
        previewHeight: 240,
        previewLayout: 'stack',
      },
      {
        slug: 'search-input',
        name: 'Search Input',
        description: 'A search field with an icon and a keyboard shortcut ("/" by default) that focuses it from anywhere.',
        usage: `<SearchInput label="Search the archive" onChange={(event) => setQuery(event.target.value)} />`,
        previewHeight: 160,
        previewLayout: 'stack',
      },
      {
        slug: 'toggle-switch',
        name: 'Toggle Switch',
        description: 'An on/off switch built on a real checkbox with role="switch".',
        usage: `<ToggleSwitch label="Stealth mode" defaultChecked />`,
      },
      {
        slug: 'checkbox',
        name: 'Checkbox',
        description: 'A square magenta checkbox with an animated check mark.',
        usage: `<Checkbox defaultChecked>Install cyberware</Checkbox>`,
      },
      {
        slug: 'radio-group',
        name: 'Radio Group',
        description: 'A fieldset of selectable rows with diamond markers and optional descriptions.',
        usage: `<RadioGroup\n  legend="Choose your class"\n  name="class"\n  defaultValue="runner"\n  options={[\n    { value: 'runner', label: 'Runner', description: 'Fast, quiet, always on the move' },\n    { value: 'fixer', label: 'Fixer', description: 'Knows everyone, owes no one' },\n  ]}\n/>`,
        previewHeight: 340,
        previewLayout: 'stack',
      },
      {
        slug: 'range-slider',
        name: 'Range Slider',
        description: 'A native range input with a glowing filled track, a diamond thumb and a live value.',
        usage: `<RangeSlider id="bandwidth" label="Bandwidth" defaultValue={64} onChange={setBandwidth} />`,
        previewLayout: 'stack',
      },
      {
        slug: 'select',
        name: 'Select',
        description: 'A native select restyled to match the inputs, with a neon chevron.',
        usage: `<Select\n  id="district"\n  label="District"\n  options={[{ value: 'neon-row', label: 'Neon Row' }, { value: 'skyline', label: 'Skyline' }]}\n/>`,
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
        usage: `<Navbar\n  brand="Cyber"\n  brandAccent="deck"\n  links={[{ label: 'Projects', href: '/projects', current: true }, { label: 'Blog', href: '/blog' }]}\n  actions={<a href="/pt">PT</a>}\n/>`,
        previewHeight: 180,
        previewLayout: 'fill',
      },
      {
        slug: 'segmented-control',
        name: 'Segmented Control',
        description: 'Radio buttons styled as a compact switcher, e.g. for language or view options.',
        usage: `<SegmentedControl\n  label="Language"\n  name="lang"\n  defaultValue="en"\n  options={[{ value: 'en', label: 'EN' }, { value: 'pt', label: 'PT' }]}\n/>`,
      },
      {
        slug: 'tabs',
        name: 'Tabs',
        description: 'Accessible tabs with a glowing underline, arrow-key navigation and roving focus.',
        usage: `<Tabs\n  label="System"\n  tabs={[\n    { id: 'status', label: 'Status', content: 'All systems nominal.' },\n    { id: 'logs', label: 'Logs', content: <LogList /> },\n  ]}\n/>`,
        previewHeight: 220,
        previewLayout: 'stack',
      },
      {
        slug: 'breadcrumbs',
        name: 'Breadcrumbs',
        description: 'A mono breadcrumb trail with // separators.',
        usage: `<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Ghost in the shell script' }]} />`,
        previewHeight: 140,
      },
      {
        slug: 'pagination',
        name: 'Pagination',
        description: 'Page links with a clipped highlight on the current page and automatic gaps.',
        usage: `<Pagination page={2} totalPages={12} hrefFor={(page) => \`/blog?page=\${page}\`} />`,
        previewHeight: 140,
      },
      {
        slug: 'stepper',
        name: 'Stepper',
        description: 'Progress through a multi-step flow: completed, current and upcoming steps, with aria-current.',
        usage: `<Stepper label="Setup progress" steps={['Identity', 'Implants', 'Loadout', 'Deploy']} current={2} />`,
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
        usage: `<Alert title="Uplink established">Secure channel to the grid is online.</Alert>\n<Alert tone="danger" title="Intrusion detected">ICE breached on node 7.</Alert>`,
        previewHeight: 380,
        previewLayout: 'stack',
      },
      {
        slug: 'progress-bar',
        name: 'Progress Bar',
        description: 'A segmented, glowing progress bar, plus an indeterminate scanning variant.',
        usage: `<ProgressBar label="Flashing firmware" value={68} />\n<ProgressBar label="Scanning subnet" />`,
        previewHeight: 220,
        previewLayout: 'stack',
      },
      {
        slug: 'loader',
        name: 'Loader',
        description: 'An equaliser-style loader with animated dots.',
        usage: `<Loader label="Booting" />`,
        previewHeight: 140,
      },
      {
        slug: 'skeleton',
        name: 'Skeleton',
        description: 'Placeholder lines and blocks with a scanning shimmer while content loads.',
        usage: `<SkeletonGroup label="Loading profile">\n  <Skeleton shape="block" />\n  <Skeleton width="55%" height="1rem" />\n  <Skeleton width="35%" />\n  <Skeleton />\n  <Skeleton width="70%" />\n</SkeletonGroup>`,
        previewHeight: 240,
      },
      {
        slug: 'toast',
        name: 'Toast',
        description: 'Slide-in notifications that dismiss themselves. The React version is a provider plus a useToast() hook.',
        usage: `// Once, near the root:\n<ToastProvider>{children}</ToastProvider>\n\n// Anywhere inside:\nconst toast = useToast();\ntoast('Data shard uploaded to node 7');`,
        previewHeight: 260,
      },
      {
        slug: 'tooltip',
        name: 'Tooltip',
        description: 'A CSS-only tooltip that also opens on keyboard focus, linked with aria-describedby.',
        usage: `<Tooltip label="Encryption" content="AES-256 · keys rotated hourly" />`,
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
        usage: `<ChipList items={['Ruby on Rails', 'React', 'TypeScript']} />\n<ChipList items={['netrunning']} tone="pink" />`,
      },
      {
        slug: 'timeline',
        name: 'Timeline',
        description: 'A vertical timeline with diamond markers. The current entry pulses.',
        usage: `<Timeline\n  items={[\n    { period: '2025 — Present', title: 'Senior Engineer', org: 'Neotek Systems', meta: 'Remote' },\n    { period: '2021 — 2025', title: 'Software Engineer', org: 'Halcyon Labs' },\n  ]}\n/>`,
        previewHeight: 340,
        previewLayout: 'stack',
      },
      {
        slug: 'terminal-window',
        name: 'Terminal Window',
        description: 'A fake terminal for commands and output, with coloured status lines and a blinking cursor.',
        usage: `<TerminalWindow\n  lines={[\n    { kind: 'command', text: 'ping grid.local' },\n    { kind: 'ok', text: '64 bytes from 10.0.0.1: time=0.42 ms' },\n  ]}\n/>`,
        previewHeight: 300,
        previewLayout: 'stack',
      },
      {
        slug: 'data-table',
        name: 'Data Table',
        description: 'A typed, generic table with a caption, numeric columns and custom cell renderers.',
        usage: `<DataTable\n  caption="Active runners"\n  rows={runners}\n  rowKey={(r) => r.handle}\n  columns={[\n    { key: 'handle', header: 'Handle' },\n    { key: 'ping', header: 'Ping', numeric: true, render: (r) => \`\${r.ping} ms\` },\n  ]}\n/>`,
        previewHeight: 300,
        previewLayout: 'stack',
      },
      {
        slug: 'status-badge',
        name: 'Status Badge',
        description: 'Online, away, offline and alert badges with a glowing (pulsing) dot.',
        usage: `<StatusBadge status="online" />\n<StatusBadge status="alert">Breach</StatusBadge>`,
        previewHeight: 140,
      },
      {
        slug: 'radial-gauge',
        name: 'Radial Gauge',
        description: 'A circular meter with a tick ring and a glowing arc, in four colours. Uses role="meter".',
        usage: `<RadialGauge label="Neural sync" value={72} />\n<RadialGauge label="Core heat" value={38} tone="pink" />`,
        previewHeight: 260,
      },
      {
        slug: 'avatar',
        name: 'Avatar',
        description: 'A hexagonal avatar with a gradient ring, initials or a photo, a status dot and a stacked group.',
        usage: `<Avatar name="Vex Kade" status="online" size="lg" />\n<Avatar name="Juno Ash" src="/juno.jpg" />`,
        previewHeight: 180,
      },
      {
        slug: 'accordion',
        name: 'Accordion',
        description: 'Numbered collapsible sections on native <details>, optionally one open at a time.',
        usage: `<Accordion\n  exclusive\n  defaultOpen={0}\n  items={[\n    { title: 'What is a cyberdeck?', content: <p>A portable rig for jacking into the net.</p> },\n    { title: 'Do I need to install anything?', content: <p>No. Copy and paste.</p> },\n  ]}\n/>`,
        previewHeight: 320,
        previewLayout: 'stack',
      },
      {
        slug: 'kbd',
        name: 'Keyboard Key',
        description: 'Glowing keycaps for shortcuts, single keys or combinations, using nested <kbd>.',
        usage: `<Kbd keys="Esc" />\n<Kbd keys={['Ctrl', 'K']} />`,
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
        usage: `const [open, setOpen] = useState(false);\n\n<Modal\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Confirm upload"\n  actions={<NeonButton onClick={upload}>Upload</NeonButton>}\n>\n  Push this shard to the public net?\n</Modal>`,
        previewHeight: 360,
      },
      {
        slug: 'drawer',
        name: 'Drawer',
        description: 'A side panel on native <dialog> that slides in from the right or left, with a pinned footer.',
        usage: `<Drawer\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Loadout"\n  footer={<NeonButton onClick={equip}>Equip</NeonButton>}\n>\n  <LoadoutList />\n</Drawer>`,
        previewHeight: 420,
      },
      {
        slug: 'dropdown-menu',
        name: 'Dropdown Menu',
        description: 'A menu button following the ARIA menu pattern: arrow keys, Home/End, Escape and click outside.',
        usage: `<DropdownMenu\n  label="Actions"\n  items={[\n    { label: 'Scan network', shortcut: 'Ctrl S', onSelect: scan },\n    'separator',\n    { label: 'Wipe drive', danger: true, onSelect: wipe },\n  ]}\n/>`,
        previewHeight: 320,
        previewLayout: 'top',
      },
      {
        slug: 'command-palette',
        name: 'Command Palette',
        description: 'Ctrl/Cmd + K to open, type to filter, arrows and Enter to run. A combobox with a listbox inside a <dialog>.',
        usage: `const [open, setOpen] = useState(false);\n\n<CommandPalette\n  open={open}\n  onOpenChange={setOpen}\n  commands={[\n    { id: 'scan', label: 'Scan network', group: 'System', run: scan },\n    { id: 'logout', label: 'Disconnect', group: 'Session', run: logout },\n  ]}\n/>`,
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
        usage: `<CyberGrid>\n  <h2>Welcome to the grid</h2>\n</CyberGrid>`,
        previewHeight: 360,
        previewLayout: 'fill',
      },
      {
        slug: 'circuit-pattern',
        name: 'Circuit Pattern',
        description: 'A seamless circuit-board background with a pulse of current sweeping across. CSS only.',
        usage: `<CircuitPattern>\n  <h2>Signal routing</h2>\n  <p>Content sits on top of the board.</p>\n</CircuitPattern>`,
        previewHeight: 320,
        previewLayout: 'fill',
      },
      {
        slug: 'scanlines',
        name: 'Scanlines',
        description: 'A CRT scanline overlay for a single element or the whole screen.',
        usage: `<Scanlines>\n  <YourContent />\n</Scanlines>\n\n// Whole page:\n<Scanlines screen />`,
        previewHeight: 240,
      },
      {
        slug: 'digital-rain',
        name: 'Digital Rain',
        description: 'Falling glyph columns on a canvas. Pauses off-screen and respects reduced motion.',
        usage: `<DigitalRain>Decoding the stream</DigitalRain>`,
        previewHeight: 320,
        previewLayout: 'fill',
      },
      {
        slug: 'glow-divider',
        name: 'Glow Divider',
        description: 'A fading neon rule with a diamond or a label in the middle.',
        usage: `<GlowDivider />\n<GlowDivider label="End of transmission" />`,
        previewLayout: 'stack',
      },
      {
        slug: 'hud-frame',
        name: 'HUD Frame',
        description: 'Corner brackets for any container, in any colour.',
        usage: `<HudFrame accent="var(--cy-pink)">\n  <p>Anything goes in here.</p>\n</HudFrame>`,
        previewHeight: 260,
        previewLayout: 'stack',
      },
    ],
  },
];
