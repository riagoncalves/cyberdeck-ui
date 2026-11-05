import type { ReactNode } from 'react';
import './navbar.css';

interface NavLink {
  label: string;
  href: string;
  current?: boolean;
}

interface Props {
  brand: string;
  /** The last word is highlighted in pink when brandAccent is set. */
  brandAccent?: string;
  brandHref?: string;
  links: NavLink[];
  /** Right-hand slot, e.g. a language switcher. */
  actions?: ReactNode;
}

export function Navbar({ brand, brandAccent, brandHref = '/', links, actions }: Props) {
  return (
    <header className='cy-navbar'>
      <a className='cy-navbar__brand' href={brandHref}>
        {brand}
        {brandAccent && <span>{brandAccent}</span>}
      </a>
      <nav aria-label='Main'>
        <ul className='cy-navbar__links'>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} aria-current={link.current ? 'page' : undefined}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {actions && <div className='cy-navbar__lang'>{actions}</div>}
    </header>
  );
}
