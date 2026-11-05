import './pagination.css';

interface Props {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  /** Pages shown either side of the current one. */
  siblings?: number;
}

// 1 … 4 5 [6] 7 8 … 20
const pageList = (page: number, total: number, siblings: number): (number | 'gap')[] => {
  const pages = new Set([1, total]);
  for (let p = page - siblings; p <= page + siblings; p++) {
    if (p >= 1 && p <= total) pages.add(p);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
};

export function Pagination({ page, totalPages, hrefFor, siblings = 1 }: Props) {
  return (
    <nav className='cy-pagination' aria-label='Pagination'>
      {page > 1 && (
        <a className='cy-pagination__item' href={hrefFor(page - 1)} aria-label='Previous page'>&lsaquo;</a>
      )}
      {pageList(page, totalPages, siblings).map((item, i) =>
        item === 'gap' ? (
          <span key={`gap-${i}`} className='cy-pagination__gap' aria-hidden='true'>&hellip;</span>
        ) : (
          <a
            key={item}
            className='cy-pagination__item'
            href={hrefFor(item)}
            aria-current={item === page ? 'page' : undefined}
          >
            {item}
          </a>
        )
      )}
      {page < totalPages && (
        <a className='cy-pagination__item' href={hrefFor(page + 1)} aria-label='Next page'>&rsaquo;</a>
      )}
    </nav>
  );
}
