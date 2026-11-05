import './timeline.css';

interface Entry {
  period: string;
  title: string;
  org?: string;
  meta?: string;
  description?: string;
}

interface Props {
  /** Newest first; the first entry is highlighted as current. */
  items: Entry[];
  highlightFirst?: boolean;
}

export function Timeline({ items, highlightFirst = true }: Props) {
  return (
    <ol className='cy-timeline'>
      {items.map((item, i) => (
        <li
          key={`${item.title}-${item.period}`}
          className={`cy-timeline__item ${highlightFirst && i === 0 ? 'cy-timeline__item--current' : ''}`.trim()}
        >
          <span className='cy-timeline__marker' aria-hidden='true' />
          <div>
            <span className='cy-timeline__period'>{item.period}</span>
            <h3 className='cy-timeline__title'>
              {item.title} {item.org && <span>@ {item.org}</span>}
            </h3>
            {item.meta && <p className='cy-timeline__meta'>{item.meta}</p>}
            {item.description && <p className='cy-timeline__body'>{item.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
