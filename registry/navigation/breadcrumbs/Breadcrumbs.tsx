import './breadcrumbs.css';

interface Crumb {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className='cy-breadcrumbs' aria-label='Breadcrumb'>
      <ol>
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current='page'>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
