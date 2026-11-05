'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';

const LINKS = [
  { href: '/components', label: 'Components', match: '/components' },
  { href: '/docs/getting-started', label: 'Get started', match: '/docs' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [first, second] = SITE.name.split(' ');

  return (
    <header className='site-header'>
      <Link className='site-brand' href='/'>
        {first}<span>{'//'}{second}</span>
      </Link>
      <nav aria-label='Main'>
        <ul className='site-nav'>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={pathname.startsWith(link.match) ? 'page' : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
