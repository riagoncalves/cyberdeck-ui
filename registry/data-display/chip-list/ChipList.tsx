import './chip-list.css';

interface Props {
  items: string[];
  tone?: 'cyan' | 'pink';
}

export function ChipList({ items, tone = 'cyan' }: Props) {
  if (items.length === 0) return null;

  return (
    <ul className={`cy-chips ${tone === 'pink' ? 'cy-chips--pink' : ''}`.trim()}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
