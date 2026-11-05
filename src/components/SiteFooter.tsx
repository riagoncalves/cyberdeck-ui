import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className='site-footer'>
      {SITE.name} · MIT License · Built by <a href={SITE.authorUrl}>{SITE.author}</a>
    </footer>
  );
}
