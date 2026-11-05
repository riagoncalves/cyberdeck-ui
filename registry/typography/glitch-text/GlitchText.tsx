import './glitch-text.css';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Glitch only on hover instead of every few seconds. */
  hoverOnly?: boolean;
  className?: string;
}

export function GlitchText({ text, as: Tag = 'h1', hoverOnly = false, className = '' }: Props) {
  const classes = `cy-glitch ${hoverOnly ? 'cy-glitch--hover' : ''} ${className}`.trim();

  return (
    <Tag data-text={text} className={classes}>
      {text}
    </Tag>
  );
}
