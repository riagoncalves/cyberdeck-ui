import './section-heading.css';

interface Props {
  title: string;
  subtitle?: string;
  /** Shown above the title as "// 01". */
  index?: number;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({ title, subtitle, index, as: Heading = 'h2' }: Props) {
  return (
    <div className='cy-section-heading'>
      {index !== undefined && (
        <span className='cy-section-heading__index'>{`// ${String(index).padStart(2, '0')}`}</span>
      )}
      <Heading className='cy-section-heading__title' data-text={title}>{title}</Heading>
      <div className='cy-section-heading__divider' aria-hidden='true'><span /><i /><span /></div>
      {subtitle && <p className='cy-section-heading__subtitle'>{subtitle}</p>}
    </div>
  );
}
