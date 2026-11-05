import { highlight, type Lang } from '@/lib/registry';
import { CopyButton } from './CopyButton';

interface Props {
  code: string;
  lang: Lang;
  /** Shown in the bar above the code, e.g. a filename. */
  title: string;
}

export async function CodeBlock({ code, lang, title }: Props) {
  const html = await highlight(code, lang);

  return (
    <div className='site-codeblock'>
      <div className='site-codeblock__bar'>
        <span>{title}</span>
        <CopyButton text={code} label={`Copy ${title}`} />
      </div>
      {/* Shiki output, generated at build time from our own files. */}
      <div className='site-code' dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
