'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Format, LoadedComponent, SourceFile } from '@/lib/registry';
import { CopyButton } from './CopyButton';

type View = 'preview' | 'code';

interface ToggleOption<T extends string> {
  value: T;
  label: string;
}

const FORMATS: ToggleOption<Format>[] = [
  { value: 'html', label: 'HTML' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
];

// Framework components load their stylesheet themselves: Angular through styleUrl, the others with an import.
const styleNote = (format: Format) => {
  if (format === 'html') return '';
  return ` Save the CSS next to the component; it ${format === 'angular' ? 'loads it with styleUrl' : 'imports it'}.`;
};

function Toggle<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className='site-toggle' role='group' aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type='button'
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function FileViewer({ files, componentName }: { files: SourceFile[]; componentName: string }) {
  const [active, setActive] = useState(0);
  const file = files[Math.min(active, files.length - 1)];

  return (
    <>
      <div className='site-files'>
        <div className='site-files__tabs' role='tablist' aria-label={`${componentName} files`}>
          {files.map((f, i) => (
            <button key={f.name} type='button' role='tab' aria-selected={f === file} onClick={() => setActive(i)}>
              {f.name}
            </button>
          ))}
        </div>
        <CopyButton text={file.code} label={`Copy ${file.name}`} />
      </div>
      {/* Shiki output, generated at build time from the registry files. */}
      <div className='site-code' role='tabpanel' dangerouslySetInnerHTML={{ __html: file.highlighted }} />
    </>
  );
}

export function ComponentShowcase({ component }: { component: LoadedComponent }) {
  const [view, setView] = useState<View>('preview');
  const [format, setFormat] = useState<Format>('html');
  const code = component.formats[format];

  return (
    <div className='site-showcase'>
      <div className='site-showcase__toolbar'>
        <Toggle
          label='View'
          value={view}
          onChange={setView}
          options={[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]}
        />
        <Toggle
          label='Format'
          value={format}
          onChange={(next) => {
            setFormat(next);
            setView('code');
          }}
          options={FORMATS}
        />
      </div>

      {view === 'preview' ? (
        <iframe
          className='site-preview'
          title={`${component.name} preview`}
          srcDoc={component.previewDoc}
          sandbox='allow-scripts'
          loading='lazy'
          style={{ height: component.previewHeight ?? 200 }}
        />
      ) : (
        <>
          <FileViewer key={format} files={code.files} componentName={component.name} />
          {code.usage && (
            <div className='site-usage'>
              <div className='site-usage__label'>
                <span>Usage</span>
                <CopyButton text={code.usage.code} label={`Copy ${component.name} usage`} />
              </div>
              <div className='site-code' dangerouslySetInnerHTML={{ __html: code.usage.highlighted }} />
            </div>
          )}
        </>
      )}

      <p className='site-requires'>
        Needs the shared <Link href='/docs/getting-started#tokens'>design tokens</Link>.
        {view === 'code' && styleNote(format)}
      </p>
    </div>
  );
}
